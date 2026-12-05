document.addEventListener('DOMContentLoaded', () => {
  const isGuest = window.UBParkirAuth
    ? window.UBParkirAuth.isGuest()
    : (sessionStorage.getItem('ubparkir_role') !== 'sso' && sessionStorage.getItem('ubparkir_logged_in') !== 'true');

  const escapeHtml = window.UBParkirUI && typeof window.UBParkirUI.escapeHtml === 'function'
    ? window.UBParkirUI.escapeHtml
    : (str) => String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function buildAreaTargetUrl(areaName) {
    const encoded = encodeURIComponent(areaName);
    return `area-parkir.html?q=${encoded}&focus=${encoded}`;
  }

  function renderGuestDashboard() {
    const dashGreeting = document.getElementById('dashGreeting');
    const dashSubtitle = document.getElementById('dashSubtitle');
    const guestHeaderActions = document.getElementById('guestHeaderActions');
    const areaSectionTitle = document.getElementById('areaSectionTitle');
    const linkAturArea = document.getElementById('linkAturArea');
    const linkSemuaArea = document.getElementById('linkSemuaArea');
    const favoriteCardsContainer = document.getElementById('favoriteCardsContainer');
    const guestFinderContainer = document.getElementById('guestFinderContainer');
    const prediksiSectionCol = document.getElementById('prediksiSectionCol');
    const quickMenuCol = document.getElementById('quickMenuCol');
    const quickMenuList = document.getElementById('quickMenuList');
    const guestHighlightCards = document.getElementById('guestHighlightCards');
    const searchForm = document.getElementById('guestFacultySearchForm');
    const searchInput = document.getElementById('guestFacultySearch');
    const searchClear = document.getElementById('guestFacultySearchClear');
    const searchDropdown = document.getElementById('guestSearchDropdown');

    if (dashGreeting) dashGreeting.textContent = 'Selamat datang, Tamu';
    if (dashSubtitle) dashSubtitle.textContent = 'Cari fakultas tujuanmu, cek area tersepi, atau buat laporan parkir';
    if (guestHeaderActions) guestHeaderActions.classList.remove('d-none');
    if (areaSectionTitle) areaSectionTitle.textContent = 'Cari area tujuan';
    if (linkAturArea) linkAturArea.classList.add('d-none');
    if (linkSemuaArea) linkSemuaArea.classList.remove('d-none');
    if (favoriteCardsContainer) favoriteCardsContainer.classList.add('d-none');
    if (guestFinderContainer) guestFinderContainer.classList.remove('d-none');
    if (prediksiSectionCol) prediksiSectionCol.classList.add('d-none');
    if (quickMenuCol) quickMenuCol.classList.remove('col-lg-4');
    if (quickMenuList) quickMenuList.classList.add('quick-menu-list--guest');

    const areaCatalog = window.UBParkirData ? window.UBParkirData.AREAS : {};
    const areaList = Object.values(areaCatalog).filter((area) => area.inAreaPage !== false);

    if (guestHighlightCards && areaList.length > 0) {
      const quietest = areaList.reduce((best, curr) => {
        const bestRatio = (best.kapasitas - best.sisa) / best.kapasitas;
        const currRatio = (curr.kapasitas - curr.sisa) / curr.kapasitas;
        return currRatio < bestRatio ? curr : best;
      }, areaList[0]);

      const widest = areaList.reduce((best, curr) => {
        if (curr.kapasitas !== best.kapasitas) {
          return curr.kapasitas > best.kapasitas ? curr : best;
        }
        return curr.sisa > best.sisa ? curr : best;
      }, areaList[0]);

      const highlights = [
        { tag: 'Fakultas Tersepi', icon: 'bi-wind', data: quietest },
        { tag: 'Fakultas Paling Luas', icon: 'bi-arrows-fullscreen', data: widest }
      ];

      guestHighlightCards.innerHTML = highlights.map(({ tag, icon, data }) => `
        <div class="col-12 col-md-6">
          <a href="${buildAreaTargetUrl(data.name)}" class="ub-card ub-card--padded ub-card--interactive ub-card--status-${escapeHtml(data.status)} h-100">
            <span class="guest-highlight-tag">
              <i class="bi ${icon}" aria-hidden="true"></i>
              <span>${escapeHtml(tag)}</span>
            </span>
            <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
              <h3 class="section-title dash-card-title">${escapeHtml(data.name)}</h3>
              <span class="status-badge ${escapeHtml(data.badgeClass)} flex-shrink-0">${escapeHtml(data.statusBadge)}</span>
            </div>
            <div class="d-flex align-items-baseline gap-2 flex-wrap mb-3">
              <span class="kpi-value">${data.sisa}</span>
              <span class="meta-caption">slot tersisa dari <span class="font-mono-data">${data.kapasitas}</span></span>
            </div>
            <div class="ub-progress">
              <div class="ub-progress-bar ub-progress-bar--${escapeHtml(data.status)}" style="width: ${escapeHtml(data.progressWidth)};"></div>
            </div>
            <div class="dashboard-area-footer">
              <span>Lihat di Area Parkir</span>
              <i class="bi bi-chevron-right" aria-hidden="true"></i>
            </div>
          </a>
        </div>
      `).join('');
    }

    if (!searchInput || !searchDropdown || !searchForm) return;

    let activeIndex = -1;

    function getMatches(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      if (!q) return areaList;
      return areaList.filter((area) => {
        const haystack = `${area.name} ${area.keywords || ''} ${area.statusBadge}`.toLowerCase();
        return haystack.includes(q);
      });
    }

    function hideDropdown() {
      searchDropdown.classList.add('d-none');
      searchInput.setAttribute('aria-expanded', 'false');
      activeIndex = -1;
    }

    function renderDropdown(rawQuery) {
      const matches = getMatches(rawQuery);
      activeIndex = -1;

      if (matches.length === 0) {
        searchDropdown.innerHTML = `<div class="guest-search-empty">Fakultas "${escapeHtml(rawQuery.trim())}" tidak ditemukan di Area Parkir.</div>`;
      } else {
        searchDropdown.innerHTML = matches.map((area, idx) => `
          <a href="${buildAreaTargetUrl(area.name)}" class="guest-search-option" role="option" data-option-idx="${idx}" aria-selected="false">
            <div class="min-w-0">
              <div class="fw-bold small text-dark text-truncate">${escapeHtml(area.name)}</div>
              <div class="meta-caption"><span class="font-mono-data">${area.sisa}</span> dari <span class="font-mono-data">${area.kapasitas}</span> slot tersisa</div>
            </div>
            <span class="status-badge ${escapeHtml(area.badgeClass)} flex-shrink-0">${escapeHtml(area.statusBadge)}</span>
          </a>
        `).join('');
      }

      searchDropdown.classList.remove('d-none');
      searchInput.setAttribute('aria-expanded', 'true');
    }

    function updateClearBtn() {
      if (!searchClear) return;
      searchClear.classList.toggle('d-none', searchInput.value.trim().length === 0);
    }

    function setActiveOption(nextIdx) {
      const options = searchDropdown.querySelectorAll('.guest-search-option');
      if (options.length === 0) return;

      if (nextIdx < 0) nextIdx = options.length - 1;
      if (nextIdx >= options.length) nextIdx = 0;

      options.forEach((opt, i) => {
        const isCurrent = i === nextIdx;
        opt.classList.toggle('active', isCurrent);
        opt.setAttribute('aria-selected', String(isCurrent));
      });
      activeIndex = nextIdx;
      options[nextIdx].scrollIntoView({ block: 'nearest' });
    }

    searchInput.addEventListener('focus', () => {
      renderDropdown(searchInput.value);
    });

    searchInput.addEventListener('input', () => {
      updateClearBtn();
      renderDropdown(searchInput.value);
    });

    searchInput.addEventListener('keydown', (e) => {
      const isOpen = !searchDropdown.classList.contains('d-none');
      const options = searchDropdown.querySelectorAll('.guest-search-option');

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!isOpen) renderDropdown(searchInput.value);
        setActiveOption(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) renderDropdown(searchInput.value);
        setActiveOption(activeIndex - 1);
      } else if (e.key === 'Escape') {
        if (isOpen) {
          e.preventDefault();
          hideDropdown();
        } else if (searchInput.value) {
          searchInput.value = '';
          updateClearBtn();
        }
      } else if (e.key === 'Enter' && isOpen && activeIndex >= 0 && options[activeIndex]) {
        e.preventDefault();
        window.location.href = options[activeIndex].getAttribute('href');
      }
    });

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        updateClearBtn();
        renderDropdown('');
        searchInput.focus();
      });
    }

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = searchInput.value.trim();
      if (!raw) {
        window.location.href = 'area-parkir.html';
        return;
      }

      const matches = getMatches(raw);
      if (matches.length === 1) {
        window.location.href = buildAreaTargetUrl(matches[0].name);
      } else {
        window.location.href = `area-parkir.html?q=${encodeURIComponent(raw)}`;
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchForm.contains(e.target)) {
        hideDropdown();
      }
    });
  }

  if (isGuest) {
    renderGuestDashboard();
  } else {
    const areaCatalog = window.UBParkirData ? window.UBParkirData.AREAS : {};
    const favoriteCardsContainer = document.getElementById('favoriteCardsContainer');

    if (favoriteCardsContainer && Object.keys(areaCatalog).length > 0) {
      try {
        const rawFavs = localStorage.getItem('ubparkir_fav_areas');
        if (rawFavs) {
          const favAreas = JSON.parse(rawFavs);
          if (Array.isArray(favAreas) && favAreas.length > 0) {
            favoriteCardsContainer.innerHTML = '';
            const colClass = favAreas.length === 1 ? 'col-12' : favAreas.length === 2 ? 'col-12 col-md-6' : 'col-12 col-md-4';

            favAreas.forEach((areaName) => {
              const data = areaCatalog[areaName];
              if (!data) return;

              const isFilkom = areaName === 'Parkir FILKOM';
              const href = isFilkom ? 'detail-parkir.html' : 'area-parkir.html';
              const actionLabel = isFilkom ? 'Lihat detail area' : 'Lihat semua area';

              const cardCol = document.createElement('div');
              cardCol.className = colClass;
              cardCol.innerHTML = `
                <a href="${href}" class="ub-card ub-card--padded ub-card--interactive ub-card--status-${data.status} h-100">
                  <div class="d-flex align-items-start justify-content-between gap-2 mb-2">
                    <h3 class="section-title dash-card-title">${data.name}</h3>
                    <span class="status-badge ${data.badgeClass} flex-shrink-0">${data.statusBadge}</span>
                  </div>
                  <div class="d-flex align-items-baseline gap-2 flex-wrap mb-3">
                    <span class="kpi-value">${data.sisa}</span>
                    <span class="meta-caption">slot tersisa dari <span class="font-mono-data">${data.kapasitas}</span></span>
                  </div>
                  <div class="ub-progress">
                    <div class="ub-progress-bar ub-progress-bar--${data.status}" style="width: ${data.progressWidth};"></div>
                  </div>
                  <div class="dashboard-area-footer">
                    <span>${actionLabel}</span>
                    <i class="bi bi-chevron-right" aria-hidden="true"></i>
                  </div>
                </a>
              `;
              favoriteCardsContainer.appendChild(cardCol);
            });
          }
        }
      } catch (e) {
        console.warn('Gagal memuat area favorit dari localStorage:', e);
      }
    }
  }

  const chartBars = document.querySelectorAll('.ub-chart-bar');
  chartBars.forEach((bar) => {
    const time = bar.getAttribute('data-time') || 'Waktu';
    const val = bar.getAttribute('data-val') || 'Keterisian';
    bar.setAttribute('title', `${time} : ${val}`);
    bar.setAttribute('tabindex', '0');
    bar.setAttribute('role', 'button');
    bar.setAttribute('aria-label', `Jam ${time} WIB: ${val}`);

    const announceBar = () => {
      if (typeof window.showToast === 'function') {
        window.showToast(`Jam ${time} WIB: ${val}`, 'info', { title: 'Kepadatan Parkir FILKOM' });
      }
    };

    bar.addEventListener('click', announceBar);
    bar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        announceBar();
      }
    });
  });
});
