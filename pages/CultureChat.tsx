
import React, { useState } from 'react';
import { getCultureAdvice, translateScreen } from '../services/geminiService';
import { ImageUploader } from '../components/ImageUploader';
import { MessageCircle, Send, Loader2, Zap, BookOpen, GraduationCap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const CultureChat: React.FC = () => {
    const [input, setInput] = useState('');
    const [image, setImage] = useState<string | null>(null);
    const [mode, setMode] = useState<'QUICK' | 'READ' | 'LEARN'>('QUICK');
    const [response, setResponse] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const { t, currentLanguage } = useTheme();

    const handleSend = async () => {
        if(!input.trim() && !image) return;
        setLoading(true);
        setResponse(null);
        try {
            let res;
            if (image) {
                // Use screen translation if image is present
                res = await translateScreen(image, mode, currentLanguage?.label || 'English');
            } else {
                // Use culture advice for text only
                res = await getCultureAdvice(input, currentLanguage?.label || 'English');
            }
            setResponse(res);
        } catch(e) {
            setResponse("Something went wrong. Please try again. / 出错了，请重试。");
        } finally {
            setLoading(false);
        }
    }

    const clearAll = () => {
        setImage(null);
        setResponse(null);
        setInput('');
    };

    return (
        <div className="p-4 pb-24 min-h-screen bg-gray-50">
            <h2 className="text-2xl font-bold mb-1 text-primary">{t('culture.title')} 📱</h2>
            <h3 className="text-lg text-gray-400 font-medium mb-4">Screen & App Translator</h3>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-6 space-y-4">
                
                {/* Image Uploader */}
                <div>
                    <ImageUploader 
                        currentImage={image}
                        onImageSelected={(img) => { setImage(img); setResponse(null); }}
                        onClear={clearAll}
                    />
                </div>

                {/* Mode Selector - Only visible if image is present */}
                {image && (
                    <div className="animate-in slide-in-from-top-2 fade-in">
                        <label className="block text-sm font-medium text-gray-700 mb-2">{t('culture.modes.label')}:</label>
                        <div className="grid grid-cols-3 gap-2">
                            <button 
                                onClick={() => setMode('QUICK')}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${mode === 'QUICK' ? 'bg-primary text-white border-primary shadow-sm' : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'}`}
                            >
                                <Zap size={20} />
                                <span className="text-xs font-bold text-center">{t('culture.modes.quick')}</span>
                            </button>
                            <button 
                                onClick={() => setMode('READ')}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${mode === 'READ' ? 'bg-primary text-white border-primary shadow-sm' : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'}`}
                            >
                                <BookOpen size={20} />
                                <span className="text-xs font-bold text-center">{t('culture.modes.read')}</span>
                            </button>
                            <button 
                                onClick={() => setMode('LEARN')}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${mode === 'LEARN' ? 'bg-primary text-white border-primary shadow-sm' : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'}`}
                            >
                                <GraduationCap size={20} />
                                <span className="text-xs font-bold text-center">{t('culture.modes.learn')}</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* Text Input - Disabled if image is present to focus on one task */}
                {!image && (
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-2">{t('culture.title')} / Ask Question:</label>
                        <textarea 
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none h-24 resize-none placeholder:text-xs"
                            placeholder={t('culture.placeholder')}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        ></textarea>
                    </div>
                )}

                <button 
                    onClick={handleSend}
                    disabled={loading || (!input && !image)}
                    className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 flex justify-center items-center gap-2 shadow-sm"
                >
                    {loading ? <Loader2 className="animate-spin" size={20}/> : <><Send size={20}/> <span>{t('culture.button')}</span></>}
                </button>
            </div>

            {response && (
                <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl text-gray-800 leading-relaxed shadow-sm">
                    <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                        <MessageCircle size={18}/> {t('culture.answer')} / {mode === 'QUICK' ? 'Translation' : 'Guide'}:
                    </h3>
                    <div className="whitespace-pre-wrap text-sm md:text-base font-medium">
                        {response}
                    </div>
                </div>
            )}
        </div>
    )
}
