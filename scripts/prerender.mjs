import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, 'dist-ssr');

const ROUTES = [
  { url: '/', outFile: 'index.html', requireCanonical: true },
  { url: '/imoveis', outFile: 'imoveis.html', requireCanonical: true },
  { url: '/imoveis/campo-grande', outFile: 'imoveis/campo-grande.html', requireCanonical: true },
  { url: '/imoveis/bangu', outFile: 'imoveis/bangu.html', requireCanonical: true },
  {
    url: '/imoveis/recreio-dos-bandeirantes',
    outFile: 'imoveis/recreio-dos-bandeirantes.html',
    requireCanonical: true,
  },
  { url: '/imoveis/barra-da-tijuca', outFile: 'imoveis/barra-da-tijuca.html', requireCanonical: true },
  { url: '/imoveis/barra-olimpica', outFile: 'imoveis/barra-olimpica.html', requireCanonical: true },
  { url: '/imoveis/santa-cruz', outFile: 'imoveis/santa-cruz.html', requireCanonical: true },
  { url: '/imoveis/niteroi', outFile: 'imoveis/niteroi.html', requireCanonical: true },
  {
    url: '/imoveis/centro-e-porto-maravilha',
    outFile: 'imoveis/centro-e-porto-maravilha.html',
    requireCanonical: true,
  },
  { url: '/imoveis/zona-oeste', outFile: 'imoveis/zona-oeste.html', requireCanonical: true },
  { url: '/contato', outFile: 'contato.html', requireCanonical: true },
  {
    url: '/politica-de-privacidade',
    outFile: 'politica-de-privacidade.html',
    requireCanonical: true,
  },
  { url: '/termos', outFile: 'termos.html', requireCanonical: true },
  { url: '/404', outFile: '404.html', requireCanonical: false },
];

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const rendered = render(route.url);

    let pageHtml = baseTemplate;

    // Substitui <title> e <meta name="description"> base pelas tags específicas da rota (zero duplicação)
    if (rendered.title) {
      pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, rendered.title);
    }
    if (rendered.meta && rendered.meta.includes('name="description"')) {
      pageHtml = pageHtml.replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        ''
      );
    }

    const headInjection = [rendered.meta, rendered.link, rendered.script]
      .filter(Boolean)
      .join('\n  ');

    pageHtml = pageHtml
      .replace('<!--head-tags-->', headInjection)
      .replace('<!--app-html-->', rendered.html);

    const targetPath = path.join(DIST_DIR, route.outFile);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, pageHtml, 'utf-8');

    // Validação automática de integridade SEO no HTML bruto gerado
    const h1Matches = [...pageHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
      m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
    );
    if (h1Matches.length !== 1) {
      throw new Error(`SSG validation failed for ${route.url}: expected 1 <h1>, found ${h1Matches.length}`);
    }
    if (h1Matches[0].length > 150) {
      throw new Error(`SSG validation failed for ${route.url}: <h1> exceeds 150 chars (${h1Matches[0].length})`);
    }
    if (route.requireCanonical && !pageHtml.includes('rel="canonical"')) {
      throw new Error(`SSG validation failed for ${route.url}: missing <link rel="canonical">`);
    }

    console.log(`✓ Prerendered ${route.url} -> dist/${route.outFile} | H1: "${h1Matches[0]}"`);
  }

  // Limpa diretório temporário de SSR
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`\nSSG concluído com sucesso (${ROUTES.length} páginas pré-renderizadas).`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
