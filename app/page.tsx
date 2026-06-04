'use client';

import React, { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import ResultDisplay from '@/components/ResultDisplay';
import Fox from '@/components/Fox';
import Clover from '@/components/Clover';
import type { GenerateResult } from '@/components/ResultDisplay';

function BbanniCircle({ size, rotate, className }: { size: string; rotate?: string; className?: string }) {
  return (
    <div className={`${size} rounded-full overflow-hidden border-4 border-white shadow-xl shrink-0 ${rotate ?? ''} ${className ?? ''}`}>
      <img src="/bbanni.png" alt="빤히..." className="w-full h-full object-cover" />
    </div>
  );
}

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedImage(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedSubject) {
      setError('과목을 선택해주세요! 🦊');
      return;
    }
    if (!uploadedImage) {
      setError('문제 이미지를 업로드해주세요! 📸');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', uploadedImage);
      formData.append('subject', selectedSubject);
      formData.append('count', problemCount.toString());

      const response = await fetch('/api/generate', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '문제 생성에 실패했습니다.');
      }

      setResult(data);

      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const canGenerate = selectedSubject && uploadedImage;

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      {/* 헤더 */}
      <header className="bg-gradient-to-r from-orange-400 via-orange-300 to-green-400 shadow-lg py-6 px-4 no-print relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-2">
            <Fox className="w-24 h-24 animate-fox-bounce drop-shadow-lg" />
            <div>
              <h1 className="text-3xl font-bold text-white drop-shadow">채민이의 오답노트</h1>
              <p className="text-orange-100 text-sm mt-1">문제 사진을 올리면 AI가 비슷한 문제를 만들어드려요!</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Clover className="w-6 h-6" />
                <span className="text-white text-xs font-medium">행운의 네잎클로버와 함께!</span>
                <Clover className="w-6 h-6" />
              </div>
            </div>
            <Fox
              className="w-24 h-24 animate-fox-bounce drop-shadow-lg"
              style={{ animationDelay: '0.5s', transform: 'scaleX(-1)' } as React.CSSProperties}
            />
          </div>
        </div>
        {/* 헤더 좌측 상단 빤히 */}
        <div className="absolute top-2 left-6">
          <BbanniCircle size="w-36 h-36" rotate="-rotate-3" />
        </div>
        {/* 헤더 우측 상단 빤히 */}
        <div className="absolute top-2 right-6">
          <BbanniCircle size="w-36 h-36" rotate="rotate-3" />
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 no-print">
        {/* STEP 1: 과목 선택 */}
        <section className="bg-white rounded-3xl shadow-lg border-2 border-orange-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-orange-400 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm shrink-0">
              1
            </span>
            <h2 className="text-xl font-bold text-orange-800">과목 선택</h2>
            <span className="ml-1">🦊</span>
          </div>
          <SubjectSelector selected={selectedSubject} onSelect={setSelectedSubject} />
        </section>

        {/* STEP 1↔2 사이 빤히 — 오른쪽에 살짝 삐져나옴 */}
        <div className="flex justify-end -my-1 pr-0">
          <div className="flex items-center gap-2 translate-x-8">
            <p className="text-orange-400 text-sm font-bold italic">빤히...</p>
            <BbanniCircle size="w-32 h-32" rotate="-rotate-6" />
          </div>
        </div>

        {/* STEP 2: 이미지 업로드 */}
        <section className="bg-white rounded-3xl shadow-lg border-2 border-orange-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-orange-400 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm shrink-0">
              2
            </span>
            <h2 className="text-xl font-bold text-orange-800">문제 사진 업로드</h2>
            <span className="ml-1">📸</span>
          </div>
          <ImageUploader onImageUpload={handleImageUpload} imagePreview={imagePreview} />
        </section>

        {/* STEP 2↔3 사이 빤히 — 왼쪽에 살짝 삐져나옴 */}
        <div className="flex justify-start -my-1 pl-0">
          <div className="flex items-center gap-2 -translate-x-8">
            <BbanniCircle size="w-36 h-36" rotate="rotate-6" />
            <p className="text-green-500 text-sm font-bold italic">빤히...</p>
          </div>
        </div>

        {/* STEP 3: 문제 개수 선택 */}
        <section className="bg-white rounded-3xl shadow-lg border-2 border-green-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-400 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm shrink-0">
              3
            </span>
            <h2 className="text-xl font-bold text-green-800">생성할 문제 개수 선택</h2>
            <span className="ml-1">📝</span>
          </div>
          <ProblemCountSelector count={problemCount} onCountChange={setProblemCount} />
        </section>

        {/* 오류 메시지 */}
        {error && (
          <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 text-red-600 text-center font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* STEP 3↔버튼 사이 빤히 — 오른쪽 */}
        <div className="flex justify-end">
          <div className="flex items-center gap-2 translate-x-8">
            <p className="text-orange-400 text-sm font-bold italic">빤히...</p>
            <BbanniCircle size="w-28 h-28" rotate="rotate-12" />
          </div>
        </div>

        {/* 문제 생성 버튼 + 빤히 옆에서 응원 */}
        <div className="flex items-center justify-center gap-4 py-2">
          <BbanniCircle size="w-28 h-28" rotate="-rotate-12" />
          <button
            onClick={handleGenerate}
            disabled={!canGenerate || isLoading}
            className={`
              px-14 py-5 rounded-full text-xl font-bold shadow-lg transition-all duration-300
              ${canGenerate && !isLoading
                ? 'bg-gradient-to-r from-orange-400 to-green-400 hover:from-orange-500 hover:to-green-500 text-white hover:scale-105 hover:shadow-2xl active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-3">
                <span className="text-2xl animate-bounce inline-block">🦊</span>
                <span>문제 만드는 중...</span>
                <span className="text-2xl animate-bounce inline-block" style={{ animationDelay: '0.3s' }}>🍀</span>
              </span>
            ) : (
              <span className="flex items-center gap-3">
                <span className="text-2xl">🦊</span>
                <span>문제 생성하기!</span>
                <span className="text-2xl">🍀</span>
              </span>
            )}
          </button>
          <BbanniCircle size="w-28 h-28" rotate="rotate-12" />
        </div>

        {/* 로딩 상태 */}
        {isLoading && (
          <div className="text-center py-8 relative">
            <div className="absolute left-0 top-0">
              <BbanniCircle size="w-20 h-20" rotate="-rotate-6" />
            </div>
            <div className="absolute right-0 top-0">
              <BbanniCircle size="w-20 h-20" rotate="rotate-6" />
            </div>
            <div className="text-6xl mb-4 animate-float inline-block">🦊</div>
            <p className="text-orange-600 font-bold text-lg">AI가 열심히 문제를 만들고 있어요!</p>
            <p className="text-gray-400 text-sm mt-2">잠깐만 기다려주세요... (30초~1분 소요)</p>
            <div className="flex justify-center gap-2 mt-3">
              <Clover className="w-6 h-6 animate-clover-spin" style={{ animationDelay: '0s' } as React.CSSProperties} />
              <Clover className="w-6 h-6 animate-clover-spin" style={{ animationDelay: '0.5s' } as React.CSSProperties} />
              <Clover className="w-6 h-6 animate-clover-spin" style={{ animationDelay: '1s' } as React.CSSProperties} />
            </div>
          </div>
        )}
      </div>

      {/* 결과 섹션 */}
      {result && (
        <div id="result-section" className="max-w-3xl mx-auto px-4 pb-12">
          <ResultDisplay result={result} />
        </div>
      )}

      {/* 푸터 */}
      <footer className="bg-gradient-to-r from-orange-400 to-green-400 py-4 px-6 text-center text-white text-sm mt-8 no-print relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2">
          <BbanniCircle size="w-24 h-24" rotate="-rotate-6" />
        </div>
        <p className="font-bold">🦊 채민이의 오답노트 🍀</p>
        <p className="text-xs mt-1 text-orange-100">Powered by OpenAI GPT-4o</p>
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <BbanniCircle size="w-24 h-24" rotate="rotate-6" />
        </div>
      </footer>
    </main>
  );
}
