'use client';

import { useRef, useState } from 'react';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imagePreview: string | null;
}

export default function ImageUploader({ onImageUpload, imagePreview }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          border-4 border-dashed rounded-3xl p-8 text-center cursor-pointer
          transition-all duration-200 min-h-[200px] flex items-center justify-center
          ${isDragging
            ? 'border-orange-500 bg-orange-50 scale-[1.01]'
            : 'border-orange-300 hover:border-orange-400 hover:bg-orange-50'
          }
        `}
      >
        {imagePreview ? (
          <div className="space-y-3 w-full">
            <img
              src={imagePreview}
              alt="업로드된 문제"
              className="max-h-72 mx-auto rounded-2xl shadow-lg object-contain"
            />
            <p className="text-orange-600 font-medium text-sm">
              🔄 클릭하여 다른 이미지로 변경
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-6xl animate-float inline-block">🦊</div>
            <div className="text-5xl">📸</div>
            <p className="text-orange-700 font-bold text-lg">
              문제 사진을 여기에 드래그하거나 클릭하세요!
            </p>
            <p className="text-orange-400 text-sm">JPG, PNG, WEBP, HEIC 지원</p>
            <div className="mt-3">
              <span className="inline-block bg-orange-400 text-white px-4 py-2 rounded-full font-bold text-sm shadow">
                📁 파일 선택하기
              </span>
            </div>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
