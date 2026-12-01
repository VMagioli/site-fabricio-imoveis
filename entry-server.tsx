import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes, Link } from 'react-router-dom';
import { Helmet, HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Properties from './pages/Properties';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';

const NotFoundPage: React.FC = () => (
  <main
    id="conteudo-principal"
    className="min-h-screen flex flex-col items-center justify-center bg-pearl pt-32 pb-20 px-6 text-center space-y-5"
  >
    <Helmet>
      <title>Página não encontrada | Fabrício Magioli</title>
      <meta name="description" content="A página solicitada não foi encontrada." />
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <span className="text-gold-dark font-bold tracking-[0.3em] uppercase text-xs">Erro 404</span>
    <h1 className="font-serif text-4xl md:text-5xl text-navy">Página não encontrada</h1>
    <p className="text-sm text-gray-700 max-w-md">
      O endereço que você acessou não existe ou foi movido. Explore nosso catálogo completo de imóveis no Rio de Janeiro.
    </p>
    <Link
      to="/imoveis"
      className="bg-navy hover:bg-navy/90 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-sm transition-colors"
    >
      Ver imóveis disponíveis
    </Link>
  </main>
);

export interface RenderResult {
  html: string;
  title: string;
  meta: string;
  link: string;
  script: string;
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <MemoryRouter initialEntries={[url]}>
          <div className="min-h-screen bg-pearl selection:bg-gold/30 selection:text-navy">
            <a
              href="#conteudo-principal"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:font-bold focus:rounded-sm"
            >
              Pular para o conteúdo principal
            </a>
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/imoveis" element={<Properties />} />
              <Route path="/imoveis/:neighborhoodSlug" element={<Properties />} />
              <Route path="/contato" element={<Contact />} />
              <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
              <Route path="/termos" element={<TermsOfUse />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <Footer />
          </div>
        </MemoryRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  const { helmet } = helmetContext;
  return {
    html,
    title: helmet?.title?.toString() ?? '',
    meta: helmet?.meta?.toString() ?? '',
    link: helmet?.link?.toString() ?? '',
    script: helmet?.script?.toString() ?? '',
  };
}
