import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '채민이의 오답노트',
  description: '문제 사진을 올리면 AI가 비슷한 문제를 만들어드려요!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
