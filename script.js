function revealHeading(heading) {
  const text = heading.textContent.trim();
  heading.setAttribute('aria-label', text);

  const words = text.split(/\s+/).flatMap((word, index) => {
    const frame = document.createElement('span');
    frame.className = 'split-word';
    frame.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.textContent = word;
    label.style.setProperty('--word-index', index);
    frame.append(label);

    return index ? [' ', frame] : [frame];
  });

  heading.replaceChildren(...words);
}

const splitHeadings = document.querySelectorAll('[data-split-text]');
if (splitHeadings.length && 'IntersectionObserver' in window) {
  const headingMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const headingsObserver = new IntersectionObserver((entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      if (headingMotion.matches) revealHeading(target);
      observer.unobserve(target);
    }
  }, { threshold: .4 });

  for (const heading of splitHeadings) {
    headingsObserver.observe(heading);
  }

  window.addEventListener('pageshow', ({ persisted }) => {
    if (!persisted) return;

    for (const heading of splitHeadings) {
      if (heading.dataset.splitText === 'replay') headingsObserver.observe(heading);
    }
  });
}

const cardNav = document.querySelector('.card-nav');
const siteHeader = cardNav.closest('.site-header');
const navMenu = cardNav.querySelector('details');
const navToggle = navMenu.querySelector('summary');
let closeMenuTimer;
let mouseInsideNav = false;

function updateHeader() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

function closeNavMenu() {
  window.clearTimeout(closeMenuTimer);
  navMenu.open = false;
}

cardNav.addEventListener('pointerenter', (event) => {
  if (event.pointerType !== 'mouse') return;
  mouseInsideNav = true;
  window.clearTimeout(closeMenuTimer);
  navMenu.open = true;
});

cardNav.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'mouse') return;
  mouseInsideNav = false;
  closeMenuTimer = window.setTimeout(() => {
    const focused = document.activeElement;
    if (navMenu.contains(focused) && focused.matches(':focus-visible')) return;
    closeNavMenu();
  }, 150);
});

cardNav.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  closeNavMenu();
  if (link.getAttribute('href').startsWith('#')) {
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  }
});

cardNav.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !cardNav.contains(event.relatedTarget) && !mouseInsideNav) closeNavMenu();
});

document.addEventListener('pointerdown', (event) => {
  if (!cardNav.contains(event.target)) closeNavMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !navMenu.open) return;
  closeNavMenu();
  navToggle.focus();
});

window.addEventListener('pageshow', ({ persisted }) => {
  updateHeader();
  if (!persisted) return;
  mouseInsideNav = false;
  closeNavMenu();
});

for (const figure of document.querySelectorAll('[data-optional-photo]')) {
  const photo = figure.querySelector('img');
  const hidePhoto = () => { figure.hidden = true; };

  photo.addEventListener('error', hidePhoto, { once: true });
  if (photo.complete && !photo.naturalWidth) hidePhoto();
}

if (typeof botecoMenu !== 'undefined' && botecoMenu.length) {
  const controls = document.getElementById('menu-controls');
  const categories = document.getElementById('menu-categories');
  const search = document.getElementById('menu-query');
  const clearSearch = document.getElementById('menu-clear');
  const results = document.getElementById('menu-results');
  const status = document.getElementById('menu-status');
  const dialog = document.getElementById('menu-item-dialog');
  const dialogMedia = document.getElementById('menu-dialog-media');
  const dialogTitle = document.getElementById('menu-dialog-title');
  const dialogDescription = document.getElementById('menu-dialog-description');
  const dialogPrices = document.getElementById('menu-dialog-prices');
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let selectedCategory = botecoMenu[0].id;

  const normalize = (value) => value.toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const createElement = (tag, className, content = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = content;
    return element;
  };

  function hasPriceOptions(prices) {
    return prices.length > 1 || Boolean(prices[0].label);
  }

  function createPrice(amount) {
    return createElement('span', 'menu-price', currency.format(amount));
  }

  function createMenuPrices(prices) {
    if (!hasPriceOptions(prices)) return createPrice(prices[0].amount);

    const options = createElement('dl', 'menu-options');
    for (const { label, amount } of prices) {
      const option = createElement('div', 'menu-option');
      option.append(
        createElement('dt', 'menu-option-label', label),
        createElement('dd', 'menu-price', currency.format(amount))
      );
      options.append(option);
    }
    return options;
  }

  function openMenuItem({ name, photo, description, prices }) {
    const image = createElement('img', 'menu-dialog-photo');
    image.alt = '';
    image.src = photo;
    dialogMedia.replaceChildren(image);
    dialogTitle.textContent = name;
    dialogDescription.textContent = description || '';
    dialogDescription.hidden = !description;
    dialogPrices.replaceChildren(createMenuPrices(prices));
    dialog.showModal();
  }

  function createPhotoButton(entry, className) {
    const button = createElement('button', className);
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', dialog.id);
    button.setAttribute('aria-label', `Ver foto e detalhes de ${entry.name}`);
    button.addEventListener('click', () => openMenuItem(entry));

    const image = createElement('img', 'menu-food-photo');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = entry.photo;
    button.append(image);
    return button;
  }

  function createMenuItem(entry) {
    const { name, description, prices, photo } = entry;
    const item = createElement('li', 'menu-item');
    const details = createElement('div', 'menu-item-details');
    const heading = createElement('div', 'menu-item-heading');
    const price = createMenuPrices(prices);
    heading.append(createElement('h4', 'menu-item-name', name));
    if (!hasPriceOptions(prices)) heading.append(price);
    details.append(heading);
    if (description) details.append(createElement('p', 'menu-item-description', description));
    if (hasPriceOptions(prices)) details.append(price);

    if (photo) item.append(createPhotoButton(entry, 'menu-item-photo'));
    item.append(details);
    return item;
  }

  function createFeaturedGallery(items) {
    const featured = createElement('section', 'menu-featured');
    const heading = createElement('h3', 'menu-featured-title', 'Destaques');
    heading.id = 'menu-featured-title';
    featured.setAttribute('aria-labelledby', heading.id);
    const gallery = createElement('ul', 'menu-featured-gallery');

    for (const item of items) {
      const card = createPhotoButton(item, 'menu-featured-card');
      const caption = createElement('span', 'menu-featured-caption');
      const amounts = item.prices.map(({ amount }) => amount);
      const lowest = Math.min(...amounts);
      const price = currency.format(lowest);
      caption.append(
        createElement('strong', 'menu-featured-name', item.name),
        createElement('span', 'menu-featured-price', amounts.some((amount) => amount > lowest) ? `A partir de ${price}` : price)
      );
      const icon = createElement('span', 'menu-featured-open', '+');
      icon.setAttribute('aria-hidden', 'true');
      card.append(caption, icon);
      const tile = document.createElement('li');
      tile.append(card);
      gallery.append(tile);
    }

    featured.append(heading, gallery);
    return featured;
  }

  const searchableSections = botecoMenu.flatMap(({ id, sections }) => sections.map((section) => ({
    ...section,
    categoryId: id,
    items: section.items.map((item) => ({
      ...item,
      searchText: normalize([item.name, item.description, ...item.prices.map(({ label }) => label)].join(' ')),
    })),
  })));

  const categoryButtons = botecoMenu.map(({ id, name }) => {
    const button = createElement('button', 'menu-category', name);
    button.type = 'button';
    button.setAttribute('aria-controls', 'menu-results');
    button.addEventListener('click', () => {
      selectedCategory = id;
      search.value = '';
      renderMenu();
    });
    categories.append(button);
    return { id, button };
  });

  function renderMenu() {
    const query = normalize(search.value);
    const terms = query ? query.split(' ') : [];
    const isSearching = terms.length > 0;
    const sections = document.createDocumentFragment();
    let resultCount = 0;

    for (const { id, button } of categoryButtons) {
      button.setAttribute('aria-pressed', String(!isSearching && id === selectedCategory));
    }
    clearSearch.hidden = !search.value;

    if (!isSearching) {
      const featured = searchableSections
        .filter(({ categoryId }) => categoryId === selectedCategory)
        .flatMap(({ items }) => items.filter(({ featured, photo }) => featured && photo));
      if (featured.length) sections.append(createFeaturedGallery(featured));
    }

    for (const { categoryId, title, note, items } of searchableSections) {
      if (!isSearching && categoryId !== selectedCategory) continue;
      const matches = isSearching
        ? items.filter(({ searchText }) => terms.every((term) => searchText.includes(term)))
        : items;
      if (!matches.length) continue;

      const section = createElement('div', 'menu-group');
      section.append(createElement('h3', 'menu-group-title', title));
      if (note) section.append(createElement('p', 'menu-group-note', note));

      const list = createElement('ul', 'menu-items');
      list.append(...matches.map(createMenuItem));
      section.append(list);
      sections.append(section);
      resultCount += matches.length;
    }

    results.replaceChildren(sections);
    status.textContent = '';
    if (isSearching) {
      if (!resultCount) {
        status.textContent = 'Nenhum item encontrado. Tente outro nome ou ingrediente.';
      } else {
        status.textContent = resultCount === 1 ? '1 item encontrado' : `${resultCount} itens encontrados`;
      }
    }
  }

  search.addEventListener('input', renderMenu);
  clearSearch.addEventListener('click', () => {
    search.value = '';
    search.focus();
    renderMenu();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  renderMenu();
  controls.hidden = false;
}
