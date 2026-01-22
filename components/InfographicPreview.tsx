
import React from 'react';
import { InfographicContent, InfographicData } from '../types';

interface Props {
  content: InfographicContent;
  imageUrl: string;
  data: InfographicData;
}

export const InfographicPreview: React.FC<Props> = ({ content, imageUrl, data }) => {
  return (
    <div id="infographic-container" className="max-w-2xl mx-auto bg-white border-4 border-white shadow-2xl rounded-3xl overflow-hidden relative sticker-effect">
      {/* Pastel Background Header */}
      <div className="bg-gradient-to-r from-blue-100 to-pink-100 p-8 text-center border-b-4 border-dashed border-white">
        <h1 className="text-4xl font-black text-blue-600 mb-2 drop-shadow-sm">{content.title}</h1>
        <p className="text-xl text-pink-500 font-bold">{content.subtitle}</p>
        <div className="mt-4 inline-block bg-white/80 px-4 py-1 rounded-full text-sm text-gray-500 border border-white">
          สำหรับชั้นประถมศึกษาปีที่ {data.grade}
        </div>
      </div>

      <div className="p-8 space-y-8 bg-dotted bg-white">
        {/* Main Character Section */}
        <div className="flex justify-center -mt-16 mb-4">
          <div className="bg-white p-3 rounded-full shadow-lg border-4 border-pink-100">
             <img 
               src={imageUrl} 
               alt="Math Chibi" 
               className="w-48 h-48 object-contain rounded-full bg-slate-50"
             />
          </div>
        </div>

        {/* Content Points */}
        <div className="grid grid-cols-1 gap-4">
          {content.points.map((point, idx) => (
            <div 
              key={idx} 
              className={`p-5 rounded-2xl border-l-8 transition-transform hover:scale-102 ${
                idx % 2 === 0 
                  ? 'bg-blue-50 border-blue-400' 
                  : 'bg-pink-50 border-pink-400'
              }`}
            >
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span className="bg-white w-6 h-6 rounded-full flex items-center justify-center text-xs shadow-sm">
                  {idx + 1}
                </span>
                {point.label}
              </h3>
              <p className="text-gray-600 mt-1 leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>

        {/* Summary Box */}
        <div className="bg-yellow-50 p-6 rounded-3xl border-4 border-yellow-200 border-dotted">
           <div className="flex items-start gap-3">
             <span className="text-3xl">✨</span>
             <div>
                <h4 className="font-bold text-yellow-700 mb-1">จำง่ายๆ:</h4>
                <p className="text-gray-700 italic">{content.summary}</p>
             </div>
           </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-8 py-4 flex justify-between items-center border-t border-gray-100">
        <div className="text-xs text-gray-400 uppercase tracking-widest">Math Chibi Infographic Maker</div>
        <div className="text-right">
          <p className="text-xs text-gray-400">จัดทำโดย</p>
          <p className="text-md font-bold text-blue-600">{data.author}</p>
        </div>
      </div>
      
      {/* Decorative Stickers */}
      <div className="absolute top-4 right-4 text-3xl opacity-50 rotate-12">🖍️</div>
      <div className="absolute bottom-16 left-4 text-3xl opacity-50 -rotate-12">🧮</div>
    </div>
  );
};
