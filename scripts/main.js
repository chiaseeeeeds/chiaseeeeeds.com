'use strict';

(function () {
  var root = document.documentElement;
  var body = document.body;
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  // 1. Chromatic Palette & Scroll-Driven / Lens-Anchored Hue Engine (Move 1 + Move 3)
  var SCROLL_STOPS = [
    [156, 230, 182], // Seafoam mint
    [152, 228, 222], // Glacier aqua
    [155, 195, 235], // Architectural sky
    [236, 203, 155], // Editorial apricot
    [235, 160, 180]  // Blush rose
  ];

  var LENS_CONFIG = {
    general: {
      label: 'General',
      rgb: null, // Uses smooth scroll-coupled chromatic progression
      heroSubtitle: 'working across applied AI, public policy, and product prototyping in Singapore.',
      typer: [
        'builds AI workflows that hold up',
        'studies public policy at NTU',
        'is an Enterprise SG scholar',
        'loves a good, juicy font',
        'lives in Singapore',
        'digs this dynamic color scheme',
        'won UNGPT-able shipping a CRM',
        'co-founded a design agency called BUZK',
        'plays TFT around #300 in SEA',
        'has traded markets for 7+ years',
        'appreciates you for reading this'
      ],
      thesis: 'Started in advertising and visual craft, moved into public policy and entrepreneurship at NTU, and kept turning ambiguous, document-heavy workflows into tested prototypes.',
      order: ['esg', 'mirrocart', 'oero', 'circles', 'tcg', 'gsf'],
      featured: ['esg', 'mirrocart', 'oero', 'circles', 'tcg', 'gsf'],
      roleFilter: 'all'
    },
    ai: {
      label: 'Applied AI',
      rgb: [152, 228, 222],
      heroSubtitle: 'prototyping human-in-the-loop AI workflows, OCR pipelines, and software products in Singapore.',
      typer: [
        'builds AI workflows that hold up',
        'tests prototypes against real operators',
        'won UNGPT-able shipping a CRM',
        'normalises messy data into clean schemas',
        'prototyped in OPUS, Plumber, and TypeScript',
        'loves a good, juicy font'
      ],
      thesis: 'Focused on the seam between messy human processes and reliable AI execution: requirements discovery, rapid prototyping, OCR and schema validation, officer UAT, and knowing when to rebuild v1 from scratch.',
      order: ['esg', 'tcg', 'oero', 'mirrocart', 'circles', 'gsf'],
      featured: ['esg', 'tcg', 'oero', 'mirrocart', 'circles'],
      roleFilter: 'ai'
    },
    policy: {
      label: 'Policy',
      rgb: [155, 195, 235],
      heroSubtitle: 'studying Public Policy and Global Affairs at NTU and building operational policy tools in Singapore.',
      typer: [
        'studies public policy at NTU',
        'is an Enterprise SG scholar',
        'spent spring 2026 on exchange at Bilkent',
        'maps regulatory and market evidence',
        'builds AI workbenches for policy officers',
        'lives in Singapore'
      ],
      thesis: 'Enterprise Singapore Global Executive Scholar studying Public Policy and Global Affairs (Honours) with a Minor in Entrepreneurship, combining regional market research with hands-on operational tooling.',
      order: ['esg', 'gsf', 'tcg', 'oero', 'mirrocart', 'circles'],
      featured: ['esg', 'gsf'],
      roleFilter: 'policy'
    },
    brand: {
      label: 'Brand',
      rgb: [236, 203, 155],
      heroSubtitle: 'shaping brand systems, consumer product interfaces, and visual campaigns from Singapore.',
      typer: [
        'co-founded a design agency called BUZK',
        'loves a good, juicy font',
        'built marketing from scratch at Icebar and Sohoapp',
        'led NDP 2024 fireworks media coverage',
        'prototyped MirroCart and Circles',
        'digs this dynamic color scheme'
      ],
      thesis: 'Grounded in Advertising and Public Relations, agency co-founding at BUZK, national service film leadership, and ground-up brand and SEO growth before expanding into interactive software prototyping.',
      order: ['mirrocart', 'gsf', 'circles', 'oero', 'esg', 'tcg'],
      featured: ['mirrocart', 'gsf', 'circles', 'oero'],
      roleFilter: 'brand'
    }
  };

  var PROJECTS = {
    esg: {
      title: 'AI Policy Workbenches',
      meta: 'May to Aug 2026  ·  Enterprise Singapore  ·  Policy Intern (AI automation focus)',
      preview: 'files/previews/esg-blueprint.svg',
      logoFit: false,
      paragraphs: [
        'Designed, built, and iteratively tested two internal AI-assisted workbenches end to end: one converting international policy emails, concept notes, and legacy project records into editable 15-section Word briefs, and another supporting figure verification across financial statements.',
        'Prototyped early versions with GovTech OPUS, Plumber, and Microsoft Power Automate before discarding and rebuilding the workflow six weeks in to fix usability and maintainability issues uncovered during officer testing.',
        'Standardised a legacy project database into an LLM-friendly schema with validate, preview, commit, verify, and audit states alongside unresolved-item review queues. Also supported regional MSME standards-adoption survey design with EY and the Enterprise Singapore project team.'
      ],
      facts: [
        ['Official title', 'Policy Intern (AI automation focus)'],
        ['Stack', 'TypeScript, Supabase, OCR, JSON schema validation'],
        ['Early tools', 'GovTech OPUS, Plumber, Microsoft Power Automate'],
        ['Validation', '518 automated tests passing across 18 files (final suite for work led)']
      ],
      ctaLabel: null,
      ctaUrl: null
    },
    mirrocart: {
      title: 'MirroCart',
      meta: 'May 2026  ·  Self-directed product prototype',
      preview: 'files/previews/mirrocart.jpg',
      logoFit: false,
      paragraphs: [
        'Designed and built an interactive fashion-shopping prototype letting shoppers swap accessories, tops, shoes, and standing or seated views on a persistent outfit model, then move cleanly across daily looks, saved fits, and an outfit cart.',
        'Built as a responsive frontend product simulation with structured pose state, reduced-motion handling, a Supabase waitlist schema with insert-only row-level security guidance, and local storage fallback.'
      ],
      facts: [
        ['Context', 'Self-directed product prototype'],
        ['Stack', 'Responsive HTML, CSS, JavaScript, Supabase'],
        ['Status', 'Public interactive frontend simulation']
      ],
      ctaLabel: 'Open live MirroCart prototype',
      ctaUrl: 'https://mirrocart.netlify.app/'
    },
    oero: {
      title: 'Oero',
      meta: 'May 2025  ·  Intervarsity UNGPT-able Challenge Overall Champion',
      preview: 'files/previews/oero.jpg',
      logoFit: false,
      paragraphs: [
        'Led a multidisciplinary team from problem framing to overall champion at the Intervarsity UNGPT-able Challenge with a working gamified B2B lead-management CRM SaaS prototype and final pitch.',
        'Implemented authentication, XP-based lead progression, team dashboards, re-engagement revival workflows, rule-based email-intent analysis, and project-based SQL tables with row-level security on Supabase.'
      ],
      facts: [
        ['Role', 'Overall champion, team lead, product builder'],
        ['Stack', 'Vite, React, TypeScript, Tailwind CSS, Supabase SQL'],
        ['Attribution', 'AI-assisted team build (prototype content is demo copy)']
      ],
      ctaLabel: 'Open live Oero prototype',
      ctaUrl: 'https://oero.netlify.app/'
    },
    circles: {
      title: 'Circles',
      meta: 'Jan 2026  ·  AI-assisted time-zone coordination prototype',
      preview: 'files/previews/circles.jpg',
      logoFit: false,
      paragraphs: [
        'Designed and iterated a Next.js and Supabase Realtime application built for long-distance partners and small friend groups to discover overlapping availability across time zones without manual back-and-forth.',
        'Features invite-code circles, a 30-minute slot overlap algorithm respecting quiet hours, proposal voting thresholds, guided conversation check-in sessions, saved highlights, Google Calendar links, and ICS export.'
      ],
      facts: [
        ['Context', 'AI-assisted personal product build'],
        ['Stack', 'Next.js 15, React 19, TypeScript, Framer Motion'],
        ['Backend', 'Supabase Auth, Postgres, Realtime']
      ],
      ctaLabel: 'Open live Circles prototype',
      ctaUrl: 'https://yourcircles.netlify.app/'
    },
    tcg: {
      title: 'Telegram TCG Engine',
      meta: 'Apr to May 2026  ·  Self-directed Python and OCR workflow',
      preview: 'files/previews/tcg-blueprint.svg',
      logoFit: false,
      paragraphs: [
        'Built an AI-assisted Python and Supabase workflow automating Telegram trading-card listings, auctions, and catalogue resolution using atomic database operations.',
        'Paired OpenAI gpt-4o-mini OCR with a Tesseract fallback, processed 172 of 172 source files into 20,202 staging rows and 19,917 normalised card identities with zero unlinked records, and wrote a synthetic exact-identifier text-resolver evaluation harness recording 100 of 100 text cases and 5 of 5 manifest checks.'
      ],
      facts: [
        ['Stack', 'Python, Supabase/Postgres, gpt-4o-mini, Tesseract'],
        ['Catalogue', '19,917 normalised identities from 172 source files'],
        ['Evaluation', '100/100 synthetic text-resolver checks']
      ],
      ctaLabel: 'View GitHub profile',
      ctaUrl: 'https://github.com/chiaseeeeeds'
    },
    gsf: {
      title: 'Global Startup Fest 2022',
      meta: '2022  ·  Through BUZK for Ngee Ann Polytechnic and SWITCH Singapore',
      preview: 'files/assets/gsf/logo.png',
      logoFit: true,
      paragraphs: [
        'Awarded through BUZK as main design agency for Global Startup Fest 2022, connecting students directly with international founders and industry operators.',
        'Team deliverables spanned an annual-use event logo refined across six vector iterations, a digital poster, eight standardised email newsletters, and fourteen Instagram posts and stories. Additional collaborative brand work includes co-designing ATO Partners\' brand-identity guidelines and social-content system.'
      ],
      facts: [
        ['Attribution', 'BUZK agency team'],
        ['Organisers', 'Ngee Ann Polytechnic and SWITCH Singapore'],
        ['Outputs', 'Annual logo, digital poster, 8 EDMs, 14 social assets']
      ],
      ctaLabel: 'Open full campaign archive',
      ctaUrl: 'projects/projects.html',
      internal: true
    }
  };

  var currentLens = 'general';
  var heroHueOffset = prefersReduced ? 0 : Math.floor(Math.random() * SCROLL_STOPS.length);
  var activeRgb = SCROLL_STOPS[heroHueOffset].slice();
  var targetRgb = SCROLL_STOPS[heroHueOffset].slice();

  function setCssTone(rgb) {
    var r = Math.round(rgb[0]);
    var g = Math.round(rgb[1]);
    var b = Math.round(rgb[2]);
    root.style.setProperty('--tone', 'rgb(' + r + ', ' + g + ', ' + b + ')');
    root.style.setProperty('--tone-rgb', r + ', ' + g + ', ' + b);
  }

  function lerpRgb(a, b, t) {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t
    ];
  }

  function computeTargetTone() {
    var cfg = LENS_CONFIG[currentLens];
    if (cfg && cfg.rgb) {
      targetRgb = cfg.rgb.slice();
      return;
    }
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    var scaled = p * (SCROLL_STOPS.length - 1);
    var idx = Math.floor(scaled);
    var frac = scaled - idx;
    var c1 = SCROLL_STOPS[(idx + heroHueOffset) % SCROLL_STOPS.length];
    var c2 = SCROLL_STOPS[(idx + 1 + heroHueOffset) % SCROLL_STOPS.length];
    targetRgb = lerpRgb(c1, c2, frac);
  }

  // Smooth tone interpolation loop (keeps scroll color shifts silky, never abrupt)
  function tickTone() {
    var diff = Math.abs(targetRgb[0] - activeRgb[0]) + Math.abs(targetRgb[1] - activeRgb[1]) + Math.abs(targetRgb[2] - activeRgb[2]);
    if (diff > 0.4) {
      for (var i = 0; i < 3; i++) {
        activeRgb[i] += (targetRgb[i] - activeRgb[i]) * (prefersReduced ? 1 : 0.085);
      }
      setCssTone(activeRgb);
    }
    if (!prefersReduced) {
      window.requestAnimationFrame(tickTone);
    }
  }

  // 2. Living Golden-Angle Phyllotaxis Seed Field Canvas (Hero)
  var canvas = document.querySelector('[data-seed-canvas]');
  var heroStage = document.querySelector('[data-hero-stage]');
  var ripples = [];

  if (heroStage) {
    heroStage.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      heroHueOffset = (heroHueOffset + 1) % SCROLL_STOPS.length;
      if (currentLens === 'general') {
        computeTargetTone();
      } else {
        targetRgb = SCROLL_STOPS[heroHueOffset].slice();
      }
      if (!prefersReduced) {
        ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.75 });
      } else {
        activeRgb = targetRgb.slice();
        setCssTone(activeRgb);
      }
    });
  }

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var seeds = [];
    var pointer = { x: -9999, y: -9999, active: false };
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

    function buildSeedField() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seeds = [];
      var count = width < 680 ? 92 : 190;
      var cx = width < 680 ? width * 0.78 : width * 0.76;
      var cy = width < 680 ? height * 0.27 : height * 0.47;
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
          size: 2.0 + (i / count) * 2.2,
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

    function drawSeeds(time) {
      var t = (time || 0) * 0.0005;
      ctx.clearRect(0, 0, width, height);

      var rC = Math.round(activeRgb[0]);
      var gC = Math.round(activeRgb[1]);
      var bC = Math.round(activeRgb[2]);

      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.radius += 16;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (rp.alpha * 0.45).toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(ri, 1);
      }

      for (var i = 0; i < seeds.length; i++) {
        var s = seeds[i];
        var breatheX = prefersReduced ? 0 : Math.cos(t + s.phase) * 3.2;
        var breatheY = prefersReduced ? 0 : Math.sin(t * 1.1 + s.phase) * 3.2;
        var tx = s.ox + breatheX;
        var ty = s.oy + breatheY;

        if (pointer.active && !prefersReduced) {
          var dx = s.x - pointer.x;
          var dy = s.y - pointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 170 && dist > 0.1) {
            var force = ((170 - dist) / 170) * 24;
            tx += (dx / dist) * force;
            ty += (dy / dist) * force;
          }
        }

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

      if (pointer.active && !prefersReduced) {
        ctx.lineWidth = 0.7;
        for (var a = 0; a < seeds.length; a++) {
          var sa = seeds[a];
          var pDist = Math.hypot(sa.x - pointer.x, sa.y - pointer.y);
          if (pDist > 200) continue;
          for (var b = a + 1; b < seeds.length; b++) {
            var sb = seeds[b];
            var pairDist = Math.hypot(sa.x - sb.x, sa.y - sb.y);
            if (pairDist < 56) {
              var lineAlpha = (1 - pairDist / 56) * (1 - pDist / 200) * 0.36;
              ctx.beginPath();
              ctx.moveTo(sa.x, sa.y);
              ctx.lineTo(sb.x, sb.y);
              ctx.strokeStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + lineAlpha.toFixed(3) + ')';
              ctx.stroke();
            }
          }
        }
      }

      for (var k = 0; k < seeds.length; k++) {
        var sd = seeds[k];
        var prox = pointer.active ? Math.max(0, 1 - Math.hypot(sd.x - pointer.x, sd.y - pointer.y) / 200) : 0;
        var alpha = 0.16 + prox * 0.56;
        var rot = sd.angle + (pointer.active ? prox * 0.6 : 0);

        ctx.save();
        ctx.translate(sd.x, sd.y);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, sd.size * (1.35 + prox * 0.3), sd.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + alpha.toFixed(3) + ')';
        ctx.fill();
        ctx.restore();
      }

      if (!prefersReduced) {
        window.requestAnimationFrame(drawSeeds);
      }
    }

    drawSeeds(0);
  }

  // 3. Scroll-Coupled Hero Depth & Corner Anchor Separation
  var cornerBar = document.querySelector('[data-corner-bar]');
  var spacer = document.querySelector('[data-curtain-spacer]');
  var heroWrap = document.querySelector('[data-hero-wrap]');
  var filament = document.querySelector('[data-scroll-filament]');

  function syncScroll() {
    var y = window.scrollY;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (filament) {
      filament.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / maxScroll)).toFixed(4) + ')';
    }

    if (cornerBar && spacer) {
      cornerBar.classList.toggle('is-scrolled', y > spacer.offsetHeight - 56);
    }

    if (heroWrap && spacer && !prefersReduced) {
      var ratio = Math.min(1, Math.max(0, y / Math.max(1, spacer.offsetHeight)));
      var scale = 1 - ratio * 0.055;
      var lift = -ratio * 28;
      var fade = 1 - ratio * 0.74;
      heroWrap.style.transform = 'translate3d(0,' + lift.toFixed(1) + 'px,0) scale(' + scale.toFixed(4) + ')';
      heroWrap.style.opacity = fade.toFixed(3);
    }

    if (currentLens === 'general') {
      computeTargetTone();
      if (prefersReduced) {
        activeRgb = targetRgb.slice();
        setCssTone(activeRgb);
      }
    }
  }

  window.addEventListener('scroll', syncScroll, { passive: true });
  window.addEventListener('resize', syncScroll, { passive: true });

  // 4. Lens-Aware Kinetic Typer (restarts cleanly when switching editorial lenses)
  var typerEl = document.querySelector('[data-typer-text]');
  var typerTimer = null;

  function startTyper(list) {
    if (!typerEl || !list || !list.length) return;
    if (typerTimer) clearTimeout(typerTimer);
    typerEl.classList.remove('is-highlighting');
    typerEl.textContent = list[0];
    if (prefersReduced || list.length < 2) return;

    var idx = 0;
    function cycleNext() {
      var nextIdx = (idx + 1) % list.length;
      var nextStr = list[nextIdx];
      typerEl.classList.add('is-highlighting');

      typerTimer = setTimeout(function () {
        typerEl.classList.remove('is-highlighting');
        typerEl.textContent = '';
        var pos = 0;

        function typeChar() {
          pos++;
          typerEl.textContent = nextStr.slice(0, pos);
          if (pos < nextStr.length) {
            typerTimer = setTimeout(typeChar, 40);
          } else {
            idx = nextIdx;
            typerTimer = setTimeout(cycleNext, 3600);
          }
        }
        typeChar();
      }, 480);
    }

    typerTimer = setTimeout(cycleNext, 3200);
  }

  // 5. Editorial Lens Controller (?lens=ai | policy | brand | general)
  var lensButtons = document.querySelectorAll('[data-lens-btn]');
  var heroSubtitleEl = document.querySelector('[data-hero-subtitle]');
  var thesisEl = document.querySelector('[data-colophon-thesis]');
  var indexContainer = document.querySelector('[data-broadsheet-index]');
  var roleItems = document.querySelectorAll('[data-role-tags]');
  var copyLensBtn = document.querySelector('[data-copy-lens]');

  function applyLens(lensKey, updateUrl) {
    var key = LENS_CONFIG[lensKey] ? lensKey : 'general';
    var cfg = LENS_CONFIG[key];
    currentLens = key;

    lensButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lens-btn') === key));
    });

    if (heroSubtitleEl) heroSubtitleEl.textContent = cfg.heroSubtitle;
    if (thesisEl) thesisEl.textContent = cfg.thesis;

    startTyper(cfg.typer);

    // Re-order and emphasize project rows according to lens
    if (indexContainer) {
      cfg.order.forEach(function (projId) {
        var row = indexContainer.querySelector('[data-project-row="' + projId + '"]');
        if (row) {
          indexContainer.appendChild(row);
          row.classList.toggle('is-dimmed', cfg.featured.indexOf(projId) === -1);
        }
      });
    }

    // Soft-emphasize roles relevant to the selected lens without hiding career continuity
    roleItems.forEach(function (item) {
      var tags = (item.getAttribute('data-role-tags') || '').split(/\s+/);
      var dimmed = cfg.roleFilter !== 'all' && tags.indexOf(cfg.roleFilter) === -1;
      item.classList.toggle('is-dimmed', dimmed);
    });

    if (copyLensBtn) {
      copyLensBtn.textContent = key === 'general' ? 'Copy page link' : 'Copy ' + cfg.label.toLowerCase() + ' lens link';
    }

    computeTargetTone();
    if (prefersReduced) {
      activeRgb = targetRgb.slice();
      setCssTone(activeRgb);
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (key === 'general') {
        url.searchParams.delete('lens');
      } else {
        url.searchParams.set('lens', key);
      }
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }

  lensButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLens(btn.getAttribute('data-lens-btn'), true);
    });
  });

  if (copyLensBtn) {
    copyLensBtn.addEventListener('click', function () {
      var canonical = 'https://www.chiaseeeeeds.com/' + (currentLens === 'general' ? '' : '?lens=' + currentLens);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(canonical).catch(function () {});
      }
      var prev = copyLensBtn.textContent;
      copyLensBtn.textContent = 'Copied ' + (currentLens === 'general' ? 'link' : '?lens=' + currentLens);
      setTimeout(function () {
        copyLensBtn.textContent = prev;
      }, 1800);
    });
  }

  // 6. Cursor-Floating Inertia Real Preview Plate (Desktop hover over broadsheet rows)
  var hoverPlate = document.querySelector('[data-hover-plate]');
  var hoverImg = document.querySelector('[data-hover-plate-img]');
  var projectTriggers = document.querySelectorAll('[data-open-project]');

  if (hoverPlate && hoverImg && !isTouch && !prefersReduced) {
    var hpX = -500;
    var hpY = -500;
    var hpTargetX = -500;
    var hpTargetY = -500;
    var hpVelX = 0;
    var hpVisible = false;

    function tickHoverPlate() {
      var dx = hpTargetX - hpX;
      var dy = hpTargetY - hpY;
      hpX += dx * 0.16;
      hpY += dy * 0.16;
      hpVelX = Math.max(-7, Math.min(7, dx * 0.08));

      if (hpVisible) {
        hoverPlate.style.transform =
          'translate3d(' + hpX.toFixed(1) + 'px,' + hpY.toFixed(1) + 'px,0) rotate(' + (hpVelX * 0.45).toFixed(2) + 'deg)';
      }
      window.requestAnimationFrame(tickHoverPlate);
    }
    tickHoverPlate();

    projectTriggers.forEach(function (btn) {
      btn.addEventListener('pointerenter', function (e) {
        var id = btn.getAttribute('data-open-project');
        var proj = PROJECTS[id];
        if (!proj) return;
        hoverImg.src = proj.preview;
        hoverImg.alt = proj.title + ' preview';
        hoverPlate.classList.toggle('is-logo-fit', Boolean(proj.logoFit));

        var offsetX = e.clientX + 28;
        if (offsetX + 380 > window.innerWidth) offsetX = e.clientX - 396;
        hpTargetX = offsetX;
        hpTargetY = Math.max(24, Math.min(window.innerHeight - 250, e.clientY - 115));
        if (!hpVisible) {
          hpX = hpTargetX;
          hpY = hpTargetY;
        }
        hpVisible = true;
        hoverPlate.classList.add('is-visible');
      });

      btn.addEventListener('pointermove', function (e) {
        var offsetX = e.clientX + 28;
        if (offsetX + 380 > window.innerWidth) offsetX = e.clientX - 396;
        hpTargetX = offsetX;
        hpTargetY = Math.max(24, Math.min(window.innerHeight - 250, e.clientY - 115));
      });

      btn.addEventListener('pointerleave', function () {
        hpVisible = false;
        hoverPlate.classList.remove('is-visible');
      });
    });
  }

  // 7. Slide-Over Editorial Reader Drawer
  var drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
  var drawerEl = document.querySelector('[data-reader-drawer]');
  var drawerMedia = document.querySelector('[data-drawer-media]');
  var drawerImg = document.querySelector('[data-drawer-img]');
  var drawerMeta = document.querySelector('[data-drawer-meta]');
  var drawerTitle = document.querySelector('[data-drawer-title]');
  var drawerBody = document.querySelector('[data-drawer-body]');
  var drawerFacts = document.querySelector('[data-drawer-facts]');
  var drawerCta = document.querySelector('[data-drawer-cta]');
  var drawerClose = document.querySelector('[data-drawer-close]');
  var drawerPrev = document.querySelector('[data-drawer-prev]');
  var drawerNext = document.querySelector('[data-drawer-next]');
  var activeProjectId = null;

  function openDrawer(id) {
    var proj = PROJECTS[id];
    if (!proj || !drawerEl || !drawerBackdrop) return;
    activeProjectId = id;

    if (hoverPlate) hoverPlate.classList.remove('is-visible');

    drawerImg.src = proj.preview;
    drawerImg.alt = proj.title + ' artifact preview';
    drawerMedia.classList.toggle('is-logo-fit', Boolean(proj.logoFit));
    drawerMeta.textContent = proj.meta;
    drawerTitle.textContent = proj.title;

    drawerBody.innerHTML = proj.paragraphs.map(function (p) {
      return '<p class="drawer-copy">' + p + '</p>';
    }).join('');

    drawerFacts.innerHTML = proj.facts.map(function (f) {
      return '<li><strong>' + f[0] + '</strong><span>' + f[1] + '</span></li>';
    }).join('');

    if (proj.ctaUrl && proj.ctaLabel) {
      drawerCta.hidden = false;
      drawerCta.href = proj.ctaUrl;
      drawerCta.textContent = proj.ctaLabel + ' \u2192';
      if (proj.internal) {
        drawerCta.removeAttribute('target');
        drawerCta.removeAttribute('rel');
      } else {
        drawerCta.setAttribute('target', '_blank');
        drawerCta.setAttribute('rel', 'noopener noreferrer');
      }
    } else {
      drawerCta.hidden = true;
    }

    drawerBackdrop.classList.add('is-open');
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    body.classList.add('drawer-open');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawerEl || !drawerBackdrop) return;
    drawerBackdrop.classList.remove('is-open');
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    body.classList.remove('drawer-open');
  }

  function stepDrawer(delta) {
    if (!activeProjectId) return;
    var order = LENS_CONFIG[currentLens].order;
    var idx = order.indexOf(activeProjectId);
    var nextId = order[(idx + delta + order.length) % order.length];
    openDrawer(nextId);
  }

  projectTriggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDrawer(btn.getAttribute('data-open-project'));
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  if (drawerPrev) drawerPrev.addEventListener('click', function () { stepDrawer(-1); });
  if (drawerNext) drawerNext.addEventListener('click', function () { stepDrawer(1); });

  // 8. Quiet ⌘K Command Palette
  var cmdOverlay = document.querySelector('[data-cmd-overlay]');
  var cmdOpenBtn = document.querySelector('[data-cmd-open]');
  var cmdInput = document.querySelector('[data-cmd-input]');
  var cmdItems = Array.prototype.slice.call(document.querySelectorAll('[data-cmd-item]'));
  var cmdSelectedIdx = 0;

  function visibleCmdItems() {
    return cmdItems.filter(function (el) { return !el.classList.contains('is-hidden'); });
  }

  function highlightCmd(idx) {
    var list = visibleCmdItems();
    cmdItems.forEach(function (el) { el.classList.remove('is-selected'); });
    if (!list.length) return;
    cmdSelectedIdx = (idx + list.length) % list.length;
    list[cmdSelectedIdx].classList.add('is-selected');
  }

  function openCmd() {
    if (!cmdOverlay) return;
    closeDrawer();
    cmdOverlay.classList.add('is-open');
    cmdOverlay.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      cmdItems.forEach(function (el) { el.classList.remove('is-hidden'); });
      highlightCmd(0);
      setTimeout(function () { cmdInput.focus(); }, 30);
    }
  }

  function closeCmd() {
    if (!cmdOverlay) return;
    cmdOverlay.classList.remove('is-open');
    cmdOverlay.setAttribute('aria-hidden', 'true');
  }

  function runCmdAction(el) {
    if (!el) return;
    var action = el.getAttribute('data-cmd-action');
    var value = el.getAttribute('data-cmd-value');
    closeCmd();

    if (action === 'lens') {
      applyLens(value, true);
      var workEl = document.getElementById('work');
      if (workEl) workEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    } else if (action === 'project') {
      openDrawer(value);
    } else if (action === 'jump') {
      var target = document.querySelector(value);
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    } else if (action === 'copy-email') {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('chiaseeeeeds@gmail.com').catch(function () {});
      }
      if (cmdOpenBtn) {
        var orig = cmdOpenBtn.textContent;
        cmdOpenBtn.textContent = 'Copied email';
        setTimeout(function () { cmdOpenBtn.textContent = orig; }, 1600);
      }
    } else if (action === 'url') {
      window.location.href = value;
    } else if (action === 'ext') {
      window.open(value, '_blank', 'noopener,noreferrer');
    }
  }

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmd);
  if (cmdOverlay) {
    cmdOverlay.addEventListener('click', function (e) {
      if (e.target === cmdOverlay) closeCmd();
    });
  }

  cmdItems.forEach(function (el) {
    el.addEventListener('click', function () { runCmdAction(el); });
    el.addEventListener('pointerenter', function () {
      var list = visibleCmdItems();
      var i = list.indexOf(el);
      if (i !== -1) highlightCmd(i);
    });
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      var q = cmdInput.value.trim().toLowerCase();
      cmdItems.forEach(function (el) {
        var hay = (el.textContent + ' ' + (el.getAttribute('data-cmd-keywords') || '')).toLowerCase();
        el.classList.toggle('is-hidden', q.length > 0 && hay.indexOf(q) === -1);
      });
      highlightCmd(0);
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOverlay && cmdOverlay.classList.contains('is-open')) {
        closeCmd();
      } else {
        openCmd();
      }
      return;
    }

    if (e.key === 'Escape') {
      if (cmdOverlay && cmdOverlay.classList.contains('is-open')) closeCmd();
      else if (drawerEl && drawerEl.classList.contains('is-open')) closeDrawer();
      return;
    }

    if (cmdOverlay && cmdOverlay.classList.contains('is-open')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        highlightCmd(cmdSelectedIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        highlightCmd(cmdSelectedIdx - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        var list = visibleCmdItems();
        if (list[cmdSelectedIdx]) runCmdAction(list[cmdSelectedIdx]);
      }
    } else if (drawerEl && drawerEl.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') stepDrawer(-1);
      if (e.key === 'ArrowRight') stepDrawer(1);
    }
  });

  // 9. Global Startup Fest 6-Iteration Logo Switcher (projects/projects.html)
  var logoTabs = document.querySelectorAll('[data-logo-step]');
  var logoImg = document.querySelector('[data-logo-image]');
  var logoTitle = document.querySelector('[data-logo-title]');
  var logoCopy = document.querySelector('[data-logo-copy]');

  var logoSteps = {
    '1': { file: 'wiplogo1.png', title: 'Draft 1: Early linear wordmark', copy: 'Initial horizontal lockup testing crisp sans letterforms for student founders.' },
    '2': { file: 'wiplogo2.png', title: 'Draft 2: Modular vertical alignment', copy: 'Refined letter spacing to stack cleanly across event posters and email headers.' },
    '3': { file: 'wiplogo3.png', title: 'Draft 3: Condensed digital emblem', copy: 'Tightened proportions for Instagram avatars and co-branded partner strips.' },
    '4': { file: 'wiplogo4.png', title: 'Draft 4: Building-block vector geometry', copy: 'Introduced interlocking vector blocks evoking early-stage startup foundations.' },
    '5': { file: 'wiplogo5.png', title: 'Draft 5: Contrast and stroke balance', copy: 'Tuned negative space so the mark held legibility on both dark and light backdrops.' },
    'final': { file: 'logo.png', title: 'Final approved annual identity', copy: 'Selected after six iterations by Ngee Ann Polytechnic and SWITCH Singapore for recurring annual use.' }
  };

  if (logoTabs.length && logoImg) {
    var base = logoImg.getAttribute('data-asset-base') || '../files/assets/gsf/';
    logoTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var step = tab.getAttribute('data-logo-step');
        var data = logoSteps[step];
        if (!data) return;
        logoTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
        logoImg.src = base + data.file;
        logoImg.alt = 'Global Startup Fest ' + data.title;
        if (logoTitle) logoTitle.textContent = data.title;
        if (logoCopy) logoCopy.textContent = data.copy;
      });
    });
  }

  // Boot: read ?lens= query parameter on load, apply tone, start smooth loop
  var urlParams = new URLSearchParams(window.location.search);
  var initialLens = (urlParams.get('lens') || 'general').toLowerCase();
  if (document.querySelector('[data-broadsheet-index]')) {
    applyLens(initialLens, false);
  } else {
    computeTargetTone();
  }
  activeRgb = targetRgb.slice();
  setCssTone(activeRgb);
  syncScroll();
  if (!prefersReduced) tickTone();

  if (window.console && console.log) {
    console.log('%c stop tryna steal my stuff \u270C', 'font-size: 3em; font-weight: bold;');
  }
})();
