
import React, { useState } from 'react';
import { EmergencyCard } from '../types';
import { useTheme } from '../context/ThemeContext';

const PRESET_CARDS: EmergencyCard[] = [
  {
    id: 'pay-wechat',
    title: 'I use WeChat Pay',
    chineseText: '我用微信支付',
    pinyin: 'Wǒ yòng Wēi Xìn zhī fù',
    icon: '💚'
  },
  {
    id: 'pay-alipay',
    title: 'I use Alipay',
    chineseText: '我用支付宝',
    pinyin: 'Wǒ yòng Zhī Fù Bǎo',
    icon: '💙'
  },
  {
    id: 'add-wechat',
    title: 'Add my WeChat',
    chineseText: '加个微信吧',
    pinyin: 'Jiā gè Wēi Xìn ba',
    icon: '📱'
  },
  {
    id: '1',
    title: 'Take me to Hospital',
    chineseText: '请带我去最近的医院',
    pinyin: 'Qǐng dài wǒ qù zuì jìn de yī yuàn',
    icon: '🏥'
  },
  {
    id: '2',
    title: 'I have a peanut allergy',
    chineseText: '我对花生过敏',
    pinyin: 'Wǒ duì huā shēng guò mǐn',
    icon: '🥜'
  },
  {
    id: '3',
    title: 'I don\'t eat spicy food',
    chineseText: '我不吃辣',
    pinyin: 'Wǒ bù chī là',
    icon: '🌶️'
  },
  {
    id: '4',
    title: 'I am lost',
    chineseText: '我迷路了',
    pinyin: 'Wǒ mí lù le',
    icon: '🗺️'
  },
    {
    id: '5',
    title: 'Police',
    chineseText: '请帮我报警',
    pinyin: 'Qing bang wo bao jing',
    icon: '👮'
  }
];

export const EmergencyCards: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { t } = useTheme();

  return (
    <div className="p-4 pb-24 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-1 text-gray-900">{t('emergency.title')} 🆘</h2>
      <h3 className="text-lg text-gray-500 font-medium mb-4">急救与交流卡片</h3>
      <p className="text-gray-600 mb-6 text-sm">{t('emergency.instruction')}<br/><span className="text-xs text-gray-400">向当地人展示这些卡片以寻求帮助</span></p>

      <div className="space-y-4">
        {PRESET_CARDS.map((card) => {
            const isExpanded = expandedId === card.id;
            // NOTE: The card titles themselves are hardcoded in this prototype. 
            // In a full production app, they would also be localized via t(`cards.${card.id}`).
            return (
                <div 
                    key={card.id} 
                    onClick={() => setExpandedId(isExpanded ? null : card.id)}
                    className={`bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 cursor-pointer ${isExpanded ? 'ring-2 ring-danger' : 'hover:border-danger'}`}
                >
                    <div className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-3xl">{card.icon}</span>
                            <div>
                                <span className="font-bold text-lg text-gray-800 block">{card.title}</span>
                                <span className="text-xs text-gray-400">{card.chineseText.substring(0, 10)}...</span>
                            </div>
                        </div>
                    </div>
                    
                    {isExpanded && (
                        <div className="p-6 bg-red-50 border-t border-red-100 text-center animate-in slide-in-from-top-2 duration-200">
                            <p className="text-3xl font-black text-gray-900 mb-4 leading-tight">{card.chineseText}</p>
                            <p className="text-lg text-gray-500 font-mono mb-4">{card.pinyin}</p>
                            <p className="text-xs text-danger uppercase font-bold tracking-wide">Show this / 请展示此卡片</p>
                        </div>
                    )}
                </div>
            );
        })}
      </div>
      
      <div className="mt-8 text-center text-gray-400 text-xs">
        <p>{t('emergency.numbers')} / 紧急电话</p>
        <p className="font-mono mt-1">Police 110 • Ambulance 120 • Fire 119</p>
      </div>
    </div>
  );
};
