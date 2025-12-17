
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Utensils, Map, Stethoscope, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const BottomNav: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;
  const { t } = useTheme();

  const navItems = [
    { path: '/', icon: Home, label: t('nav.home'), cnLabel: '首页' },
    { path: '/menu', icon: Utensils, label: t('nav.food'), cnLabel: '美食' },
    { path: '/map', icon: Map, label: t('nav.travel'), cnLabel: '出行' },
    { path: '/medical', icon: Stethoscope, label: t('nav.health'), cnLabel: '医疗' },
    { path: '/emergency', icon: AlertCircle, label: t('nav.help'), cnLabel: '帮助' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe pt-2 px-2 z-50 shadow-lg">
      <div className="flex justify-around items-center max-w-md mx-auto h-14">
        {navItems.map((item) => {
          const isActive = path === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-14 ${
                isActive ? 'text-primary' : 'text-gray-400'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <div className="flex flex-col items-center leading-none mt-1">
                <span className="text-[10px] font-medium truncate w-full text-center">{item.label}</span>
                <span className="text-[8px] scale-90">{item.cnLabel}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
