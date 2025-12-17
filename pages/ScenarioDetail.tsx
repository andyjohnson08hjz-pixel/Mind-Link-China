
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Volume2, Send, Loader2 } from 'lucide-react';
import { ScenarioItem } from '../types';
import { getScenarioTranslation } from '../services/geminiService';
import { useTheme } from '../context/ThemeContext';

// Basic structure without text, we will fill it using t()
const SCENARIO_KEYS = ['taxi', 'hotel', 'shopping', 'subway'];

export const ScenarioDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [customInput, setCustomInput] = useState('');
  const [translationResult, setTranslationResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { t, currentLanguage } = useTheme();
  
  // Construct the scenario object dynamically from translations
  let scenario: ScenarioItem | null = null;
  
  if (id && SCENARIO_KEYS.includes(id)) {
    const rawData = t(`scenarios.${id}`);
    if (rawData) {
        scenario = {
            id,
            title: rawData.title,
            cnTitle: id === 'taxi' ? '打车出行' : id === 'hotel' ? '酒店住宿' : id === 'shopping' ? '购物' : '地铁', // Simplified mapping for CN title
            icon: id === 'taxi' ? '🚕' : id === 'hotel' ? '🏨' : id === 'shopping' ? '🛍️' : '🚇',
            contextPrompt: `User is in ${id} scenario in China.`,
            phrases: rawData.phrases.map((text: string, index: number) => ({
                id: String(index),
                english: text, // This is actually the "Native" language text now
                chinese: "...", // Placeholder, in a real app we'd need the CH translation too. 
                // For this demo, we can't easily auto-translate static arrays without a massive dictionary.
                // However, we can display the user's native text and allow them to play audio if we had the Chinese.
                // CRITICAL FIX: The previous hardcoded version had pre-translated Chinese.
                // To keep this working for the prototype without a database:
                // We will only fully support the pre-defined English phrases functionality if language is English,
                // OR we accept that for JP/etc we might show English phrases OR we need the Chinese mapping.
                // Let's assume the user wants to see the PHRASES in their language.
                pinyin: ""
            }))
        };
    }
  }
  
  // Fallback for Chinese content (Hardcoded for prototype stability)
  // In a real app, this should be in the translation file or DB.
  const CHINESE_CONTENT: Record<string, any[]> = {
      taxi: [
          { c: '请带我去这个地址。', p: 'Qǐng dài wǒ qù zhège dìzhǐ.' },
          { c: '请在这里停车。', p: 'Qǐng zài zhèlǐ tíngchē.' },
          { c: '请问多少钱？', p: 'Qǐngwèn duōshǎo qián?' },
          { c: '我用微信或支付宝支付。', p: 'Wǒ yòng Wēixìn huò Zhīfùbǎo zhīfù.' }
      ],
      hotel: [
          { c: '我要办理入住。', p: 'Wǒ yào bànlǐ rùzhù.' },
          { c: 'WiFi密码是多少？', p: 'WiFi mìmǎ shì duōshǎo?' },
          { c: '我的房卡刷不开门。', p: 'Wǒ de fángkǎ shuā bù kāi mén.' },
          { c: '可以寄存行李吗？', p: 'Kěyǐ jìcún xínglǐ ma?' }
      ],
      shopping: [
          { c: '这个多少钱？', p: 'Zhège duōshǎo qián?' },
          { c: '便宜一点可以吗？', p: 'Piányí yīdiǎn kěyǐ ma?' },
          { c: '有大一点的吗？', p: 'Yǒu dà yīdiǎn de ma?' },
          { c: '我要了。', p: 'Wǒ yào le.' }
      ],
      subway: [
          { c: '哪里可以买票？', p: 'Nǎlǐ kěyǐ mǎi piào?' },
          { c: '这辆车去...吗？', p: 'Zhè liàng chē qù ... ma?' },
          { c: '去...走哪个出口？', p: 'Qù ... zǒu nǎge chūkǒu?' },
          { c: '请帮帮我。', p: 'Qǐng bāngbāng wǒ.' }
      ]
  };

  if (!scenario || !id) {
    return <div className="p-6">Scenario not found.</div>;
  }

  // Merge Chinese content back into the scenario phrases
  if (CHINESE_CONTENT[id]) {
      scenario.phrases = scenario.phrases.map((p, i) => ({
          ...p,
          chinese: CHINESE_CONTENT[id][i]?.c || "",
          pinyin: CHINESE_CONTENT[id][i]?.p || ""
      }));
  }

  const playAudio = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  const handleTranslate = async () => {
    if (!customInput.trim()) return;
    setLoading(true);
    setTranslationResult(null);
    try {
        const result = await getScenarioTranslation(customInput, scenario!.contextPrompt, currentLanguage?.label || 'English');
        setTranslationResult(result);
    } catch (e) {
        setTranslationResult("Error translating. Please try again.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-primary text-white p-6 rounded-b-3xl shadow-md transition-colors duration-300">
        <Link to="/" className="inline-flex items-center text-blue-100 hover:text-white mb-4">
            <ChevronLeft size={20} /> {t('scenario.back')}
        </Link>
        <div className="flex items-center gap-3">
            <span className="text-4xl">{scenario.icon}</span>
            <div>
                <h1 className="text-2xl font-bold">{scenario.title}</h1>
                <p className="text-blue-100 opacity-90">{scenario.cnTitle}</p>
            </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Custom Translator */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100">
            <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">{t('scenario.customTitle')}</h3>
            <div className="flex gap-2">
                <input 
                    type="text" 
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    placeholder={t('scenario.customPlaceholder')}
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                    onKeyDown={(e) => e.key === 'Enter' && handleTranslate()}
                />
                <button 
                    onClick={handleTranslate}
                    disabled={loading || !customInput}
                    className="bg-primary text-white p-3 rounded-xl disabled:opacity-50 hover:bg-blue-600 transition-colors"
                >
                    {loading ? <Loader2 className="animate-spin" size={20}/> : <Send size={20}/>}
                </button>
            </div>
            {translationResult && (
                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100 animate-in fade-in slide-in-from-top-2">
                    <div className="flex justify-between items-start">
                        <div className="whitespace-pre-line text-lg font-bold text-gray-900 leading-relaxed">
                            {translationResult}
                        </div>
                        <button 
                            onClick={() => playAudio(translationResult.split('\n')[0])} // Try to speak first line (Chinese)
                            className="p-2 bg-white text-primary rounded-full shadow-sm hover:bg-blue-100"
                        >
                            <Volume2 size={20} />
                        </button>
                    </div>
                </div>
            )}
        </div>

        {/* Quick Phrases */}
        <div>
            <h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">{t('scenario.phrasesTitle')}</h3>
            <div className="grid gap-3">
                {scenario.phrases.map((phrase) => (
                    <div key={phrase.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all">
                        <p className="text-gray-500 text-sm mb-1 font-medium">{phrase.english}</p>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xl font-bold text-gray-900">{phrase.chinese}</p>
                                <p className="text-sm text-gray-400 font-mono mt-1">{phrase.pinyin}</p>
                            </div>
                            <button 
                                onClick={() => playAudio(phrase.chinese)}
                                className="p-2 text-primary hover:bg-blue-50 rounded-full transition-colors"
                            >
                                <Volume2 size={24} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
