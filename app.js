(() => {
  const STORAGE_KEY = 'winter_europe_2027_trip_v1';

  const DEFAULT_TRIP = {
    title: 'Zakopane Ski, Krakow & Budapest',
    subtitle: 'EMA → Krakow → Zakopane → Krakow → Budapest → EMA',
    dates: '23 Jan – 29 Jan 2027',
    currency: '£',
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
      },
      {
        id: 'a-5',
        text: 'Confirm exact flight times & baggage allowance for EMA ↔ KRK & KRK → BUD',
        tag: 'Booking',
        owner: 'Both',
        notes: 'PNRs: J78G3A, HZCQQI. FR1724 (23 Jan) currently flagged UNCERTAIN; FR9751 (27 Jan, Buzz RR) & FR221 (29 Jan) logged. No meals or free checked bag.',
        done: true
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
            notes: 'Ryanair FR1724 · Economy · UNCERTAIN · No meals, no free checked baggage (local times).'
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
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, '&#' + '39;');
  };

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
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

  function loadInitialTrip() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#trip=')) {
      try {
        const compressed = hash.slice(6);
        const decompressed = LZString.decompressFromEncodedURIComponent(compressed);
        if (decompressed) {
          const parsed = JSON.parse(decompressed);
          if (parsed && Array.isArray(parsed.days)) {
            if (!Array.isArray(parsed.actions)) parsed.actions = [];
            tripData = parsed;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
            document.getElementById('shared-banner').classList.remove('hidden');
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
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed.actions)) parsed.actions = [];
        tripData = parsed;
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
    renderHotels();
    renderDayFilter();
    renderDays();
    lucide.createIcons();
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
          <div class="hotel-meta-row"><i data-lucide="calendar-check"></i><span>In: ${esc(h.checkIn)} → Out: ${esc(h.checkOut)}</span></div>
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
    const currentVal = activeDayFilter;
    select.innerHTML = `<option value="all">All Days (${tripData.days.length})</option>`;
    tripData.days.forEach((day, idx) => {
      const opt = document.createElement('option');
      opt.value = day.id;
      opt.textContent = `Day ${idx + 1}: ${day.date}`;
      select.appendChild(opt);
    });
    if ([...
