import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const SUBJECT_CONTEXT: Record<string, string> = {
  '국어': '중학교 국어 (현대문학, 고전문학, 문법, 독서, 화법과 작문)',
  '영어': '중학교 영어 (문법, 독해, 어휘, 영작, 대화문)',
  '수학': '중학교 수학 (수와 연산, 문자와 식, 함수, 기하, 확률과 통계)',
  '과학': '중학교 과학 (물리, 화학, 생물, 지구과학)',
  '역사': '중학교 역사 (한국사, 세계사, 근현대사)',
};

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요.' },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;
    const subject = formData.get('subject') as string;
    const count = parseInt(formData.get('count') as string || '5');

    if (!imageFile) {
      return NextResponse.json({ error: '이미지를 업로드해주세요.' }, { status: 400 });
    }
    if (!subject || !SUBJECT_CONTEXT[subject]) {
      return NextResponse.json({ error: '올바른 과목을 선택해주세요.' }, { status: 400 });
    }

    const bytes = await imageFile.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = imageFile.type || 'image/jpeg';

    const systemPrompt = `당신은 ${SUBJECT_CONTEXT[subject]} 전문 중학교 선생님입니다.
학생이 틀린 문제 사진을 분석하고, 관련 개념을 설명하며, 비슷한 유형의 문제를 만들어주는 역할입니다.
- 항상 중학교 수준에 맞는 언어와 난이도로 답변하세요.
- 모든 설명은 쉽고 친근하게 작성하세요.
- 반드시 JSON 형식으로만 응답하세요.`;

    const userPrompt = `다음 문제 이미지를 분석하고 아래 JSON 형식으로 정확히 응답해주세요.

{
  "topic": "문제의 핵심 주제 (예: 일차방정식, 광합성의 과정, 고려의 건국 등)",
  "analysis": "이 문제가 다루는 내용 분석 및 어떤 개념이 필요한지 설명 (2~3문장, 친근한 말투)",
  "unitConcept": "관련 단원의 핵심 개념 정리. 학생이 알아야 할 내용을 체계적으로 요약. (6~8문장 이상 자세하게)",
  "keyPoints": ["꼭 기억해야 할 핵심 포인트 1", "핵심 포인트 2", "핵심 포인트 3", "핵심 포인트 4"],
  "problems": [
    {
      "number": 1,
      "question": "문제 내용 (업로드한 문제와 유사한 유형과 난이도)",
      "options": ["① 첫 번째 보기", "② 두 번째 보기", "③ 세 번째 보기", "④ 네 번째 보기", "⑤ 다섯 번째 보기"],
      "answer": "정답 번호 (예: ③)",
      "explanation": "정답 해설 (왜 이게 정답인지 자세히 설명)",
      "difficulty": 3
    }
  ],
  "fillInBlanks": [
    {
      "number": 1,
      "sentence": "빈칸이 포함된 문장 (빈칸은 ( )로 표시, 예: 광합성은 ( )에서 일어난다.)",
      "answer": "정답 단어나 구절"
    }
  ]
}

중요 규칙:
- problems 배열: 정확히 ${count}개 생성 (객관식 5지선다)
- problems의 difficulty: 1~5 사이의 정수 (1=매우 쉬움, 2=쉬움, 3=보통, 4=어려움, 5=매우 어려움)
  난이도는 문제마다 다양하게 배정하세요. (쉬운 문제부터 어려운 문제까지 골고루)
- fillInBlanks 배열: 정확히 10개 생성
- 모든 문제는 업로드한 문제의 주제/단원과 관련되어야 함
- 중학교 교육과정 범위 내의 문제만 생성
- 과목: ${SUBJECT_CONTEXT[subject]}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
                detail: 'high',
              },
            },
            { type: 'text', text: userPrompt },
          ],
        },
      ],
      response_format: { type: 'json_object' },
      max_tokens: 4096,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('AI 응답이 비어있습니다.');
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (error) {
    console.error('문제 생성 오류:', error);

    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return NextResponse.json({ error: 'API 키가 올바르지 않습니다.' }, { status: 401 });
      }
      if (error.message.includes('quota')) {
        return NextResponse.json({ error: 'API 사용량 한도를 초과했습니다.' }, { status: 429 });
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ error: '문제 생성 중 오류가 발생했습니다. 다시 시도해주세요.' }, { status: 500 });
  }
}
