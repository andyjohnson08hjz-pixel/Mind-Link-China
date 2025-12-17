
import React, { useState } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { analyzeMenu } from '../services/geminiService';
import { MenuItem } from '../types';
import { Flame, Loader2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const MenuScanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { t, currentLanguage } = useTheme();

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const jsonString = await analyzeMenu(image, currentLanguage?.label || 'English');
      const cleanJson = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
      const items = JSON.parse(cleanJson);
      setMenuItems(items);
    } catch (err) {
      setError(t('menu.error'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 pb-24 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-1 text-gray-900">{t('menu.title')} 🍜</h2>
      <h3 className="text-lg text-gray-500 font-medium mb-4">菜单翻译助手</h3>
      <p className="text-gray-600 mb-6 text-sm">{t('tools.menu.desc')}<br/><span className="text-xs text-gray-400">拍照翻译中文菜单</span></p>

      <ImageUploader
        currentImage={image}
        onImageSelected={setImage}
        onClear={() => { setImage(null); setMenuItems([]); }}
      />

      {image && menuItems.length === 0 && !loading && (
        <button
          onClick={handleAnalyze}
          className="w-full bg-primary text-white font-bold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors shadow-md flex flex-col items-center"
        >
          <span>{t('menu.analyze')}</span>
          <span className="text-xs font-normal opacity-90">分析菜单</span>
        </button>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-500">
          <Loader2 className="animate-spin mb-2 text-primary" size={32} />
          <p>{t('menu.loading')}</p>
          <p className="text-xs">正在读取菜单...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-danger rounded-xl mt-4 border border-red-100">
          {error}
        </div>
      )}

      <div className="mt-6 space-y-4">
        {menuItems.map((item, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-lg text-gray-900">{item.englishName}</h3>
              <span className="font-mono text-sm font-bold text-gray-500">{item.price !== 'N/A' ? item.price : ''}</span>
            </div>
            <p className="text-primary font-medium text-md mt-1 mb-2">{item.chineseName}</p>
            <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-400 uppercase font-bold">{t('menu.spiciness')} / 辣度:</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Flame
                    key={i}
                    size={14}
                    className={i < item.spiciness ? "fill-secondary text-secondary" : "text-gray-200"}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
