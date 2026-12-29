import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EXTERNAL_LINKS } from '@/data/nvclab';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/nvclab.svg"
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
            className="size-5 rounded object-cover"
          />
          <span>{t('footer.tagline')}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono">
          <Link to="/products" className="hover:text-foreground">
            {t('nav.products')}
          </Link>
          <Link to="/open-source" className="hover:text-foreground">
            {t('nav.openSource')}
          </Link>
          <Link to="/principles" className="hover:text-foreground">
            {t('nav.principles')}
          </Link>
          <a href={EXTERNAL_LINKS.docs} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.docs')}
          </a>
          <a href={EXTERNAL_LINKS.github} target="_blank" rel="noreferrer" translate="no" className="hover:text-foreground">
            GitHub
          </a>
          <a href={EXTERNAL_LINKS.issues} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.issues')}
          </a>
          <a href={EXTERNAL_LINKS.status} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.status')}
          </a>
          <a href={EXTERNAL_LINKS.supportBot} target="_blank" rel="noreferrer" className="hover:text-foreground">
            {t('footer.supportBot')}
          </a>
        </div>
      </div>
    </footer>
  );
}
