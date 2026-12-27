'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export type Locale = 'en' | 'zh';

const STORAGE_KEY = 'humanvoice_locale';

const DICTIONARY: Record<Locale, Record<string, string>> = {
  en: {
    brandSubtitle: 'Natural AI Humanizer & Spoken-Script Engine',
    navHumanizer: 'Humanizer',
    navBatch: 'Batch',
    navDetector: 'Detector',
    navDashboard: 'Dashboard',
    navHistory: 'History',
    navSettings: 'Settings',
    navUpgrade: 'Upgrade',
    navProBadge: 'PRO',
    heroBadge: 'AI Text Humanizer + Short-Video Spoken Script Engine',
    heroTitle1: 'Make',
    heroTitleHighlight1: 'AI Writing & Scripts',
    heroTitle2: 'Sound',
    heroTitleHighlight2: '100% Human',
    heroSubtitle:
      'Eliminate robotic AI phrasing for articles, essays, and short-video voiceovers. Built-in local engine + 35 AI providers + reusable REST API.',
    heroCta: 'Start Humanizing',
    heroPricingCta: 'View Plans',
    pillVideoScript: 'Video Script Mode',
    pillLocalEngine: 'Zero-Key Local Engine',
    pillNinja: 'Ninja Stealth Mode',
    pillUpload: 'Upload PDF/DOCX',
    pillPacing: 'Voiceover Pacing',
    pillLangs: '16+ Languages (CN/EN)',
    howTitle: 'How It Works',
    howSubtitle: 'Three simple steps from robotic AI draft to natural human voice',
    howStep1Title: 'Paste or Upload',
    howStep1Desc: 'Paste your AI article, short-video script, or upload a PDF/DOCX file directly.',
    howStep2Title: 'Pick Spoken or Writing Style',
    howStep2Desc: 'Choose Video Script, Stealth, Academic, or train your own VoicePrint sample.',
    howStep3Title: 'Publish or Pipe to Video',
    howStep3Desc: 'Get humanized copy with AI-score delta and voiceover duration in seconds.',
    workspaceTitle: 'HumanVoice Studio',
    workspaceSubtitle: 'Turn robotic AI text & short-video scripts into natural human speech',
    btnShortcuts: 'Shortcuts',
    btnVideoSample: 'Video Script Sample',
    btnSample: 'Sample',
    btnTechnical: 'Technical',
    btnHumanize: 'Humanize Text',
    quotaFreeLabel: 'Free Daily Quota',
    quotaCreditsLabel: 'Creator Credits',
    quotaProLabel: 'Pro Studio — Unlimited',
    quotaWordsLeft: 'words left',
    quotaUpgrade: 'Upgrade',
    quotaExceededToast: 'Daily free quota reached. Upgrade to Pro or Creator Credits to continue.',
    pricingTitle: 'Upgrade HumanVoice Studio',
    pricingSubtitle: 'Unlock unlimited humanization, spoken short-video scripts, and API workflows.',
    pricingDemoBanner: 'Demo Checkout Mode: Configure NEXT_PUBLIC_CHECKOUT_PRO_URL in .env.local to connect real Stripe / Lemon Squeezy payments.',
    planFreeName: 'Starter Free',
    planFreePrice: '$0',
    planFreePeriod: '/ forever',
    planFreeDesc: 'Try local humanization & spoken scripts daily.',
    planCreditsName: 'Creator Credits',
    planCreditsPrice: '$12',
    planCreditsPeriod: 'one-time',
    planCreditsDesc: '100,000 bonus words — never expires. Ideal for short-video batches.',
    planProName: 'Pro Studio',
    planProPrice: '$19',
    planProPeriod: '/ month',
    planProDesc: 'Unlimited words, Video Pipeline API & multi-pass Ninja mode.',
    planCurrent: 'Current Plan',
    planActive: 'Active',
    planBuyReal: 'Checkout Now',
    planBuyDemo: 'Instant Demo Unlock',
    planResetDemo: 'Reset to Free Tier',
    footerDesc:
      'Natural AI text humanizer & spoken short-video script engine. Built to remove robotic AI tone from articles, essays, and automated video voiceovers.',
    footerApiTitle: 'Video Pipeline API',
    footerApiDesc:
      'Plug HumanVoice directly into your short-video automation pipeline (e.g., MoneyPrinterTurbo / OpenShorts):',
    footerOssTitle: 'Open-Source Foundation',
    footerOssDesc: 'Customized & packaged under the MIT License, built on top of',
  },
  zh: {
    brandSubtitle: '自然去 AI 味改写 & 短视频口播引擎',
    navHumanizer: '去AI改写',
    navBatch: '批量处理',
    navDetector: 'AI检测',
    navDashboard: '数据面板',
    navHistory: '历史记录',
    navSettings: '模型设置',
    navUpgrade: '升级 Pro',
    navProBadge: 'PRO 会员',
    heroBadge: 'AI 文本去 AI 味 + 短视频口播自然人声引擎',
    heroTitle1: '让你的',
    heroTitleHighlight1: 'AI 文案与短视频口播',
    heroTitle2: '听起来',
    heroTitleHighlight2: '100% 像真人',
    heroSubtitle:
      '彻底消除文章、论文与短视频配音脚本的“AI 念 PPT”机械感。内置零 Key 本地引擎 + 35 家大模型接入 + 可复用短视频 API。',
    heroCta: '立即开始改写',
    heroPricingCta: '查看方案',
    pillVideoScript: '短视频口播模式',
    pillLocalEngine: '零 Key 本地引擎',
    pillNinja: '忍者深度改写',
    pillUpload: '支持 PDF/DOCX',
    pillPacing: '配音时长估算',
    pillLangs: '16+ 语言（中/英）',
    howTitle: '三步告别 AI 机械感',
    howSubtitle: '从僵硬的 AI 初稿到自然流畅的真人表达',
    howStep1Title: '粘贴文本或上传文档',
    howStep1Desc: '直接粘贴 AI 生成的文章、短视频脚本，或拖拽上传 PDF / DOCX 文件。',
    howStep2Title: '选择口播或写作风格',
    howStep2Desc: '一键切换「短视频口播」「忍者隐匿」「学术/商务」模式，支持个人风格样本训练。',
    howStep3Title: '直接发布或接入视频流',
    howStep3Desc: '秒级输出高自然度文本、AI 降重对比分与预计配音秒数，无缝对接视频剪辑工具。',
    workspaceTitle: 'HumanVoice Studio 工作台',
    workspaceSubtitle: '将生硬的 AI 文本与短视频脚本改写成自然流畅的人类口语',
    btnShortcuts: '快捷键',
    btnVideoSample: '短视频口播示例',
    btnSample: '通用示例',
    btnTechnical: '技术示例',
    btnHumanize: '开始去 AI 味改写',
    quotaFreeLabel: '今日免费额度',
    quotaCreditsLabel: '创作者字数包',
    quotaProLabel: 'Pro Studio — 无限额度',
    quotaWordsLeft: '字剩余',
    quotaUpgrade: '升级额度',
    quotaExceededToast: '今日免费额度已用完，请升级 Pro 或购买创作者字数包继续使用。',
    pricingTitle: '升级 HumanVoice Studio',
    pricingSubtitle: '解锁无限字数去 AI 味、短视频口播批量改写与自动化 API 流水线。',
    pricingDemoBanner: '当前为本地演示支付模式：在 .env.local 配置 NEXT_PUBLIC_CHECKOUT_PRO_URL 即可接入真实 Stripe / Lemon Squeezy 美元收款。',
    planFreeName: '免费体验版',
    planFreePrice: '$0',
    planFreePeriod: '/ 永久免费',
    planFreeDesc: '每天 1,500 字免费额度，含本地引擎与短视频口播模式。',
    planCreditsName: '创作者字数包',
    planCreditsPrice: '$12',
    planCreditsPeriod: '一次性买断',
    planCreditsDesc: '100,000 字不过期额度，适合短视频批量口播改写。',
    planProName: 'Pro Studio 专业版',
    planProPrice: '$19',
    planProPeriod: '/ 月',
    planProDesc: '无限字数改写、短视频流水线 API、多轮忍者深度去 AI 味。',
    planCurrent: '当前方案',
    planActive: '已开通',
    planBuyReal: '前往收银台支付',
    planBuyDemo: '一键演示解锁',
    planResetDemo: '重置为免费版',
    footerDesc:
      '自然去 AI 味文本改写与短视频口播引擎，专为消除文章、邮件与自动化短视频配音中的机械 AI 腔而打造。',
    footerApiTitle: '短视频流水线 API',
    footerApiDesc:
      '将 HumanVoice 直接接入你的短视频自动生成流水线（如 MoneyPrinterTurbo / OpenShorts）：',
    footerOssTitle: '开源合规底座',
    footerOssDesc: '遵循 MIT 协议进行深度优化与独立品牌包装，底层基于',
  },
};

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
  t: (key: string) => DICTIONARY.en[key] ?? key,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'zh' : 'en');
  }, [locale, setLocale]);

  const t = useCallback(
    (key: string) => DICTIONARY[locale][key] ?? DICTIONARY.en[key] ?? key,
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
