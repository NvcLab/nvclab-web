import { ArrowUpRight, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LIVE_PRODUCTS, type ProductKey } from '@/data/nvclab';
import { cn } from '@/lib/utils';

function ProductWidget({ id }: { id: ProductKey }) {
  const { t } = useTranslation();

  switch (id) {
    case 'hubsupports':
      return (
        <div className="mt-5 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span translate="no" className="text-zinc-200">
              #412 @alex
            </span>
            <span className="text-emerald-400">{t('products.widgets.hsTicket1')}</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span translate="no" className="text-zinc-200">
              #411 @maria
            </span>
            <span className="text-zinc-400">{t('products.widgets.hsTicket2')}</span>
          </div>
        </div>
      );

    case 'gamehub':
      return (
        <div className="mt-5 space-y-2 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span translate="no" className="text-zinc-200">
              room/8f2a
            </span>
            <span className="text-indigo-300">{t('products.widgets.ghRoom')}</span>
          </div>
          <div className="text-[10px] text-zinc-400">{t('products.widgets.ghMeta')}</div>
        </div>
      );

    case 'idwick':
      return (
        <div
          translate="no"
          className="mt-5 space-y-1.5 rounded-lg border border-white/[0.06] bg-[#08090d] p-3 font-mono text-[11px]"
        >
          <div className="flex items-center justify-between gap-2 rounded bg-white/[0.025] px-2 py-1">
            <span className="truncate text-zinc-300">
              <span className="text-amber-300">GET</span> /.well-known/openid-configuration
            </span>
            <span className="shrink-0 text-emerald-400">200</span>
          </div>
          <div className="text-[10px] text-zinc-400">~18 MB RSS · Ed25519 · PKCE S256</div>
        </div>
      );
  }
}

export function ProductsBentoGrid() {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-3">
      {LIVE_PRODUCTS.map((product, idx) => {
        const highlights = t(`products.items.${product.id}.highlights`, {
          returnObjects: true,
        }) as string[];

        return (
          <article
            key={product.id}
            className="flex flex-col justify-between bg-[#0c0d12] p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-emerald-400/85 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="flex size-7 items-center justify-center overflow-hidden rounded-lg border border-white/[0.1] bg-[#111218] p-1">
                    <img
                      src={product.avatar}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="size-full object-contain"
                    />
                  </span>
                  <h3 translate="no" className="text-base font-semibold tracking-tight text-foreground">
                    {product.name}
                  </h3>
                </div>

                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px]',
                    product.status === 'live'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-300',
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      product.status === 'live' ? 'bg-emerald-400' : 'bg-amber-400',
                    )}
                    aria-hidden="true"
                  />
                  {product.status === 'live' ? t('products.statusLive') : t('products.statusWip')}
                </span>
              </div>

              <p className="mt-3 text-sm font-medium text-zinc-200">
                {t(`products.items.${product.id}.tagline`)}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t(`products.items.${product.id}.description`)}
              </p>

              <ProductWidget id={product.id} />

              <ul className="mt-4 space-y-1.5 text-xs text-zinc-300">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-400/90" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
              <span translate="no" className="font-mono text-xs text-zinc-400">
                {product.displayHost}
              </span>
              <a
                href={product.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-emerald-400/40 hover:bg-emerald-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{t('products.launch', { name: product.name })}</span>
                <ArrowUpRight className="size-3.5 text-emerald-400" aria-hidden="true" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
