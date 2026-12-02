(() => {
  const config = window.WEDDING_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);
  const setText = (selector, value) => { const node = $(selector); if (node && value) node.textContent = value; };

  setText('[data-wedding-date]', config.displayDate);
  setText('[data-venue-name]', config.venue?.name);
  setText('[data-venue-address]', config.venue?.address);
  const mapLink = $('[data-map-link]');
  if (mapLink && config.venue?.mapQuery) mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.venue.mapQuery)}`;
  if (config.couple?.groom) setText('.person-card:first-child h3', config.couple.groom);
  if (config.couple?.bride) setText('.person-card:last-child h3', config.couple.bride);
  if (config.couple?.groom && config.couple?.bride) setText('.hero h1', `${config.couple.groom} & ${config.couple.bride}`);
  setText('[data-groom-family]', config.family?.groom);
  setText('[data-bride-family]', config.family?.bride);
  setText('[data-groom-parents]', config.family?.groomParents);
  setText('[data-bride-parents]', config.family?.brideParents);

  const coordinatorList = $('#coordinator-list');
  if (coordinatorList && Array.isArray(config.coordinators)) {
    coordinatorList.innerHTML = config.coordinators.map((coordinator, index) => {
      const phone = (coordinator.phone || '').replace(/\D/g, '');
      const phoneText = phone ? coordinator.phone : 'Phone number will be added here';
      const action = phone
        ? `<a class="contact-phone" href="tel:${phone}">${phoneText}</a>`
        : `<p>${phoneText}</p>`;
      return `<article class="contact-card"><div class="contact-icon" aria-hidden="true">${index % 2 ? '✦' : '☎'}</div><h3>${coordinator.name}</h3>${action}</article>`;
    }).join('');
  }

  const target = new Date(config.weddingDate || '2026-12-25T12:30:00+05:30').getTime();
  const countdown = () => {
    const diff = target - Date.now();
    const values = diff <= 0 ? [0, 0, 0, 0] : [Math.floor(diff / 86400000), Math.floor(diff / 3600000) % 24, Math.floor(diff / 60000) % 60, Math.floor(diff / 1000) % 60];
    ['days', 'hours', 'minutes', 'seconds'].forEach((id, i) => { const el = document.getElementById(id); if (el) el.textContent = String(values[i]).padStart(2, '0'); });
  };
  countdown(); window.setInterval(countdown, 1000);

  const menuButton = $('.menu-toggle');
  const nav = $('.main-nav');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open)); nav?.classList.toggle('is-open', open);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded', 'false'); }));

  const galleryItems = [...document.querySelectorAll('.gallery-item')];
  const galleryArt = [
    'assets/mahadev-parvati-hero.webp', 'assets/mahadev-parvati-hero.webp', 'assets/mahadev-parvati-hero.webp'
  ];
  const captions = ['A blessing for our new beginning', 'A celebration filled with colour', 'Together, surrounded by love'];
  const lightbox = $('#lightbox');
  galleryItems.forEach((item, index) => item.addEventListener('click', () => {
    $('#lightbox-image').src = galleryArt[index]; $('#lightbox-caption').textContent = captions[index];
    if (typeof lightbox.showModal === 'function') lightbox.showModal(); else lightbox.setAttribute('open', '');
  }));
  $('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

  const invitationUrl = () => config.invitationUrl || window.location.href;
  const status = (message) => { const el = $('#share-status'); if (el) el.textContent = message; };
  $('#share-invite')?.addEventListener('click', async () => {
    const shareData = { title: 'Shivanand & Shreya — Wedding Invitation', text: 'Join us to celebrate the wedding of Shivanand & Shreya!', url: invitationUrl() };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareData.url); status('Invitation link copied. Share it with your loved ones!'); }
      else status(`Copy this invitation link: ${shareData.url}`);
    } catch (error) { if (error.name !== 'AbortError') status('Unable to share right now. Please copy the page link from your browser.'); }
  });
  const wishesWall = $('#wishes-wall');
  const renderWishes = () => {
    if (!wishesWall) return;
    let wishes = [];
    try { wishes = JSON.parse(localStorage.getItem('wedding-wishes') || '[]'); } catch (_) { wishes = []; }
    if (!wishes.length) {
      wishesWall.innerHTML = '<p class="empty-wishes">Be the first to leave your blessings for the couple.</p>';
      return;
    }
    wishesWall.innerHTML = wishes.map(wish => `
      <article class="wish-card">
        <div class="wish-avatar">${wish.name.charAt(0).toUpperCase()}</div>
        <div><h3>${wish.name.replace(/[<>&]/g, '')}</h3><p>${wish.message.replace(/[<>&]/g, '')}</p></div>
      </article>
    `).join('');
  };
  renderWishes();
  $('#send-wish')?.addEventListener('click', () => {
    const name = $('#wish-name')?.value.trim(); const message = $('#wish-message')?.value.trim();
    if (!name || !message) { status('Please enter your name and a short wish first.'); return; }
    const wishes = JSON.parse(localStorage.getItem('wedding-wishes') || '[]');
    wishes.unshift({ name, message, date: new Date().toISOString() });
    localStorage.setItem('wedding-wishes', JSON.stringify(wishes.slice(0, 18)));
    renderWishes();
    $('#wish-name').value = '';
    $('#wish-message').value = '';
    const text = `Wedding wishes for ${config.couple?.groom || 'Shivanand'} & ${config.couple?.bride || 'Shreya'}%0AFrom: ${encodeURIComponent(name)}%0A${encodeURIComponent(message)}`;
    const number = (config.whatsappNumber || '').replace(/\D/g, '');
    const url = number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  const entrance = $('#entrance-envelope');
  const openEntrance = () => {
    if (!entrance) return;
    entrance.classList.add('is-open');
    window.setTimeout(() => entrance.remove(), 1000);
  };
  $('#open-envelope')?.addEventListener('click', openEntrance);
  entrance?.addEventListener('click', event => { if (event.target === entrance) openEntrance(); });

  const floatingElements = $('#floating-elements');
  if (floatingElements) {
    for (let i = 0; i < 18; i++) {
      const item = document.createElement('span');
      item.className = i % 4 === 0 ? 'floating-diya' : 'floating-petal';
      item.textContent = i % 4 === 0 ? '🪔' : '❀';
      item.style.setProperty('--left', `${(i * 37) % 100}%`);
      item.style.setProperty('--delay', `${-(i * 1.7) % 16}s`);
      item.style.setProperty('--duration', `${12 + (i % 7)}s`);
      item.style.setProperty('--size', `${12 + (i % 8)}px`);
      floatingElements.appendChild(item);
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.section-title, .event-card, .person-card, .venue-panel, .gallery-panel, .section-frame, .family-card, .contact-card, .wish-card').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
  }
})();
