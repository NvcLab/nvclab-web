import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { normalizeLanguage, resolveDirection, syncDocumentMetadata } from '@/i18n';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OpenSourcePage } from '@/pages/OpenSourcePage';
import { PrinciplesPage } from '@/pages/PrinciplesPage';
import { ProductsPage } from '@/pages/ProductsPage';

export function App() {
  const { i18n } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    const lang = normalizeLanguage(i18n.resolvedLanguage);
    const dir = resolveDirection(location.search);
    syncDocumentMetadata(lang, dir);
  }, [i18n.resolvedLanguage, location.search]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/open-source" element={<OpenSourcePage />} />
        <Route path="/principles" element={<PrinciplesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
