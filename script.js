/* =========================================================
   MELODY STARS DUBAI — Interactive Script
   Booking enquiry validation, WhatsApp redirect, live summary,
   3D tilt cards, image slot fallback, lightbox & mobile nav.
   ========================================================= */
var CONFIG = {
  waNumber: '971582120950',       // WhatsApp digits only
  waDisplay: '+971 58 212 0950',
  callDisplay: '+971 50 512 3985',
  callDial: '+971505123985'
};

function $(id) { return document.getElementById(id); }

/* Mobile navigation toggle */
(function initNav() {
  var toggle = $('nav-toggle');
  var links = $('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* Booking enquiry form & live summary */
var els = {
  form: $('booking-form'),
  service: $('service'),
  eventType: $('eventType'),
  eventDate: $('eventDate'),
  location: $('location'),
  customerName: $('customerName'),
  phone: $('phone'),
  details: $('details'),
  error: $('form-error'),
  waBtn: $('wa-btn'),
  summary: $('summary-card')
};

function formatDate(val) {
  if (!val) return '';
  var parts = val.split('-');
  if (parts.length !== 3) return val;
  var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(d.getTime())) return val;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function buildWhatsAppMessage() {
  var lines = [
    'Hello MELODY STARS DUBAI,',
    'I would like to make a booking enquiry.',
    '',
    'Service: ' + els.service.value,
    'Event Type: ' + els.eventType.value,
    'Event Date: ' + (formatDate(els.eventDate.value) || 'Not specified'),
    'Event Location: ' + (els.location.value.trim() || 'Not specified'),
    'Name: ' + (els.customerName.value.trim() || 'Not specified'),
    'Phone Number: ' + (els.phone.value.trim() || 'Not specified')
  ];
  var extra = els.details.value.trim();
  if (extra) lines.push('Additional Details: ' + extra);
  return lines.join('\n');
}

function setSummaryField(id, value, fallback) {
  var node = $(id);
  if (!node) return;
  if (value) {
    node.textContent = value;
    node.classList.remove('is-placeholder');
  } else {
    node.textContent = fallback;
    node.classList.add('is-placeholder');
  }
}

function renderSummary() {
  $('s-service').textContent = els.service.value;
  $('s-eventType').textContent = els.eventType.value;
  setSummaryField('s-date', formatDate(els.eventDate.value), 'Select a date');
  setSummaryField('s-location', els.location.value.trim(), 'Enter event location');
  setSummaryField('s-name', els.customerName.value.trim(), 'Enter your name');
  setSummaryField('s-phone', els.phone.value.trim(), 'Enter phone number');
  setSummaryField('s-details', els.details.value.trim(), 'No extra notes added yet.');

  var msg = buildWhatsAppMessage();
  els.waBtn.href = 'https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(msg);
}

function validateBookingForm() {
  if (!els.eventDate.value) return { field: els.eventDate, msg: 'Please select your event date.' };
  if (!els.location.value.trim()) return { field: els.location, msg: 'Please enter the event location.' };
  if (!els.customerName.value.trim()) return { field: els.customerName, msg: 'Please enter your name.' };
  var phoneClean = els.phone.value.replace(/[^\d+]/g, '');
  if (phoneClean.replace(/\D/g, '').length < 7) {
    return { field: els.phone, msg: 'Please enter a valid phone number.' };
  }
  return null;
}

function flashSummary() {
  els.summary.classList.remove('flash');
  void els.summary.offsetWidth;
  els.summary.classList.add('flash');
}

[els.service, els.eventType, els.eventDate].forEach(function (e) {
  e.addEventListener('change', function () {
    els.error.hidden = true;
    renderSummary();
  });
});
[els.location, els.customerName, els.phone, els.details].forEach(function (e) {
  e.addEventListener('input', function () {
    els.error.hidden = true;
    renderSummary();
  });
});

els.form.addEventListener('submit', function (ev) {
  ev.preventDefault();
  renderSummary();
  var err = validateBookingForm();
  if (err) {
    els.error.textContent = err.msg;
    els.error.hidden = false;
    err.field.focus();
    return;
  }
  els.error.hidden = true;
  flashSummary();
  var url = 'https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent(buildWhatsAppMessage());
  window.open(url, '_blank', 'noopener');
});

/* Service card "Enquire Now" shortcut */
document.querySelectorAll('[data-book-service]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var svc = btn.getAttribute('data-book-service');
    if (svc) {
      els.service.value = svc;
      renderSummary();
      flashSummary();
    }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('booking').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
});

/* Contact details setup */
$('c-wa-num').textContent = CONFIG.waDisplay;
$('c-phone').textContent = CONFIG.callDisplay;
$('c-call').href = 'tel:' + CONFIG.callDial;
$('c-wa').href = 'https://wa.me/' + CONFIG.waNumber + '?text=' + encodeURIComponent('Hello MELODY STARS DUBAI, I would like to enquire about booking an event.');

$('c-copy').addEventListener('click', function () {
  var btn = this;
  function done() {
    btn.textContent = 'Copied';
    setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
  }
  function fallback() {
    try {
      var rng = document.createRange();
      rng.selectNodeContents($('c-phone'));
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(rng);
    } catch (e) {}
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(CONFIG.callDisplay).then(done, fallback);
  } else {
    fallback();
  }
});

/* Graceful placeholder fallback for missing user photos */
(function initPhotoSlots() {
  document.querySelectorAll('.ph img').forEach(function (img) {
    var box = img.closest('.ph');
    var card = img.closest('.perf-card');
    function markMissing() {
      if (box) box.classList.add('is-missing');
      if (card) card.removeAttribute('data-has-img');
    }
    function markLoaded() {
      if (box) box.classList.remove('is-missing');
      if (card) card.setAttribute('data-has-img', 'true');
    }
    img.addEventListener('error', markMissing);
    img.addEventListener('load', markLoaded);
    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else markMissing();
    }
  });
})();

/* Lightbox preview for loaded performance images */
(function initLightbox() {
  var box = $('lightbox');
  var lbImg = $('lightbox-img');
  var lbCap = $('lightbox-cap');
  var closeBtn = $('lightbox-close');
  if (!box) return;

  function close() {
    box.hidden = true;
    lbImg.src = '';
    lbCap.textContent = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach(function (card) {
    card.addEventListener('click', function () {
      if (card.getAttribute('data-has-img') !== 'true') return;
      var img = card.querySelector('img');
      var cap = card.querySelector('figcaption');
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent.trim() : '';
      box.hidden = false;
    });
  });

  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (ev) {
    if (ev.target === box) close();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !box.hidden) close();
  });
})();

/* Subtle interactive 3D tilt (desktop pointer only, matches reference site) */
(function initTilt() {
  var cards = document.querySelectorAll('[data-tilt]');
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;
  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (ev) {
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width;
      var y = (ev.clientY - r.top) / r.height;
      var ry = (x - 0.5) * 7;
      var rx = (0.5 - y) * 7;
      card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-3px)';
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });
})();

/* Set minimum event date to today and initialize summary */
(function initDefaults() {
  var today = new Date();
  var yyyy = today.getFullYear();
  var mm = String(today.getMonth() + 1).padStart(2, '0');
  var dd = String(today.getDate()).padStart(2, '0');
  els.eventDate.min = yyyy + '-' + mm + '-' + dd;
  renderSummary();
})();
