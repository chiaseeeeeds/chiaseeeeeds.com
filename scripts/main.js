'use strict';

(function () {
  var body = document.body;
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Living 7-hue chromatic pastel system + interactive ripple shift
  var TONES = [
    { cls: 'tone-0', rgb: [235, 160, 160] },
    { cls: 'tone-1', rgb: [236, 203, 155] },
    { cls: 'tone-2', rgb: [216, 232, 152] },
    { cls: 'tone-3', rgb: [156, 230, 182] },
    { cls: 'tone-4', rgb: [152, 228, 222] },
    { cls: 'tone-5', rgb: [155, 195, 235] },
    { cls: 'tone-6', rgb: [235, 160, 180] }
  ];

  var toneIndex = prefersReduced ? 3 : Math.floor(Math.random() * TONES.length);
  var activeRgb = TONES[toneIndex].rgb.slice();
  var targetRgb = TONES[toneIndex].rgb.slice();
  var cycleTimer = null;

  function applyTone(idx) {
    for (var i = 0; i < TONES.length; i++) {
      body.classList.remove(TONES[i].cls);
    }
    body.classList.add(TONES[idx].cls);
    targetRgb = TONES[idx].rgb.slice();
  }

  applyTone(toneIndex);

  function startToneCycle() {
    if (prefersReduced) return;
    if (cycleTimer) clearInterval(cycleTimer);
    cycleTimer = setInterval(function () {
      toneIndex = (toneIndex + 1) % TONES.length;
      applyTone(toneIndex);
    }, 3600);
  }

  startToneCycle();

  // 2. Living Botanical Phyllotaxis Seed Field Canvas (chiaseeeeeds golden-angle geometry!)
  var canvas = document.querySelector('[data-seed-canvas]');
  var heroStage = document.querySelector('[data-hero-stage]');
  var ripples = [];

  function triggerChromaticRipple(x, y) {
    toneIndex = (toneIndex + 1) % TONES.length;
    applyTone(toneIndex);
    startToneCycle();
    if (!prefersReduced) {
      ripples.push({ x: x, y: y, radius: 10, alpha: 0.7 });
    }
  }

  var toneBtn = document.querySelector('[data-tone-next]');
  if (toneBtn) {
    toneBtn.addEventListener('click', function () {
      var rect = toneBtn.getBoundingClientRect();
      triggerChromaticRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  }

  if (heroStage) {
    heroStage.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      triggerChromaticRipple(e.clientX, e.clientY);
    });
  }

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var seeds = [];
    var pointer = { x: -9999, y: -9999, active: false };
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // 137.508 deg phyllotaxis

    function buildSeedField() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seeds = [];
      var count = width < 680 ? 95 : 195;
      var cx = width < 680 ? width * 0.78 : width * 0.76;
      var cy = width < 680 ? height * 0.28 : height * 0.47;
      var spread = Math.min(width, height) * (width < 680 ? 0.042 : 0.036);

      for (var i = 1; i <= count; i++) {
        var r = spread * Math.sqrt(i);
        var theta = i * GOLDEN_ANGLE;
        var ox = cx + r * Math.cos(theta);
        var oy = cy + r * Math.sin(theta);
        seeds.push({
          ox: ox,
          oy: oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          angle: theta,
          size: 2.1 + (i / count) * 2.2,
          phase: i * 0.19
        });
      }
    }

    buildSeedField();
    window.addEventListener('resize', buildSeedField, { passive: true });

    window.addEventListener('pointermove', function (e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener('pointerleave', function () {
      pointer.active = false;
    });

    function drawFrame(time) {
      var t = (time || 0) * 0.00055;
      ctx.clearRect(0, 0, width, height);

      // Smoothly interpolate canvas RGB toward active pastel hue
      for (var c = 0; c < 3; c++) {
        activeRgb[c] += (targetRgb[c] - activeRgb[c]) * 0.04;
      }
      var rC = Math.round(activeRgb[0]);
      var gC = Math.round(activeRgb[1]);
      var bC = Math.round(activeRgb[2]);

      // Update and draw expanding chromatic click ripples
      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.radius += 16;
        rp.alpha *= 0.945;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (rp.alpha * 0.45).toFixed(3) + ')';
        ctx.lineWidth = 1.25;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(ri, 1);
      }

      // Update seed positions with calm phyllotaxis breathing + cursor deflection
      for (var i = 0; i < seeds.length; i++) {
        var s = seeds[i];
        var breatheX = prefersReduced ? 0 : Math.cos(t + s.phase) * 3.5;
        var breatheY = prefersReduced ? 0 : Math.sin(t * 1.15 + s.phase) * 3.5;
        var tx = s.ox + breatheX;
        var ty = s.oy + breatheY;

        if (pointer.active && !prefersReduced) {
          var dx = s.x - pointer.x;
          var dy = s.y - pointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170 && dist > 0.1) {
            var force = ((170 - dist) / 170) * 26;
            tx += (dx / dist) * force;
            ty += (dy / dist) * force;
          }
        }

        // Ripple push
        for (var rj = 0; rj < ripples.length; rj++) {
          var rObj = ripples[rj];
          var rdx = s.x - rObj.x;
          var rdy = s.y - rObj.y;
          var rDist = Math.sqrt(rdx * rdx + rdy * rdy);
          var band = Math.abs(rDist - rObj.radius);
          if (band < 48 && rDist > 0.1) {
            var push = ((48 - band) / 48) * 14 * rObj.alpha;
            tx += (rdx / rDist) * push;
            ty += (rdy / rDist) * push;
          }
        }

        s.vx = (s.vx + (tx - s.x) * 0.08) * 0.78;
        s.vy = (s.vy + (ty - s.y) * 0.08) * 0.78;
        s.x += s.vx;
        s.y += s.vy;
      }

      // Draw subtle hairline geodesics between nearby cursor-illuminated seeds
      if (pointer.active && !prefersReduced) {
        ctx.lineWidth = 0.75;
        for (var a = 0; a < seeds.length; a++) {
          var sa = seeds[a];
          var pDist = Math.hypot(sa.x - pointer.x, sa.y - pointer.y);
          if (pDist > 210) continue;
          for (var b = a + 1; b < seeds.length; b++) {
            var sb = seeds[b];
            var pairDist = Math.hypot(sa.x - sb.x, sa.y - sb.y);
            if (pairDist < 58) {
              var lineAlpha = (1 - pairDist / 58) * (1 - pDist / 210) * 0.38;
              ctx.beginPath();
              ctx.moveTo(sa.x, sa.y);
              ctx.lineTo(sb.x, sb.y);
              ctx.strokeStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + lineAlpha.toFixed(3) + ')';
              ctx.stroke();
            }
          }
        }
      }

      // Draw minimalist angled seed ellipses
      for (var k = 0; k < seeds.length; k++) {
        var sd = seeds[k];
        var prox = pointer.active ? Math.max(0, 1 - Math.hypot(sd.x - pointer.x, sd.y - pointer.y) / 210) : 0;
        var alpha = 0.17 + prox * 0.58;
        var rot = sd.angle + (pointer.active ? prox * 0.65 : 0);

        ctx.save();
        ctx.translate(sd.x, sd.y);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, sd.size * (1.35 + prox * 0.3), sd.size * 0.62, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + alpha.toFixed(3) + ')';
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame(0);
  }

  // 3. Scroll-coupled hero depth recession + header progress hairline
  var header = document.querySelector('[data-site-header]');
  var spacer = document.querySelector('[data-curtain-spacer]');
  var heroWrap = document.querySelector('[data-hero-wrap]');
  var scrollRail = document.querySelector('[data-scroll-rail]');

  function syncScrollChoreography() {
    var y = window.scrollY;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (scrollRail) {
      var progress = Math.min(1, Math.max(0, y / maxScroll));
      scrollRail.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    if (header && spacer) {
      var triggerY = Math.max(40, spacer.offsetHeight - header.offsetHeight - 16);
      header.classList.toggle('is-scrolled', y > triggerY);
    }

    if (heroWrap && spacer && !prefersReduced) {
      var ratio = Math.min(1, Math.max(0, y / Math.max(1, spacer.offsetHeight)));
      var scale = 1 - ratio * 0.055;
      var lift = -ratio * 28;
      var fade = 1 - ratio * 0.72;
      heroWrap.style.transform = 'translate3d(0,' + lift.toFixed(1) + 'px,0) scale(' + scale.toFixed(4) + ')';
      heroWrap.style.opacity = fade.toFixed(3);
    }
  }

  syncScrollChoreography();
  window.addEventListener('scroll', syncScrollChoreography, { passive: true });
  window.addEventListener('resize', syncScrollChoreography, { passive: true });

  // 4. Native lightweight typer (visible immediately at rest)
  var typerEl = document.querySelector('[data-typer-list]');
  if (typerEl && !prefersReduced) {
    var phrases = (typerEl.getAttribute('data-typer-list') || '')
      .split(';')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    if (phrases.length > 1) {
      var phraseIdx = 0;

      var cyclePhrase = function () {
        var nextIdx = (phraseIdx + 1) % phrases.length;
        var nextText = phrases[nextIdx];
        typerEl.classList.add('is-highlighting');

        setTimeout(function () {
          typerEl.classList.remove('is-highlighting');
          typerEl.textContent = '';
          var charPos = 0;

          var typeNext = function () {
            charPos++;
            typerEl.textContent = nextText.slice(0, charPos);
            if (charPos < nextText.length) {
              setTimeout(typeNext, 42);
            } else {
              phraseIdx = nextIdx;
              setTimeout(cyclePhrase, 3600);
            }
          };

          typeNext();
        }, 520);
      };

      setTimeout(cyclePhrase, 3200);
    }
  }

  // 5. Mobile navigation toggle
  var navToggle = document.querySelector('[data-nav-toggle]');
  var siteNav = document.querySelector('[data-site-nav]');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-open', !expanded);
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  // 6. Split Interactive Lab Stage selector (left index -> right live artifact)
  var workBtns = document.querySelectorAll('[data-lab-select]');
  var labPanes = document.querySelectorAll('[data-lab-pane]');
  var labStageEl = document.querySelector('.lab-stage');

  function activateLab(id, scrollOnCompact) {
    workBtns.forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.getAttribute('data-lab-select') === id));
    });
    labPanes.forEach(function (pane) {
      pane.classList.toggle('is-active', pane.getAttribute('data-lab-pane') === id);
    });
    if (scrollOnCompact && labStageEl && window.innerWidth <= 980) {
      labStageEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  workBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateLab(btn.getAttribute('data-lab-select'), true);
    });
  });

  // Work category filter (auto-selects first matching visible project if current becomes hidden)
  var workFilterTabs = document.querySelectorAll('[data-filter-group="work"]');
  var workRows = document.querySelectorAll('[data-filter-target="work"]');

  workFilterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var val = tab.getAttribute('data-filter-value');
      workFilterTabs.forEach(function (t) {
        t.setAttribute('aria-selected', String(t === tab));
      });

      var firstVisibleId = null;
      var activeStillVisible = false;

      workRows.forEach(function (row) {
        var cats = (row.getAttribute('data-categories') || '').split(/\s+/);
        var match = val === 'all' || cats.indexOf(val) !== -1;
        row.classList.toggle('is-hidden', !match);
        var btn = row.querySelector('[data-lab-select]');
        if (match && btn) {
          var id = btn.getAttribute('data-lab-select');
          if (!firstVisibleId) firstVisibleId = id;
          if (btn.getAttribute('aria-selected') === 'true') activeStillVisible = true;
        }
      });

      if (!activeStillVisible && firstVisibleId) {
        activateLab(firstVisibleId);
      }
    });
  });

  // 7. Interactive Micro-Instrument #1: Enterprise Singapore 4-Stage Pipeline + Officer Gate
  var esgTabs = document.querySelectorAll('[data-esg-stage]');
  var esgStatus = document.querySelector('[data-esg-status]');
  var esgRows = document.querySelector('[data-esg-rows]');
  var esgApproveBtn = document.querySelector('[data-esg-approve]');
  var esgVerified = false;
  var currentEsgStage = 'intake';

  var esgStates = {
    intake: {
      status: 'Stage 1: Ingesting policy email thread, concept note PDF, and legacy spreadsheet',
      rows: [
        { k: 'Source text extraction', v: 'OCR + JSON schema parsed', flag: false },
        { k: 'Co-sponsor funding field', v: 'Missing in attachment, flagged for review', flag: true },
        { k: 'Historical project link', v: 'Matched to 2024 repository record', flag: false }
      ]
    },
    review: {
      status: 'Stage 2: Officer review gate holding flagged exception before brief synthesis',
      rows: [
        { k: 'Unresolved-item queue', v: '1 item awaiting officer confirmation', flag: true },
        { k: 'Source evidence snippet', v: 'Pinned beside editable assessment field', flag: false },
        { k: 'Human-in-the-loop lock', v: 'Export blocked until verified', flag: true }
      ]
    },
    brief: {
      status: 'Stage 3: Generating editable 15-section administrative brief and consultation draft',
      rows: [
        { k: 'Brief structure', v: '15 sections populated from verified JSON', flag: false },
        { k: 'Stakeholder questions', v: 'Drafted for officer editing, never auto-sent', flag: false },
        { k: 'Audit trail', v: 'Every claim linked back to source document', flag: false }
      ]
    },
    export: {
      status: 'Stage 4: Controlled validate, preview, commit, verify, and Word export',
      rows: [
        { k: 'Expected record counts', v: 'Zero dropped rows across migration check', flag: false },
        { k: 'Validation suite', v: '518 automated tests passing across 18 files', flag: false },
        { k: 'Deliverable format', v: 'Clean editable Word document ready', flag: false }
      ]
    }
  };

  function renderEsgStage(stageKey) {
    currentEsgStage = stageKey;
    var data = esgStates[stageKey];
    if (!data || !esgStatus || !esgRows) return;

    esgTabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-esg-stage') === stageKey));
    });

    esgStatus.textContent = esgVerified && stageKey === 'review'
      ? 'Stage 2: Officer confirmed missing co-sponsor field, ready for brief synthesis'
      : data.status;

    esgRows.innerHTML = data.rows.map(function (row) {
      var isFlag = row.flag && !esgVerified;
      var val = (row.flag && esgVerified) ? 'Verified by officer' : row.v;
      return '<div class="pipeline-check' + (isFlag ? ' is-flagged' : '') + '"><strong>' + row.k + '</strong><span>' + val + '</span></div>';
    }).join('');

    if (esgApproveBtn) {
      esgApproveBtn.setAttribute('aria-pressed', String(esgVerified));
      esgApproveBtn.textContent = esgVerified ? 'Reset flag' : 'Approve flag';
    }
  }

  if (esgTabs.length) {
    renderEsgStage('intake');
    esgTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        renderEsgStage(t.getAttribute('data-esg-stage'));
      });
    });
  }

  if (esgApproveBtn) {
    esgApproveBtn.addEventListener('click', function () {
      esgVerified = !esgVerified;
      renderEsgStage(esgVerified ? 'review' : currentEsgStage);
    });
  }

  // 8. Interactive Micro-Instrument #2: MirroCart Live Silhouette & Pose Switcher
  var mirrorPoseTabs = document.querySelectorAll('[data-mirror-pose]');
  var mirrorLayerTabs = document.querySelectorAll('[data-mirror-layer]');
  var mirrorSvg = document.querySelector('[data-mirror-svg]');
  var mirrorReadout = document.querySelector('[data-mirror-readout]');
  var mirrorState = { pose: 'standing', layer: 'tailored' };

  function renderMirror() {
    if (!mirrorSvg || !mirrorReadout) return;
    var isSeated = mirrorState.pose === 'seated';
    var topShape = mirrorState.layer === 'tailored'
      ? (isSeated ? 'M46 58 L94 58 L98 106 L42 106 Z' : 'M44 52 L96 52 L100 108 L40 108 Z')
      : (isSeated ? 'M42 58 L98 58 L108 118 L32 118 Z' : 'M38 52 L102 52 L112 132 L28 132 Z');
    var legPath = isSeated
      ? 'M50 108 L90 108 L104 142 L90 146 L76 122 L64 122 L54 154 L42 152 Z'
      : 'M48 108 L92 108 L96 174 L76 174 L70 132 L64 174 L44 174 Z';
    var headCy = isSeated ? 36 : 30;
    var bench = isSeated ? '<rect x="26" y="122" width="88" height="6" rx="2" fill="rgba(243,243,241,0.22)"/>' : '';

    mirrorSvg.innerHTML =
      bench +
      '<circle cx="70" cy="' + headCy + '" r="11" fill="none" stroke="rgba(243,243,241,0.55)" stroke-width="2"/>' +
      '<path d="' + legPath + '" fill="rgba(243,243,241,0.2)"/>' +
      '<path d="' + topShape + '" fill="var(--tone)" fill-opacity="0.88"/>' +
      '<line x1="18" y1="182" x2="122" y2="182" stroke="rgba(243,243,241,0.2)" stroke-width="1"/>';

    mirrorReadout.textContent = (mirrorState.layer === 'tailored' ? 'Structured blazer look' : 'Relaxed trench silhouette') + ', ' + mirrorState.pose + ' pose';
  }

  if (mirrorSvg) {
    renderMirror();
    mirrorPoseTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        mirrorState.pose = t.getAttribute('data-mirror-pose');
        mirrorPoseTabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        renderMirror();
      });
    });
    mirrorLayerTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        mirrorState.layer = t.getAttribute('data-mirror-layer');
        mirrorLayerTabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        renderMirror();
      });
    });
  }

  // 9. Interactive Micro-Instrument #3: Oero XP Lead Progression Simulator
  var oeroBtn = document.querySelector('[data-oero-advance]');
  var oeroXpLabel = document.querySelector('[data-oero-xp]');
  var oeroFill = document.querySelector('[data-oero-fill]');
  var oeroIntent = document.querySelector('[data-oero-intent]');
  var oeroSteps = document.querySelectorAll('[data-oero-step]');
  var oeroLevel = 0;

  var oeroStates = [
    { xp: '120 XP', width: '32%', intent: 'Rule-based email intent: dormant inquiry, revival prompt queued', btn: 'Log revival reply' },
    { xp: '340 XP', width: '66%', intent: 'Rule-based email intent: active pricing question, warm handoff', btn: 'Advance to qualified' },
    { xp: '500 XP', width: '100%', intent: 'Rule-based email intent: demo confirmed, XP milestone unlocked', btn: 'Reset lead state' }
  ];

  function renderOero() {
    var st = oeroStates[oeroLevel];
    if (!oeroXpLabel || !oeroFill || !oeroIntent || !oeroBtn) return;
    oeroXpLabel.textContent = st.xp;
    oeroFill.style.width = st.width;
    oeroIntent.textContent = st.intent;
    oeroBtn.textContent = st.btn;
    oeroSteps.forEach(function (el, idx) {
      el.classList.toggle('is-reached', idx <= oeroLevel);
    });
  }

  if (oeroBtn) {
    renderOero();
    oeroBtn.addEventListener('click', function () {
      oeroLevel = (oeroLevel + 1) % oeroStates.length;
      renderOero();
    });
  }

  // 10. Interactive Micro-Instrument #4: Circles 24-Hour Orbital Time-Zone Overlap
  var cityTabs = document.querySelectorAll('[data-circles-city]');
  var orbitArc = document.querySelector('[data-orbit-overlap]');
  var orbitSummary = document.querySelector('[data-orbit-summary]');
  var orbitDetail = document.querySelector('[data-orbit-detail]');

  var cityPairs = {
    ankara: {
      summary: 'Singapore (UTC+8) + Ankara (UTC+3)',
      detail: '9.5h shared awake window outside quiet hours (13:00 to 22:30 SGT)',
      dasharray: '144 377',
      dashoffset: '-72'
    },
    london: {
      summary: 'Singapore (UTC+8) + London (UTC+0)',
      detail: '6.5h shared awake window outside quiet hours (16:00 to 22:30 SGT)',
      dasharray: '102 377',
      dashoffset: '-118'
    },
    sf: {
      summary: 'Singapore (UTC+8) + San Francisco (UTC-8)',
      detail: '3.5h morning/evening bridge window (08:30 to 12:00 SGT)',
      dasharray: '58 377',
      dashoffset: '-24'
    }
  };

  function renderCircles(cityKey) {
    var data = cityPairs[cityKey];
    if (!data || !orbitArc || !orbitSummary || !orbitDetail) return;
    orbitArc.setAttribute('stroke-dasharray', data.dasharray);
    orbitArc.setAttribute('stroke-dashoffset', data.dashoffset);
    orbitSummary.textContent = data.summary;
    orbitDetail.textContent = data.detail;
    cityTabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-circles-city') === cityKey));
    });
  }

  if (cityTabs.length) {
    renderCircles('ankara');
    cityTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        renderCircles(t.getAttribute('data-circles-city'));
      });
    });
  }

  // 11. Interactive Micro-Instrument #5: Telegram TCG OCR-to-Catalogue Resolver
  var tcgTabs = document.querySelectorAll('[data-tcg-case]');
  var tcgRaw = document.querySelector('[data-tcg-raw]');
  var tcgRoute = document.querySelector('[data-tcg-route]');
  var tcgMatch = document.querySelector('[data-tcg-match]');

  var tcgCases = {
    clean: {
      raw: 'SV04-182/182 SAR',
      route: 'gpt-4o-mini structured OCR (primary)',
      match: 'Exact identity linked across 19,917 normalised records'
    },
    noisy: {
      raw: 'OP05-1l9 SEC (glare)',
      route: 'Tesseract fallback + token normalisation',
      match: 'Candidate scored and matched to OP05-119 with atomic write'
    },
    eval: {
      raw: 'Synthetic harness suite',
      route: '100/100 exact-identifier text cases + 5/5 manifest checks',
      match: 'Text resolver verified (separate from real-photo accuracy)'
    }
  };

  function renderTcg(key) {
    var d = tcgCases[key];
    if (!d || !tcgRaw || !tcgRoute || !tcgMatch) return;
    tcgRaw.textContent = d.raw;
    tcgRoute.textContent = d.route;
    tcgMatch.textContent = d.match;
    tcgTabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-tcg-case') === key));
    });
  }

  if (tcgTabs.length) {
    renderTcg('clean');
    tcgTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        renderTcg(t.getAttribute('data-tcg-case'));
      });
    });
  }

  // 12. Interactive Micro-Instrument #6: GSF Logo Scrubber (works on both index.html and projects/projects.html)
  var logoTabs = document.querySelectorAll('[data-logo-step]');
  var logoImg = document.querySelector('[data-logo-image]');
  var logoTitle = document.querySelector('[data-logo-title]');
  var logoCopy = document.querySelector('[data-logo-copy]');
  var assetBase = logoImg && logoImg.getAttribute('data-asset-base') ? logoImg.getAttribute('data-asset-base') : 'files/assets/gsf/';

  var logoSteps = {
    '1': { file: 'wiplogo1.png', title: 'Draft 1: Early linear wordmark', copy: 'Initial horizontal lockup testing crisp sans letterforms for student founders.' },
    '2': { file: 'wiplogo2.png', title: 'Draft 2: Modular vertical alignment', copy: 'Refined letter spacing to stack cleanly across event posters and email headers.' },
    '3': { file: 'wiplogo3.png', title: 'Draft 3: Condensed digital emblem', copy: 'Tightened proportions for Instagram avatars and co-branded partner strips.' },
    '4': { file: 'wiplogo4.png', title: 'Draft 4: Building-block vector geometry', copy: 'Introduced interlocking vector blocks evoking early-stage startup foundations.' },
    '5': { file: 'wiplogo5.png', title: 'Draft 5: Contrast and stroke balance', copy: 'Tuned negative space so the mark held legibility on both dark and light backdrops.' },
    'final': { file: 'logo.png', title: 'Final approved annual identity', copy: 'Selected after six iterations by Ngee Ann Polytechnic and SWITCH Singapore for recurring annual use.' }
  };

  if (logoTabs.length && logoImg) {
    logoTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var step = tab.getAttribute('data-logo-step');
        var data = logoSteps[step];
        if (!data) return;
        logoTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
        logoImg.src = assetBase + data.file;
        logoImg.alt = 'Global Startup Fest ' + data.title;
        if (logoTitle) logoTitle.textContent = data.title;
        if (logoCopy) logoCopy.textContent = data.copy;
      });
    });
  }

  // 13. Experience Filter + Synced 2018-2026 Career Arc Ribbon
  var expTabs = document.querySelectorAll('[data-filter-group="experience"]');
  var expRows = document.querySelectorAll('[data-filter-target="experience"]');
  var arcTracks = document.querySelectorAll('[data-arc-track]');

  function filterExperience(val) {
    expTabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-filter-value') === val));
    });
    expRows.forEach(function (row) {
      var cats = (row.getAttribute('data-categories') || '').split(/\s+/);
      row.classList.toggle('is-hidden', val !== 'all' && cats.indexOf(val) === -1);
    });
    arcTracks.forEach(function (track) {
      var k = track.getAttribute('data-arc-track');
      var active = val === 'all' || k === val;
      track.classList.toggle('is-active', active);
      var btn = track.querySelector('.arc-track-btn');
      if (btn) btn.classList.toggle('is-active', k === val);
    });
  }

  expTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      filterExperience(t.getAttribute('data-filter-value'));
    });
  });

  arcTracks.forEach(function (track) {
    var btn = track.querySelector('.arc-track-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        var k = track.getAttribute('data-arc-track');
        var alreadyActive = btn.classList.contains('is-active');
        filterExperience(alreadyActive ? 'all' : k);
      });
    }
  });

  // 14. Fail-Closed Quantitative Research Gate Switcher (#background)
  var gateTabs = document.querySelectorAll('[data-gate-mode]');
  var gateCard = document.querySelector('[data-gate-card]');
  var gateVerdict = document.querySelector('[data-gate-verdict]');

  var gateCopy = {
    strict: 'Fail-closed result: 104 preregistered variants screened across 416 windows and 10,000 block-bootstrap replications. Zero passed eligibility; two apparent PF > 3 setups were rejected with only 5 trades and 1 loss.',
    naive: 'Naive development window: an unconstrained mechanical setup reached PF ~3.0 in discovery, which fails once purge/embargo gaps, sample-size floors, and data-completeness checks are enforced.'
  };

  if (gateTabs.length && gateCard && gateVerdict) {
    gateTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var mode = tab.getAttribute('data-gate-mode');
        gateTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
        gateCard.classList.toggle('is-strict', mode === 'strict');
        gateVerdict.textContent = gateCopy[mode] || '';
      });
    });
  }

  // Preserving original chiaseeeeeds console signature
  if (window.console && console.log) {
    console.log('%c stop tryna steal my stuff \u270C', 'font-size: 3em; font-weight: bold;');
  }
})();
