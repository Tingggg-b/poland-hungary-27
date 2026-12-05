(() => {
  const STORAGE_KEY = 'winter_europe_2027_trip_v1';

  const DEFAULT_TRIP = {
    title: 'Zakopane Ski, Krakow & Budapest',
    subtitle: 'EMA → Krakow → Zakopane → Krakow → Budapest → EMA',
    dates: '23 Jan – 29 Jan 2027',
    currency: '£',
    flights: [
      {
        id: 'f-1',
        leg: 'Leg 1 · Sat, 23 Jan 2027',
        flightNo: 'Ryanair FR1724',
        route: 'EMA → KRK',
        times: '07:15 – 10:45 (Local)',
        pnr: 'J78G3A, HZCQQI',
        notes: 'Economy · No meals, no free checked baggage'
      },
      {
        id: 'f-2',
        leg: 'Leg 2 · Wed, 27 Jan 2027',
        flightNo: 'Ryanair FR9751 (Buzz Air RR)',
        route: 'KRK → BUD T2',
        times: '10:25 – 11:35 (Local)',
        pnr: 'J78G3A, HZCQQI',
        notes: 'Economy · Operated by Buzz Air RR · No meals, no free checked baggage'
      },
      {
        id: 'f-3',
        leg: 'Leg 3 · Fri, 29 Jan 2027',
        flightNo: 'Ryanair FR221',
        route: 'BUD → EMA',
        times: '11:15 – 13:00 (Local)',
        pnr: 'J78G3A, HZCQQI',
        notes: 'Homebound flight'
      }
    ],
    actions: [
      {
        id: 'a-1',
        text: 'Decide & book Krakow hotel for 1 night (26 Jan)',
        tag: 'Accommodation',
        owner: 'Both',
        notes: 'Pick a hotel near Krakow Old Town / Glowny station for easy city walk & morning airport transfer on 27 Jan.',
        done: false
      },
      {
        id: 'a-2',
        text: 'Confirm Krakow Airport (KRK) → Zakopane transfer option',
        tag: 'Transport',
        owner: 'Both',
        notes: 'Compare private transfer vs. FlixBus / Szwagropol bus from Krakow.',
        done: false
      },
      {
        id: 'a-3',
        text: 'Choose Zakopane ski slopes, ski pass & equipment rental',
        tag: 'Skiing',
        owner: 'Both',
        notes: 'Decide between Bialka Tatrzanska (Kotelnica), Szymoszkowa, or Kasprowy Wierch.',
        done: false
      },
      {
        id: 'a-4',
        text: 'Book Budapest Danube River Cruise & Buda Castle tickets',
        tag: 'Activities',
        owner: 'Both',
        notes: 'Decide between evening sightseeing prosecco cruise vs. dinner cruise on 27 or 28 Jan.',
        done: false
      }
    ],
    hotels: [
      {
        id: 'h-1',
        name: 'Villa Miodula',
        status: 'Confirmed',
        address: 'Zakopane, Poland',
        checkIn: '23 Jan 2027',
        checkOut: '26 Jan 2027 (3 Nights)',
        bookingRef: '',
        cost: 0,
        notes: 'Base for Zakopane ski trip.'
      },
      {
        id: 'h-2',
        name: 'Krakow Hotel (TBC)',
        status: 'TBC',
        address: 'Krakow, Poland',
        checkIn: '26 Jan 2027',
        checkOut: '27 Jan 2027 (1 Night)',
        bookingRef: 'To Be Confirmed',
        cost: 0,
        notes: '1-night stopover before flying from Krakow to Budapest.'
      },
      {
        id: 'h-3',
        name: 'InterContinental Budapest',
        status: 'Confirmed',
        address: 'Apaczai Csere Janos u. 12-14, Budapest, Hungary',
        checkIn: '27 Jan 2027',
        checkOut: '29 Jan 2027 (2 Nights)',
        bookingRef: 'Classic Queen Room with River View',
        cost: 0,
        notes: 'Danube riverfront location right next to Chain Bridge.'
      }
    ],
    days: [
      {
        id: 'd-1',
        date: 'Saturday, 23 Jan 2027',
        theme: 'Fly EMA → Krakow & Transfer to Zakopane',
        items: [
          {
            id: 'i-101',
            time: '07:15 – 10:45',
            category: 'flight',
            title: 'Flight FR1724 (PNR: J78G3A / HZCQQI): East Midlands (EMA) → Krakow (KRK)',
            location: 'East Midlands Airport',
            cost: 0,
            notes: 'Ryanair FR1724 · Economy · No meals, no free checked baggage (local times).'
          },
          {
            id: 'i-102',
            time: 'Afternoon',
            category: 'transit',
            title: 'Transfer from Krakow to Zakopane (~2–2.5 hrs)',
            location: 'Zakopane, Poland',
            cost: 0,
            notes: 'Travel south into the Tatra Mountains.'
          },
          {
            id: 'i-103',
            time: 'Check-in',
            category: 'activity',
            title: 'Check in at Villa Miodula & Evening Stroll on Krupowki Street',
            location: 'Villa Miodula, Zakopane',
            cost: 0,
            notes: 'Pick up ski rentals in the evening if skiing early next morning.'
          }
        ]
      },
      {
        id: 'd-2',
        date: 'Sunday, 24 Jan 2027',
        theme: 'Zakopane Ski Day 1',
        items: [
          {
            id: 'i-201',
            time: 'Full Day',
            category: 'skiing',
            title: 'Skiing in Zakopane',
            location: 'Zakopane, Poland',
            cost: 0,
            notes: 'Add chosen ski resort (e.g., Kotelnica Bialczanska or Szymoszkowa).'
          },
          {
            id: 'i-202',
            time: 'Evening',
            category: 'food',
            title: 'Highlander Dinner & Thermal Baths (Optional)',
            location: 'Zakopane, Poland',
            cost: 0,
            notes: 'Try oscypek smoked cheese and mulled wine.'
          }
        ]
      },
      {
        id: 'd-3',
        date: 'Monday, 25 Jan 2027',
        theme: 'Zakopane Ski Day 2',
        items: [
          {
            id: 'i-301',
            time: 'Full Day',
            category: 'skiing',
            title: 'Skiing in Zakopane',
            location: 'Zakopane, Poland',
            cost: 0,
            notes: 'Second full day on the slopes.'
          }
        ]
      },
      {
        id: 'd-4',
        date: 'Tuesday, 26 Jan 2027',
        theme: 'Return to Krakow & City Walk',
        items: [
          {
            id: 'i-401',
            time: 'Morning',
            category: 'transit',
            title: 'Check out Villa Miodula & Travel back to Krakow',
            location: 'Krakow, Poland',
            cost: 0,
            notes: 'Drop luggage at Krakow hotel (TBC).'
          },
          {
            id: 'i-402',
            time: 'Afternoon',
            category: 'sightseeing',
            title: 'Krakow Old Town City Walk',
            location: 'Rynek Glowny, Krakow',
            cost: 0,
            notes: 'Main Market Square, St. Mary’s Basilica, Cloth Hall, and Wawel Castle exterior.'
          }
        ]
      },
      {
        id: 'd-5',
        date: 'Wednesday, 27 Jan 2027',
        theme: 'Fly Krakow → Budapest & Danube Cruise',
        items: [
          {
            id: 'i-501',
            time: '10:25 – 11:35',
            category: 'flight',
            title: 'Flight FR9751 (PNR: J78G3A / HZCQQI): Krakow (KRK) → Budapest (BUD T2)',
            location: 'Krakow John Paul II International Airport',
            cost: 0,
            notes: 'Ryanair FR9751 · Economy · Operated by Buzz Air RR · No meals, no free checked baggage (local times).'
          },
          {
            id: 'i-502',
            time: 'Check-in',
            category: 'activity',
            title: 'Check in at InterContinental Budapest',
            location: 'InterContinental Budapest',
            cost: 0,
            notes: 'Enjoy river view room overlooking Szechenyi Chain Bridge.'
          },
          {
            id: 'i-503',
            time: 'Evening',
            category: 'sightseeing',
            title: 'Danube River Evening Cruise',
            location: 'Danube River, Budapest',
            cost: 0,
            notes: 'See Hungarian Parliament Building illuminated from the water.'
          }
        ]
      },
      {
        id: 'd-6',
        date: 'Thursday, 28 Jan 2027',
        theme: 'Buda Castle & Budapest Exploration',
        items: [
          {
            id: 'i-601',
            time: 'Morning',
            category: 'sightseeing',
            title: 'Buda Castle & Fisherman’s Bastion',
            location: 'Buda Castle, Budapest',
            cost: 0,
            notes: 'Walk across Chain Bridge and take the funicular or walk up Castle Hill.'
          },
          {
            id: 'i-602',
            time: 'Afternoon',
            category: 'food',
            title: 'Pest Side Stroll & Hungarian Cafe / Thermal Bath',
            location: 'Budapest, Hungary',
            cost: 0,
            notes: 'St. Stephen’s Basilica, New York Cafe, or Szechenyi Baths.'
          }
        ]
      },
      {
        id: 'd-7',
        date: 'Friday, 29 Jan 2027',
        theme: 'Fly Back to East Midlands (EMA)',
        items: [
          {
            id: 'i-701',
            time: 'Morning',
            category: 'transit',
            title: 'Check out InterContinental Budapest & Transfer to BUD Airport',
            location: 'Budapest Ferenc Liszt International Airport',
            cost: 0,
            notes: 'Allow ~35–45 mins by taxi/Bolt from riverfront.'
          },
          {
            id: 'i-702',
            time: '11:15 – 13:00',
            category: 'flight',
            title: 'Flight FR221 (PNR: J78G3A / HZCQQI): Budapest (BUD) → East Midlands (EMA)',
            location: 'Budapest Ferenc Liszt International Airport',
            cost: 0,
            notes: 'Ryanair FR221 · Homebound flight (local times).'
          }
        ]
      }
    ]
  };

  let tripData = null;
  let activeDayFilter = 'all';

  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  const esc = (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#' + '39;');
  };

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function saveTrip() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      showToast('Warning: Browser storage full. Export JSON to back up.');
    }
    renderAll();
  }

  function normalizeTrip(raw) {
    const base = JSON.parse(JSON.stringify(DEFAULT_TRIP));
    if (!raw || typeof raw !== 'object') return base;

    const merged = {
      ...base,
      ...raw,
      flights: Array.isArray(raw.flights) && raw.flights.length ? raw.flights : base.flights,
      actions: Array.isArray(raw.actions) ? raw.actions : base.actions,
      hotels: Array.isArray(raw.hotels) ? raw.hotels : base.hotels,
      days: Array.isArray(raw.days) && raw.days.length ? raw.days : base.days
    };

    // Remove legacy flight confirmation action if present from older saved state
    merged.actions = merged.actions.filter(
      (a) => !(a && typeof a.text === 'string' && a.text.includes('Confirm exact flight times'))
    );

    // Strip legacy UNCERTAIN label from Day 1 flight if present from older saved state
    merged.days.forEach((day) => {
      if (!Array.isArray(day.items)) return;
      day.items.forEach((item) => {
        if (item && typeof item.notes === 'string') {
          item.notes = item.notes.replace(/\s*·\s*UNCERTAIN/gi, '').replace(/UNCERTAIN\s*·\s*/gi, '');
        }
      });
    });

    return merged;
  }

  function loadInitialTrip() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#trip=')) {
      try {
        const compressed = hash.slice(6);
        const decompressed = LZString.decompressFromEncodedURIComponent(compressed);
        if (decompressed) {
          const parsed = JSON.parse(decompressed);
          if (parsed && Array.isArray(parsed.days)) {
            tripData = normalizeTrip(parsed);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
            const banner = document.getElementById('shared-banner');
            if (banner) banner.classList.remove('hidden');
            history.replaceState(null, '', window.location.pathname + window.location.search);
            return;
          }
        }
      } catch (err) {
        console.warn('Invalid shared trip hash:', err);
        showToast('Could not read shared link; loaded saved trip instead.');
      }
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        tripData = normalizeTrip(JSON.parse(saved));
        return;
      } catch (e) {
        console.warn('Corrupted localStorage data, falling back to default.');
      }
    }

    tripData = JSON.parse(JSON.stringify(DEFAULT_TRIP));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
  }

  function computeStats() {
    const totalDays = tripData.days.length;
    const totalHotels = tripData.hotels.length;
    const pendingActions = tripData.actions.filter((a) => !a.done).length;
    let totalPlaces = 0;
    let totalCost = 0;

    tripData.hotels.forEach((h) => {
      totalCost += Number(h.cost) || 0;
    });

    tripData.days.forEach((d) => {
      totalPlaces += d.items.length;
      d.items.forEach((item) => {
        totalCost += Number(item.cost) || 0;
      });
    });

    return { totalDays, totalPlaces, totalHotels, pendingActions, totalCost };
  }

  function renderAll() {
    renderHero();
    renderActions();
    renderFlights();
    renderHotels();
    renderDayFilter();
    renderDays();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function renderHero() {
    document.getElementById('trip-title-display').textContent = tripData.title || 'Untitled Trip';
    document.getElementById('trip-subtitle-display').textContent = tripData.subtitle || '';
    document.getElementById('trip-dates-display').textContent = tripData.dates || 'Dates TBD';

    const { totalDays, totalPlaces, totalHotels, pendingActions, totalCost } = computeStats();
    const cur = tripData.currency || '£';
    document.getElementById('stat-days').textContent = totalDays;
    document.getElementById('stat-places').textContent = totalPlaces;
    document.getElementById('stat-hotels').textContent = totalHotels;
    document.getElementById('stat-actions').textContent = pendingActions;
    document.getElementById('stat-cost').textContent = `${cur}${totalCost.toLocaleString()}`;
  }

  function renderActions() {
    const list = document.getElementById('actions-list');
    if (!list) return;

    if (!tripData.actions.length) {
      list.innerHTML = `<div class="empty-state">No pending decisions! Click <strong>Add Action</strong> if anything else comes up to decide.</div>`;
      return;
    }

    const sorted = [...tripData.actions].sort((a, b) => Number(a.done) - Number(b.done));

    list.innerHTML = sorted
      .map(
        (act) => `
      <div class="action-card ${act.done ? 'completed' : ''}">
        <div class="action-left">
          <input
            type="checkbox"
            class="action-checkbox"
            ${act.done ? 'checked' : ''}
            onchange="toggleAction('${esc(act.id)}')"
            aria-label="Mark action completed"
          />
          <div class="action-content">
            <div class="action-title-row">
              <span class="action-title">${esc(act.text)}</span>
              ${act.tag ? `<span class="action-tag">${esc(act.tag)}</span>` : ''}
              ${act.owner ? `<span class="action-owner">${esc(act.owner)}</span>` : ''}
            </div>
            ${act.notes ? `<p class="action-notes">${esc(act.notes)}</p>` : ''}
          </div>
        </div>
        <div class="action-controls no-print">
          <button class="btn-icon" onclick="openEditAction('${esc(act.id)}')" title="Edit action" aria-label="Edit action">
            <i data-lucide="pencil"></i>
          </button>
          <button class="btn-icon danger" onclick="deleteAction('${esc(act.id)}')" title="Delete action" aria-label="Delete action">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>
    `
      )
      .join('');
  }

  function renderFlights() {
    const hotelsGrid = document.getElementById('hotels-grid');
    if (!hotelsGrid) return;

    const hotelsSection = hotelsGrid.closest('section') || hotelsGrid.parentElement;
    if (!hotelsSection || !hotelsSection.parentElement) return;

    let flightSection = document.getElementById('flights-section');
    if (!flightSection) {
      flightSection = document.createElement('section');
      flightSection.id = 'flights-section';
      flightSection.className = hotelsSection.className || 'section-card';
      hotelsSection.parentElement.insertBefore(flightSection, hotelsSection);
    }

    const flights = Array.isArray(tripData.flights) ? tripData.flights : [];
    const cardsHtml = flights
      .map(
        (f) => `
      <article class="hotel-card">
        <div class="hotel-card-top">
          <div class="hotel-title-wrap">
            <span class="status-badge confirmed">${esc(f.leg)}</span>
            <h3 class="hotel-name">${esc(f.flightNo)} · ${esc(f.route)}</h3>
          </div>
        </div>
        <div class="hotel-meta">
          <div class="hotel-meta-row"><i data-lucide="clock"></i><span>${esc(f.times)}</span></div>
          ${f.pnr ? `<div class="hotel-meta-row"><i data-lucide="ticket"></i><span>PNR: ${esc(f.pnr)}</span></div>` : ''}
        </div>
        ${f.notes ? `<p class="hotel-notes">${esc(f.notes)}</p>` : ''}
      </article>
    `
      )
      .join('');

    flightSection.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">Flight Summary</h2>
        </div>
      </div>
      <div class="hotels-grid">${cardsHtml}</div>
    `;
  }

  function renderHotels() {
    const grid = document.getElementById('hotels-grid');
    const cur = tripData.currency || '£';

    if (!tripData.hotels.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No accommodations added yet. Click <strong>Add Stay</strong> to record a hotel.</div>`;
      return;
    }

    grid.innerHTML = tripData.hotels
      .map((h) => {
        const isTbc = (h.status || '').toUpperCase() === 'TBC';
        return `
      <article class="hotel-card ${isTbc ? 'status-tbc' : ''}">
        <div class="hotel-card-top">
          <div class="hotel-title-wrap">
            <span class="status-badge ${isTbc ? 'tbc' : 'confirmed'}">${isTbc ? 'TBC / To Book' : 'Confirmed'}</span>
            <h3 class="hotel-name">${esc(h.name)}</h3>
          </div>
          <div class="no-print">
            <button class="btn-icon" onclick="openEditHotel('${esc(h.id)}')" title="Edit stay" aria-label="Edit stay">
              <i data-lucide="pencil"></i>
            </button>
            <button class="btn-icon danger" onclick="deleteHotel('${esc(h.id)}')" title="Delete stay" aria-label="Delete stay">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
        <div class="hotel-meta">
          ${
            h.address
              ? `<div class="hotel-meta-row"><i data-lucide="map-pin"></i><span>${esc(h.address)}</span></div>`
              : ''
          }
          <div class="hotel-meta-row"><i data-lucide="calendar-check"></i><span>In: ${esc(h.checkIn)} &rarr; Out: ${esc(h.checkOut)}</span></div>
          ${
            h.bookingRef || Number(h.cost) > 0
              ? `<div class="hotel-meta-row"><i data-lucide="ticket"></i><span>${h.bookingRef ? `${esc(h.bookingRef)}` : ''}${h.bookingRef && Number(h.cost) > 0 ? ' · ' : ''}${Number(h.cost) > 0 ? `${esc(cur)}${Number(h.cost).toLocaleString()}` : ''}</span></div>`
              : ''
          }
        </div>
        ${h.notes ? `<p class="hotel-notes">${esc(h.notes)}</p>` : ''}
      </article>
    `;
      })
      .join('');
  }

  function renderDayFilter() {
    const select = document.getElementById('day-filter');
    if (!select) return;
    const currentVal = activeDayFilter;
    select.innerHTML = `<option value="all">All Days (${tripData.days.length})</option>`;
    tripData.days.forEach((day, idx) => {
      const opt = document.createElement('option');
      opt.value = day.id;
      opt.textContent = `Day ${idx + 1}: ${day.date}`;
      select.appendChild(opt);
    });
    if ([...select.options].some((o) => o.value === currentVal)) {
      select.value = currentVal;
    } else {
      activeDayFilter = 'all';
      select.value = 'all';
    }
  }

  function renderDays() {
    const container = document.getElementById('days-container');
    const cur = tripData.currency || '£';

    if (!tripData.days.length) {
      container.innerHTML = `<div class="empty-state">Your itinerary is empty. Click <strong>Add Day</strong> to start planning!</div>`;
      return;
    }

    const visibleDays =
      activeDayFilter === 'all'
        ? tripData.days
        : tripData.days.filter((d) => d.id === activeDayFilter);

    container.innerHTML = visibleDays
      .map((day) => {
        const dayIndex = tripData.days.findIndex((d) => d.id === day.id) + 1;
        const itemsHtml = day.items.length
          ? day.items
              .map((item, idx) => {
                const mapUrl = item.location
                  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`
                  : '';
                return `
              <div class="schedule-item">
                <div class="item-time">${esc(item.time)}</div>
                <div class="item-body">
                  <div class="item-title-row">
                    <span class="item-title">${esc(item.title)}</span>
                    <span class="cat-badge cat-${esc(item.category || 'sightseeing')}">${esc(item.category || 'sightseeing')}</span>
                  </div>
                  <div class="item-details">
                    ${
                      item.location
                        ? `<a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="item-detail-link"><i data-lucide="map-pin"></i><span>${esc(item.location)}</span></a>`
                        : ''
                    }
                    ${
                      Number(item.cost) > 0
                        ? `<span class="item-cost"><i data-lucide="banknote"></i><span>${esc(cur)}${Number(item.cost).toLocaleString()}</span></span>`
                        : ''
                    }
                  </div>
                  ${item.notes ? `<p class="item-notes">${esc(item.notes)}</p>` : ''}
                </div>
                <div class="item-actions no-print">
                  ${
                    idx > 0
                      ? `<button class="btn-icon" onclick="moveItem('${esc(day.id)}', '${esc(item.id)}', -1)" title="Move up" aria-label="Move up"><i data-lucide="arrow-up"></i></button>`
                      : ''
                  }
                  ${
                    idx < day.items.length - 1
                      ? `<button class="btn-icon" onclick="moveItem('${esc(day.id)}', '${esc(item.id)}', 1)" title="Move down" aria-label="Move down"><i data-lucide="arrow-down"></i></button>`
                      : ''
                  }
                  <button class="btn-icon" onclick="openEditItem('${esc(day.id)}', '${esc(item.id)}')" title="Edit stop" aria-label="Edit stop">
                    <i data-lucide="pencil"></i>
                  </button>
                  <button class="btn-icon danger" onclick="deleteItem('${esc(day.id)}', '${esc(item.id)}')" title="Delete stop" aria-label="Delete stop">
                    <i data-lucide="trash-2"></i>
                  </button>
                </div>
              </div>
            `;
              })
              .join('')
          : `<div class="empty-state">No places scheduled for this day yet. Click <strong>+ Add Stop</strong> above.</div>`;

        return `
        <article class="day-card">
          <div class="day-header">
            <div class="day-title-group">
              <span class="day-pill">Day ${dayIndex}</span>
              <div>
                <h3 class="day-heading">${esc(day.theme)}</h3>
                <span class="day-date">${esc(day.date)}</span>
              </div>
            </div>
            <div class="day-controls no-print">
              <button class="btn btn-pastel-mint" onclick="openAddItem('${esc(day.id)}')">
                <i data-lucide="plus"></i>
                <span>Add Stop</span>
              </button>
              <button class="btn-icon" onclick="openEditDay('${esc(day.id)}')" title="Edit day" aria-label="Edit day">
                <i data-lucide="pencil"></i>
              </button>
              <button class="btn-icon danger" onclick="deleteDay('${esc(day.id)}')" title="Delete day" aria-label="Delete day">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </div>
          <div class="timeline">${itemsHtml}</div>
        </article>
      `;
      })
      .join('');
  }

  // Modal Helpers
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Trip Metadata Edit
  document.getElementById('btn-edit-trip').addEventListener('click', () => {
    document.getElementById('input-trip-title').value = tripData.title || '';
    document.getElementById('input-trip-subtitle').value = tripData.subtitle || '';
    document.getElementById('input-trip-dates').value = tripData.dates || '';
    document.getElementById('input-trip-currency').value = tripData.currency || '£';
    openModal('modal-trip');
  });

  document.getElementById('form-trip').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('input-trip-title').value.trim();
    const dates = document.getElementById('input-trip-dates').value.trim();
    if (!title || !dates) return;

    tripData.title = title;
    tripData.subtitle = document.getElementById('input-trip-subtitle').value.trim();
    tripData.dates = dates;
    tripData.currency = document.getElementById('input-trip-currency').value.trim() || '£';
    closeModal('modal-trip');
    saveTrip();
    showToast('Trip details updated.');
  });

  // Actions Required CRUD
  document.getElementById('btn-add-action').addEventListener('click', () => {
    document.getElementById('modal-action-title').textContent = 'Add Action / Decision';
    document.getElementById('form-action').reset();
    document.getElementById('input-action-id').value = '';
    openModal('modal-action');
  });

  window.openEditAction = (actionId) => {
    const act = tripData.actions.find((a) => a.id === actionId);
    if (!act) return;
    document.getElementById('modal-action-title').textContent = 'Edit Action / Decision';
    document.getElementById('input-action-id').value = act.id;
    document.getElementById('input-action-text').value = act.text;
    document.getElementById('input-action-tag').value = act.tag || 'Accommodation';
    document.getElementById('input-action-owner').value = act.owner || '';
    document.getElementById('input-action-notes').value = act.notes || '';
    openModal('modal-action');
  };

  document.getElementById('form-action').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('input-action-id').value;
    const text = document.getElementById('input-action-text').value.trim();
    if (!text) return;

    const existing = id ? tripData.actions.find((a) => a.id === id) : null;
    const payload = {
      id: id || uid('a'),
      text,
      tag: document.getElementById('input-action-tag').value,
      owner: document.getElementById('input-action-owner').value.trim(),
      notes: document.getElementById('input-action-notes').value.trim(),
      done: existing ? existing.done : false
    };

    if (id) {
      const idx = tripData.actions.findIndex((a) => a.id === id);
      if (idx !== -1) tripData.actions[idx] = payload;
    } else {
      tripData.actions.push(payload);
    }

    closeModal('modal-action');
    saveTrip();
    showToast(id ? 'Action updated.' : 'Action added.');
  });

  window.toggleAction = (actionId) => {
    const act = tripData.actions.find((a) => a.id === actionId);
    if (!act) return;
    act.done = !act.done;
    saveTrip();
  };

  window.deleteAction = (actionId) => {
    if (!confirm('Remove this action item?')) return;
    tripData.actions = tripData.actions.filter((a) => a.id !== actionId);
    saveTrip();
    showToast('Action removed.');
  };

  // Hotels CRUD
  document.getElementById('btn-add-hotel').addEventListener('click', () => {
    document.getElementById('modal-hotel-title').textContent = 'Add Accommodation';
    document.getElementById('form-hotel').reset();
    document.getElementById('input-hotel-id').value = '';
    openModal('modal-hotel');
  });

  window.openEditHotel = (hotelId) => {
    const hotel = tripData.hotels.find((h) => h.id === hotelId);
    if (!hotel) return;
    document.getElementById('modal-hotel-title').textContent = 'Edit Accommodation';
    document.getElementById('input-hotel-id').value = hotel.id;
    document.getElementById('input-hotel-name').value = hotel.name;
    document.getElementById('input-hotel-status').value = hotel.status || 'Confirmed';
    document.getElementById('input-hotel-address').value = hotel.address || '';
    document.getElementById('input-hotel-checkin').value = hotel.checkIn;
    document.getElementById('input-hotel-checkout').value = hotel.checkOut;
    document.getElementById('input-hotel-ref').value = hotel.bookingRef || '';
    document.getElementById('input-hotel-cost').value = hotel.cost || '';
    document.getElementById('input-hotel-notes').value = hotel.notes || '';
    openModal('modal-hotel');
  };

  document.getElementById('form-hotel').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('input-hotel-id').value;
    const name = document.getElementById('input-hotel-name').value.trim();
    const checkIn = document.getElementById('input-hotel-checkin').value.trim();
    const checkOut = document.getElementById('input-hotel-checkout').value.trim();
    if (!name || !checkIn || !checkOut) return;

    const payload = {
      id: id || uid('h'),
      name,
      status: document.getElementById('input-hotel-status').value,
      address: document.getElementById('input-hotel-address').value.trim(),
      checkIn,
      checkOut,
      bookingRef: document.getElementById('input-hotel-ref').value.trim(),
      cost: Math.max(0, Number(document.getElementById('input-hotel-cost').value) || 0),
      notes: document.getElementById('input-hotel-notes').value.trim()
    };

    if (id) {
      const idx = tripData.hotels.findIndex((h) => h.id === id);
      if (idx !== -1) tripData.hotels[idx] = payload;
    } else {
      tripData.hotels.push(payload);
    }

    closeModal('modal-hotel');
    saveTrip();
    showToast(id ? 'Stay updated.' : 'Stay added.');
  });

  window.deleteHotel = (hotelId) => {
    if (!confirm('Remove this accommodation from your trip?')) return;
    tripData.hotels = tripData.hotels.filter((h) => h.id !== hotelId);
    saveTrip();
    showToast('Stay removed.');
  };

  // Days CRUD
  document.getElementById('btn-add-day').addEventListener('click', () => {
    document.getElementById('modal-day-title').textContent = 'Add Itinerary Day';
    document.getElementById('form-day').reset();
    document.getElementById('input-day-id').value = '';
    openModal('modal-day');
  });

  window.openEditDay = (dayId) => {
    const day = tripData.days.find((d) => d.id === dayId);
    if (!day) return;
    document.getElementById('modal-day-title').textContent = 'Edit Day';
    document.getElementById('input-day-id').value = day.id;
    document.getElementById('input-day-date').value = day.date;
    document.getElementById('input-day-theme').value = day.theme;
    openModal('modal-day');
  };

  document.getElementById('form-day').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('input-day-id').value;
    const date = document.getElementById('input-day-date').value.trim();
    const theme = document.getElementById('input-day-theme').value.trim();
    if (!date || !theme) return;

    if (id) {
      const day = tripData.days.find((d) => d.id === id);
      if (day) {
        day.date = date;
        day.theme = theme;
      }
    } else {
      tripData.days.push({
        id: uid('d'),
        date,
        theme,
        items: []
      });
    }

    closeModal('modal-day');
    saveTrip();
    showToast(id ? 'Day updated.' : 'New day added.');
  });

  window.deleteDay = (dayId) => {
    if (!confirm('Delete this entire day and all its scheduled stops?')) return;
    tripData.days = tripData.days.filter((d) => d.id !== dayId);
    saveTrip();
    showToast('Day deleted.');
  };

  // Schedule Items CRUD
  window.openAddItem = (dayId) => {
    document.getElementById('modal-item-title').textContent = 'Add Schedule Stop';
    document.getElementById('form-item').reset();
    document.getElementById('input-item-day-id').value = dayId;
    document.getElementById('input-item-id').value = '';
    openModal('modal-item');
  };

  window.openEditItem = (dayId, itemId) => {
    const day = tripData.days.find((d) => d.id === dayId);
    if (!day) return;
    const item = day.items.find((i) => i.id === itemId);
    if (!item) return;

    document.getElementById('modal-item-title').textContent = 'Edit Schedule Stop';
    document.getElementById('input-item-day-id').value = dayId;
    document.getElementById('input-item-id').value = item.id;
    document.getElementById('input-item-time').value = item.time;
    document.getElementById('input-item-category').value = item.category || 'sightseeing';
    document.getElementById('input-item-title').value = item.title;
    document.getElementById('input-item-location').value = item.location || '';
    document.getElementById('input-item-cost').value = item.cost || '';
    document.getElementById('input-item-notes').value = item.notes || '';
    openModal('modal-item');
  };

  document.getElementById('form-item').addEventListener('submit', (e) => {
    e.preventDefault();
    const dayId = document.getElementById('input-item-day-id').value;
    const itemId = document.getElementById('input-item-id').value;
    const time = document.getElementById('input-item-time').value.trim();
    const title = document.getElementById('input-item-title').value.trim();
    if (!dayId || !time || !title) return;

    const day = tripData.days.find((d) => d.id === dayId);
    if (!day) return;

    const payload = {
      id: itemId || uid('i'),
      time,
      category: document.getElementById('input-item-category').value,
      title,
      location: document.getElementById('input-item-location').value.trim(),
      cost: Math.max(0, Number(document.getElementById('input-item-cost').value) || 0),
      notes: document.getElementById('input-item-notes').value.trim()
    };

    if (itemId) {
      const idx = day.items.findIndex((i) => i.id === itemId);
      if (idx !== -1) day.items[idx] = payload;
    } else {
      day.items.push(payload);
    }

    closeModal('modal-item');
    saveTrip();
    showToast(itemId ? 'Stop updated.' : 'Stop added to schedule.');
  });

  window.deleteItem = (dayId, itemId) => {
    if (!confirm('Remove this stop from the schedule?')) return;
    const day = tripData.days.find((d) => d.id === dayId);
    if (!day) return;
    day.items = day.items.filter((i) => i.id !== itemId);
    saveTrip();
    showToast('Stop removed.');
  };

  window.moveItem = (dayId, itemId, direction) => {
    const day = tripData.days.find((d) => d.id === dayId);
    if (!day) return;
    const idx = day.items.findIndex((i) => i.id === itemId);
    const targetIdx = idx + direction;
    if (idx === -1 || targetIdx < 0 || targetIdx >= day.items.length) return;
    const [moved] = day.items.splice(idx, 1);
    day.items.splice(targetIdx, 0, moved);
    saveTrip();
  };

  // Filter Listener
  document.getElementById('day-filter').addEventListener('change', (e) => {
    activeDayFilter = e.target.value;
    renderDays();
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  });

  // Share Link (Zero-Backend URL Encoding)
  document.getElementById('btn-share-link').addEventListener('click', async () => {
    try {
      const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(tripData));
      const baseUrl = window.location.origin + window.location.pathname;
      const shareUrl = `${baseUrl}#trip=${compressed}`;
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable link copied! Send it to share your latest edits.');
    } catch (err) {
      console.error('Clipboard error:', err);
      showToast('Could not copy automatically—use Export JSON instead.');
    }
  });

  const dismissBannerBtn = document.getElementById('btn-dismiss-banner');
  if (dismissBannerBtn) {
    dismissBannerBtn.addEventListener('click', () => {
      document.getElementById('shared-banner').classList.add('hidden');
    });
  }

  // Export JSON
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(tripData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (tripData.title || 'trip').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `${safeName}-itinerary.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Itinerary exported as JSON.');
  });

  // Import JSON
  document.getElementById('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (!imported || !Array.isArray(imported.days) || !Array.isArray(imported.hotels)) {
          throw new Error('Invalid trip JSON format.');
        }
        tripData = normalizeTrip(imported);
        saveTrip();
        showToast('Trip imported successfully!');
      } catch (err) {
        alert('Invalid JSON file. Please select a valid trip export.');
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  });

  // Print
  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });

  // Reset to Default Trip
  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('Reset everything back to the default Jan 23–29 trip? Your current browser edits will be overwritten.')) {
      return;
    }
    tripData = JSON.parse(JSON.stringify(DEFAULT_TRIP));
    activeDayFilter = 'all';
    saveTrip();
    showToast('Reset to default trip.');
  });

  // Boot
  loadInitialTrip();
  renderAll();
})();
