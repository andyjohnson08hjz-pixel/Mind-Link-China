
import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Map, Stethoscope, AlertCircle, Smartphone, Globe, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const FeatureCard: React.FC<{
  to: string;
  icon: React.ElementType;
  title: string;
  subTitle: string;
  desc: string;
  colorClass: string;
}> = ({ to, icon: Icon, title, subTitle, desc, colorClass }) => (
  <Link to={to} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md hover:border-blue-100 transition-all">
    <div className={`p-3 rounded-xl ${colorClass} text-white mb-3 shadow-sm`}>
      <Icon size={24} />
    </div>
    <h3 className="text-lg font-bold text-gray-900 leading-tight">{title}</h3>
    <h4 className="text-sm font-medium text-gray-500 mb-1">{subTitle}</h4>
    <p className="text-xs text-gray-400 leading-tight">{desc}</p>
  </Link>
);

const QuickAction: React.FC<{ to: string, icon: string, label: string, cnLabel: string }> = ({ to, icon, label, cnLabel }) => (
    <Link to={to} className="flex flex-col items-center p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:bg-blue-50 transition-colors w-full">
        <span className="text-2xl mb-1">{icon}</span>
        <span className="text-sm font-bold text-gray-800 text-center leading-tight">{label}</span>
        <span className="text-xs text-gray-400 scale-90">{cnLabel}</span>
    </Link>
);

export const Home: React.FC = () => {
  const { currentLanguage, clearLanguage, t } = useTheme();

  const taxiTitle = t('scenarios.taxi.title');
  const hotelTitle = t('scenarios.hotel.title');
  const shopTitle = t('scenarios.shopping.title');
  const metroTitle = t('scenarios.subway.title');

  return (
    <div className="p-6 pb-24 min-h-screen relative overflow-hidden">
        {/* Background decorative element */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[var(--color-primary)]/10 to-transparent -z-10" />

      {/* Localized Welcome Header */}
      <div className="pt-2 mb-4 text-center">
         <span 
            className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--color-primary)]/10"
            style={{ color: 'var(--color-primary)' }}
         >
            {t('home.welcomeChina')} • 欢迎来中国
         </span>
      </div>

      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
            {t('home.welcome')} <span className="text-primary">{t('app.name')}</span>
          </h1>
          <p className="text-gray-500 mt-1">{t('app.slogan')}</p>
          <p className="text-gray-400 text-xs mt-0.5">您在中国生活的贴心助手</p>
        </div>
        <button 
          onClick={clearLanguage}
          className="p-2.5 bg-white rounded-full shadow-sm border border-gray-200 text-gray-400 hover:text-primary hover:border-primary transition-all relative group"
        >
          <Globe size={20} />
          {currentLanguage && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-white">
              {currentLanguage.code}
            </span>
          )}
        </button>
      </header>

      {/* Quick Actions */}
      <section className="mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            {t('home.quickActions')} <span className="text-xs text-gray-400 font-normal">/ 场景翻译</span>
        </h2>
        <div className="grid grid-cols-4 gap-3">
            <QuickAction to="/scenario/taxi" icon="🚕" label={taxiTitle} cnLabel="打车" />
            <QuickAction to="/scenario/hotel" icon="🏨" label={hotelTitle} cnLabel="酒店" />
            <QuickAction to="/scenario/shopping" icon="🛍️" label={shopTitle} cnLabel="购物" />
            <QuickAction to="/scenario/subway" icon="🚇" label={metroTitle} cnLabel="地铁" />
        </div>
      </section>

      {/* Tools */}
      <h2 className="text-lg font-bold text-gray-800 mb-3">{t('home.tools')} <span className="text-xs text-gray-400 font-normal">/ 常用工具</span></h2>
      <div className="grid grid-cols-2 gap-3">
        <FeatureCard
          to="/menu"
          icon={Utensils}
          title={t('tools.menu.title')}
          subTitle={t('tools.menu.subtitle')}
          desc={t('tools.menu.desc')}
          colorClass="bg-secondary"
        />
        <FeatureCard
          to="/map"
          icon={Map}
          title={t('tools.map.title')}
          subTitle={t('tools.map.subtitle')}
          desc={t('tools.map.desc')}
          colorClass="bg-primary"
        />
        <div className="col-span-2">
          <FeatureCard
            to="/editor"
            icon={Sparkles}
            title={t('tools.editor.title')}
            subTitle={t('tools.editor.subtitle')}
            desc={t('tools.editor.desc')}
            colorClass="bg-purple-600"
          />
        </div>
        <FeatureCard
          to="/medical"
          icon={Stethoscope}
          title={t('tools.medical.title')}
          subTitle={t('tools.medical.subtitle')}
          desc={t('tools.medical.desc')}
          colorClass="bg-cyan-600"
        />
        <FeatureCard
          to="/emergency"
          icon={AlertCircle}
          title={t('tools.emergency.title')}
          subTitle={t('tools.emergency.subtitle')}
          desc={t('tools.emergency.desc')}
          colorClass="bg-danger"
        />
        <div className="col-span-2">
            <FeatureCard
            to="/culture"
            icon={Smartphone}
            title={t('tools.culture.title')}
            subTitle={t('tools.culture.subtitle')}
            desc={t('tools.culture.desc')}
            colorClass="bg-indigo-500"
            />
        </div>
      </div>

      <div className="mt-8 p-4 bg-white rounded-xl border border-blue-100 shadow-sm">
        <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
            💡 Pro Tip / 小贴士
        </h4>
        <p className="text-sm text-gray-600 leading-relaxed">
            {t('app.tip')}
            <br/>
            <span className="text-xs text-gray-400 mt-1 block font-medium">绝大多数地方首选微信或支付宝支付，请确保您的账户已设置好！</span>
        </p>
      </div>
    </div>
  );
};
