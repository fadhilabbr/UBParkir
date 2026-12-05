document.addEventListener('DOMContentLoaded', () => {
  const isGuest = window.UBParkirAuth
    ? window.UBParkirAuth.isGuest()
    : (sessionStorage.getItem('ubparkir_role') !== 'sso' && sessionStorage.getItem('ubparkir_logged_in') !== 'true');

  const guestHeaderActions = document.getElementById('guestHeaderActions');
  if (isGuest && guestHeaderActions) {
    guestHeaderActions.classList.remove('d-none');
  }

  const ssoUserName = !isGuest ? (sessionStorage.getItem('ubparkir_user') || 'Rifqi Fadhil Abrar') : '';

  function setupIdentityToggle({ pillSelector, attrName, wrapId, inputId, noteId }) {
    const pills = document.querySelectorAll(pillSelector);
    const nameWrap = document.getElementById(wrapId);
    const nameInput = document.getElementById(inputId);
    const anonNote = document.getElementById(noteId);
    let mode = 'named';

    function applyMode(nextMode) {
      mode = nextMode;
      const isAnon = mode === 'anonymous';

      pills.forEach((p) => {
        p.classList.toggle('active', p.getAttribute(attrName) === mode);
      });

      if (nameWrap) nameWrap.classList.toggle('d-none', isAnon);
      if (anonNote) anonNote.classList.toggle('d-none', !isAnon);
      if (nameInput) {
        nameInput.required = !isAnon;
        if (!isAnon && ssoUserName && !nameInput.value.trim()) {
          nameInput.value = ssoUserName;
        }
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        applyMode(pill.getAttribute(attrName) || 'named');
      });
    });

    applyMode('named');

    return {
      getIdentity() {
        if (mode === 'anonymous') {
          return { isAnon: true, label: 'Anonim' };
        }
        const raw = nameInput ? nameInput.value.trim() : '';
        return { isAnon: false, label: raw || 'Tamu' };
      },
      syncAfterReset() {
        applyMode(mode);
      }
    };
  }

  const reportIdentity = setupIdentityToggle({
    pillSelector: '#viewLaporanKejadian .ub-pill[data-report-identity]',
    attrName: 'data-report-identity',
    wrapId: 'reportNameWrap',
    inputId: 'inputNamaPelapor',
    noteId: 'reportAnonNote'
  });

  const feedbackIdentity = setupIdentityToggle({
    pillSelector: '#viewFeedback .ub-pill[data-feedback-identity]',
    attrName: 'data-feedback-identity',
    wrapId: 'feedbackNameWrap',
    inputId: 'inputNamaFeedback',
    noteId: 'feedbackAnonNote'
  });

  const tabLaporanKejadian = document.getElementById('tabLaporanKejadian');
  const tabFeedback = document.getElementById('tabFeedback');
  const viewLaporanKejadian = document.getElementById('viewLaporanKejadian');
  const viewFeedback = document.getElementById('viewFeedback');

  if (tabLaporanKejadian && tabFeedback && viewLaporanKejadian && viewFeedback) {
    tabLaporanKejadian.addEventListener('click', () => {
      tabLaporanKejadian.classList.add('active');
      tabLaporanKejadian.setAttribute('aria-selected', 'true');
      tabFeedback.classList.remove('active');
      tabFeedback.setAttribute('aria-selected', 'false');
      viewLaporanKejadian.classList.remove('d-none');
      viewFeedback.classList.add('d-none');
    });

    tabFeedback.addEventListener('click', () => {
      tabFeedback.classList.add('active');
      tabFeedback.setAttribute('aria-selected', 'true');
      tabLaporanKejadian.classList.remove('active');
      tabLaporanKejadian.setAttribute('aria-selected', 'false');
      viewFeedback.classList.remove('d-none');
      viewLaporanKejadian.classList.add('d-none');
    });
  }

  const incidentPills = document.querySelectorAll('#viewLaporanKejadian .ub-pill[data-category]');
  let selectedIncident = 'Parkir liar';

  if (incidentPills.length > 0) {
    incidentPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        incidentPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedIncident = pill.getAttribute('data-category') || 'Parkir liar';
      });
    });
  }

  const btnUploadFoto = document.getElementById('btnUploadFoto');
  const fileFotoLapor = document.getElementById('fileFotoLapor');
  const labelFotoText = document.getElementById('labelFotoText');

  if (btnUploadFoto && fileFotoLapor) {
    btnUploadFoto.addEventListener('click', () => {
      fileFotoLapor.click();
    });

    fileFotoLapor.addEventListener('change', () => {
      if (fileFotoLapor.files && fileFotoLapor.files[0] && labelFotoText) {
        labelFotoText.textContent = fileFotoLapor.files[0].name;
        btnUploadFoto.style.borderColor = '#1E5BD8';
        btnUploadFoto.style.color = '#1E5BD8';
      }
    });
  }

  const formLaporanKejadian = document.getElementById('formLaporanKejadian');
  const laporSuccessAlert = document.getElementById('laporSuccessAlert');

  if (formLaporanKejadian) {
    formLaporanKejadian.addEventListener('submit', (e) => {
      e.preventDefault();

      const lokasi = document.getElementById('inputLokasiParkir').value.trim();
      const identity = reportIdentity.getIdentity();
      const btnSubmit = document.getElementById('btnSubmitReport');
      const origText = btnSubmit.innerHTML;

      btnSubmit.disabled = true;
      btnSubmit.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        <span>Mengirim ke Petugas...</span>
      `;

      setTimeout(() => {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = origText;

        if (laporSuccessAlert) {
          const identityText = identity.isAnon ? '(Anonim)' : `atas nama ${identity.label}`;
          laporSuccessAlert.textContent = `Laporan ${selectedIncident} di ${lokasi} ${identityText} berhasil dikirim ke pos pengamanan UB. ID Tiket: #UBP-${Math.floor(1000 + Math.random() * 9000)}.`;
          laporSuccessAlert.classList.remove('d-none');
        }

        formLaporanKejadian.reset();
        reportIdentity.syncAfterReset();
        if (labelFotoText) {
          labelFotoText.textContent = 'Tambah foto (opsional)';
        }
        if (btnUploadFoto) {
          btnUploadFoto.style.borderColor = '';
          btnUploadFoto.style.color = '';
        }
      }, 700);
    });
  }

  const starBtns = document.querySelectorAll('.star-btn');
  const ratingTextLabel = document.getElementById('ratingTextLabel');
  const ratingTexts = {
    1: 'Sangat Kurang',
    2: 'Kurang',
    3: 'Cukup',
    4: 'Baik',
    5: 'Sangat Baik'
  };
  let currentRating = 4;

  if (starBtns.length > 0) {
    starBtns.forEach((star) => {
      star.addEventListener('click', () => {
        const starNum = parseInt(star.getAttribute('data-star'));
        currentRating = starNum;

        starBtns.forEach((s) => {
          const sNum = parseInt(s.getAttribute('data-star'));
          if (sNum <= starNum) {
            s.classList.add('filled');
            s.classList.remove('empty');
          } else {
            s.classList.add('empty');
            s.classList.remove('filled');
          }
        });

        if (ratingTextLabel && ratingTexts[starNum]) {
          ratingTextLabel.textContent = ratingTexts[starNum];
        }
      });
    });
  }

  const topicPills = document.querySelectorAll('#viewFeedback .ub-pill[data-topic]');
  let selectedTopic = 'Akurasi data';
  if (topicPills.length > 0) {
    topicPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        topicPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        selectedTopic = pill.getAttribute('data-topic') || 'Akurasi data';
      });
    });
  }

  const formFeedback = document.getElementById('formFeedback');
  const feedbackSuccessAlert = document.getElementById('feedbackSuccessAlert');
  if (formFeedback) {
    formFeedback.addEventListener('submit', (e) => {
      e.preventDefault();
      const identity = feedbackIdentity.getIdentity();
      const btnSubmit = document.getElementById('btnSubmitFeedback');
      const origText = btnSubmit.innerHTML;

      btnSubmit.disabled = true;
      btnSubmit.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
        <span>Mengirim Feedback...</span>
      `;

      setTimeout(() => {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = origText;

        if (feedbackSuccessAlert) {
          const prefix = identity.isAnon ? 'Terima kasih, feedback anonim Anda' : `Terima kasih ${identity.label}, feedback Anda`;
          feedbackSuccessAlert.textContent = `${prefix} untuk topik "${selectedTopic}" dengan rating "${ratingTexts[currentRating] || 'Baik'}" telah dikirim.`;
          feedbackSuccessAlert.classList.remove('d-none');
        }
        formFeedback.reset();
        feedbackIdentity.syncAfterReset();
      }, 600);
    });
  }
});
