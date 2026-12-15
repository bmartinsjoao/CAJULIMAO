// Testes locais para o site estático. Execute com node --test tools/verificar.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const menus = [require('../menu-data.js'), require('../menu-sp.js')];
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const files = fs.readdirSync(root).filter(file => file.endsWith('.html'));
const pages = new Map(files.map(file => [file, read(file)]));
const inventory = new Set(fs.readdirSync(root, { recursive: true })
  .map(file => file.split(path.sep).join('/')));

test('Links, imagens, fontes e destinos locais respeitam maiúsculas e minúsculas', () => {
  for (const [file, html] of pages) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size, file);
    for (const [, attr, value] of html.matchAll(/\s(href|src|srcset)="([^"]+)"/g)) {
      if (/^https:/.test(value)) continue;
      if (attr === 'href' && /^tel:\+[1-9]\d{7,14}$/.test(value)) continue;
      const urls = attr === 'srcset' ? value.split(',').map(v => v.trim().split(/\s/)[0]) : [value];
      for (const url of urls) {
        const [resource, hash] = url.split('#');
        const target = resource.split('?')[0] || file;
        assert(inventory.has(target), file + ' → ' + target);
        if (hash) assert(pages.get(target)?.includes('id="' + hash + '"'), file + ' → ' + url);
      }
    }
  }
  for (const [, url] of read('styles.css').matchAll(/url\(["']?(assets\/[^"')]+)["']?\)/g)) {
    assert(inventory.has(url), url);
  }
});

test('Cada página indexável tem metadados próprios e consta no sitemap', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const titles = new Set();
  const descriptions = new Set();
  for (const [file, html] of pages) {
    assert.equal(html.match(/<h1\b/g)?.length, 1, file);
    if (html.includes('content="noindex')) continue;
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert(urls.includes(canonical), file);
    assert(html.includes('property="og:url" content="' + canonical + '"'), file);
    titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
    descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)) {
      assert.equal(JSON.parse(json)['@context'], 'https://schema.org');
    }
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
});

for (const [i, menu] of menus.entries()) test('Preços e fotos do cardápio de '+(i?'São Paulo':'Brasília'), () => {
  assert.equal(new Set(menu.map(group => group.id)).size, menu.length);
  for (const group of menu) {
    for (const item of group.sections.flatMap(section => section.items)) {
      assert(item.name && item.prices.length);
      assert(item.prices.every(p => Number.isFinite(p.amount) && p.amount >= 0), item.name);
      if (!item.photo) continue;
      assert(inventory.has(item.photo), item.name);
      if (item.preview) assert(inventory.has(item.preview), item.name);
      if (!item.featured && !item.preview) assert(inventory.has(item.photo.replace('/menu/', '/menu/mini/')), item.name);
    }
  }
});

test('Os links de entrega do Itaim levam à loja paulista nos dois aplicativos', () => {
  const itaim = pages.get('delivery.html').split('id="sao-paulo"')[1].split('</article>')[0];
  const links = Array.from(itaim.matchAll(/href="([^"]+)"/g), m => new URL(m[1].replaceAll('&amp;','&')));
  assert(links.some(url => url.origin === 'https://www.ifood.com.br' && url.pathname.startsWith('/delivery/sao-paulo-sp/caju-limao---itaim-')));
  assert(links.some(url => url.origin === 'https://h5.didiglobal.com' && url.searchParams.get('ddlCode') === 'ZWaBng'));
  for (const file of ['index.html', 'unidades.html']) {
    const card = pages.get(file).split('data-house="itaim-bibi"')[1].split('</article>')[0];
    assert(card.includes('href="delivery.html#sao-paulo"'));
  }
});

test('As duas versões de leitura estão atualizadas', () => {
  execFileSync(process.execPath, [path.join(__dirname, 'gerar-cardapio.cjs'), '--check']);
});
