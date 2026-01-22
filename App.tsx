
import React, { useState } from 'react';
import { InfographicData, GenerationResult } from './types';
import { generateInfographicContent, generateInfographicImage } from './services/geminiService';
import { LoadingScreen } from './components/LoadingScreen';
import { InfographicPreview } from './components/InfographicPreview';
import { Sparkles, GraduationCap, User, BookOpen, Download, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [formData, setFormData] = useState<InfographicData>({
    topic: '',
    grade: '3',
    author: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.topic || !formData.author) return;

    setLoading(true);
    setError(null);
    try {
      const [content, imageUrl] = await Promise.all([
        generateInfographicContent(formData),
        generateInfographicImage(formData.topic)
      ]);
      setResult({ content, imageUrl });
    } catch (err) {
      console.error(err);
      setError('อุ๊ปส์! เกิดข้อผิดพลาดบางอย่าง ลองใหม่อีกครั้งนะจ๊ะ');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f0f9ff] py-12 px-4 sm:px-6 lg:px-8 font-mali">
      {/* Header */}
      <div className="max-w-md mx-auto text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-lg mb-4 sticker-effect">
          <span className="text-4xl">🎒</span>
        </div>
        <h1 className="text-4xl font-black text-blue-600 mb-2 font-mali">
          Math Chibi <span className="text-pink-500">Maker</span>
        </h1>
        <p className="text-gray-500 text-lg">สร้างสื่อการสอนสุดน่ารักในไม่กี่วินาที!</p>
      </div>

      {!result && !loading && (
        <div className="max-w-lg mx-auto bg-white rounded-3xl shadow-xl p-8 border-4 border-white transition-all transform hover:shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 text-lg font-bold mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-500" />
                เรื่อง / หัวข้อคณิตศาสตร์
              </label>
              <input
                type="text"
                required
                className="w-full px-5 py-3 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:border-blue-300 focus:outline-none transition-colors text-lg"
                placeholder="เช่น การบวกเลข 3 หลัก, เศษส่วน..."
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-gray-700 text-lg font-bold mb-2 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-pink-500" />
                ชั้นประถมศึกษาปีที่
              </label>
              <select
                className="w-full px-5 py-3 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:border-pink-300 focus:outline-none transition-colors text-lg"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    ประถมศึกษาปีที่ {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 text-lg font-bold mb-2 flex items-center gap-2">
                <User className="w-5 h-5 text-yellow-500" />
                ชื่อผู้จัดทำ
              </label>
              <input
                type="text"
                required
                className="w-full px-5 py-3 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:border-yellow-300 focus:outline-none transition-colors text-lg"
                placeholder="ชื่อของคุณ..."
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-xl border border-red-100 text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3 text-xl"
            >
              <Sparkles className="w-6 h-6" />
              สร้างอินโฟกราฟิกเลย!
            </button>
          </form>
        </div>
      )}

      {loading && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          <LoadingScreen />
        </div>
      )}

      {result && (
        <div className="space-y-8 animate-in fade-in zoom-in duration-500">
          <InfographicPreview 
            content={result.content} 
            imageUrl={result.imageUrl} 
            data={formData} 
          />
          
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 text-lg"
            >
              <Download className="w-5 h-5" />
              พิมพ์เป็น PDF
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-white hover:bg-gray-50 text-gray-600 font-bold py-4 px-8 rounded-2xl shadow-lg border-2 border-gray-100 transition-all flex items-center justify-center gap-2 text-lg"
            >
              <RotateCcw className="w-5 h-5" />
              สร้างใหม่
            </button>
          </div>
        </div>
      )}

      {/* Decorative Background Elements */}
      <div className="fixed top-20 left-10 text-6xl opacity-10 pointer-events-none select-none">✏️</div>
      <div className="fixed bottom-20 right-10 text-6xl opacity-10 pointer-events-none select-none rotate-12">📔</div>
      <div className="fixed top-1/2 left-4 text-4xl opacity-10 pointer-events-none select-none -rotate-12">🔢</div>
    </div>
  );
};

export default App;
