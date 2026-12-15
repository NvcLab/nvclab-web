import { Activity, ArrowUpRight, Globe, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import {
  normalizeLanguage,
  setAppLanguage,
  SUPPORTED_LANGUAGES,
} from '@/i18n';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const currentLang = normalizeLanguage(i18n.resolvedLanguage);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950 focus:outline-none"
      >
        {t('nav.skipToContent')}
      </a>

      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-white/[0.08] bg-background/75 px-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:px-4">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          translate="no"
        >
          <span className="flex size-8 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-[#101012] shadow-sm transition-colors group-hover:border-emerald-400/60">
            <img
              src="/brand/nvclab.svg"
              alt="NvcLab"
              width={32}
              height={32}
              className="size-full object-cover"
            />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            NvcLab
          </span>
        </a>

        <nav
          aria-label={t('nav.primaryLabel')}
          className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 md:flex"
        >
          <a
            href="#products"
            className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.products')}
          </a>
          <a
            href="#open-source"
            className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t('nav.openSource')}
          </a>
          <a
            href="https://status.nvclab.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-emerald-500/10 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
            {t('nav.status')}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t('nav.languageLabel')}
            className="relative inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.03] p-0.5"
            translate="no"
          >
            <Globe className="ml-1.5 mr-1 size-3.5 text-muted-foreground" aria-hidden="true" />
            {SUPPORTED_LANGUAGES.map((lng) => {
              const active = currentLang === lng;
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setAppLanguage(lng)}
                  aria-pressed={active}
                  className={cn(
                    'relative rounded-lg px-2 py-1 font-mono text-xs font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active ? 'text-zinc-950' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nvclab-lang-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{lng}</span>
                </button>
              );
            })}
          </div>

          <a
            href="https://github.com/NVCLab"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3 text-xs font-medium text-foreground transition-colors hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Terminal className="size-3.5 text-emerald-400" aria-hidden="true" />
            <span className="hidden sm:inline" translate="no">
              GitHub
            </span>
            <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
