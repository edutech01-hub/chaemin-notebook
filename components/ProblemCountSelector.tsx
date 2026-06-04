'use client';

const COUNT_OPTIONS = [
  { value: 5, label: '5문제', emoji: '🐻' },
  { value: 10, label: '10문제', emoji: '🦊' },
  { value: 15, label: '15문제', emoji: '🐰' },
  { value: 20, label: '20문제', emoji: '🐶' },
];

interface ProblemCountSelectorProps {
  count: number;
  onCountChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onCountChange }: ProblemCountSelectorProps) {
  return (
    <div>
      <div className="flex flex-wrap gap-4 justify-center">
        {COUNT_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => onCountChange(option.value)}
            className={`
              w-24 h-24 rounded-2xl font-bold transition-all duration-200 shadow-md
              flex flex-col items-center justify-center gap-1
              ${count === option.value
                ? 'bg-orange-400 text-white scale-110 shadow-xl ring-4 ring-orange-200'
                : 'bg-white text-gray-600 hover:bg-orange-50 border-2 border-orange-200 hover:scale-105 hover:border-orange-400'
              }
            `}
          >
            <span className="text-2xl">{option.emoji}</span>
            <span className="text-2xl font-bold">{option.value}</span>
            <span className="text-xs font-normal">문제</span>
          </button>
        ))}
      </div>
      <p className="text-center text-orange-500 text-sm mt-4">
        * 빈칸 채우기 문제는 항상 10개가 추가로 생성됩니다
      </p>
    </div>
  );
}
