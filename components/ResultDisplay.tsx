'use client';

import { useState } from 'react';

export interface Problem {
  number: number;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: number;
}

export interface FillInBlank {
  number: number;
  sentence: string;
  answer: string;
}

export interface GenerateResult {
  topic: string;
  analysis: string;
  unitConcept: string;
  keyPoints: string[];
  problems: Problem[];
  fillInBlanks: FillInBlank[];
}

interface ResultDisplayProps {
  result: GenerateResult;
}

function StarRating({ difficulty }: { difficulty: number }) {
  const stars = Math.min(5, Math.max(1, Math.round(difficulty)));
  return (
    <div className="flex items-center gap-0.5" title={`난이도 ${stars}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-base ${i < stars ? 'text-amber-400' : 'text-gray-200'}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [shownAnswers, setShownAnswers] = useState<Set<number>>(new Set());
  const [shownFillAnswers, setShownFillAnswers] = useState<Set<number>>(new Set());
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [showAllFillAnswers, setShowAllFillAnswers] = useState(false);

  const toggleAnswer = (num: number) => {
    setShownAnswers((prev) => {
      const next = new Set(prev);
      next.has(num) ? next.delete(num) : next.add(num);
      return next;
    });
  };

  const toggleFillAnswer = (num: number) => {
    setShownFillAnswers((prev) => {
      const next = new Set(prev);
      next.has(num) ? next.delete(num) : next.add(num);
      return next;
    });
  };

  const handleShowAllAnswers = () => {
    if (showAllAnswers) {
      setShownAnswers(new Set());
    } else {
      setShownAnswers(new Set(result.problems?.map((p) => p.number) ?? []));
    }
    setShowAllAnswers(!showAllAnswers);
  };

  const handleShowAllFillAnswers = () => {
    if (showAllFillAnswers) {
      setShownFillAnswers(new Set());
    } else {
      setShownFillAnswers(new Set(result.fillInBlanks?.map((f) => f.number) ?? []));
    }
    setShowAllFillAnswers(!showAllFillAnswers);
  };

  const handlePrint = () => window.print();

  return (
    <div className="space-y-6">
      {/* 결과 헤더 */}
      <div className="bg-gradient-to-r from-orange-400 to-green-400 rounded-3xl p-5 text-center shadow-lg">
        <div className="text-4xl mb-2">🎉</div>
        <h2 className="text-2xl font-bold text-white">문제 생성 완료!</h2>
        <p className="text-orange-100 text-sm mt-1">아래에서 문제와 개념을 확인하세요 🦊🍀</p>
        <button
          onClick={handlePrint}
          className="mt-3 bg-white text-orange-600 px-5 py-2 rounded-full text-sm font-bold shadow hover:bg-orange-50 transition-colors no-print"
        >
          🖨️ 인쇄하기
        </button>
      </div>

      {/* 문제 분석 */}
      <section className="bg-white rounded-3xl shadow-lg border-2 border-orange-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-3xl">🔍</span>
          <h3 className="text-xl font-bold text-orange-800">문제 분석</h3>
        </div>
        <div className="bg-orange-100 rounded-2xl p-3 inline-block mb-3">
          <span className="font-bold text-orange-900 text-lg">📌 주제: {result.topic}</span>
        </div>
        <p className="text-gray-700 leading-relaxed">{result.analysis}</p>
      </section>

      {/* 핵심 개념 정리 */}
      <section className="bg-white rounded-3xl shadow-lg border-2 border-green-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-3xl">💡</span>
          <h3 className="text-xl font-bold text-green-800">핵심 개념 정리</h3>
        </div>
        <div className="bg-green-50 rounded-2xl p-4 mb-4 border border-green-200">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{result.unitConcept}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-bold text-green-800">🍀 꼭 기억하세요!</h4>
          {result.keyPoints?.map((point, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-green-50 rounded-xl p-3 border border-green-200">
              <span className="bg-green-400 text-white font-bold rounded-full w-6 h-6 flex items-center justify-center text-xs shrink-0">
                {idx + 1}
              </span>
              <p className="text-gray-700 text-sm">{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 유사 문제 */}
      <section className="bg-white rounded-3xl shadow-lg border-2 border-orange-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-3xl">📝</span>
            <h3 className="text-xl font-bold text-orange-800">
              유사 문제 ({result.problems?.length ?? 0}개)
            </h3>
          </div>
          <button
            onClick={handleShowAllAnswers}
            className="text-sm bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold px-3 py-2 rounded-xl transition-colors no-print"
          >
            {showAllAnswers ? '정답 전체 숨기기 ▲' : '정답 전체 보기 ▼'}
          </button>
        </div>
        <div className="space-y-4">
          {result.problems?.map((problem) => (
            <div key={problem.number} className="bg-orange-50 rounded-2xl p-4 border border-orange-200">
              <div className="flex items-start gap-3 mb-2">
                <span className="bg-orange-400 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm shrink-0">
                  {problem.number}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating difficulty={problem.difficulty ?? 3} />
                    <span className="text-xs text-gray-400">난이도</span>
                  </div>
                  <p className="font-medium text-gray-800 text-sm leading-relaxed">{problem.question}</p>
                </div>
              </div>
              <div className="space-y-2 ml-11">
                {problem.options?.map((option, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-2 text-gray-700 text-sm border border-orange-100 hover:border-orange-300 transition-colors">
                    {option}
                  </div>
                ))}
              </div>
              <div className="mt-3 ml-11 no-print">
                <button
                  onClick={() => toggleAnswer(problem.number)}
                  className="text-xs text-orange-500 hover:text-orange-800 font-bold underline underline-offset-2"
                >
                  {shownAnswers.has(problem.number) ? '정답/해설 숨기기 ▲' : '정답/해설 보기 ▼'}
                </button>
              </div>
              {shownAnswers.has(problem.number) && (
                <div className="mt-2 ml-11 bg-amber-50 border border-amber-300 rounded-xl p-3">
                  <p className="text-amber-700 font-bold text-sm">정답: {problem.answer}</p>
                  <p className="text-gray-600 text-xs mt-1 leading-relaxed">{problem.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 채우기 */}
      <section className="bg-white rounded-3xl shadow-lg border-2 border-green-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="text-3xl">✏️</span>
            <h3 className="text-xl font-bold text-green-800">빈칸 채우기 (10문제)</h3>
          </div>
          <button
            onClick={handleShowAllFillAnswers}
            className="text-sm bg-green-100 hover:bg-green-200 text-green-700 font-bold px-3 py-2 rounded-xl transition-colors no-print"
          >
            {showAllFillAnswers ? '정답 전체 숨기기 ▲' : '정답 전체 보기 ▼'}
          </button>
        </div>
        <div className="space-y-3">
          {result.fillInBlanks?.map((item) => (
            <div key={item.number} className="bg-green-50 rounded-2xl p-4 border border-green-200">
              <div className="flex items-start gap-3">
                <span className="bg-green-400 text-white font-bold rounded-full w-7 h-7 flex items-center justify-center text-xs shrink-0">
                  {item.number}
                </span>
                <div className="flex-1">
                  <p className="text-gray-800 text-sm leading-relaxed">{item.sentence}</p>
                  <div className="no-print">
                    <button
                      onClick={() => toggleFillAnswer(item.number)}
                      className="mt-2 text-xs text-green-600 hover:text-green-900 font-bold underline underline-offset-2"
                    >
                      {shownFillAnswers.has(item.number) ? '정답 숨기기 ▲' : '정답 보기 ▼'}
                    </button>
                    {shownFillAnswers.has(item.number) && (
                      <div className="mt-2 bg-amber-50 border border-amber-300 rounded-xl p-2 inline-block">
                        <p className="text-amber-700 font-bold text-sm">정답: {item.answer}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
