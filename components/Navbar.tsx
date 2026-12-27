'use client';

import { PenTool, Search, History, Settings, Sun, Moon, Layers, Sparkles, Activity, Crown, Globe } from 'lucide-react';
import type { Tab } from '@/lib/types';
import { useLocale } from '@/lib/i18n';
import type { BillingState } from '@/lib/billing';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  billing?: BillingState;
  onOpenPricing?: () => void;
}

const tabs: { id: Tab; labelKey: string; icon: typeof PenTool }[] = [
  { id: 'humanizer', labelKey: 'navHumanizer', icon: Sparkles },
  { id: 'batch', labelKey: 'navBatch', icon: Layers },
  { id: 'detector', labelKey: 'navDetector', icon: Search },
  { id: 'dashboard', labelKey: 'navDashboard', icon: Activity },
  { id: 'history', labelKey: 'navHistory', icon: History },
  { id: 'settings', labelKey: 'navSettings', icon: Settings },
];

export default function Navbar({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
  billing,
  onOpenPricing,
}: NavbarProps) {
  const { locale, toggleLocale, t } = useLocale();
  const isPro = billing?.plan === 'pro';

  return (
    <nav className="sticky top-0 z-40 border-b border-dark-700/50 bg-dark-950/80 backdrop-blur-xl shadow-lg shadow-black/10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center shadow-lg shadow-accent-500/20 text-lg transition-transform duration-300 hover:scale-105">
              🎙️
            </div>
            <div className="truncate">
              <h1 className="text-lg md:text-xl font-bold text-white leading-tight">
                <span className="hero-gradient">HumanVoice</span><span className="text-white"> Studio</span>
                <span className="text-xs ml-1.5 px-1.5 py-0.5 rounded-full bg-accent-500/20 text-accent-400 align-middle font-medium">v1.0</span>
              </h1>
              <p className="text-xs text-dark-400 truncate">{t('brandSubtitle')}</p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-dark-800/50 rounded-xl p-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/25'
                      : 'text-dark-300 hover:text-white hover:bg-dark-700/50'
                  }`}>
                  <Icon className="w-4 h-4" />{t(tab.labelKey)}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-dark-800/60 hover:bg-dark-700/60 text-xs font-semibold text-dark-200 hover:text-white border border-dark-700/50 transition-all"
              title="Switch language / 切换语言"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-accent-400" />
              <span>{locale === 'en' ? '中文' : 'EN'}</span>
            </button>

            {onOpenPricing && (
              <button
                onClick={onOpenPricing}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isPro
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-gradient-to-r from-accent-500 to-indigo-500 hover:from-accent-400 hover:to-indigo-400 text-white shadow-md shadow-accent-500/20'
                }`}
              >
                <Crown className="w-3.5 h-3.5" />
                <span>{isPro ? t('navProBadge') : t('navUpgrade')}</span>
              </button>
            )}

            <button onClick={toggleTheme}
              className="p-2 rounded-xl bg-dark-800/50 hover:bg-dark-700/50 transition-all duration-200 hover:scale-105"
              aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-dark-600" />}
            </button>
          </div>
        </div>

        <div className="lg:hidden flex items-center gap-1 pb-3 overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id ? 'bg-accent-500 text-white' : 'text-dark-300 bg-dark-800/50'
                }`}>
                <Icon className="w-4 h-4" />{t(tab.labelKey)}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
