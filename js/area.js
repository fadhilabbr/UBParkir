let currentSelectedSlot = null;

window.bukaDetailArea = function (nama, total, sisa, status) {
  const modalEl = document.getElementById('modalDetailSlot');
  if (!modalEl || typeof bootstrap === 'undefined') return;

  const isGuest = window.UBParkirAuth ? window.UBParkirAuth.isGuest() : false;
  const modalTitle = document.getElementById('modalDetailTitle');
  const modalSubtitle = document.getElementById('modalDetailSubtitle');
  const slotGrid = document.getElementById('denahSlotGrid');
  const bookingAlert = document.getElementById('bookingAlert');
  const btnKonfirmasi = document.getElementById('btnKonfirmasiSlot');

  if (modalTitle) modalTitle.textContent = nama;
  if (modalSubtitle) {
    const statusText = status === 'penuh' ? 'Penuh' : status === 'warning' ? 'Hampir Penuh' : 'Lega';
    modalSubtitle.textContent = `Total Kapasitas: ${total} | Tersisa: ${sisa} slot (${statusText})`;
  }

  if (bookingAlert) {
    if (isGuest) {
      bookingAlert.className = 'alert alert-info mt-3 mb-0 py-2 px-3 small text-center';
      bookingAlert.textContent = 'Mode Tamu hanya dapat memantau ketersediaan slot. Masuk dengan SSO UB untuk memesan slot sementara.';
      bookingAlert.classList.remove('d-none');
    } else {
      bookingAlert.classList.add('d-none');
    }
  }

  if (btnKonfirmasi) {
    btnKonfirmasi.className = 'btn btn-primary btn-sm rounded-3 px-3';
    if (isGuest) {
      btnKonfirmasi.disabled = false;
      btnKonfirmasi.textContent = 'Masuk SSO untuk Pesan Slot';
    } else {
      btnKonfirmasi.disabled = true;
      btnKonfirmasi.textContent = 'Pesan Slot Parkir Sementara';
    }
  }

  if (slotGrid) {
    slotGrid.innerHTML = '';
    currentSelectedSlot = null;
    const totalSlots = 18;
    const availableCount = Math.min(Math.round((sisa / total) * totalSlots), totalSlots);

    for (let i = 1; i <= totalSlots; i++) {
      const rowLetter = i <= 6 ? 'A' : i <= 12 ? 'B' : 'C';
      const colNum = ((i - 1) % 6) + 1;
      const slotCode = `${rowLetter}${colNum}`;
      const isAvailable = (i <= availableCount) && sisa > 0;

      const slotDiv = document.createElement('div');
      slotDiv.className = `denah-slot ${isAvailable ? 'available' : 'occupied'}${isGuest ? ' guest-readonly' : ''}`;
      slotDiv.innerHTML = `<span>${slotCode}</span>`;
      slotDiv.title = isAvailable
        ? (isGuest ? `Slot ${slotCode} (Tersedia · Mode Lihat Saja)` : `Slot ${slotCode} (Tersedia)`)
        : `Slot ${slotCode} (Terisi)`;

      if (isAvailable) {
        slotDiv.setAttribute('tabindex', '0');
        slotDiv.setAttribute('role', 'button');
        slotDiv.setAttribute('aria-label', `Slot ${slotCode} tersedia`);

        const handleSlotSelect = () => {
          if (isGuest) {
            if (bookingAlert) {
              bookingAlert.className = 'alert alert-info mt-3 mb-0 py-2 px-3 small text-center';
              bookingAlert.textContent = `Slot ${slotCode} tersedia, namun Mode Tamu bersifat lihat saja (read-only). Masuk dengan SSO UB untuk memesan slot.`;
              bookingAlert.classList.remove('d-none');
            }
            if (typeof window.showToast === 'function') {
              window.showToast('Mode Tamu bersifat lihat saja. Masuk dengan SSO UB untuk memesan slot parkir.', 'info', { title: 'Mode Tamu' });
            }
            return;
          }

          document.querySelectorAll('.denah-slot').forEach(s => s.classList.remove('selected'));
          slotDiv.classList.add('selected');
          currentSelectedSlot = slotCode;
          if (btnKonfirmasi) btnKonfirmasi.disabled = false;

          if (bookingAlert) {
            bookingAlert.className = 'alert alert-warning mt-3 mb-0 py-2 px-3 small text-center';
            bookingAlert.textContent = `Anda memilih Slot ${slotCode} di ${nama}. Klik "Pesan Slot Parkir Sementara" untuk mengonfirmasi.`;
            bookingAlert.classList.remove('d-none');
          }
        };

        slotDiv.addEventListener('click', handleSlotSelect);
        slotDiv.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSlotSelect();
          }
        });
      }

      slotGrid.appendChild(slotDiv);
    }
  }

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.show();

  if (btnKonfirmasi) {
    if (isGuest) {
      btnKonfirmasi.onclick = () => {
        window.location.href = 'index.html?feature=Pesan%20Slot%20Parkir';
      };
    } else {
      btnKonfirmasi.onclick = () => {
        if (!currentSelectedSlot) return;
        btnKonfirmasi.disabled = true;
        if (bookingAlert) {
          bookingAlert.className = 'alert alert-success mt-3 mb-0 py-2 px-3 small text-center';
          bookingAlert.textContent = `Slot ${currentSelectedSlot} di ${nama} berhasil dipesan sementara untuk 15 menit ke depan.`;
        }
      };
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const filterPills = document.querySelectorAll('.ub-pill[data-filter]');
  const areaCardCols = document.querySelectorAll('.area-card-col');
  const areaCountLabel = document.getElementById('areaCountLabel');
  const areaCardsContainer = document.getElementById('areaCardsContainer');
  const areaSearchInput = document.getElementById('areaSearchInput');
  const areaSearchClear = document.getElementById('areaSearchClear');
  const areaEmptyState = document.getElementById('areaEmptyState');
  const areaEmptyDesc = document.getElementById('areaEmptyDesc');
  const btnResetAreaFilter = document.getElementById('btnResetAreaFilter');

  let activeFilter = 'all';
  let searchQuery = '';

  function applyAreaFilters() {
    const query = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    areaCardCols.forEach((cardCol) => {
      const cardStatus = cardCol.getAttribute('data-status') || '';
      const keywords = cardCol.getAttribute('data-keywords') || '';
      const titleText = cardCol.querySelector('.section-title')?.textContent || '';
      const badgeText = cardCol.querySelector('.status-badge')?.textContent || '';
      const searchable = `${keywords} ${titleText} ${badgeText}`.toLowerCase();

      const matchesStatus = activeFilter === 'all' || cardStatus === activeFilter;
      const matchesQuery = !query || searchable.includes(query);
      const isMatch = matchesStatus && matchesQuery;

      cardCol.style.display = '';
      cardCol.classList.toggle('d-none', !isMatch);
      if (isMatch) visibleCount++;
    });

    if (areaCountLabel) {
      areaCountLabel.textContent = `${visibleCount} area ditampilkan`;
    }

    if (areaSearchClear) {
      areaSearchClear.classList.toggle('d-none', query.length === 0);
    }

    if (areaEmptyState) {
      areaEmptyState.classList.toggle('d-none', visibleCount > 0);
    }

    if (areaEmptyDesc && visibleCount === 0) {
      areaEmptyDesc.textContent = query
        ? `Tidak ada area parkir yang cocok dengan "${searchQuery.trim()}" pada filter ini.`
        : 'Tidak ada area parkir yang sesuai dengan filter status saat ini.';
    }
  }

  function clearFocusedCards() {
    areaCardCols.forEach((cardCol) => {
      const card = cardCol.querySelector('.ub-card');
      if (card) card.classList.remove('area-card--focused');
    });
  }

  function clearAreaSearch(shouldFocus = true) {
    searchQuery = '';
    if (areaSearchInput) {
      areaSearchInput.value = '';
      if (shouldFocus) areaSearchInput.focus();
    }
    clearFocusedCards();
    applyAreaFilters();
  }

  if (filterPills.length > 0 && areaCardCols.length > 0) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        activeFilter = pill.getAttribute('data-filter') || 'all';
        applyAreaFilters();
      });
    });
  }

  if (areaSearchInput) {
    areaSearchInput.addEventListener('input', () => {
      searchQuery = areaSearchInput.value;
      clearFocusedCards();
      applyAreaFilters();
    });

    areaSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && areaSearchInput.value) {
        e.preventDefault();
        clearAreaSearch(true);
      }
    });
  }

  if (areaSearchClear) {
    areaSearchClear.addEventListener('click', () => clearAreaSearch(true));
  }

  if (btnResetAreaFilter) {
    btnResetAreaFilter.addEventListener('click', () => {
      activeFilter = 'all';
      filterPills.forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-filter') === 'all');
      });
      clearAreaSearch(true);
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get('q');
  const focusParam = urlParams.get('focus');

  if (initialQuery && areaSearchInput) {
    areaSearchInput.value = initialQuery.trim();
    searchQuery = initialQuery.trim();
    applyAreaFilters();
  }

  if (focusParam) {
    const targetName = focusParam.trim().toLowerCase();
    const matchedCol = Array.from(areaCardCols).find((col) => {
      const title = (col.querySelector('.section-title')?.textContent || '').trim().toLowerCase();
      return title === targetName || title.includes(targetName);
    });
    if (matchedCol && !matchedCol.classList.contains('d-none')) {
      const card = matchedCol.querySelector('.ub-card');
      if (card) {
        card.classList.add('area-card--focused');
      }
      matchedCol.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  if (areaCardsContainer) {
    areaCardsContainer.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;

      const action = actionBtn.getAttribute('data-action');
      const areaName = actionBtn.getAttribute('data-area') || '';

      if (action === 'detail') {
        const total = parseInt(actionBtn.getAttribute('data-total') || '100', 10);
        const sisa = parseInt(actionBtn.getAttribute('data-sisa') || '0', 10);
        const status = actionBtn.getAttribute('data-status') || 'lega';
        window.bukaDetailArea(areaName, total, sisa, status);
      } else if (action === 'alternatif' && typeof window.bukaAlternatif === 'function') {
        window.bukaAlternatif(areaName);
      }
    });
  }
});
