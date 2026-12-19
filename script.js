/* =========================================================
   ALEP Workshop — Light, Purposeful Interactions
   ========================================================= */

(() => {
  const WHATSAPP_NUMBER = '60123456789';

  // --- Mobile navigation toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // --- Garment swatch selection ---
  const garmentColorMap = {
    'Heavyweight Tee': 'Unbleached Cream',
    'Brushed Hoodie': 'Warm Sand',
    'Canvas Tote': 'Raw Canvas',
    'Work Apron': 'Natural / Bark',
    'Own Blanks': 'Client Supplied'
  };

  document.querySelectorAll('.garment-card').forEach((card) => {
    const garmentName = card.dataset.garment;
    const label = card.querySelector('.swatch-label');
    const swatches = card.querySelectorAll('.swatch');

    swatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        swatches.forEach((s) => s.classList.remove('is-active'));
        swatch.classList.add('is-active');
        const chosenColor = swatch.dataset.color;
        if (label) label.textContent = chosenColor;
        if (garmentName) {
          garmentColorMap[garmentName] = chosenColor;
          if (state.garment === garmentName) {
            state.color = chosenColor;
            renderSlip();
          }
        }
      });
    });
  });

  // --- Interactive Printing Method Switcher ---
  const craftData = {
    screen: {
      img: 'assets/images/print-screen.jpg',
      alt: 'Hands pulling a wooden squeegee with terracotta ink across a silkscreen frame',
      title: 'Screen Printing',
      detail: 'Water-based & matte plastisol · Long-wearing'
    },
    embroidery: {
      img: 'assets/images/print-embroidery.jpg',
      alt: 'Close-up of crisp espresso and terracotta thread embroidery on cream cotton fleece',
      title: 'Embroidery',
      detail: 'Dense satin & chain stitch · Raised thread finish'
    },
    dtf: {
      img: 'assets/images/hero-workshop.jpg',
      alt: 'Freshly printed heavyweight cotton t-shirt laid out on our workshop studio table',
      title: 'DTF Full-Color',
      detail: 'Fine detail & gradients · No screen setup fee'
    }
  };

  const craftImg = document.getElementById('craft-img');
  const craftTitle = document.getElementById('craft-caption-title');
  const craftDetail = document.getElementById('craft-caption-detail');
  const craftTabs = document.querySelectorAll('.craft-tab');

  craftTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.method;
      const info = craftData[key];
      if (!info) return;

      craftTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      if (craftImg) {
        craftImg.classList.add('is-fading');
        setTimeout(() => {
          craftImg.src = info.img;
          craftImg.alt = info.alt;
          if (craftTitle) craftTitle.textContent = info.title;
          if (craftDetail) craftDetail.textContent = info.detail;
          craftImg.classList.remove('is-fading');
        }, 140);
      }
    });
  });

  // --- Live Quote Builder & Estimate Slip ---
  const state = {
    garment: 'Heavyweight Tee',
    color: 'Unbleached Cream',
    method: 'Screen Print',
    qty: 25,
    fileName: ''
  };

  // Base blank price guide (RM)
  const basePrice = {
    'Heavyweight Tee': 24,
    'Brushed Hoodie': 62,
    'Canvas Tote': 16,
    'Work Apron': 36,
    'Own Blanks': 0
  };

  // Print add-on guide (RM)
  const printAddon = {
    'Screen Print': 11,
    'Embroidery': 14,
    'DTF Full-Color': 13,
    'Blank Only': 0
  };

  function getVolumeFactor(qty) {
    if (qty >= 100) return 0.78;
    if (qty >= 50) return 0.86;
    if (qty >= 25) return 0.94;
    return 1.05;
  }

  function formatEstimate() {
    const base = basePrice[state.garment] ?? 24;
    const print = printAddon[state.method] ?? 11;
    const raw = (base + print) * getVolumeFactor(state.qty);

    if (raw <= 0) return 'Custom quote';
    const low = Math.max(8, Math.round(raw - 2));
    const high = Math.round(raw + 4);
    return `RM ${low} – ${high} / pc`;
  }

  const slipGarment = document.getElementById('slip-garment');
  const slipColor = document.getElementById('slip-color');
  const slipMethod = document.getElementById('slip-method');
  const slipQty = document.getElementById('slip-qty');
  const slipEstimate = document.getElementById('slip-estimate');
  const qtyInput = document.getElementById('qty-input');

  function renderSlip() {
    if (slipGarment) slipGarment.textContent = state.garment;
    if (slipColor) slipColor.textContent = state.color;
    if (slipMethod) slipMethod.textContent = state.method;
    if (slipQty) slipQty.textContent = `${state.qty} pcs`;
    if (slipEstimate) slipEstimate.textContent = formatEstimate();
  }

  function selectPill(groupName, value) {
    const group = document.querySelector(`.pill-group[data-field="${groupName}"]`);
    if (!group) return;
    group.querySelectorAll('.pill').forEach((pill) => {
      pill.classList.toggle('is-selected', pill.dataset.value === String(value));
    });
  }

  // Pill interactions
  document.querySelectorAll('.pill-group').forEach((group) => {
    const field = group.dataset.field;
    group.querySelectorAll('.pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        group.querySelectorAll('.pill').forEach((p) => p.classList.remove('is-selected'));
        pill.classList.add('is-selected');

        if (field === 'garment') {
          state.garment = pill.dataset.value;
          state.color = garmentColorMap[state.garment] || 'Standard';
        } else if (field === 'method') {
          state.method = pill.dataset.value;
        } else if (field === 'qty') {
          const val = parseInt(pill.dataset.value, 10) || 25;
          state.qty = val;
          if (qtyInput) qtyInput.value = val;
        }
        renderSlip();
      });
    });
  });

  // Custom quantity typing
  if (qtyInput) {
    qtyInput.addEventListener('input', () => {
      const val = parseInt(qtyInput.value, 10);
      if (!Number.isNaN(val) && val > 0) {
        state.qty = val;
        const presetMatch = [12, 25, 50, 100].includes(val) ? String(val) : '';
        selectPill('qty', presetMatch);
        renderSlip();
      }
    });
  }

  // Quick-pick from Garment cards -> pre-fill quote & scroll smoothly
  document.querySelectorAll('.js-pick-garment').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.pickGarment;
      if (!chosen) return;
      state.garment = chosen;
      state.color = garmentColorMap[chosen] || 'Standard';
      selectPill('garment', chosen);
      renderSlip();
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Optional file upload label
  const fileInput = document.getElementById('artwork-file');
  const uploadLabel = document.getElementById('upload-label');
  const uploadClear = document.getElementById('upload-clear');

  if (fileInput && uploadLabel && uploadClear) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) {
        state.fileName = file.name;
        uploadLabel.textContent = file.name;
        uploadClear.hidden = false;
      }
    });

    uploadClear.addEventListener('click', () => {
      fileInput.value = '';
      state.fileName = '';
      uploadLabel.textContent = 'Attach artwork or sketch (PNG, PDF, AI)';
      uploadClear.hidden = true;
    });
  }

  // Build WhatsApp URL with structured brief
  function buildWhatsAppUrl() {
    const name = document.getElementById('customer-name')?.value.trim();
    const notes = document.getElementById('customer-notes')?.value.trim();

    const lines = [
      'Hi Alep Workshop, I would like a quote:',
      `• Garment: ${state.garment} (${state.color})`,
      `• Print: ${state.method}`,
      `• Quantity: ${state.qty} pcs`
    ];
    if (name) lines.push(`• Name: ${name}`);
    if (notes) lines.push(`• Notes: ${notes}`);
    if (state.fileName) lines.push(`• Artwork file ready: ${state.fileName}`);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  // Direct WhatsApp button inside form
  const waQuoteBtn = document.getElementById('btn-wa-quote');
  if (waQuoteBtn) {
    waQuoteBtn.addEventListener('click', () => {
      window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    });
  }

  // Quote Form submission
  const quoteForm = document.getElementById('quote-form');
  const formError = document.getElementById('form-error');
  const quoteSuccess = document.getElementById('quote-success');
  const successRef = document.getElementById('success-ref');
  const successSummary = document.getElementById('success-summary');
  const successWaLink = document.getElementById('success-wa-link');
  const newQuoteBtn = document.getElementById('btn-new-quote');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('customer-name');
      const contactInput = document.getElementById('customer-contact');
      const name = nameInput?.value.trim() || '';
      const contact = contactInput?.value.trim() || '';

      if (!name || !contact) {
        if (formError) {
          formError.textContent = 'Please add your name and a WhatsApp number or email so we can reply.';
          formError.hidden = false;
        }
        (!name ? nameInput : contactInput)?.focus();
        return;
      }

      if (formError) formError.hidden = true;

      const refCode = `ALEP-${Math.floor(1000 + Math.random() * 9000)}`;
      if (successRef) successRef.textContent = `REF #${refCode}`;
      if (successSummary) {
        successSummary.textContent = `${state.qty} × ${state.garment} (${state.color}) with ${state.method}. We'll reach out to ${contact} within a few working hours.`;
      }
      if (successWaLink) {
        successWaLink.href = buildWhatsAppUrl();
      }

      quoteForm.hidden = true;
      if (quoteSuccess) quoteSuccess.hidden = false;
    });
  }

  if (newQuoteBtn && quoteForm && quoteSuccess) {
    newQuoteBtn.addEventListener('click', () => {
      quoteSuccess.hidden = true;
      quoteForm.hidden = false;
    });
  }

  // --- Subtle Floating WhatsApp Pill after scrolling past Hero ---
  const floatingWa = document.getElementById('floating-wa');
  if (floatingWa) {
    const toggleFloat = () => {
      floatingWa.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', toggleFloat, { passive: true });
    toggleFloat();
  }

  // Year & initial slip sync
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  renderSlip();
})();
