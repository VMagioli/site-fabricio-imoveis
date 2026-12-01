/**
 * Módulo leve de Analytics (GA4) sem placeholders.
 * Só carrega gtag.js quando VITE_GA4_MEASUREMENT_ID estiver definido com um ID real ("G-...").
 * Carregamento adiado após idle/load para não penalizar TBT e sem duplicar page_view em SPA.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const RAW_GA4_ID =
  typeof import.meta !== 'undefined' && import.meta.env
    ? String(import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim()
    : '';

const GA4_ID = /^G-[A-Z0-9]{6,}$/i.test(RAW_GA4_ID) ? RAW_GA4_ID : '';

let initialized = false;
let lastTrackedPath = '';

export function initAnalytics(): void {
  if (!GA4_ID || initialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  initialized = true;

  const loadGtag = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

    window.gtag('js', new Date());
    // send_page_view: false evita duplicação com o tracker SPA de rotas
    window.gtag('config', GA4_ID, {
      send_page_view: false,
      anonymize_ip: true,
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(script);

    // Envia o primeiro page_view após inicialização
    trackPageView(window.location.pathname + window.location.search);
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(loadGtag, { timeout: 2500 });
  } else {
    globalThis.setTimeout(loadGtag, 1500);
  }
}

export function trackPageView(path: string): void {
  if (!GA4_ID || typeof window === 'undefined') return;
  if (path.startsWith('/gestao')) return;
  if (path === lastTrackedPath) return;

  lastTrackedPath = path;
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: document.title,
      page_location: window.location.href,
    });
  }
}

export type ConversionEventName =
  | 'clique_whatsapp'
  | 'clique_telefone'
  | 'clique_email'
  | 'busca_imoveis'
  | 'envio_agendamento'
  | 'envio_contato'
  | 'assinar_newsletter';

export function trackEvent(
  eventName: ConversionEventName,
  params: {
    canal_destino: string;
    posicao_pagina: string;
    [key: string]: string | number | boolean | undefined;
  }
): void {
  if (!GA4_ID || typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
