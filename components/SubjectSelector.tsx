'use client';

const SUBJECTS = [
  { name: '국어', emoji: '📚', desc: '문학·문법' },
  { name: '영어', emoji: '🌎', desc: '독해·어법' },
  { name: '수학', emoji: '📐', desc: '대수·기하' },
  { name: '과학', emoji: '🔬', desc: '물리·화학·생물' },
  { name: '역사', emoji: '🏛️', desc: '한국사·세계사' },
];

interface SubjectSelectorProps {
  selected: string | null;
  onSelect: (subject: string) => void;
}

export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {SUBJECTS.map((subject) => (
        <button
          key={subject.name}
          onClick={() => onSelect(subject.name)}
          className={`
            px-5 py-4 rounded-2xl font-bold transition-all duration-200 min-w-[100px]
            flex flex-col items-center gap-1 shadow-md
            ${selected === subject.name
              ? 'bg-orange-400 text-white scale-110 shadow-xl ring-4 ring-orange-200'
              : 'bg-white text-gray-600 hover:bg-orange-50 border-2 border-orange-200 hover:scale-105 hover:border-orange-400'
            }
          `}
        >
          <span className="text-3xl">{subject.emoji}</span>
          <span className="text-base">{subject.name}</span>
          <span className={`text-xs ${selected === subject.name ? 'text-orange-100' : 'text-gray-400'}`}>
            {subject.desc}
          </span>
        </button>
      ))}
    </div>
  );
}
