(() => {
  const STORAGE_KEY = 'sanchara_trips_v1';
  const PIN_KEY = 'sanchara_pin_v1';
  const SESSION_KEY = 'sanchara_logged_in_v1';
  const ALLOWED_USERS = new Set(['sanchara', 'owner', 'admin', 'shreyash', 'atharva']);
  const OWNER_WHATSAPP_NUMBERS = ['918767204443', '918237344369'];

  const MOOD_LABELS = {
    peaceful: 'Peaceful',
    adventure: 'Adventure',
    beach: 'Beach and chill',
    heritage: 'Hills and heritage'
  };

  const TRIP_PRESETS = {
    adventure: {
      label: 'Adventure',
      mood: 'adventure',
      season: 'Summer',
      region: 'India',
      nights: 6,
      seats: 6,
      hasGroup: true,
      desc: 'Scenic mountain routes, outdoor adventures, and comfortable stays arranged.'
    },
    beach: {
      label: 'Beach & Chill',
      mood: 'beach',
      season: 'Winter',
      region: 'India',
      nights: 4,
      seats: 8,
      hasGroup: true,
      desc: 'Relaxed beachside stays, coastal sightseeing, and easy local transfers.'
    },
    peaceful: {
      label: 'Peaceful Retreat',
      mood: 'peaceful',
      season: 'Monsoon',
      region: 'India',
      nights: 5,
      seats: 6,
      hasGroup: true,
      desc: 'Calm nature retreats, slow scenic drives, and peaceful local experiences.'
    },
    heritage: {
      label: 'Hills & Heritage',
      mood: 'heritage',
      season: 'Winter',
      region: 'India',
      nights: 5,
      seats: 8,
      hasGroup: true,
      desc: 'Curated hill and heritage circuits with comfortable hotels and Urbania travel.'
    },
    international: {
      label: 'International Holiday',
      mood: 'beach',
      season: 'Winter',
      region: 'International',
      nights: 5,
      seats: 6,
      hasGroup: true,
      desc: 'International holiday package with flights, hotels, and sightseeing arranged.'
    }
  };

  const DEFAULT_TRIPS = [
    { id: 'kerala', name: 'Kerala', mood: 'peaceful', seasons: ['Winter', 'Monsoon'], region: 'India', desc: 'Slow backwaters, houseboats, and calm green hills.', group: { dateLabel: '20 Dec', nights: 5, seats: 6, groupDesc: 'Backwaters, hill stations and beaches in the winter season, with hotels and local transport arranged.' } },
    { id: 'ooty', name: 'Ooty', mood: 'peaceful', seasons: ['Monsoon'], region: 'India', desc: 'Nilgiri tea gardens, botanical trails, and cool mountain air.' },
    { id: 'munnar', name: 'Munnar', mood: 'peaceful', seasons: ['Summer'], region: 'India', desc: 'Misty rolling tea estates and quiet valley stays.' },
    { id: 'matheran', name: 'Matheran', mood: 'peaceful', seasons: ['Monsoon'], region: 'India', desc: 'Car-free forested hill station with serene viewpoints.' },
    { id: 'bhutan', name: 'Bhutan', mood: 'peaceful', seasons: ['Monsoon'], region: 'International', desc: 'Calm Himalayan monasteries, pine valleys, and slow cultural travel.' },

    { id: 'ladakh', name: 'Ladakh', mood: 'adventure', seasons: ['Summer'], region: 'India', desc: 'High mountain passes, Pangong Lake, and scenic road trips.' },
    { id: 'spiti', name: 'Spiti Valley', mood: 'adventure', seasons: ['Summer'], region: 'India', desc: 'Rugged cold-desert valleys, ancient monasteries, and stargazing.' },
    { id: 'meghalaya', name: 'Meghalaya', mood: 'adventure', seasons: ['Monsoon'], region: 'India', desc: 'Living root bridges, cascading waterfalls, and limestone caves.' },
    { id: 'sikkim', name: 'Sikkim', mood: 'adventure', seasons: ['Summer'], region: 'India', desc: 'High-altitude alpine lakes, mountain passes, and Himalayan treks.' },
    { id: 'nepal', name: 'Nepal', mood: 'adventure', seasons: ['Summer'], region: 'International', desc: 'Himalayan trails, Pokhara lakes, and mountain adventures.' },

    { id: 'goa', name: 'Goa', mood: 'beach', seasons: ['Winter', 'Summer'], region: 'India', desc: 'Golden beaches, coastal cafes, and laid-back stays.' },
    { id: 'gokarna', name: 'Gokarna', mood: 'beach', seasons: ['Monsoon'], region: 'India', desc: 'Quiet coves, cliffside walks, and a relaxed coastal pace.' },
    { id: 'andaman', name: 'Andaman', mood: 'beach', seasons: ['Winter'], region: 'India', desc: 'Turquoise waters, Havelock beaches, and coral island relaxation.', group: { dateLabel: '14 Feb', nights: 6, seats: 5, groupDesc: 'Island days in the last weeks of the winter season. Flights can be booked by us.' } },
    { id: 'thailand', name: 'Thailand', mood: 'beach', seasons: ['Winter'], region: 'International', desc: 'Tropical islands, beaches, and coastal resorts with flights and hotels.' },
    { id: 'malaysia', name: 'Malaysia', mood: 'beach', seasons: ['Summer'], region: 'International', desc: 'Langkawi beaches, island escapes, and easy leisure stays.' },
    { id: 'dubai', name: 'Dubai', mood: 'beach', seasons: ['Winter'], region: 'International', desc: 'Waterfront beaches, desert sunsets, and curated luxury holidays.' },

    { id: 'rajasthan', name: 'Rajasthan', mood: 'heritage', seasons: ['Winter'], region: 'India', desc: 'Royal forts, desert palaces, and vibrant heritage cities.', group: { dateLabel: '17 Jan', nights: 6, seats: 8, groupDesc: 'A winter circuit of forts and palaces in a comfortable Urbania.' } },
    { id: 'gujarat', name: 'Gujarat', mood: 'heritage', seasons: ['Winter'], region: 'India', desc: 'The White Rann, ancient stepwells, and historic temples.' },
    { id: 'kashmir', name: 'Kashmir', mood: 'heritage', seasons: ['Summer'], region: 'India', desc: 'Dal Lake shikaras, Mughal gardens, and snow-lined valleys.' },
    { id: 'manali', name: 'Manali', mood: 'heritage', seasons: ['Summer'], region: 'India', desc: 'Pine forests, Solang views, and classic Himalayan retreats.' },
    { id: 'mussoorie', name: 'Mussoorie', mood: 'heritage', seasons: ['Summer'], region: 'India', desc: 'Heritage ridge walks, misty hills, and sweeping valley views.' },
    { id: 'karnataka', name: 'Karnataka', mood: 'heritage', seasons: ['Monsoon'], region: 'India', desc: 'Ancient temple heritage, Coorg coffee estates, and misty hills.' },
    { id: 'chardham', name: 'Chardham', mood: 'heritage', seasons: ['Winter', 'Summer'], region: 'India', desc: 'Sacred Himalayan shrine circuit planned with comfortable logistics.' },
    { id: 'vietnam', name: 'Vietnam', mood: 'heritage', seasons: ['Summer'], region: 'International', desc: 'Ha Long Bay, lantern-lit heritage towns, and rich culture.' }
  ];

  const state = {
    trips: loadTrips(),
    activePreset: 'adventure',
    manageFilter: 'all',
    manageSearch: '',
    editingTripId: null,
    confirmDeleteId: null
  };

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_TRIPS));
  }

  function loadTrips() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : cloneDefaults();
    } catch {
      return cloneDefaults();
    }
  }

  function saveTrips() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trips));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function getSavedPin() {
    try {
      return localStorage.getItem(PIN_KEY) || '1234';
    } catch {
      return '1234';
    }
  }

  function setSavedPin(pin) {
    try {
      localStorage.setItem(PIN_KEY, pin);
    } catch {
      // Ignore
    }
  }

  function isLoggedIn() {
    try {
      return sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setLoggedIn(flag) {
    try {
      if (flag) sessionStorage.setItem(SESSION_KEY, '1');
      else sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function getOwnerWhatsAppNumber(index = 0) {
    return OWNER_WHATSAPP_NUMBERS[Math.abs(index) % OWNER_WHATSAPP_NUMBERS.length];
  }

  function buildTripWhatsAppUrl(tripName, extraDetail = '', index = 0) {
    const number = getOwnerWhatsAppNumber(index);
    const details = extraDetail ? ` (${extraDetail})` : '';
    const message = `Hi, I want information and to register for the ${tripName}${details} trip.`;
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function createWhatsAppLink(className, text, tripName, extraDetail = '', index = 0) {
    const link = el('a', className, text);
    link.href = buildTripWhatsAppUrl(tripName, extraDetail, index);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${tripName} — enquire or register on WhatsApp`);
    return link;
  }

  function renderSeasons() {
    const seasonConfigs = [
      { season: 'Winter', indiaId: 'season-winter-india', intlId: 'season-winter-intl' },
      { season: 'Summer', indiaId: 'season-summer-india', intlId: 'season-summer-intl' },
      { season: 'Monsoon', indiaId: 'season-monsoon-india', intlId: 'season-monsoon-intl' }
    ];

    seasonConfigs.forEach(({ season, indiaId, intlId }) => {
      const indiaBox = document.getElementById(indiaId);
      const intlBox = document.getElementById(intlId);
      if (!indiaBox || !intlBox) return;

      const matching = state.trips.filter((t) => Array.isArray(t.seasons) && t.seasons.includes(season));
      const indiaTrips = matching.filter((t) => t.region !== 'International');
      const intlTrips = matching.filter((t) => t.region === 'International');

      indiaBox.replaceChildren(
        ...indiaTrips.map((t, idx) => createWhatsAppLink('dest-link', t.name, t.name, '', idx))
      );

      if (intlTrips.length) {
        const intlNodes = [];
        intlTrips.forEach((t, idx) => {
          if (idx > 0) intlNodes.push(document.createTextNode(' · '));
          intlNodes.push(createWhatsAppLink('intl-link', t.name, t.name, '', idx));
        });
        intlBox.replaceChildren(...intlNodes);
      } else {
        intlBox.textContent = 'Custom packages on request';
      }
    });
  }

  function renderMoods() {
    const containers = {
      peaceful: document.getElementById('mood-peaceful'),
      adventure: document.getElementById('mood-adventure'),
      beach: document.getElementById('mood-beach'),
      heritage: document.getElementById('mood-heritage')
    };

    Object.entries(containers).forEach(([moodKey, container]) => {
      if (!container) return;
      const items = state.trips.filter((t) => t.mood === moodKey);
      if (!items.length) {
        const empty = el('article', 'card');
        empty.append(el('h3', '', 'No trips yet'), el('p', '', 'Add a trip in this category from the Owner Portal.'));
        container.replaceChildren(empty);
        return;
      }

      const cards = items.map((trip, idx) => {
        const card = createWhatsAppLink('card card-link', undefined, trip.name, '', idx);
        const seasonText = (trip.seasons || []).join(' & ');
        const tag = el('span', 'card-tag', `${seasonText} · ${trip.region}`);
        const title = el('h3', '', trip.name);
        const desc = el('p', '', trip.desc);
        const cta = el('span', 'card-cta', 'Register on WhatsApp →');
        card.append(tag, title, desc, cta);
        return card;
      });
      container.replaceChildren(...cards);
    });
  }

  function renderGroups() {
    const groupList = document.getElementById('group-list');
    if (!groupList) return;
    const withGroups = state.trips.filter((t) => t.group);

    if (!withGroups.length) {
      groupList.replaceChildren(el('p', 'note', 'No fixed group departures published right now. Add one from the Owner Portal.'));
      return;
    }

    const tickets = withGroups.map((t, idx) => {
      const details = el('details', 'ticket');
      const summary = el('summary');
      const groupDetail = `${t.group.dateLabel}, ${t.group.nights} ${t.group.nights === 1 ? 'night' : 'nights'}`;

      const dateSpan = el('span', 'date', `${t.group.dateLabel} `);
      dateSpan.append(el('small', '', `${t.group.nights} ${t.group.nights === 1 ? 'night' : 'nights'}`));

      const nameWrap = el('span');
      nameWrap.append(el('b', '', t.name));

      const metaWrap = el('span', 'ticket-meta');
      const seatsSpan = el('span', 'seats', `${t.group.seats} ${t.group.seats === 1 ? 'seat' : 'seats'} left`);
      const quickBook = createWhatsAppLink('ticket-wa-link', 'Register on WhatsApp →', t.name, groupDetail, idx);
      quickBook.addEventListener('click', (e) => e.stopPropagation());
      metaWrap.append(seatsSpan, quickBook);

      summary.append(dateSpan, nameWrap, metaWrap);

      const moreWrap = el('div', 'more');
      const moreText = el('p', 'more-text', t.group.groupDesc || t.desc);
      const bookBtn = createWhatsAppLink('btn btn-sm ticket-book-btn', `Register for ${t.name} on WhatsApp`, t.name, groupDetail, idx);
      moreWrap.append(moreText, bookBtn);

      details.append(summary, moreWrap);
      return details;
    });

    groupList.replaceChildren(...tickets);
  }

  function renderManageList() {
    const list = document.getElementById('manage-trip-list');
    const countEl = document.getElementById('trip-count');
    if (countEl) countEl.textContent = String(state.trips.length);
    if (!list) return;

    const filtered = state.trips.filter((t) => {
      const moodMatch = state.manageFilter === 'all' || t.mood === state.manageFilter;
      const q = state.manageSearch.trim().toLowerCase();
      const textMatch = !q || t.name.toLowerCase().includes(q) || (t.desc || '').toLowerCase().includes(q);
      return moodMatch && textMatch;
    });

    if (!filtered.length) {
      list.replaceChildren(el('p', 'note', 'No matching trips found.'));
      return;
    }

    const rows = filtered.map((trip) => {
      const row = el('div', 'manage-item');
      const info = el('div', 'manage-item-info');
      info.append(el('strong', '', trip.name));

      const parts = [MOOD_LABELS[trip.mood] || trip.mood, (trip.seasons || []).join('/'), trip.region];
      if (trip.group) parts.push(`${trip.group.dateLabel} · ${trip.group.nights}N · ${trip.group.seats} seats`);
      info.append(el('span', 'manage-item-meta', parts.join(' · ')));
      if (trip.desc) info.append(el('span', 'manage-item-desc', trip.desc));

      const actions = el('div', 'manage-item-actions');
      const editBtn = el('button', 'btn-edit', 'Edit');
      editBtn.type = 'button';
      editBtn.addEventListener('click', () => startEditTrip(trip));

      if (state.confirmDeleteId === trip.id) {
        const confirmBtn = el('button', 'btn-del confirming', 'Confirm Delete');
        confirmBtn.type = 'button';
        confirmBtn.addEventListener('click', () => {
          const deletedName = trip.name;
          state.trips = state.trips.filter((t) => t.id !== trip.id);
          state.confirmDeleteId = null;
          saveTrips();
          renderAll();
          showManageStatus(`Deleted "${deletedName}".`);
        });

        const cancelBtn = el('button', 'btn-edit', 'Cancel');
        cancelBtn.type = 'button';
        cancelBtn.addEventListener('click', () => {
          state.confirmDeleteId = null;
          renderManageList();
        });
        actions.append(confirmBtn, cancelBtn);
      } else {
        const delBtn = el('button', 'btn-del', 'Delete');
        delBtn.type = 'button';
        delBtn.addEventListener('click', () => {
          state.confirmDeleteId = trip.id;
          renderManageList();
        });
        actions.append(editBtn, delBtn);
      }

      row.append(info, actions);
      return row;
    });

    list.replaceChildren(...rows);
  }

  function renderAll() {
    renderSeasons();
    renderMoods();
    renderGroups();
    renderManageList();
  }

  function formatShortDate(isoDate) {
    if (!isoDate) return 'Upcoming';
    const d = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  function parseShortDateToISO(dateLabel) {
    if (!dateLabel) return defaultFutureDateISO(30);
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateLabel)) return dateLabel;
    const months = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
    const m = String(dateLabel).trim().match(/^(\d{1,2})\s+([a-zA-Z]{3})/);
    if (!m) return defaultFutureDateISO(30);
    const day = Number(m[1]);
    const mon = months[m[2].toLowerCase()];
    if (mon === undefined) return defaultFutureDateISO(30);
    const now = new Date();
    let year = now.getFullYear();
    const candidate = new Date(year, mon, day);
    if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7)) {
      year += 1;
    }
    const mm = String(mon + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  }

  function defaultFutureDateISO(daysAhead = 30) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().slice(0, 10);
  }

  function getSelectedSeasons() {
    return Array.from(document.querySelectorAll('#trip-seasons input[type="checkbox"]:checked')).map((cb) => cb.value);
  }

  function setSelectedSeasons(seasons) {
    const set = new Set(Array.isArray(seasons) && seasons.length ? seasons : ['Winter']);
    document.querySelectorAll('#trip-seasons input[type="checkbox"]').forEach((cb) => {
      cb.checked = set.has(cb.value);
    });
  }

  function showManageStatus(msg) {
    const elStatus = document.getElementById('manage-status');
    if (!elStatus) return;
    if (!msg) {
      elStatus.hidden = true;
      return;
    }
    elStatus.textContent = msg;
    elStatus.hidden = false;
  }

  function updatePreview() {
    const preview = document.getElementById('trip-preview-card');
    if (!preview) return;

    const name = document.getElementById('trip-name').value.trim() || 'Your Destination Name';
    const region = document.getElementById('trip-region').value;
    const mood = document.getElementById('trip-mood').value;
    const seasons = getSelectedSeasons();
    const seasonText = seasons.length ? seasons.join(' & ') : 'Winter';
    const desc = document.getElementById('trip-desc').value.trim() || 'Trip summary appears here.';
    const hasGroup = document.getElementById('trip-has-group').checked;
    const dateVal = document.getElementById('trip-date').value;
    const nights = document.getElementById('trip-nights').value;
    const seats = document.getElementById('trip-seats').value;

    const tagText = `${seasonText} · ${region} · Tab: ${MOOD_LABELS[mood]}`;
    const groupText = hasGroup
      ? `Group departure: ${formatShortDate(dateVal)} · ${nights} nights · ${seats} seats left`
      : 'Destination listing only (not shown in fixed group departures)';

    const tagEl = el('span', 'card-tag', tagText);
    const titleEl = el('h4', '', name);
    const descEl = el('p', '', desc);
    const metaEl = el('p', 'manage-item-meta', groupText);
    metaEl.style.marginTop = '8px';

    preview.replaceChildren(tagEl, titleEl, descEl, metaEl);
  }

  function setFormMode(isEdit, tripName = '') {
    document.getElementById('edit-banner').hidden = !isEdit;
    document.getElementById('preset-box').hidden = isEdit;
    document.getElementById('reset-preset-btn').hidden = isEdit;
    document.getElementById('form-step-title').textContent = isEdit
      ? `Edit Details for ${tripName}`
      : 'Step 2: Enter Trip Name & Save';
    document.getElementById('edit-banner-title').textContent = `Editing: ${tripName}`;
    document.getElementById('save-trip-btn').textContent = isEdit ? 'Save Changes' : 'Publish Trip Now';
    document.getElementById('tab-btn-add').textContent = isEdit ? 'Edit Trip' : '+ Add New Trip';
    if (isEdit) {
      document.getElementById('active-preset-note').textContent = 'Editing live trip';
    }
  }

  function startAddTrip() {
    state.editingTripId = null;
    document.getElementById('trip-name').value = '';
    document.getElementById('add-trip-error').hidden = true;
    document.getElementById('add-trip-status').hidden = true;
    setFormMode(false);
    applyPreset(state.activePreset);
    switchAdminTab('add');
    document.getElementById('trip-name').focus();
  }

  function startEditTrip(trip) {
    state.editingTripId = trip.id;
    state.confirmDeleteId = null;
    document.getElementById('add-trip-error').hidden = true;
    document.getElementById('add-trip-status').hidden = true;

    setFormMode(true, trip.name);
    document.getElementById('trip-name').value = trip.name;
    document.getElementById('trip-region').value = trip.region || 'India';
    document.getElementById('trip-mood').value = trip.mood || 'peaceful';
    setSelectedSeasons(trip.seasons);
    document.getElementById('trip-desc').value = trip.desc || '';

    const hasGroup = Boolean(trip.group);
    document.getElementById('trip-has-group').checked = hasGroup;
    document.getElementById('group-fields').hidden = !hasGroup;
    document.getElementById('trip-date').required = hasGroup;

    if (hasGroup) {
      document.getElementById('trip-date').value = trip.group.dateISO || parseShortDateToISO(trip.group.dateLabel);
      document.getElementById('trip-nights').value = String(trip.group.nights || 5);
      document.getElementById('trip-seats').value = String(trip.group.seats || 6);
    } else {
      document.getElementById('trip-date').value = defaultFutureDateISO(30);
      document.getElementById('trip-nights').value = '5';
      document.getElementById('trip-seats').value = '6';
    }

    updatePreview();
    switchAdminTab('add');
    document.getElementById('trip-name').focus();
  }

  function applyPreset(presetKey) {
    const preset = TRIP_PRESETS[presetKey];
    if (!preset) return;
    state.activePreset = presetKey;

    document.querySelectorAll('#preset-grid .preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === presetKey);
    });

    document.getElementById('trip-mood').value = preset.mood;
    setSelectedSeasons([preset.season]);
    document.getElementById('trip-region').value = preset.region;
    document.getElementById('trip-desc').value = preset.desc;
    document.getElementById('trip-nights').value = String(preset.nights);
    document.getElementById('trip-seats').value = String(preset.seats);
    document.getElementById('trip-has-group').checked = preset.hasGroup;
    document.getElementById('group-fields').hidden = !preset.hasGroup;
    document.getElementById('trip-date').required = preset.hasGroup;

    const dateInput = document.getElementById('trip-date');
    if (!dateInput.value) dateInput.value = defaultFutureDateISO(30);

    document.getElementById('active-preset-note').textContent = `Preset applied: ${preset.label}`;
    updatePreview();
  }

  function switchAdminTab(tabKey) {
    document.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.adminTab === tabKey);
    });
    document.getElementById('admin-tab-add').hidden = tabKey !== 'add';
    document.getElementById('admin-tab-manage').hidden = tabKey !== 'manage';
    document.getElementById('admin-tab-settings').hidden = tabKey !== 'settings';
  }

  function syncAuthView() {
    const loggedIn = isLoggedIn();
    document.getElementById('admin-login-view').hidden = loggedIn;
    document.getElementById('admin-dashboard-view').hidden = !loggedIn;
    document.getElementById('admin-logout-btn').hidden = !loggedIn;
    document.getElementById('admin-title').textContent = loggedIn ? 'All Live Trips & Editor' : 'Owner Sign In';
  }

  function openAdminModal() {
    const modal = document.getElementById('admin-modal');
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    syncAuthView();
    if (isLoggedIn()) {
      state.confirmDeleteId = null;
      showManageStatus('');
      renderManageList();
      switchAdminTab('manage');
    } else {
      document.getElementById('login-user').focus();
    }
  }

  function closeAdminModal() {
    const modal = document.getElementById('admin-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  function syncMoodPanels() {
    const map = [
      ['m1', 'mood-peaceful'],
      ['m2', 'mood-adventure'],
      ['m3', 'mood-beach'],
      ['m4', 'mood-heritage']
    ];
    map.forEach(([radioId, panelId]) => {
      const radio = document.getElementById(radioId);
      const panel = document.getElementById(panelId);
      if (radio && panel) {
        panel.classList.toggle('is-active', radio.checked);
        panel.hidden = !radio.checked;
      }
    });
  }

  function focusMoodTab(moodKey) {
    const radioIdMap = { peaceful: 'm1', adventure: 'm2', beach: 'm3', heritage: 'm4' };
    const radio = document.getElementById(radioIdMap[moodKey]);
    if (radio) {
      radio.checked = true;
      syncMoodPanels();
    }
  }

  function initAdminPortal() {
    const modal = document.getElementById('admin-modal');
    if (!modal) return;

    ['open-admin-btn', 'open-admin-inline', 'open-admin-footer'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', openAdminModal);
    });

    document.getElementById('close-admin-btn').addEventListener('click', closeAdminModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAdminModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeAdminModal();
    });

    // Login form
    document.getElementById('admin-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('login-user').value.trim().toLowerCase();
      const pin = document.getElementById('login-pin').value.trim();
      const err = document.getElementById('login-error');

      if (!ALLOWED_USERS.has(user) || pin !== getSavedPin()) {
        err.textContent = 'Invalid username or PIN. Try username "sanchara" and your 4-digit PIN.';
        err.hidden = false;
        return;
      }

      err.hidden = true;
      setLoggedIn(true);
      state.editingTripId = null;
      state.confirmDeleteId = null;
      showManageStatus('');
      syncAuthView();
      renderManageList();
      switchAdminTab('manage');
    });

    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      setLoggedIn(false);
      state.editingTripId = null;
      document.getElementById('login-pin').value = '';
      syncAuthView();
    });

    // Sub-tabs
    document.querySelectorAll('.admin-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.adminTab === 'add' && !state.editingTripId) {
          startAddTrip();
        } else {
          if (btn.dataset.adminTab === 'manage') {
            state.editingTripId = null;
            setFormMode(false);
          }
          switchAdminTab(btn.dataset.adminTab);
        }
      });
    });

    document.getElementById('quick-add-btn').addEventListener('click', startAddTrip);
    document.getElementById('cancel-edit-btn').addEventListener('click', () => {
      state.editingTripId = null;
      setFormMode(false);
      switchAdminTab('manage');
    });

    // Presets
    document.querySelectorAll('#preset-grid .preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });
    document.getElementById('reset-preset-btn').addEventListener('click', () => {
      document.getElementById('trip-name').value = '';
      applyPreset(state.activePreset);
    });

    // Group toggle & steppers
    const groupCheckbox = document.getElementById('trip-has-group');
    const groupFields = document.getElementById('group-fields');
    groupCheckbox.addEventListener('change', () => {
      groupFields.hidden = !groupCheckbox.checked;
      document.getElementById('trip-date').required = groupCheckbox.checked;
      updatePreview();
    });

    document.querySelectorAll('.stepper button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.step === 'nights' ? 'trip-nights' : 'trip-seats';
        const input = document.getElementById(targetId);
        const min = Number(input.min) || 1;
        const max = Number(input.max) || 60;
        const next = Math.min(max, Math.max(min, (Number(input.value) || min) + Number(btn.dataset.delta)));
        input.value = String(next);
        updatePreview();
      });
    });

    ['trip-name', 'trip-region', 'trip-mood', 'trip-desc', 'trip-date', 'trip-nights', 'trip-seats'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updatePreview);
      document.getElementById(id).addEventListener('change', updatePreview);
    });
    document.querySelectorAll('#trip-seasons input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', updatePreview);
    });

    // Publish new trip or save edits
    document.getElementById('add-trip-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('trip-name').value.trim();
      const region = document.getElementById('trip-region').value;
      const mood = document.getElementById('trip-mood').value;
      const seasons = getSelectedSeasons();
      const desc = document.getElementById('trip-desc').value.trim();
      const hasGroup = document.getElementById('trip-has-group').checked;
      const dateVal = document.getElementById('trip-date').value;
      const nights = Math.max(1, Number(document.getElementById('trip-nights').value) || 5);
      const seats = Math.max(1, Number(document.getElementById('trip-seats').value) || 6);

      const errEl = document.getElementById('add-trip-error');
      const statusEl = document.getElementById('add-trip-status');
      errEl.hidden = true;
      statusEl.hidden = true;

      if (!name) {
        errEl.textContent = 'Please enter a destination name.';
        errEl.hidden = false;
        return;
      }
      if (!seasons.length) {
        errEl.textContent = 'Please pick at least one season (Winter, Summer, or Monsoon).';
        errEl.hidden = false;
        return;
      }

      const groupObj = hasGroup
        ? {
            dateISO: dateVal,
            dateLabel: formatShortDate(dateVal),
            nights,
            seats,
            groupDesc: desc
          }
        : null;

      if (state.editingTripId) {
        const idx = state.trips.findIndex((t) => t.id === state.editingTripId);
        if (idx !== -1) {
          state.trips[idx] = {
            ...state.trips[idx],
            name,
            mood,
            seasons,
            region,
            desc,
            group: groupObj
          };
        }
        state.editingTripId = null;
        setFormMode(false);
        saveTrips();
        renderAll();
        focusMoodTab(mood);
        showManageStatus(`Saved changes to "${name}"!`);
        switchAdminTab('manage');
        return;
      }

      const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`;
      state.trips.unshift({
        id,
        name,
        mood,
        seasons,
        region,
        desc,
        group: groupObj
      });

      saveTrips();
      renderAll();
      focusMoodTab(mood);
      showManageStatus(`"${name}" is now live under ${MOOD_LABELS[mood]}!`);
      switchAdminTab('manage');
    });

    // Manage search, filters & restore defaults
    document.getElementById('manage-search').addEventListener('input', (e) => {
      state.manageSearch = e.target.value;
      state.confirmDeleteId = null;
      renderManageList();
    });

    document.querySelectorAll('#manage-filters .filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.manageFilter = pill.dataset.filter;
        state.confirmDeleteId = null;
        document.querySelectorAll('#manage-filters .filter-pill').forEach((p) => {
          p.classList.toggle('active', p === pill);
        });
        renderManageList();
      });
    });

    document.getElementById('restore-defaults-btn').addEventListener('click', () => {
      state.trips = cloneDefaults();
      state.confirmDeleteId = null;
      saveTrips();
      renderAll();
      showManageStatus('Restored all default Sanchara trips.');
    });

    // Change PIN
    document.getElementById('change-pin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const pinA = document.getElementById('new-pin').value.trim();
      const pinB = document.getElementById('confirm-pin').value.trim();
      const errEl = document.getElementById('pin-error');
      const statusEl = document.getElementById('pin-status');
      errEl.hidden = true;
      statusEl.hidden = true;

      if (!/^[0-9]{4,8}$/.test(pinA)) {
        errEl.textContent = 'PIN must be 4 to 8 numbers.';
        errEl.hidden = false;
        return;
      }
      if (pinA !== pinB) {
        errEl.textContent = 'Both PIN entries must match.';
        errEl.hidden = false;
        return;
      }

      setSavedPin(pinA);
      document.getElementById('change-pin-form').reset();
      statusEl.textContent = 'Owner PIN updated successfully.';
      statusEl.hidden = false;
    });

    applyPreset(state.activePreset);
    if (window.location.hash === '#admin') openAdminModal();
  }

  ['m1', 'm2', 'm3', 'm4'].forEach((id) => {
    const radio = document.getElementById(id);
    if (radio) radio.addEventListener('change', syncMoodPanels);
  });

  renderAll();
  syncMoodPanels();
  initAdminPortal();
})();
