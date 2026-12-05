(() => {
  const STORAGE_KEY = 'wanderly_trip_data_v1';

  const SAMPLE_TRIP = {
    title: 'Kyoto & Osaka Autumn Escape',
    subtitle: 'Temples, specialty coffee, scenic trains, and street food.',
    dates: 'Oct 14 – Oct 16, 2026',
    currency: '$',
    hotels: [
      {
        id: 'h-1',
        name: 'Ace Hotel Kyoto',
        address: '245-2 Kurumayacho, Nakagyo Ward, Kyoto',
        checkIn: 'Oct 14, 3:00 PM',
        checkOut: 'Oct 16, 11:00 AM',
        bookingRef: '#KYO-99214',
        cost: 540,
        notes: 'Connected directly to Karasuma Oike Station. Stumptown Coffee in lobby.'
      }
    ],
    days: [
      {
        id: 'd-1',
        date: 'Wednesday, Oct 14',
        theme: 'Higashiyama Temples & Gion Evening',
        items: [
          {
            id: 'i-101',
            time: '09:30 AM',
            category: 'sightseeing',
            title: 'Kiyomizu-dera Temple',
            location: 'Kiyomizu-dera, Kyoto',
            cost: 5,
            notes: 'Arrive early before tour buses; walk down Sannenzaka & Ninenzaka streets.'
          },
          {
            id: 'i-102',
            time: '12:30 PM',
            category: 'food',
            title: '% Arabica Kyoto Higashiyama & Lunch',
            location: 'Hoshinocho, Higashiyama Ward, Kyoto',
            cost: 28,
            notes: 'Grab a Kyoto Latte and soba noodles nearby.'
          },
          {
            id: 'i-103',
            time: '06:30 PM',
            category: 'food',
            title: 'Pontocho Alley Izakaya Dinner',
            location: 'Pontocho Alley, Kyoto',
            cost: 65,
            notes: 'Walk along the Kamogawa River after dinner.'
          }
        ]
      },
      {
        id: 'd-2',
        date: 'Thursday, Oct 15',
        theme: 'Arashiyama Bamboo & Scenic Train',
        items: [
          {
            id: 'i-201',
            time: '08:30 AM',
            category: 'sightseeing',
            title: 'Arashiyama Bamboo Grove & Tenryu-ji',
            location: 'Arashiyama, Kyoto',
            cost: 8,
            notes: 'Enter through the North Gate of Tenryu-ji garden.'
          },
          {
            id: 'i-202',
            time: '11:30 AM',
            category: 'transit',
            title: 'Sagano Romantic Train',
            location: 'Torokko Saga Station, Kyoto',
            cost: 12,
            notes: 'Book Car #5 (open-air) in advance.'
          },
          {
            id: 'i-203',
            time: '03:00 PM',
            category: 'shopping',
            title: 'Nishiki Market & Teramachi',
            location: 'Nishiki Market, Kyoto',
            cost: 40,
            notes: 'Try matcha warabimochi and pick up Japanese ceramics.'
          }
        ]
      },
      {
        id: 'd-3',
        date: 'Friday, Oct 16',
        theme: 'Osaka Day Trip & Dotonbori Food Crawl',
        items: [
          {
            id: 'i-301',
            time: '10:00 AM',
            category: 'transit',
            title: 'JR Special Rapid Train to Osaka',
            location: 'Kyoto Station',
            cost: 6,
            notes: '29-minute ride directly to Osaka Station.'
          },
          {
            id: 'i-302',
            time: '01:00 PM',
            category: 'food',
            title: 'Kuromon Ichiba Market & Dotonbori',
            location: 'Dotonbori, Osaka',
            cost: 50,
            notes: 'Takoyaki, okonomiyaki, and Glico Running Man photo.'
          }
        ]
      }
    ]
  };

  let tripData = null;
  let activeDayFilter = 'all';

  // Utility: Generate unique ID
  const uid = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  // Utility: Escape HTML to prevent XSS
  const esc = (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"')
      .replace(/'/g, ''');
  };

  // Utility: Show Toast Notification
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // Persistence: Save to localStorage
  function saveTrip() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      showToast('Warning: Browser storage full. Export JSON to back up.');
    }
    renderAll();
  }

  // Persistence: Load from URL Hash -> localStorage -> Sample Data
  function loadInitialTrip() {
    const hash = window.location.hash;
    if (hash && hash.startsWith('#trip=')) {
      try {
        const compressed = hash.slice(6);
        const decompressed = LZString.decompressFromEncodedURIComponent(compressed);
        if (decompressed) {
          const parsed = JSON.parse(decompressed);
          if (parsed && Array.isArray(parsed.days)) {
            tripData = parsed;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
            document.getElementById('shared-banner').classList.remove('hidden');
            // Clean URL hash cleanly without reloading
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
        tripData = JSON.parse(saved);
        return;
      } catch (e) {
        console.warn('Corrupted localStorage data, falling back to sample.');
      }
    }

    tripData = JSON.parse(JSON.stringify(SAMPLE_TRIP));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tripData));
  }

  // Calculate Totals
  function computeStats() {
    const totalDays = tripData.days.length;
    const totalHotels = tripData.hotels.length;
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

    return { totalDays, totalPlaces, totalHotels, totalCost };
  }

  // Render All Sections
  function renderAll() {
    renderHero();
    renderHotels();
    renderDayFilter();
    renderDays();
    lucide.createIcons();
  }

  function renderHero() {
    document.getElementById('trip-title-display').textContent = tripData.title || 'Untitled Trip';
    document.getElementById('trip-subtitle-display').textContent = tripData.subtitle || '';
    document.getElementById('trip-dates-display').textContent = tripData.dates || 'Dates TBD';

    const { totalDays, totalPlaces, totalHotels, totalCost } = computeStats();
    const cur = tripData.currency || '$';
    document.getElementById('stat-days').textContent = totalDays;
    document.getElementById('stat-places').textContent = totalPlaces;
    document.getElementById('stat-hotels').textContent = totalHotels;
    document.getElementById('stat-cost').textContent = `${cur}${totalCost.toLocaleString()}`;
  }

  function renderHotels() {
    const grid = document.getElementById('hotels-grid');
    const cur = tripData.currency || '$';

    if (!tripData.hotels.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No accommodations added yet. Click <strong>Add Stay</strong> to record your hotel or Airbnb.</div>`;
      return;
    }

    grid.innerHTML = tripData.hotels
      .map(
        (h) => `
      <article class="hotel-card">
        <div class="hotel-card-top">
          <h3 class="hotel-name">${esc(h.name)}</h3>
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
              ? `<div class="hotel-meta-row"><i data-lucide="ticket"></i><span>${h.bookingRef ? `Ref: ${esc(h.bookingRef)}` : ''}${h.bookingRef && Number(h.cost) > 0 ? ' · ' : ''}${Number(h.cost) > 0 ? `${esc(cur)}${Number(h.cost).toLocaleString()}` : ''}</span></div>`
              : ''
          }
        </div>
        ${h.notes ? `<p class="hotel-notes">${esc(h.notes)}</p>` : ''}
      </article>
    `
      )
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
    if ([...select.options].some((o) => o.value === currentVal)) {
      select.value = currentVal;
    } else {
      activeDayFilter = 'all';
      select.value = 'all';
    }
  }

  function renderDays() {
    const container = document.getElementById('days-container');
    const cur = tripData.currency || '$';

    if (!tripData.days.length) {
      container.innerHTML = `<div class="empty-state">Your itinerary is empty. Click <strong>Add Day</strong> to start planning your schedule!</div>`;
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
    document.getElementById('input-trip-currency').value = tripData.currency || '$';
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
    tripData.currency = document.getElementById('input-trip-currency').value.trim() || '$';
    closeModal('modal-trip');
    saveTrip();
    showToast('Trip details updated.');
  });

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
    lucide.createIcons();
  });

  // Share Link (Zero-Backend URL Encoding)
  document.getElementById('btn-share-link').addEventListener('click', async () => {
    try {
      const compressed = LZString.compressToEncodedURIComponent(JSON.stringify(tripData));
      const baseUrl = window.location.origin + window.location.pathname;
      const shareUrl = `${baseUrl}#trip=${compressed}`;
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable link copied! Anyone with this link will see your latest edits.');
    } catch (err) {
      console.error('Clipboard error:', err);
      showToast('Could not copy automatically—use Export JSON instead.');
    }
  });

  document.getElementById('btn-dismiss-banner').addEventListener('click', () => {
    document.getElementById('shared-banner').classList.add('hidden');
  });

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
        tripData = imported;
        saveTrip();
        showToast('Trip imported successfully!');
      } catch (err) {
        alert('Invalid JSON file. Please select a valid Wanderly trip export.');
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

  // Reset to Sample
  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('Reset everything back to the sample Kyoto & Osaka trip? Your current unsaved edits will be overwritten.')) {
      return;
    }
    tripData = JSON.parse(JSON.stringify(SAMPLE_TRIP));
    activeDayFilter = 'all';
    saveTrip();
    showToast('Reset to sample itinerary.');
  });

  // Boot
  loadInitialTrip();
  renderAll();
})();
