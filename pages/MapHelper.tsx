
import React, { useState } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { analyzeMapOrSign } from '../services/geminiService';
import { Loader2, Navigation, Send } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const MapHelper: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { t, currentLanguage } = useTheme();

  const handleAnalysis = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const response = await analyzeMapOrSign(image, prompt, currentLanguage?.label || 'English');
      setResult(response);
    } catch (e) {
      setResult("Error processing the image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 pb-24 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-1 text-gray-900">{t('map.title')} 🗺️</h2>
      <h3 className="text-lg text-gray-500 font-medium mb-4">问路与地图向导</h3>
      <p className="text-gray-600 mb-6 text-sm">{t('map.instruction')}<br/><span className="text-xs text-gray-400">上传地图截图或路牌照片</span></p>

      <ImageUploader
        currentImage={image}
        onImageSelected={setImage}
        onClear={() => { setImage(null); setResult(null); }}
      />

      {image && (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Question / 问题:</label>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t('map.placeholder')}
                    className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-xs"
                />
                <button 
                    onClick={handleAnalysis}
                    disabled={loading}
                    className="bg-primary text-white p-3 rounded-xl disabled:opacity-50 flex items-center justify-center min-w-[3rem] hover:bg-blue-700 transition-colors"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                </button>
            </div>
        </div>
      )}

      {result && (
        <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 mt-6">
          <div className="flex items-center gap-2 mb-3 text-primary">
            <Navigation size={20} />
            <h3 className="font-bold">{t('map.resultHeader')} / 指南</h3>
          </div>
          <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
            {result}
          </div>
        </div>
      )}
    </div>
  );
};
