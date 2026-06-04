interface FoxProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function Fox({ className = '', style }: FoxProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="여우"
    >
      {/* 꼬리 */}
      <ellipse cx="95" cy="88" rx="18" ry="12" fill="#FB923C" transform="rotate(30 95 88)" />
      <ellipse cx="98" cy="82" rx="8" ry="5" fill="#FED7AA" transform="rotate(30 98 82)" />
      {/* 몸통 */}
      <ellipse cx="58" cy="82" rx="28" ry="24" fill="#F97316" />
      {/* 배 */}
      <ellipse cx="58" cy="86" rx="16" ry="14" fill="#FED7AA" />
      {/* 왼쪽 귀 */}
      <polygon points="36,30 28,8 50,24" fill="#F97316" />
      <polygon points="38,28 32,14 48,24" fill="#FCA5A5" />
      {/* 오른쪽 귀 */}
      <polygon points="80,30 92,8 70,24" fill="#F97316" />
      <polygon points="78,28 88,14 72,24" fill="#FCA5A5" />
      {/* 머리 */}
      <ellipse cx="58" cy="42" rx="26" ry="22" fill="#F97316" />
      {/* 코/주둥이 */}
      <ellipse cx="58" cy="54" rx="12" ry="8" fill="#FED7AA" />
      {/* 왼쪽 눈 */}
      <ellipse cx="48" cy="40" rx="5" ry="5.5" fill="#1e293b" />
      <circle cx="50" cy="38" r="1.5" fill="white" />
      {/* 오른쪽 눈 */}
      <ellipse cx="68" cy="40" rx="5" ry="5.5" fill="#1e293b" />
      <circle cx="70" cy="38" r="1.5" fill="white" />
      {/* 코 */}
      <ellipse cx="58" cy="52" rx="3.5" ry="2.5" fill="#1e293b" />
      {/* 입 */}
      <path d="M54,56 Q58,60 62,56" stroke="#1e293b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* 볼 */}
      <ellipse cx="40" cy="48" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.7" />
      <ellipse cx="76" cy="48" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.7" />
      {/* 앞발 */}
      <ellipse cx="44" cy="104" rx="8" ry="5" fill="#F97316" />
      <ellipse cx="72" cy="104" rx="8" ry="5" fill="#F97316" />
      {/* 발가락 */}
      <circle cx="40" cy="107" r="2" fill="#EA580C" />
      <circle cx="44" cy="108" r="2" fill="#EA580C" />
      <circle cx="48" cy="107" r="2" fill="#EA580C" />
      <circle cx="68" cy="107" r="2" fill="#EA580C" />
      <circle cx="72" cy="108" r="2" fill="#EA580C" />
      <circle cx="76" cy="107" r="2" fill="#EA580C" />
    </svg>
  );
}
