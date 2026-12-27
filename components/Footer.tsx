'use client';

import { useLocale } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-dark-700/50 bg-dark-950/80 backdrop-blur-sm mt-16">
      <div className="container mx-auto px-4 max-w-7xl py-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              🎙️ HumanVoice Studio
            </h3>
            <p className="text-dark-400 text-sm leading-relaxed">
              {t('footerDesc')}
            </p>
          </div>

          {/* Video Pipeline API */}
          <div>
            <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">{t('footerApiTitle')}</h4>
            <p className="text-dark-400 text-xs leading-relaxed mb-2">
              {t('footerApiDesc')}
            </p>
            <code className="block text-[11px] text-accent-300 bg-dark-900/80 border border-dark-700/60 rounded-lg p-2.5">
              POST /api/humanize &#123; &quot;style&quot;: &quot;video-script&quot; &#125;
            </code>
          </div>

          {/* Open Source Attribution */}
          <div>
            <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4">{t('footerOssTitle')}</h4>
            <p className="text-dark-400 text-sm leading-relaxed">
              {t('footerOssDesc')}{' '}
              <a
                href="https://github.com/rudra496/StealthHumanizer"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:underline"
              >
                StealthHumanizer
              </a>{' '}
              (MIT).
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-dark-800/50 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-dark-500">
          <p>&copy; {new Date().getFullYear()} HumanVoice Studio. MIT License.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1">&#x1f512; Local-first privacy</span>
            <span className="flex items-center gap-1">🎬 Video-script ready</span>
            <span className="flex items-center gap-1">&#x26a1; 35+ AI providers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
