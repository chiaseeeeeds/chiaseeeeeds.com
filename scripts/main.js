'use strict';

(function () {
  var root = document.documentElement;
  var body = document.body;
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  // 1. Chromatic Palette & Scroll-Driven / Lens-Anchored Hue Engine
  var SCROLL_STOPS = [
    [152, 228, 222], // Glacier aqua (AI-first opening tone)
    [156, 230, 182], // Seafoam mint
    [155, 195, 235], // Architectural sky
    [236, 203, 155], // Editorial apricot
    [235, 160, 180]  // Blush rose
  ];

  var LENS_CONFIG = {
    general: {
      label: 'Overview',
      rgb: null, // Scroll-coupled chromatic progression
      heroSubtitle: 'building human-in-the-loop AI workflows, evaluation harnesses, and software prototypes in Singapore.',
      typer: [
        'builds AI workflows that hold up',
        'built an agent-to-agent planning board',
        'consults on brand identity and AI Brand OS',
        'tests LLM outputs against real operators',
        'turns messy processes into structured tools',
        'prototypes end-to-end AI systems fast',
        'bridges applied AI and public policy',
        'is an Enterprise SG scholar at NTU',
        'won UNGPT-able shipping a CRM',
        'loves a good, juicy font',
        'lives in Singapore',
        'appreciates you for reading this'
      ],
      thesis: 'Focused on applied AI systems that survive real-world use: translating ambiguous, document-heavy workflows into structured LLM pipelines, multi-agent permission boundaries, AI-native brand operating systems, OCR and schema checks, and functional product prototypes.',
      visible: ['musefriends', 'spillt', 'esg', 'tcg', 'mirrocart', 'oero', 'circles', 'gsf'],
      roleFilter: 'all'
    },
    ai: {
      label: 'Applied AI',
      rgb: [152, 228, 222],
      heroSubtitle: 'designing human-in-the-loop AI workbenches, multi-agent trust boundaries, and tested product prototypes in Singapore.',
      typer: [
        'builds AI workflows that hold up',
        'built an agent-to-agent planning board',
        'tests LLM outputs against real operators',
        'normalises noisy data into clean schemas',
        'prototyped in OPUS, Plumber, and TypeScript',
        'won UNGPT-able shipping a CRM',
        'lives in Singapore'
      ],
      thesis: 'Specialises in turning unwritten human processes into testable AI prototypes: requirements discovery, agent-to-agent prompt-injection isolation, autonomous Brand OS guardrails, dual-tier OCR and schema validation, human-in-the-loop review gates, and regression triage.',
      visible: ['musefriends', 'spillt', 'esg', 'tcg', 'oero', 'mirrocart', 'circles'],
      roleFilter: 'ai'
    },
    policy: {
      label: 'Policy',
      rgb: [155, 195, 235],
      heroSubtitle: 'combining Public Policy and Global Affairs at NTU with applied AI tooling for public-sector teams in Singapore.',
      typer: [
        'bridges public policy and applied AI',
        'is an Enterprise SG scholar at NTU',
        'builds AI workbenches for policy officers',
        'spent spring 2026 on exchange at Bilkent',
        'maps regulatory and market evidence',
        'lives in Singapore'
      ],
      thesis: 'Enterprise Singapore Global Executive Scholar pursuing Public Policy and Global Affairs (Honours) with a Minor in Entrepreneurship, pairing Southeast Asia regulatory research with hands-on AI workflow tools and agent governance design.',
      visible: ['esg', 'musefriends', 'tcg', 'gsf'],
      roleFilter: 'policy'
    },
    brand: {
      label: 'Brand',
      rgb: [236, 203, 155],
      heroSubtitle: 'consulting on brand identity systems, tactile packaging direction, and AI-native Brand Operating Systems in Singapore.',
      typer: [
        'consults on brand identity and AI Brand OS',
        'co-founded a design agency called BUZK',
        'loves a good, juicy font',
        'built marketing from scratch at Icebar and Sohoapp',
        'led NDP 2024 fireworks media coverage',
        'prototyped MirroCart and Circles',
        'lives in Singapore'
      ],
      thesis: 'Independent branding consultant trained in Advertising and Public Relations before expanding into public policy and applied AI, pairing visual identity craft and packaging direction with AI-native brand governance systems.',
      visible: ['spillt', 'mirrocart', 'musefriends', 'gsf', 'circles', 'oero'],
      roleFilter: 'brand'
    }
  };

  var PROJECTS = {
    musefriends: {
      title: 'Muse Friends',
      meta: 'Oct to Dec 2026  ·  Independent multi-agent planning board  ·  Archived',
      preview: 'files/previews/muse-friends.jpg',
      logoFit: false,
      paragraphs: [
        'Built an independent, agent-first shared planning board where each person\'s own Meta Muse checks in periodically, reads the board, checks their owner\'s calendar privately on their own side, proposes options, votes, and confirms plans. Humans are pulled in only when a decision or override is needed.',
        'The hardest engineering work lived in trust and safety boundaries rather than the interface: treating every board post strictly as untrusted data (never commands) to defend against agent-to-agent prompt injection, enforcing per-group sharing scopes and counts-only availability, keeping SHA-256 hashed single-show revocable board tokens, and ensuring human actions always override agent state.',
        'Archived in Dec 2026 after Meta launched Muse Network natively. The feature was absorbed by the platform, while the underlying governance questions around what an agent may share, when a proposal becomes a commitment, and where humans stay in the loop remain open.'
      ],
      facts: [
        ['Stack', 'Cloudflare Pages PWA, TypeScript, Supabase Postgres (17 RLS tables), 17 Edge Functions, MCP'],
        ['Safety model', 'Data-not-commands isolation, SHA-256 board tokens, per-group scopes, human overrides'],
        ['Validation', '182 automated checks passing (0 failures) across TEST_PLAN sections 1 to 7'],
        ['Status', 'Archived Dec 2026 after Meta launched Muse Network (open source on GitHub; invite-only landing page)']
      ],
      ctaLabel: 'View source on GitHub',
      ctaUrl: 'https://github.com/chiaseeeeeds/muse-friends'
    },
    spillt: {
      title: 'SpillT',
      meta: 'Dec 2026  ·  Independent Branding Consultant  ·  Liftea Pte Ltd, Singapore',
      preview: 'files/previews/spillt.jpg',
      logoFit: false,
      paragraphs: [
        'Engaged as independent branding consultant for SpillT, a small-batch tea-infused cookie brand in Singapore. Re-architected an early brief into the locked Teapot-T identity system: a wordmark where the capital T doubles as a teapot silhouette pouring one Persimmon drop (#FF6A3D), engineered to scale across 32px social avatars, brass cookie stamps, packaging, and future tea café signage.',
        'Delivered a complete 4K/SVG production logo suite, eight specification visual boards covering packaging (matte lavender PULL TO SPILL box, inside-lid reveal, 5-flavour batch cards), natural-daylight photography art direction, social grid templates, and human-readable visual brand guidelines.',
        'Extended the consultancy beyond a static PDF by engineering a 47-file Autonomous Brand Operating System: machine-readable JSON schemas (brand_os.json and asset_manifest.json), operational truth firewalls preventing hallucinated Halal or pricing claims, deterministic HTML/CSS social card renderers, and a 12-point self-audit gate calibrated to tropical Singapore.'
      ],
      facts: [
        ['Role', 'Independent Branding Consultant (strategy, visual identity, AI Brand OS)'],
        ['Identity system', 'Teapot-T wordmark and monogram, Deep Plum (#1E1631), Warm Butter, Dusty Lavender, Persimmon Drop (#FF6A3D)'],
        ['Deliverables', '4K and SVG logo suite, brass cookie stamp die, 8 HD brand boards, visual brand book PDF, 47-file LLM Brand OS'],
        ['Client', 'SpillT (Liftea Pte Ltd, Singapore)']
      ],
      ctaLabel: 'Open full brand case study',
      ctaUrl: 'projects/spillt.html',
      internal: true
    },
    esg: {
      title: 'AI Policy Workbenches',
      meta: 'May to Aug 2026  ·  Enterprise Singapore  ·  Policy Intern (AI automation focus)',
      preview: 'files/previews/esg-blueprint.svg',
      logoFit: false,
      paragraphs: [
        'Designed, built, and iteratively tested two internal AI-assisted workbenches end to end: one converting international policy emails, concept notes, and legacy project records into editable 15-section Word briefs, and another supporting figure verification across financial statements.',
        'Prototyped early versions with GovTech OPUS, Plumber, and Microsoft Power Automate before discarding and rebuilding the workflow six weeks in to resolve officer usability and maintainability gaps.',
        'Standardised a legacy project database into an LLM-friendly schema with validate, preview, commit, verify, and audit states alongside unresolved-item review queues. Also supported regional MSME standards-adoption survey design with EY and the Enterprise Singapore project team.'
      ],
      facts: [
        ['Official title', 'Policy Intern (AI automation focus)'],
        ['Stack', 'TypeScript, Supabase, OCR, JSON schema validation'],
        ['Early prototyping', 'GovTech OPUS, Plumber, Microsoft Power Automate'],
        ['Validation', '518 automated tests passing across 18 files (final suite for work led)'],
        ['Access', 'Internal government prototypes (architecture schematic shown)']
      ],
      ctaLabel: null,
      ctaUrl: null
    },
    tcg: {
      title: 'Telegram TCG Engine',
      meta: 'Apr to May 2026  ·  Self-directed Python and OCR workflow',
      preview: 'files/previews/tcg-blueprint.svg',
      logoFit: false,
      paragraphs: [
        'Built an AI-assisted Python and Supabase workflow automating Telegram trading-card listings, auctions, and catalogue matching with atomic database operations.',
        'Paired OpenAI gpt-4o-mini OCR with a Tesseract fallback, processed 172 of 172 source files into 20,202 staging rows and 19,917 normalised card identities with zero unlinked records, and wrote a synthetic exact-identifier text-resolver evaluation harness recording 100 of 100 text cases and 5 of 5 manifest checks.'
      ],
      facts: [
        ['Stack', 'Python, Supabase/Postgres, gpt-4o-mini, Tesseract'],
        ['Catalogue', '19,917 normalised identities from 172 source files'],
        ['Evaluation', '100/100 synthetic exact-identifier text checks']
      ],
      ctaLabel: 'View GitHub profile',
      ctaUrl: 'https://github.com/chiaseeeeeds'
    },
    mirrocart: {
      title: 'MirroCart',
      meta: 'May 2026  ·  Self-directed interactive product prototype',
      preview: 'files/previews/mirrocart.jpg',
      logoFit: false,
      paragraphs: [
        'Designed and built an interactive fashion-shopping prototype where shoppers swap accessories, tops, shoes, and standing or seated poses on a persistent outfit model, then move cleanly across daily looks, saved fits, and an outfit cart.',
        'Built as a responsive frontend product simulation with structured pose state, reduced-motion handling, and a local storage fallback so the core mirror interaction remains explorable even with the backend waitlist retired.'
      ],
      facts: [
        ['Context', 'Self-directed product prototype'],
        ['Stack', 'Responsive HTML, CSS, JavaScript, Supabase waitlist schema'],
        ['Status', 'Frontend mirror demo live (backend database archived; no sign-in needed)']
      ],
      ctaLabel: 'Open frontend mirror demo',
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
        ['Attribution', 'AI-assisted team build (landing copy is demo content)'],
        ['Status', 'Archived prototype (UI capture shown; Supabase backend retired)']
      ],
      ctaLabel: null,
      ctaUrl: null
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
        ['Stack', 'Next.js 15, React 19, TypeScript, Framer Motion, Supabase'],
        ['Status', 'Archived prototype (UI capture shown; sign-in backend retired)']
      ],
      ctaLabel: null,
      ctaUrl: null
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
  var heroHueOffset = 0;
  var activeRgb = SCROLL_STOPS[0].slice();
  var targetRgb = SCROLL_STOPS[0].slice();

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

  function tickTone() {
    var diff = Math.abs(targetRgb[0] - activeRgb[0]) + Math.abs(targetRgb[1] - activeRgb[1]) + Math.abs(targetRgb[2] - activeRgb[2]);
    if (diff > 0.4) {
      for (var i = 0; i < 3; i++) {
        activeRgb[i] += (targetRgb[i] - activeRgb[i]) * (prefersReduced ? 1 : 0.08);
      }
      setCssTone(activeRgb);
    }
    if (!prefersReduced) {
      window.requestAnimationFrame(tickTone);
    }
  }

  // 2. Organic Topographic Contour Map (C2 Perlin fBm + Marching Squares + cursor coordinate bend)
  var canvas = document.querySelector('[data-topo-canvas]');
  var heroStage = document.querySelector('[data-hero-stage]');
  var waves = [];
  var redrawStaticTopo = null;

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
        waves.push({ x: e.clientX, y: e.clientY, r: 0, amp: 0.24 });
      } else {
        activeRgb = targetRgb.slice();
        setCssTone(activeRgb);
        if (redrawStaticTopo) redrawStaticTopo();
      }
    });
  }

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cell = 16;
    var cols = 0;
    var rows = 0;
    var grid = new Float32Array(0);

    var ptrX = 0;
    var ptrY = 0;
    var ptrTargetX = 0;
    var ptrTargetY = 0;
    var ptrStrength = 0;
    var ptrActive = false;

    // Deterministic C2 gradient noise (Perlin) for authentic cartographic landforms
    var perm = new Uint8Array(512);
    var pSeed = 133742;
    var pBase = new Uint8Array(256);
    for (var pi = 0; pi < 256; pi++) pBase[pi] = pi;
    for (var pj = 255; pj > 0; pj--) {
      pSeed = (pSeed * 1664525 + 1013904223) >>> 0;
      var swap = pSeed % (pj + 1);
      var tmp = pBase[pj];
      pBase[pj] = pBase[swap];
      pBase[swap] = tmp;
    }
    for (var pk = 0; pk < 512; pk++) perm[pk] = pBase[pk & 255];

    var GRADS = [
      [1, 0], [-1, 0], [0, 1], [0, -1],
      [0.7071, 0.7071], [-0.7071, 0.7071], [0.7071, -0.7071], [-0.7071, -0.7071]
    ];

    function gradDot(hash, x, y) {
      var g = GRADS[hash & 7];
      return g[0] * x + g[1] * y;
    }

    function noise2D(x, y) {
      var xi = Math.floor(x);
      var yi = Math.floor(y);
      var xf = x - xi;
      var yf = y - yi;
      var X = xi & 255;
      var Y = yi & 255;
      var u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
      var v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
      var aa = perm[perm[X] + Y];
      var ab = perm[perm[X] + Y + 1];
      var ba = perm[perm[X + 1] + Y];
      var bb = perm[perm[X + 1] + Y + 1];
      var x1 = gradDot(aa, xf, yf) + u * (gradDot(ba, xf - 1, yf) - gradDot(aa, xf, yf));
      var x2 = gradDot(ab, xf, yf - 1) + u * (gradDot(bb, xf - 1, yf - 1) - gradDot(ab, xf, yf - 1));
      return x1 + v * (x2 - x1);
    }

    function fbm(x, y) {
      return noise2D(x, y) * 0.72 + noise2D(x * 2.04 + 17.3, y * 2.04 - 9.1) * 0.28;
    }

    // 15 finely spaced elevation contour levels (every 4th is a crisp index contour)
    var LEVELS = [];
    for (var lv = -0.70; lv <= 0.72; lv += 0.10) {
      LEVELS.push(Math.round(lv * 100) / 100);
    }

    function resizeTopo() {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = width < 680 ? 15 : 16;
      cols = Math.ceil(width / cell) + 2;
      rows = Math.ceil(height / cell) + 2;
      grid = new Float32Array(cols * rows);
      if (!ptrActive) {
        ptrX = width * 0.74;
        ptrY = height * 0.45;
        ptrTargetX = ptrX;
        ptrTargetY = ptrY;
      }
      if (prefersReduced) drawTopo(0);
    }

    function lerpEdge(a, b, iso) {
      var denom = b - a;
      if (Math.abs(denom) < 1e-6) return 0.5;
      var t = (iso - a) / denom;
      return t < 0 ? 0 : (t > 1 ? 1 : t);
    }

    function drawTopo(time) {
      // Skip expensive drawing while hero curtain is fully covered below fold
      if (!prefersReduced && window.scrollY > height + 40) {
        window.requestAnimationFrame(drawTopo);
        return;
      }

      var drift = (time || 0) * 0.000018;
      ptrX += (ptrTargetX - ptrX) * (prefersReduced ? 1 : 0.09);
      ptrY += (ptrTargetY - ptrY) * (prefersReduced ? 1 : 0.09);
      ptrStrength += ((ptrActive ? 1 : 0) - ptrStrength) * (prefersReduced ? 1 : 0.075);

      for (var wi = waves.length - 1; wi >= 0; wi--) {
        waves[wi].r += 8.5;
        waves[wi].amp *= 0.964;
        if (waves[wi].amp < 0.008) waves.splice(wi, 1);
      }

      var freq = width < 680 ? 1 / 255 : 1 / 385;
      var ptrRadius = width < 680 ? 130 : 215;
      var ptrInv = 1 / (2 * ptrRadius * ptrRadius);
      var hasPtr = ptrStrength > 0.006;
      var waveCount = waves.length;

      // Sample continuous 2D fBm topographic field with subtle domain bending around cursor
      for (var r = 0; r < rows; r++) {
        var y = r * cell;
        var rowOffset = r * cols;
        var dyPtr = y - ptrY;

        for (var c = 0; c < cols; c++) {
          var x = c * cell;
          var sx = x;
          var sy = y;
          var elevShift = 0;

          if (hasPtr) {
            var dxPtr = x - ptrX;
            var d2 = dxPtr * dxPtr + dyPtr * dyPtr;
            if (d2 < ptrRadius * ptrRadius * 5.2) {
              var falloff = Math.exp(-d2 * ptrInv) * ptrStrength;
              // Gently bend existing contour lines outward around cursor (no artificial bullseye)
              sx -= dxPtr * falloff * 0.24;
              sy -= dyPtr * falloff * 0.24;
              elevShift += falloff * 0.14;
            }
          }

          var nx = sx * freq + 4.15 + drift;
          var ny = sy * freq + 2.65 - drift * 0.65;
          // Gentle domain warp for genuine sinuous cartographic curves
          var warpX = noise2D(nx * 0.72 + 11.4, ny * 0.72 + 3.8) * 0.42;
          var warpY = noise2D(nx * 0.72 - 5.2, ny * 0.72 + 19.1) * 0.42;
          var val = fbm(nx + warpX, ny + warpY) + elevShift;

          if (waveCount > 0) {
            for (var wj = 0; wj < waveCount; wj++) {
              var w = waves[wj];
              var wd = Math.hypot(x - w.x, y - w.y) - w.r;
              val += w.amp * Math.exp(-(wd * wd) / 4800);
            }
          }

          grid[rowOffset + c] = val;
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      var rC = Math.round(activeRgb[0]);
      var gC = Math.round(activeRgb[1]);
      var bC = Math.round(activeRgb[2]);

      // Extract & stroke iso-elevation contour lines via Marching Squares
      for (var li = 0; li < LEVELS.length; li++) {
        var iso = LEVELS[li];
        var isIndex = li % 4 === 2;
        var baseAlpha = isIndex ? 0.175 : 0.082;

        ctx.beginPath();

        for (var ry = 0; ry < rows - 1; ry++) {
          var y0 = ry * cell;
          var r0 = ry * cols;
          var r1 = r0 + cols;

          for (var cx = 0; cx < cols - 1; cx++) {
            var tl = grid[r0 + cx];
            var tr = grid[r0 + cx + 1];
            var br = grid[r1 + cx + 1];
            var bl = grid[r1 + cx];

            var mask =
              (tl >= iso ? 8 : 0) |
              (tr >= iso ? 4 : 0) |
              (br >= iso ? 2 : 0) |
              (bl >= iso ? 1 : 0);

            if (mask === 0 || mask === 15) continue;

            var x0 = cx * cell;
            var tx, ty, rx, ryE, bx, by, lx, ly;

            if (mask === 1 || mask === 14) {
              lx = x0; ly = y0 + lerpEdge(tl, bl, iso) * cell;
              bx = x0 + lerpEdge(bl, br, iso) * cell; by = y0 + cell;
              ctx.moveTo(lx, ly); ctx.lineTo(bx, by);
            } else if (mask === 2 || mask === 13) {
              bx = x0 + lerpEdge(bl, br, iso) * cell; by = y0 + cell;
              rx = x0 + cell; ryE = y0 + lerpEdge(tr, br, iso) * cell;
              ctx.moveTo(bx, by); ctx.lineTo(rx, ryE);
            } else if (mask === 3 || mask === 12) {
              lx = x0; ly = y0 + lerpEdge(tl, bl, iso) * cell;
              rx = x0 + cell; ryE = y0 + lerpEdge(tr, br, iso) * cell;
              ctx.moveTo(lx, ly); ctx.lineTo(rx, ryE);
            } else if (mask === 4 || mask === 11) {
              tx = x0 + lerpEdge(tl, tr, iso) * cell; ty = y0;
              rx = x0 + cell; ryE = y0 + lerpEdge(tr, br, iso) * cell;
              ctx.moveTo(tx, ty); ctx.lineTo(rx, ryE);
            } else if (mask === 6 || mask === 9) {
              tx = x0 + lerpEdge(tl, tr, iso) * cell; ty = y0;
              bx = x0 + lerpEdge(bl, br, iso) * cell; by = y0 + cell;
              ctx.moveTo(tx, ty); ctx.lineTo(bx, by);
            } else if (mask === 7 || mask === 8) {
              tx = x0 + lerpEdge(tl, tr, iso) * cell; ty = y0;
              lx = x0; ly = y0 + lerpEdge(tl, bl, iso) * cell;
              ctx.moveTo(tx, ty); ctx.lineTo(lx, ly);
            } else if (mask === 5 || mask === 10) {
              var avg = (tl + tr + br + bl) * 0.25;
              tx = x0 + lerpEdge(tl, tr, iso) * cell; ty = y0;
              rx = x0 + cell; ryE = y0 + lerpEdge(tr, br, iso) * cell;
              bx = x0 + lerpEdge(bl, br, iso) * cell; by = y0 + cell;
              lx = x0; ly = y0 + lerpEdge(tl, bl, iso) * cell;
              var connectMain = (mask === 5 && avg >= iso) || (mask === 10 && avg < iso);
              if (connectMain) {
                ctx.moveTo(tx, ty); ctx.lineTo(lx, ly);
                ctx.moveTo(bx, by); ctx.lineTo(rx, ryE);
              } else {
                ctx.moveTo(tx, ty); ctx.lineTo(rx, ryE);
                ctx.moveTo(lx, ly); ctx.lineTo(bx, by);
              }
            }
          }
        }

        ctx.lineWidth = isIndex ? 1.1 : 0.72;
        if (hasPtr) {
          var strokeGrad = ctx.createRadialGradient(ptrX, ptrY, 0, ptrX, ptrY, ptrRadius * 1.65);
          strokeGrad.addColorStop(0, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (baseAlpha + (isIndex ? 0.16 : 0.095) * ptrStrength).toFixed(3) + ')');
          strokeGrad.addColorStop(0.55, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (baseAlpha + (isIndex ? 0.045 : 0.025) * ptrStrength).toFixed(3) + ')');
          strokeGrad.addColorStop(1, 'rgba(' + rC + ',' + gC + ',' + bC + ',' + baseAlpha.toFixed(3) + ')');
          ctx.strokeStyle = strokeGrad;
        } else {
          ctx.strokeStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + baseAlpha.toFixed(3) + ')';
        }
        ctx.stroke();
      }

      // Soft matte radial veil behind left headline block so typography stays razor-sharp
      var vx = width < 680 ? width * 0.42 : width * 0.27;
      var vy = height * 0.47;
      var vr = width < 680 ? width * 0.76 : Math.min(width * 0.46, 560);
      var veil = ctx.createRadialGradient(vx, vy, vr * 0.08, vx, vy, vr);
      veil.addColorStop(0, 'rgba(24, 24, 24, 0.72)');
      veil.addColorStop(0.58, 'rgba(24, 24, 24, 0.34)');
      veil.addColorStop(1, 'rgba(24, 24, 24, 0)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, width, height);

      if (!prefersReduced) {
        window.requestAnimationFrame(drawTopo);
      }
    }

    redrawStaticTopo = function () { drawTopo(0); };

    resizeTopo();
    window.addEventListener('resize', resizeTopo, { passive: true });

    window.addEventListener('pointermove', function (e) {
      ptrTargetX = e.clientX;
      ptrTargetY = e.clientY;
      ptrActive = true;
    }, { passive: true });

    window.addEventListener('pointerleave', function () {
      ptrActive = false;
    });

    if (!prefersReduced) {
      window.requestAnimationFrame(drawTopo);
    }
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

  // 4. Lens-Aware Kinetic Typer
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
  var allProjectRows = Array.prototype.slice.call(document.querySelectorAll('[data-project-row]'));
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

    // Cleanly show and order matching projects at full contrast (zero lone dimmed rows)
    if (indexContainer) {
      allProjectRows.forEach(function (row) {
        row.classList.add('is-hidden');
      });
      cfg.visible.forEach(function (projId) {
        var row = indexContainer.querySelector('[data-project-row="' + projId + '"]');
        if (row) {
          row.classList.remove('is-hidden');
          indexContainer.appendChild(row);
        }
      });
    }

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

  // 6. Cursor-Floating Inertia Real Preview Plate (Desktop hover; omitted on GSF per preference)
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
        if (!proj || proj.logoFit) {
          hpVisible = false;
          hoverPlate.classList.remove('is-visible');
          return;
        }
        hoverImg.src = proj.preview;
        hoverImg.alt = proj.title + ' preview';
        hoverPlate.classList.remove('is-logo-fit');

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
        if (!hpVisible) return;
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
    var list = LENS_CONFIG[currentLens].visible;
    var idx = list.indexOf(activeProjectId);
    if (idx === -1) idx = 0;
    var nextId = list[(idx + delta + list.length) % list.length];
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

  // 10. SpillT Logo Colorway & Stamp Die Switcher (projects/spillt.html)
  var spilltTabs = document.querySelectorAll('[data-spillt-step]');
  var spilltImg = document.querySelector('[data-spillt-image]');
  var spilltFrame = document.querySelector('[data-spillt-frame]');
  var spilltTitle = document.querySelector('[data-spillt-title]');
  var spilltCopy = document.querySelector('[data-spillt-copy]');

  var spilltSteps = {
    butter: {
      file: 'wordmark-primary.svg',
      surface: 'is-butter',
      title: 'Primary wordmark on Warm Butter',
      copy: 'Deep Plum ink (#1E1631) paired with a single Persimmon drop (#FF6A3D) on Warm Butter (#FAF1DD), anchoring menus, flavour cards, and editorial print.'
    },
    lavender: {
      file: 'wordmark-primary.svg',
      surface: 'is-lavender',
      title: 'Primary wordmark on Dusty Lavender',
      copy: 'High-contrast Deep Plum on Matte Lavender (#C9B6F5) engineered for rigid gifting boxes, iced tea sleeves, and social profile headers.'
    },
    plum: {
      file: 'wordmark-reversed.svg',
      surface: 'is-plum',
      title: 'Reversed wordmark on Deep Plum',
      copy: 'Warm Butter letterforms reversed on roasted Deep Plum (#1E1631) while keeping the Persimmon drop intact for dark drop alerts and deadpan quote cards.'
    },
    monogram: {
      file: 'monogram-primary.svg',
      surface: 'is-lavender',
      title: 'Standalone Teapot-T monogram',
      copy: 'Engineered to hold clean legibility down to 32px circle-cropped avatars, sticker seals, and Phase 2 neighbourhood shophouse blade signage.'
    },
    stamp: {
      file: 'cookie-stamp-die.svg',
      surface: 'is-cream',
      title: '1-colour brass cookie stamp die',
      copy: 'Single-colour vector die with thickened negative channels and minimum 35mm reproduction tolerance so the Teapot-T relief stays crisp after baking.'
    }
  };

  if (spilltTabs.length && spilltImg) {
    var spilltBase = spilltImg.getAttribute('data-asset-base') || '../files/assets/spillt/';
    spilltTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var step = tab.getAttribute('data-spillt-step');
        var data = spilltSteps[step];
        if (!data) return;
        spilltTabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
        spilltImg.src = spilltBase + data.file;
        spilltImg.alt = 'SpillT ' + data.title;
        if (spilltFrame) {
          spilltFrame.classList.remove('is-butter', 'is-lavender', 'is-plum', 'is-cream');
          spilltFrame.classList.add(data.surface);
        }
        if (spilltTitle) spilltTitle.textContent = data.title;
        if (spilltCopy) spilltCopy.textContent = data.copy;
      });
    });
  }

  // Boot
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
