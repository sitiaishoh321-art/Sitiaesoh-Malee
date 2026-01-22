
import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="relative mb-8">
        <div className="w-24 h-24 border-8 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">📐</div>
      </div>
      <h2 className="text-2xl font-bold text-pink-600 mb-2">กำลังเสกความรู้...</h2>
      <p className="text-gray-600">รอแป๊บนึงนะจ๊ะ พี่ชิบิกำลังวาดภาพและสรุปบทเรียนให้หนูๆ อยู่!</p>
    </div>
  );
};
