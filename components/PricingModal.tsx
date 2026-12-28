'use client';

import { X, Check, Sparkles, Zap, Crown } from 'lucide-react';
import { useLocale } from '@/lib/i18n';
import {
  BillingState,
  PlanTier,
  activatePlan,
  getCheckoutUrls,
  FREE_DAILY_WORD_LIMIT,
} from '@/lib/billing';

interface PricingModalProps {
  open: boolean;
  onClose: () => void;
  billing: BillingState;
  onBillingChange: (next: BillingState) => void;
  showToast: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

export default function PricingModal({
  open,
  onClose,
  billing,
  onBillingChange,
  showToast,
}: PricingModalProps) {
  const { t, locale } = useLocale();
  if (!open) return null;

  const { proUrl, creditsUrl } = getCheckoutUrls();
  const isDemoMode = !proUrl && !creditsUrl;

  const handleSelect = (plan: PlanTier) => {
    if (plan === 'pro' && proUrl) {
      window.open(proUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (plan === 'credits' && creditsUrl) {
      window.open(creditsUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const next = activatePlan(plan);
    onBillingChange(next);
    showToast(
      'success',
      plan === 'pro'
        ? locale === 'zh'
          ? '已演示解锁 Pro Studio（无限字数）！'
          : 'Pro Studio unlocked (Unlimited words)!'
        : plan === 'credits'
          ? locale === 'zh'
            ? '已演示充值 100,000 创作者字数包！'
            : '+100,000 Creator Credits added!'
          : locale === 'zh'
            ? '已重置为免费体验版。'
            : 'Reset to Starter Free tier.'
    );
    if (plan !== 'free') onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-dark-700 bg-slate-950 text-white p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-800 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-500/15 text-accent-400 text-xs font-medium mb-3">
            <Crown className="w-3.5 h-3.5" /> HumanVoice Studio Plans
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">{t('pricingTitle')}</h2>
          <p className="text-dark-400 text-sm mt-2 max-w-xl mx-auto">{t('pricingSubtitle')}</p>
        </div>

        {isDemoMode && (
          <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 text-center">
            {t('pricingDemoBanner')}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          {/* Free Tier */}
          <div className="glass-card rounded-2xl p-5 flex flex-col justify-between border border-dark-700/50">
            <div>
              <h3 className="text-base font-bold text-white">{t('planFreeName')}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">{t('planFreePrice')}</span>
                <span className="text-xs text-dark-400">{t('planFreePeriod')}</span>
              </div>
              <p className="text-xs text-dark-400 mt-2">{t('planFreeDesc')}</p>
              <ul className="mt-4 space-y-2 text-xs text-dark-200">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> {FREE_DAILY_WORD_LIMIT.toLocaleString()} {locale === 'zh' ? '字 / 天' : 'words / day'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> {locale === 'zh' ? '零 Key 本地引擎' : 'Zero-key local engine'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> {locale === 'zh' ? '短视频口播模式' : 'Video Script mode'}</li>
              </ul>
            </div>
            <button
              type="button"
              disabled={billing.plan === 'free' && billing.creditsRemaining === 0}
              onClick={() => handleSelect('free')}
              className="mt-6 w-full py-2.5 rounded-xl text-xs font-semibold border border-dark-700 text-dark-300 hover:text-white hover:bg-dark-800 disabled:opacity-50 transition-colors"
            >
              {billing.plan === 'free' && billing.creditsRemaining === 0 ? t('planCurrent') : t('planResetDemo')}
            </button>
          </div>

          {/* Creator Credits */}
          <div className="glass-card rounded-2xl p-5 flex flex-col justify-between border border-indigo-500/40">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-indigo-400" /> {t('planCreditsName')}
                </h3>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">{t('planCreditsPrice')}</span>
                <span className="text-xs text-dark-400">{t('planCreditsPeriod')}</span>
              </div>
              <p className="text-xs text-dark-400 mt-2">{t('planCreditsDesc')}</p>
              <ul className="mt-4 space-y-2 text-xs text-dark-200">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> {locale === 'zh' ? '100,000 字不过期额度' : '100,000 never-expiring words'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> {locale === 'zh' ? '支持批量短视频脚本改写' : 'Batch video script processing'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-400" /> {locale === 'zh' ? '完整 AI 检测与导出 PDF/DOCX' : 'Full AI detector & PDF/DOCX export'}</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => handleSelect('credits')}
              className="mt-6 w-full py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-lg shadow-indigo-900/30"
            >
              {creditsUrl ? t('planBuyReal') : t('planBuyDemo')}
            </button>
          </div>

          {/* Pro Studio */}
          <div className="glass-card rounded-2xl p-5 flex flex-col justify-between border-2 border-accent-500/70 bg-accent-500/5 relative">
            <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-accent-500 text-white text-[10px] font-bold uppercase tracking-wider">
              {locale === 'zh' ? '最受欢迎' : 'Popular'}
            </span>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-accent-400" /> {t('planProName')}
              </h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">{t('planProPrice')}</span>
                <span className="text-xs text-dark-400">{t('planProPeriod')}</span>
              </div>
              <p className="text-xs text-dark-400 mt-2">{t('planProDesc')}</p>
              <ul className="mt-4 space-y-2 text-xs text-dark-200">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-400" /> {locale === 'zh' ? '无限字数改写与检测' : 'Unlimited humanization & detection'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-400" /> {locale === 'zh' ? '短视频流水线 REST API 无限制' : 'Unrestricted Video Pipeline REST API'}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-accent-400" /> {locale === 'zh' ? '多模型串联 + VoicePrint 声音克隆' : 'Multi-model chain + VoicePrint profiles'}</li>
              </ul>
            </div>
            <button
              type="button"
              disabled={billing.plan === 'pro'}
              onClick={() => handleSelect('pro')}
              className="mt-6 w-full py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-400 hover:to-accent-500 text-white disabled:opacity-60 transition-all shadow-lg shadow-accent-500/25"
            >
              {billing.plan === 'pro' ? t('planActive') : proUrl ? t('planBuyReal') : t('planBuyDemo')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
