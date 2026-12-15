(() => {
  const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  let headingsObserver = null;
  let globalNavBound = false;
  let currentHeader;
  const menuCache = new WeakMap();

  function revealHeading(heading) {
    if (heading.dataset.splitDone === '1') return;
    heading.dataset.splitDone = '1';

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

  function initHeadings() {
    headingsObserver?.disconnect();
    const splitHeadings = document.querySelectorAll('[data-split-text]');
    if (!splitHeadings.length || !('IntersectionObserver' in window)) return;

    if (!headingsObserver) {
      headingsObserver = new IntersectionObserver((entries, observer) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          if (motionAllowed.matches) revealHeading(target);
          observer.unobserve(target);
        }
      }, { threshold: .4 });

      window.addEventListener('pageshow', ({ persisted }) => {
        if (!persisted) return;

        for (const heading of document.querySelectorAll('[data-split-text]')) {
          if (heading.dataset.splitText === 'replay') headingsObserver.observe(heading);
        }
      });
    }

    for (const heading of splitHeadings) {
      if (heading.dataset.splitObserved === '1') continue;
      heading.dataset.splitObserved = '1';
      headingsObserver.observe(heading);
    }
  }

  function getNavRefs() {
    const cardNav = document.querySelector('.card-nav');
    const navMenu = cardNav?.querySelector('details');
    const navToggle = navMenu?.querySelector('summary');
    return { cardNav, navMenu, navToggle };
  }

  function updateHeader() {
    currentHeader?.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  function closeNavMenu() {
    const { navMenu } = getNavRefs();
    if (navMenu) navMenu.open = false;
  }

  function initNav() {
    currentHeader = document.querySelector('.site-header');
    if (globalNavBound) return;
    globalNavBound = true;

    window.addEventListener('scroll', updateHeader, { passive: true });

    document.addEventListener('click', (event) => {
      const { cardNav } = getNavRefs();
      if (!cardNav || !cardNav.contains(event.target)) return;
      const link = event.target.closest('a[href]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      closeNavMenu();
      if (link.getAttribute('href').startsWith('#')) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
    });

    document.addEventListener('focusout', (event) => {
      const { cardNav } = getNavRefs();
      if (!cardNav || !cardNav.contains(event.target)) return;
      if (event.relatedTarget && !cardNav.contains(event.relatedTarget)) closeNavMenu();
    });

    document.addEventListener('pointerdown', (event) => {
      const { cardNav } = getNavRefs();
      if (cardNav && !cardNav.contains(event.target)) closeNavMenu();
    });

    document.addEventListener('keydown', (event) => {
      const { navMenu, navToggle } = getNavRefs();
      if (event.key !== 'Escape' || !navMenu?.open) return;
      closeNavMenu();
      navToggle?.focus();
    });

    window.addEventListener('pageshow', ({ persisted }) => {
      if (!persisted) return;
      updateHeader();
      closeNavMenu();
    });
  }

  function initOptionalPhotos() {
    for (const figure of document.querySelectorAll('[data-optional-photo]')) {
      if (figure.dataset.photoBound === '1') continue;
      figure.dataset.photoBound = '1';
      const photo = figure.querySelector('img');
      if (!photo) continue;
      const hidePhoto = () => { figure.hidden = true; };

      photo.addEventListener('error', hidePhoto, { once: true });
      if (photo.complete && !photo.naturalWidth) hidePhoto();
    }
  }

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

  // Os dois cardápios mantêm as seções originais do painel e do banco.
  // Cada grupo visual usa apenas as seções disponíveis na cidade selecionada.
  function menuTopics(menu) {
    const topics = new Map();
    let position = 0;
    for (const group of menu) {
      for (const section of group.sections) {
        let { id, name } = group;
        if (id === 'pratos') {
          if (['Executivos','Sugestão do Caju'].includes(section.title)) {
            id = 'executivos';
            name = 'Executivos';
          } else if (section.title === 'FeijuCaju') {
            id = 'feijoada';
            name = 'Feijoada';
          }
        } else if (id === 'drinks') {
          if (section.title.startsWith('Doses ')) id = 'doses';
          name = id === 'doses' ? 'Doses' : 'Drinks';
        } else if (id === 'lojinha-do-caju') {
          id = section.title === 'Empório' ? 'emporio' : 'cajuteria';
          name = id === 'emporio' ? 'Empório' : 'Cajuteria';
        } else if (id === 'cervejas') name = 'Cervejas';
        if (!topics.has(id)) topics.set(id,{ id, name, sections:[], positions:[] });
        topics.get(id).sections.push(section);
        topics.get(id).positions.push(position++);
      }
    }
    return [...topics.values()].filter(group => group.sections.some(s => s.items.length));
  }

  function categoryBanner(id, name) {
    const titles = {
      petiscos:'Petiscos de Boteco', executivos:'Almoço Executivo', pratos:'Pratos do Caju',
      'sem-alcool':'Bebidas não alcoólicas', cervejas:'Chopp e Cerveja', vinhos:'Vinhos e Espumantes',
      'happy-hour':'Happy Hour'
    };
    const heading = createElement('h2','category-banner');
    heading.append(createElement('span','',titles[id] || name));
    heading.dataset.banner = id;
    return heading;
  }

  function getSearchableSections(menu, topics) {
    if (menuCache.has(menu)) return menuCache.get(menu);
    const sections = topics.flatMap(({ id, sections }) => sections.map((section) => ({
      ...section,
      categoryId: id,
      items: section.items.map((item) => ({
        ...item,
        searchText: normalize([item.name, item.description, ...item.prices.map(({ label }) => label)].join(' ')),
      })),
    })));
    menuCache.set(menu, sections);
    return sections;
  }

  function initMenu() {
    const controls = document.getElementById('menu-controls');
    if (!controls || controls.dataset.menuReady === '1') return;
    const sp = controls.dataset.city === 'sp';
    const menu = sp ? (typeof botecoMenuSP !== 'undefined' && botecoMenuSP)
      : (typeof botecoMenu !== 'undefined' && botecoMenu);
    if (!menu?.length) return;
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

    controls.dataset.menuReady = '1';

    const topics = menuTopics(menu);
    const selected = topics.find(group => location.hash === '#' + group.id);
    let selectedCategory = selected?.id || topics[0].id;
    let searchFrame;
    const searchableSections = getSearchableSections(menu,topics);

    function openMenuItem({ name, photo, description, prices }) {
      const image = createElement('img', 'menu-dialog-photo');
      image.alt = '';
      image.addEventListener('error', () => {
        image.replaceWith(createElement('p', 'menu-photo-error', 'Foto indisponível no momento.'));
      }, { once: true });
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
      if (className === 'menu-item-photo') {
        button.setAttribute('aria-label', `Ver foto e detalhes de ${entry.name}`);
      }
      button.addEventListener('click', () => openMenuItem(entry));

      const image = createElement('img', 'menu-food-photo');
      image.alt = '';
      image.width = 160;
      image.height = 160;
      image.loading = 'lazy';
      image.decoding = 'async';
      // Reutiliza a foto dos destaques na lista. O diálogo abre a original.
      const preview = entry.preview || (entry.featured
        ? entry.photo
        : entry.photo.replace('assets/menu/', 'assets/menu/mini/'));
      image.addEventListener('error', () => {
        if (image.getAttribute('src') !== entry.photo) image.src = entry.photo;
        else image.replaceWith(createElement('span', 'menu-photo-error', 'Detalhes'));
      });
      image.src = preview;
      button.append(image);
      return button;
    }

    function createMenuItem(entry) {
      const { name, description, prices, photo } = entry;
      const item = createElement('li', 'menu-item');
      const details = createElement('div', 'menu-item-details');
      const heading = createElement('div', 'menu-item-heading');
      const price = createMenuPrices(prices);
      heading.append(createElement('h3', 'menu-item-name', name));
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
      const heading = createElement('h2', 'menu-featured-title', 'Destaques');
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

    categories.replaceChildren();
    const categoryDot = createElement('span', 'menu-category-dot');
    categoryDot.setAttribute('aria-hidden', 'true');

    function moveCategoryDot(button) {
      if (categoryDot.parentElement === button) return;
      if (!button) {
        categoryDot.remove();
        return;
      }

      const canSlide = categoryDot.isConnected && motionAllowed.matches && typeof categoryDot.animate === 'function';
      const start = canSlide ? categoryDot.getBoundingClientRect() : null;
      categoryDot.getAnimations?.().forEach(animation => animation.cancel());
      button.append(categoryDot);
      if (!start) return;

      const end = categoryDot.getBoundingClientRect();
      const dx = start.left - end.left;
      const dy = start.top - end.top;
      categoryDot.animate([
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: `translate(${dx * .5}px, ${dy * .5}px) scaleX(2.4)`, offset: .5 },
        { transform: 'none' }
      ], { duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }

    const categoryButtons = topics.map(({ id, name, positions }, index) => {
      const button = createElement('button', 'menu-category');
      button.type = 'button';
      button.setAttribute('aria-controls', 'menu-results');
      button.dataset.sections = positions.join(' ');
      button.style.setProperty('--category-index', index);
      const face = createElement('span', 'menu-category-face');
      face.append(createElement('span', 'menu-category-label', name));
      button.append(face);
      button.addEventListener('click', (event) => {
        cancelAnimationFrame(searchFrame);
        if (event.pointerType === 'touch' && motionAllowed.matches) {
          button.classList.add('is-tapped');
          window.setTimeout(() => button.classList.remove('is-tapped'), 450);
        }
        selectedCategory = id;
        search.value = '';
        renderMenu();
      });
      categories.append(button);
      return { id, name, button };
    });

    function renderMenu() {
      const query = normalize(search.value);
      const terms = query ? query.split(' ') : [];
      const isSearching = terms.length > 0;
      const sections = document.createDocumentFragment();
      let resultCount = 0;

      const activeButton = isSearching ? null : categoryButtons.find(({ id }) => id === selectedCategory)?.button;
      for (const { button } of categoryButtons) {
        button.setAttribute('aria-pressed', String(button === activeButton));
      }
      controls.classList.toggle('is-searching', isSearching);
      moveCategoryDot(activeButton);
      if (activeButton && categories.scrollWidth > categories.clientWidth) {
        categories.scrollLeft = activeButton.offsetLeft - categories.offsetLeft
          - (categories.clientWidth - activeButton.offsetWidth) / 2;
      }
      clearSearch.hidden = !search.value;

      if (!isSearching) {
        const active = categoryButtons.find(group => group.id === selectedCategory);
        sections.append(categoryBanner(active.id, active.name));
        const dishes = searchableSections
          .filter(({ categoryId }) => categoryId === selectedCategory)
          .flatMap(({ items }) => items);
        const featured = dishes.filter(({ featured, photo }) => featured && photo);
        if (dishes.length > 1 && featured.length) sections.append(createFeaturedGallery(featured));
      }

      for (const { categoryId, title, note, items } of searchableSections) {
        if (!isSearching && categoryId !== selectedCategory) continue;
        const matches = isSearching
          ? items.filter(({ searchText }) => terms.every((term) => searchText.includes(term)))
          : items;
        if (!matches.length) continue;

        const section = createElement('div', 'menu-group');
        section.append(createElement('h2', 'menu-group-title', title));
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

    search.addEventListener('input', () => {
      cancelAnimationFrame(searchFrame);
      searchFrame = requestAnimationFrame(renderMenu);
    });
    clearSearch.addEventListener('click', () => {
      cancelAnimationFrame(searchFrame);
      search.value = '';
      search.focus();
      renderMenu();
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    controls.hidden = false;
    renderMenu();
    const textMenu = createElement('a', 'menu-text-link', 'Cardápio em texto para leitura ou impressão');
    textMenu.href = sp ? 'cardapio-sp-simples.html' : 'cardapio-simples.html';
    results.after(textMenu);
  }

  function initEventAlbum(album) {
    const prints = album.querySelector('.event-prints');
    const photos = [...prints.querySelectorAll('img')];
    const controls = album.querySelector('.event-controls');
    const [prev, next] = controls.querySelectorAll('button');
    const counter = controls.querySelector('span');
    let index = 0;
    let touch;

    function show(step) {
      index = (index + step + photos.length) % photos.length;
      photos.forEach((photo, i) => {
        photo.dataset.layer = (i - index + photos.length) % photos.length;
        photo.setAttribute('aria-hidden', String(i !== index));
      });
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
      counter.setAttribute('aria-label', `Foto ${index + 1} de ${photos.length}. ${photos[index].alt}`);
      if (step && motionAllowed.matches && photos[index].animate) {
        photos[index].animate([
          { opacity: 0, translate: `${step * 12}% 0`, rotate: `${step * 6}deg` },
          { opacity: 1, translate: '0 0', rotate: '0deg' }
        ], { duration: 440, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      }
    }

    prev.addEventListener('click', () => show(-1));
    next.addEventListener('click', () => show(1));
    controls.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(-1);
      if (event.key === 'ArrowRight') show(1);
    });
    prints.addEventListener('touchstart', (event) => {
      touch = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    prints.addEventListener('touchend', (event) => {
      if (!touch) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - touch.clientX;
      if (Math.abs(dx) > Math.max(40, Math.abs(end.clientY - touch.clientY))) show(dx < 0 ? 1 : -1);
      touch = null;
    });
    show(0);
    controls.hidden = false;
  }

  function initEvents() {
    const page = document.querySelector('.events-page');
    if (!page || page.dataset.bound) return;
    page.dataset.bound = '1';
    initEventAlbum(page.querySelector('.event-album'));

    const planner = page.querySelector('.event-planner');
    const receipt = planner.querySelector('.event-receipt');
    const unit = receipt.querySelector('select');
    const count = receipt.querySelector('input');
    const [minus, plus] = receipt.querySelectorAll('button');
    const detail = receipt.querySelector('.event-total span');
    const total = receipt.querySelector('.event-total strong');
    const contact = receipt.querySelector('a');
    const whatsapp = contact.href;

    function updateEstimate() {
      const menu = planner.querySelector('input:checked');
      const people = count.valueAsNumber;
      const cents = Number(menu.dataset.price);
      const valid = count.validity.valid && Number.isSafeInteger(people * cents);
      minus.disabled = !valid || people <= Number(count.min);
      count.setAttribute('aria-invalid', String(!valid));
      if (!valid) {
        detail.textContent = `Informe um número inteiro a partir de ${count.min} pessoas.`;
        total.textContent = '';
        contact.removeAttribute('href');
        contact.setAttribute('aria-disabled', 'true');
        return;
      }
      detail.textContent = `${menu.value} · ${people} × ${currency.format(cents / 100)}`;
      total.textContent = currency.format(people * cents / 100);
      contact.removeAttribute('aria-disabled');
      const message = `Olá! Gostaria de consultar o menu ${menu.value} para ${people} pessoas no Boteco Caju Limão, unidade ${unit.value}. Podem confirmar os valores e a disponibilidade?`;
      contact.href = `${whatsapp}?text=${encodeURIComponent(message)}`;
    }

    planner.addEventListener('input', updateEstimate);
    minus.addEventListener('click', () => { count.stepDown(); updateEstimate(); });
    plus.addEventListener('click', () => { count.stepUp(); updateEstimate(); });
    updateEstimate();
    receipt.hidden = false;
  }

  function initSpotlight() {
    const group = document.querySelector('.instagrams');
    if (!group || group.dataset.ready) return;
    group.dataset.ready = '1';
    const cards = [...group.querySelectorAll('.spotlight-card')];
    let frame;
    const reset = () => {
      cancelAnimationFrame(frame);
      group.classList.remove('is-lit');
    };
    function illuminate({ clientX, clientY }) {
      if (!motionAllowed.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = cards.map(card => card.getBoundingClientRect());
        cards.forEach((card, i) => {
          card.style.setProperty('--spot-x', (clientX - bounds[i].left) + 'px');
          card.style.setProperty('--spot-y', (clientY - bounds[i].top) + 'px');
        });
        group.classList.add('is-lit');
      });
    }
    group.addEventListener('pointermove', illuminate);
    group.addEventListener('pointerdown', illuminate);
    group.addEventListener('pointerleave', reset);
    group.addEventListener('pointercancel', reset);
    group.addEventListener('pointerup', event => {
      if (event.pointerType === 'touch') reset();
    });
  }

  function initPage() {
    initSpotlight();
    initHeadings();
    initNav();
    initOptionalPhotos();
    initEvents();
    initMenu();
  }

  window.cajuInitPage = initPage;
  initPage();
})();
