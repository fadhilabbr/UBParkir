document.addEventListener('DOMContentLoaded', () => {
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
          laporSuccessAlert.textContent = `Laporan ${selectedIncident} di ${lokasi} berhasil dikirim ke pos pengamanan UB. ID Tiket: #UBP-${Math.floor(1000 + Math.random() * 9000)}.`;
          laporSuccessAlert.classList.remove('d-none');
        }

        formLaporanKejadian.reset();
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
          feedbackSuccessAlert.textContent = `Terima kasih, feedback Anda untuk topik "${selectedTopic}" dengan rating "${ratingTexts[currentRating] || 'Baik'}" telah dikirim.`;
          feedbackSuccessAlert.classList.remove('d-none');
        }
        formFeedback.reset();
      }, 600);
    });
  }
});
