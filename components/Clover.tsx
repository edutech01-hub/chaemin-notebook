interface CloverProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function Clover({ className = '', style }: CloverProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="네잎클로버"
    >
      {/* 줄기 */}
      <path d="M40 55 Q38 65 35 72" stroke="#16A34A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* 위쪽 잎 */}
      <ellipse cx="40" cy="28" rx="10" ry="13" fill="#22C55E" transform="rotate(0 40 28)" />
      <ellipse cx="40" cy="29" rx="5" ry="9" fill="#4ADE80" opacity="0.6" />
      {/* 아래쪽 잎 */}
      <ellipse cx="40" cy="52" rx="10" ry="13" fill="#22C55E" transform="rotate(180 40 52)" />
      <ellipse cx="40" cy="51" rx="5" ry="9" fill="#4ADE80" opacity="0.6" />
      {/* 왼쪽 잎 */}
      <ellipse cx="27" cy="40" rx="13" ry="10" fill="#22C55E" transform="rotate(90 27 40)" />
      <ellipse cx="28" cy="40" rx="9" ry="5" fill="#4ADE80" opacity="0.6" transform="rotate(90 28 40)" />
      {/* 오른쪽 잎 */}
      <ellipse cx="53" cy="40" rx="13" ry="10" fill="#22C55E" transform="rotate(270 53 40)" />
      <ellipse cx="52" cy="40" rx="9" ry="5" fill="#4ADE80" opacity="0.6" transform="rotate(270 52 40)" />
      {/* 중심 */}
      <circle cx="40" cy="40" r="5" fill="#16A34A" />
      <circle cx="40" cy="40" r="2.5" fill="#4ADE80" />
    </svg>
  );
}
