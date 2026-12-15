// Execute com Node após alterar menu-data.js ou menu-sp.js. Sem dependências de produção.
const fs = require('node:fs');
const path = require('node:path');
const catalogs = {
  df: { city:'Brasília', page:'cardapio.html', file:'menu-data.js', print:'cardapio-simples.html' },
  sp: { city:'São Paulo', page:'cardapio-sp.html', file:'menu-sp.js', print:'cardapio-sp-simples.html' }
};
const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function item({ name, description, prices }) {
  const values = prices.map(({ label, amount }) => {
    if (!Number.isFinite(amount) || amount < 0) throw new Error('Preço inválido em ' + name);
    return (label ? escape(label) + ' · ' : '') + real.format(amount);
  });
  return `<li><strong>${escape(name)}</strong> — ${values.join(' / ')}${description ? `<p>${escape(description)}</p>` : ''}</li>`;
}

function section({ title, note, items }) {
  return `<h3>${escape(title)}</h3>${note ? `<p>${escape(note)}</p>` : ''}
<ul>
${items.map(item).join('\n')}
</ul>`;
}

function renderMenu(menu, region='df') {
  const { city, page, file } = catalogs[region];
  return `<!doctype html>
<!-- Gerado por tools/gerar-cardapio.cjs a partir de ${file}. -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,follow">
  <title>Cardápio em texto · ${city} | Boteco Caju Limão</title>
  <link rel="stylesheet" href="styles.css?v=20261215-2">
</head>
<body id="top">
  <main class="wrap text-menu">
    <nav aria-label="Navegação"><a href="index.html">Início</a> · <a href="${page}">Cardápio com fotos</a> · <a href="unidades.html">Reservas</a></nav>
    <h1>Boteco Caju Limão · ${city}</h1>
    <nav aria-label="Categorias">${menu.map(c => `<a href="#${escape(c.id)}">${escape(c.name)}</a>`).join(' · ')}</nav>
${menu.map(c => `    <section>
      <h2 id="${escape(c.id)}" tabindex="-1">${escape(c.name)}</h2>
${c.sections.map(section).join('\n')}
      <a href="#top">Voltar ao topo ↑</a>
    </section>`).join('\n')}
  </main>
</body>
</html>
`;

}

module.exports = renderMenu;
module.exports.catalogs = catalogs;
if (require.main === module) {
  for (const [region, spec] of Object.entries(catalogs)) {
    const output = path.join(__dirname, '..', spec.print);
    const html = renderMenu(require('../'+spec.file),region);
    if (process.argv.includes('--check')) {
      if (fs.readFileSync(output, 'utf8').replaceAll('\r\n', '\n') !== html) {
        throw new Error('Atualize '+spec.print+' com node tools/gerar-cardapio.cjs');
      }
    } else {
      fs.writeFileSync(output, html);
    }
  }
}
