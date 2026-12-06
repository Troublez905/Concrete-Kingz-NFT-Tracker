'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const assets = Array.isArray(window.CK_CATALOG) ? window.CK_CATALOG : [];
  const roster = Array.isArray(window.CK_ROSTER) ? window.CK_ROSTER : [];
  const traits = Array.isArray(window.CK_TRAITS) ? window.CK_TRAITS : [];
  const assetIds = new Set(assets.map((asset) => asset.id));
  const storageKey = 'concrete-kingz-review-v1';
  const statuses = ['needs-review', 'needs-fix', 'approved'];
  const labels = { 'needs-review': 'Needs review', 'needs-fix': 'Needs fixes', approved: 'Reviewed / approved' };
  const pageSize = 24;
  let page = 1;
  let selected = null;
  let reviews = Object.create(null);
  function message(text) { $('notice').textContent = text; }
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function validateReviews(data) {
    if (!data || data.schemaVersion !== 1 || data.collection !== 'concrete-kingz-s01' || !Array.isArray(data.reviews)) throw new Error('Expected a Concrete Kingz S01 review export (schema version 1).');
    const result = Object.create(null);
    for (const review of data.reviews) {
      if (!review || typeof review.id !== 'string' || !assetIds.has(review.id) || !statuses.includes(review.status) || typeof review.notes !== 'string' || review.notes.length > 20000 || typeof review.updatedAt !== 'string' || !Number.isFinite(Date.parse(review.updatedAt))) throw new Error('The file contains an unknown artwork ID or an invalid review. Nothing was imported.');
      if (Object.hasOwn(result, review.id)) throw new Error('Duplicate artwork IDs were found. Nothing was imported.');
      result[review.id] = { id: review.id, status: review.status, notes: review.notes, updatedAt: review.updatedAt };
    }
    return result;
  }
  function reviewDocument(values = reviews) { return { schemaVersion: 1, collection: 'concrete-kingz-s01', exportedAt: new Date().toISOString(), reviews: Object.values(values) }; }
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) reviews = validateReviews(JSON.parse(saved));
  } catch (error) { message('Saved reviews could not be loaded: ' + error.message + ' Export new reviews before closing this browser.'); }
  function persist(next) {
    try { localStorage.setItem(storageKey, JSON.stringify(reviewDocument(next))); }
    catch (error) { message('Browser storage failed: ' + error.message + '. Reviews remain in this session; use Export reviews now.'); reviews = next; return false; }
    reviews = next;
    return true;
  }
  function state(asset) { return reviews[asset.id]?.status || 'needs-review'; }
  function originalUrl(asset) { return asset.original || asset.preview || '../../' + String(asset.path || '').split(/[\\/]/).map(encodeURIComponent).join('/'); }
  function imageUrl(asset) { return asset.preview || originalUrl(asset); }
  function issues(asset) { return Array.isArray(asset.issues) ? asset.issues : []; }
  function filterAssets() {
    const query = $('search').value.trim().toLowerCase();
    return assets.filter((asset) => {
      if (asset.excluded && !$('excluded').checked) return false;
      if (query && ![asset.name, asset.path, asset.category].join(' ').toLowerCase().includes(query)) return false;
      if ($('category').value && asset.category !== $('category').value) return false;
      const requested = $('status').value;
      if (requested === 'flagged') return issues(asset).length > 0;
      return !requested || state(asset) === requested;
    });
  }
  function renderStats() {
    const included = assets.filter((asset) => !asset.excluded);
    const counts = [[included.length, 'Active graphics'], [included.filter((asset) => state(asset) === 'approved').length, 'Locally reviewed'], [included.filter((asset) => state(asset) === 'needs-fix').length, 'Needs fixes'], [included.filter((asset) => issues(asset).length).length, 'Technical flags']];
    $('stats').replaceChildren(...counts.map(([count, label]) => { const box = element('div', 'stat'); box.append(element('strong', '', count.toLocaleString()), element('span', '', label)); return box; }));
  }
  function renderGallery() {
    const list = filterAssets();
    const pages = Math.max(1, Math.ceil(list.length / pageSize));
    page = Math.min(page, pages);
    $('asset-total').textContent = list.length.toLocaleString();
    $('gallery').replaceChildren();
    for (const asset of list.slice((page - 1) * pageSize, page * pageSize)) {
      const card = element('article', 'art-card');
      const button = element('button', 'art-open');
      button.setAttribute('aria-label', 'Inspect ' + asset.name);
      const wrap = element('div', 'image-wrap');
      const image = element('img');
      image.src = imageUrl(asset); image.alt = asset.name; image.loading = 'lazy'; image.decoding = 'async';
      image.addEventListener('error', () => { image.alt = 'Preview unavailable - open inspection for source path'; });
      wrap.append(image); button.append(wrap);
      button.addEventListener('click', () => inspect(asset));
      const copy = element('div', 'card-copy');
      copy.append(element('span', 'card-category', (asset.excluded ? 'ARCHIVE / ' : '') + (asset.category || 'Artwork')), element('h3', '', asset.name));
      const bottom = element('div', 'card-bottom');
      bottom.append(element('span', 'badge ' + state(asset), labels[state(asset)]), element('span', issues(asset).length ? 'flag-count' : '', issues(asset).length ? issues(asset).length + ' flags' : (asset.width || '?') + ' x ' + (asset.height || '?')));
      copy.append(bottom); card.append(button, copy); $('gallery').append(card);
    }
    if (!list.length) $('gallery').append(element('p', 'empty', assets.length ? 'No artwork matches these filters. Try another search or include the rejected archive.' : 'No catalog is loaded yet. Generate 04-audit/catalog.js and reopen this dashboard.'));
    $('page-label').textContent = 'Page ' + page + ' / ' + pages;
    $('previous').disabled = page === 1; $('next').disabled = page === pages;
    renderStats();
  }
  function inspect(asset) {
    selected = asset;
    $('detail-title').textContent = asset.name;
    $('detail-image').src = originalUrl(asset); $('detail-image').alt = asset.name;
    $('source-link').href = originalUrl(asset);
    $('source-link').textContent = asset.original ? 'Open original artwork' : asset.preview ? 'Open catalog preview' : 'Open original artwork';
    $('detail-meta').replaceChildren();
    const metadata = [['Source', asset.path], ['Category', asset.category || 'Artwork'], ['Source size', (asset.width || '?') + ' x ' + (asset.height || '?') + ' px'], ['Viewer', asset.original ? 'Full source copy' : asset.preview ? 'Catalog preview; inspect source at full resolution before approval' : 'Original source'], ['Transparency', typeof asset.alpha === 'boolean' ? (asset.alpha ? 'Alpha present' : 'No alpha detected') : String(asset.alpha ?? 'Not recorded')], ['SHA-256', asset.sha256 || 'Not recorded'], ['Scope', asset.excluded ? 'Rejected archive - excluded from active collection' : 'Active artwork reference'], ['Review date', reviews[asset.id]?.updatedAt || 'Not reviewed']];
    for (const [name, value] of metadata) $('detail-meta').append(element('dt', '', name), element('dd', '', value));
    $('detail-issues').replaceChildren(...(issues(asset).length ? issues(asset) : ['No automated flags recorded. Visual quality, identity and layer compatibility still require review.']).map((issue) => element('li', '', typeof issue === 'string' ? issue : JSON.stringify(issue))));
    $('review-status').value = state(asset); $('review-notes').value = reviews[asset.id]?.notes || '';
    $('detail').showModal();
  }
  function plain(value) { if (typeof value === 'string') return value; if (Array.isArray(value)) return value.map(plain).join(' / '); if (value && typeof value === 'object') return Object.entries(value).map(([key, item]) => key + ': ' + plain(item)).join(' / '); return String(value ?? ''); }
  function renderRoster() {
    $('roster').replaceChildren();
    const tiers = [['rare', 'Rare'], ['ultraRare', 'Ultra Rare'], ['legendary', 'Legendary']];
    for (const character of roster) {
      const card = element('article', 'crew-card');
      const match = assets.find((asset) => asset.path === character.source) || assets.find((asset) => !asset.excluded && asset.name.toLowerCase().replace(/[^a-z0-9]/g, '').includes(String(character.name).toLowerCase().replace(/[^a-z0-9]/g, '')));
      if (character.conceptBoard) {
        const link = element('a'); link.href = character.conceptBoard; link.target = '_blank'; link.rel = 'noopener';
        const image = element('img'); image.src = character.conceptBoard; image.alt = character.name + ' three rarity concepts'; image.loading = 'lazy'; link.append(image); card.append(link);
        card.append(element('span', 'badge', 'Concept review / open full board'));
      } else if (match) { const image = element('img'); image.src = imageUrl(match); image.alt = character.name + ' reference artwork'; image.loading = 'lazy'; card.append(image); }
      card.append(element('span', 'eyebrow', character.id || 'GENESIS'), element('h3', '', character.name));
      if (character.ability) card.append(element('p', '', typeof character.ability === 'object' ? character.ability.name : plain(character.ability)));
      tiers.forEach(([key, name], index) => {
        const tier = element('div', 'tier');
        const count = character.editions?.[key];
        tier.append(element('b', '', name + (count !== undefined ? ' / ' + count + ' editions' : ' / allocation pending')));
        const style = Array.isArray(character.styles) ? character.styles[index] : character.styles?.[key];
        tier.append(element('span', '', style ? (typeof style === 'object' ? [style.name, style.direction].filter(Boolean).join(' / ') : plain(style)) : 'See the Collection Bible for this rarity direction.'));
        if (character.ability?.[key]) tier.append(element('p', '', 'Ability plan: ' + plain(character.ability[key])));
        card.append(tier);
      });
      $('roster').append(card);
    }
    if (!roster.length) $('roster').append(element('p', 'empty', 'The Genesis roster is being assembled. See the Collection Bible for the current allocation.'));
  }
  function renderTraits() {
    const query = $('trait-search').value.trim().toLowerCase();
    const list = traits.filter((trait) => [trait.name, trait.slot, trait.rarity, trait.description].join(' ').toLowerCase().includes(query));
    $('trait-list').replaceChildren();
    for (const trait of list) {
      const card = element('article', 'trait');
      card.append(element('span', 'badge', trait.rarity || 'Planned'), element('span', 'badge', trait.slot || 'Trait'), element('h3', '', trait.name), element('p', '', trait.description || ''), element('span', 'eyebrow', trait.status || 'Planned'));
      $('trait-list').append(card);
    }
    if (!list.length) $('trait-list').append(element('p', 'empty', traits.length ? 'No traits match this search.' : 'Creative trait specifications will appear here when design-data.js is available.'));
  }
  const documents = [['Collection-Bible.MD', 'Collection Bible', 'Identity, supply, Genesis roster, rarity direction and production rules.'], ['creative-trait-expansion.MD', 'Creative trait expansion', 'Graffiti craft, hip-hop culture and distinctive rare materials.'], ['character-abilities-for-game-layout.MD', 'Game ability layout', 'Character identities and three Genesis rarity ability designs.'], ['social-media-graphics.MD', 'Social media graphics', 'Production briefs and artwork requirements for the campaign.'], ['website-graphics.MD', 'Website graphics', 'Hero artwork, collection presentation and web asset requirements.'], ['discord-setup.MD', 'Discord setup', 'Community structure, roles and moderation setup plan.'], ['NFT-usecase-ideas.MD', 'NFT use-case ideas', 'Potential utility concepts with implementation dependencies.']];
  documents.forEach(([file, title, description], index) => { const link = element('a', 'document'); link.href = '../01-documents/' + file; link.append(element('span', 'eyebrow', 'FIELD NOTE / 0' + (index + 1)), element('strong', '', title), element('p', '', description)); $('documents-list').append(link); });
  document.querySelectorAll('[data-tab]').forEach((tab) => tab.addEventListener('click', () => { document.querySelectorAll('[data-tab]').forEach((item) => { item.classList.toggle('active', item === tab); item.setAttribute('aria-selected', String(item === tab)); }); document.querySelectorAll('.panel').forEach((panel) => { panel.hidden = panel.id !== tab.dataset.tab; }); }));
  for (const category of [...new Set(assets.map((asset) => asset.category).filter(Boolean))].sort()) { const option = element('option', '', category); option.value = category; $('category').append(option); }
  ['search', 'category', 'status', 'excluded'].forEach((id) => $(id).addEventListener(id === 'search' ? 'input' : 'change', () => { page = 1; renderGallery(); }));
  $('trait-search').addEventListener('input', renderTraits);
  $('previous').addEventListener('click', () => { page--; renderGallery(); }); $('next').addEventListener('click', () => { page++; renderGallery(); });
  $('close').addEventListener('click', () => $('detail').close());
  $('save-review').addEventListener('click', () => {
    if (!selected) return;
    if ($('review-notes').value.length > 20000) { message('Review notes must be 20,000 characters or fewer.'); return; }
    const next = Object.assign(Object.create(null), reviews, { [selected.id]: { id: selected.id, status: $('review-status').value, notes: $('review-notes').value, updatedAt: new Date().toISOString() } });
    const saved = persist(next); renderGallery(); $('detail').close(); if (saved) message('Local review saved for ' + selected.name + '. Export reviews to keep a portable backup.');
  });
  $('export').addEventListener('click', () => { const url = URL.createObjectURL(new Blob([JSON.stringify(reviewDocument(), null, 2)], { type: 'application/json' })); const link = element('a'); link.href = url; link.download = 'concrete-kingz-reviews-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
  $('import').addEventListener('change', async (event) => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 10000000) throw new Error('Review file is larger than the 10 MB limit.');
      const incoming = validateReviews(JSON.parse(await file.text()));
      const merged = Object.assign(Object.create(null), reviews, incoming);
      const saved = persist(merged); renderGallery(); if (saved) message(Object.keys(incoming).length + ' reviews imported. Matching IDs were updated; other local reviews were retained.');
    } catch (error) { message('Import failed: ' + error.message); }
    event.target.value = '';
  });
  renderGallery(); renderRoster(); renderTraits();
})();
