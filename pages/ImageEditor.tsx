
import React, { useState } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { editImage } from '../services/geminiService';
import { Sparkles, Loader2, Send, Download } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTheme();

  const handleEdit = async () => {
    if (!originalImage || !prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await editImage(originalImage, prompt);
      if (result) {
        setEditedImage(result);
      } else {
        setError(t('editor.error'));
      }
    } catch (err) {
      setError(t('editor.error'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = `mind-link-china-edit-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="p-4 pb-24 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-1 text-gray-900">{t('editor.title')} ✨</h2>
      <h3 className="text-lg text-gray-500 font-medium mb-4">智能图像魔法编辑器</h3>

      {!editedImage ? (
        <div className="space-y-4">
          <ImageUploader
            currentImage={originalImage}
            onImageSelected={setOriginalImage}
            onClear={() => { setOriginalImage(null); setError(null); }}
          />

          {originalImage && (
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-2">
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                {t('editor.promptLabel')} / 魔法指令
              </label>
              <div className="flex gap-2">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={t('editor.placeholder')}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none h-24 resize-none"
                />
              </div>
              <button
                onClick={handleEdit}
                disabled={loading || !prompt.trim()}
                className="w-full mt-4 bg-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-purple-700 transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
                <span>{loading ? t('editor.loading') : t('editor.button')}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4 animate-in zoom-in-95 duration-300">
          <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white">
            <img src={editedImage} alt="AI Edited" className="w-full h-auto" />
            <div className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1">
              <Sparkles size={10} /> AI MAGIC
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => { setEditedImage(null); setPrompt(''); }}
              className="bg-white text-gray-600 font-bold py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              Edit Again
            </button>
            <button
              onClick={downloadImage}
              className="bg-primary text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Download size={18} /> Save Photo
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-danger rounded-xl mt-4 border border-red-100 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
         <p className="text-xs text-indigo-700 leading-relaxed italic">
            "Use simple English or your language to describe changes. Gemini AI will reinterpret your vision."
         </p>
      </div>
    </div>
  );
};
