export enum ToolType {
  MENU = 'MENU',
  MEDICAL = 'MEDICAL',
  MAP = 'MAP',
  CULTURE = 'CULTURE',
  EMERGENCY = 'EMERGENCY'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // base64
  timestamp: number;
}

export interface MenuItem {
  chineseName: string;
  englishName: string;
  description: string;
  spiciness: number; // 1-5
  price?: string;
}

export interface EmergencyCard {
  id: string;
  title: string;
  chineseText: string;
  pinyin: string;
  icon: string;
}

export interface QuickPhrase {
  id: string;
  english: string;
  chinese: string;
  pinyin: string;
}

export interface ScenarioItem {
  id: string;
  title: string;
  cnTitle: string;
  icon: string;
  contextPrompt: string;
  phrases: QuickPhrase[];
}

export interface LanguageConfig {
  code: string; // e.g., 'US', 'CN'
  label: string; // e.g., 'English'
  nativeLabel: string; // e.g., 'Español'
  theme: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    secondaryLight: string;
  };
}