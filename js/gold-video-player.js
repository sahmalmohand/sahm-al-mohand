/* ==========================================================================
   Gold Market Interactive Canvas Video Player — Vanilla JavaScript
   Zero frameworks, zero npm dependencies.
   Supports both modes:
     - "explained" (شرح سوق الذهب وآلية التداول — 5 chapters, 30s)
     - "chart"     (التحليل الفني لشارت الذهب XAU/USD — 4 chapters, 30s)
   Includes browser-side 30s HD video export (MP4 if supported, else WebM)
   with burnt-in synchronized Arabic subtitles.
   ========================================================================== */

(function (global) {
  'use strict';

  var DURATION = 30;
  var VIRTUAL_W = 960;
  var VIRTUAL_H = 540;
  var EXPORT_W = 1920;
  var EXPORT_H = 1080;
  var EXPORT_FPS = 30;

  var EXPLAINED_CHAPTERS = [
    {
      id: 'what-is-gold',
      startSec: 0,
      titleAr: 'ما هو تداول الذهب؟',
      titleEn: 'WHAT IS GOLD TRADING',
      captionAr:
        'الذهب (XAU) أصل استثماري عالمي وملاذ تاريخي يُتداول مقابل الدولار الأمريكي (USD) ضمن أسواق السيولة الدولية.',
    },
    {
      id: 'pricing-mechanism',
      startSec: 6,
      titleAr: 'آلية تسعير الذهب XAU/USD',
      titleEn: 'GOLD PRICING MECHANISM',
      captionAr:
        'يُقاس السعر بقيمة الأونصة الواحدة من الذهب الخالص (XAU) مقوّمة بالدولار الأمريكي (USD) وفق توازن العرض والطلب العالمي.',
    },
    {
      id: 'price-drivers',
      startSec: 12,
      titleAr: 'العوامل المؤثرة في الأسعار',
      titleEn: 'MACRO PRICE DRIVERS',
      captionAr:
        'تتأثر حركة الذهب بأسعار الفائدة الحقيقية، قوة الدولار الأمريكي، معدلات التضخم، مشتريات البنوك المركزية، والتوترات الجيوسياسية.',
    },
    {
      id: 'buy-sell',
      startSec: 18,
      titleAr: 'مفاهيم البيع والشراء والفرص',
      titleEn: 'BUYING, SELLING & SETUPS',
      captionAr:
        'يعتمد المستثمر على رصد مناطق الطلب للشراء ومناطق العرض للبيع، مع التأكد من اتجاه الزخم وتجنب الدخول العشوائي.',
    },
    {
      id: 'risk-discipline',
      startSec: 24,
      titleAr: 'إدارة المخاطر في سوق الذهب',
      titleEn: 'RISK MANAGEMENT DISCIPLINE',
      captionAr:
        'نظراً لسرعة تقلبات الذهب خلال البيانات الاقتصادية، يظل تحديد حجم العقد ووقف الخسارة شرطاً أساسياً لحماية رأس المال.',
    },
  ];

  var CHART_CHAPTERS = [
    {
      id: 'market-structure',
      startSec: 0,
      titleAr: 'هيكل حركة XAU/USD',
      titleEn: 'XAU/USD PRICE STRUCTURE',
      captionAr:
        'متابعة التسلسل السعري للشموع اليابانية على نموذج توضيحي للذهب (XAU/USD) لتحديد القمم والقيعان الصاعدة.',
    },
    {
      id: 'support-resistance',
      startSec: 7.5,
      titleAr: 'مناطق الدعم والمقاومة',
      titleEn: 'SUPPORT & RESISTANCE ZONES',
      captionAr:
        'تحديد منطقة الدعم المحورية التي أظهرت استجابة شرائية متكررة، مقابل منطقة المقاومة العلوية كحاجز اختبار.',
    },
    {
      id: 'breakout-retest',
      startSec: 15,
      titleAr: 'الاختراق وإعادة الاختبار',
      titleEn: 'BREAKOUT & RETEST SETUP',
      captionAr:
        'انتظار إغلاق واضح أعلى المقاومة ثم مراقبة إعادة اختبار المستوى وتحوّله إلى دعم فني قبل تقييم الفرصة.',
    },
    {
      id: 'setup-risk',
      startSec: 22.5,
      titleAr: 'معادلة العائد إلى المخاطرة',
      titleEn: 'RISK-TO-REWARD FRAMEWORK',
      captionAr:
        'تحديد مستوى الإبطال (وقف الخسارة) مسبقاً مقارنةً بالمنطقة المستهدفة التوضيحية — دون أي ضمان لتحقق النتائج.',
    },
  ];

  // Normalized illustrative XAU/USD candlestick series (index scale around 100)
  var GOLD_CANDLES = [
    { o: 96.8, h: 98.1, l: 96.1, c: 97.6 },
    { o: 97.6, h: 99.0, l: 97.2, c: 98.5 },
    { o: 98.5, h: 99.4, l: 97.4, c: 97.8 },
    { o: 97.8, h: 98.4, l: 96.3, c: 96.9 },
    { o: 96.9, h: 98.6, l: 96.5, c: 98.3 },
    { o: 98.3, h: 100.2, l: 98.0, c: 99.8 },
    { o: 99.8, h: 101.4, l: 99.2, c: 100.9 },
    { o: 100.9, h: 101.8, l: 99.8, c: 100.2 },
    { o: 100.2, h: 101.5, l: 99.4, c: 101.2 },
    { o: 101.2, h: 102.6, l: 100.9, c: 102.3 },
    { o: 102.3, h: 103.0, l: 101.1, c: 101.6 },
    { o: 101.6, h: 103.8, l: 101.5, c: 103.5 },
    { o: 103.5, h: 105.6, l: 103.1, c: 105.1 },
    { o: 105.1, h: 105.9, l: 103.4, c: 103.9 },
    { o: 103.9, h: 106.4, l: 103.6, c: 106.0 },
    { o: 106.0, h: 108.2, l: 105.5, c: 107.7 },
    { o: 107.7, h: 109.1, l: 107.0, c: 108.6 },
    { o: 108.6, h: 110.4, l: 108.1, c: 109.8 },
  ];

  /* Inline Lucide-equivalent SVG icons (no icon library required) */
  var ICONS = {
    play:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>',
    pause:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"></rect><rect x="6" y="4" width="4" height="16" rx="1"></rect></svg>',
    restart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>',
    maximize:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>',
    minimize:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
  };

  function formatTime(sec) {
    var s = Math.floor(sec);
    var mins = Math.floor(s / 60);
    var rem = s % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function getChapterAtTime(chapters, t) {
    var active = chapters[0];
    for (var i = 0; i < chapters.length; i++) {
      if (t >= chapters[i].startSec) {
        active = chapters[i];
      }
    }
    return active;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawBaseBackground(ctx, W, H) {
    var bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#090B0F');
    bgGrad.addColorStop(0.55, '#0F131A');
    bgGrad.addColorStop(1, '#07080B');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);
  }

  /* ---------- Canvas Motion Graphic Renderer: Video 1 (GOLD EXPLAINED) ---------- */
  function drawExplainedScene(ctx, W, H, t, bgImg) {
    // Draw subtle dark-graded gold bullion background with gentle Ken Burns drift
    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      var scale = 1.04 + Math.sin(t * 0.25) * 0.025;
      var drawW = W * scale;
      var drawH = H * scale;
      var ox = (W - drawW) / 2;
      var oy = (H - drawH) / 2;
      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.drawImage(bgImg, ox, oy, drawW, drawH);
      ctx.restore();
    }

    // Architectural dark gradient scrim
    var scrim = ctx.createRadialGradient(W * 0.5, H * 0.35, 60, W * 0.5, H * 0.5, W * 0.72);
    scrim.addColorStop(0, 'rgba(14, 17, 23, 0.45)');
    scrim.addColorStop(1, 'rgba(7, 8, 10, 0.92)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural grid
    ctx.strokeStyle = 'rgba(201, 162, 75, 0.07)';
    ctx.lineWidth = 1;
    for (var x = 80; x < W; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 40);
      ctx.lineTo(x, H - 110);
      ctx.stroke();
    }
    for (var y = 70; y < H - 100; y += 70) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(W - 40, y);
      ctx.stroke();
    }

    // Top Header Strip inside video frame
    ctx.direction = 'ltr';
    ctx.fillStyle = '#C9A24B';
    ctx.font = '600 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SAHM AL-MOHAND  |  GOLD EXPLAINED', 42, 42);

    ctx.fillStyle = '#2BB3B1';
    ctx.textAlign = 'right';
    ctx.fillText('XAU / USD · EDUCATIONAL MODULE', W - 42, 42);

    var chapterIdx = Math.min(4, Math.floor(t / 6));
    var localProgress = (t % 6) / 6;

    var cx = W / 2;
    var cy = 235;

    if (chapterIdx === 0) {
      // Chapter 1: What is Gold Trading — Concentric institutional bullion rings + XAU / USD core
      for (var r = 0; r < 3; r++) {
        var radius = 78 + r * 38 + Math.sin(t * 2 + r) * 3;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = r === 0 ? 'rgba(201,162,75,0.65)' : 'rgba(201,162,75,0.18)';
        ctx.lineWidth = r === 0 ? 2 : 1;
        ctx.stroke();
      }

      // Center Emblem
      ctx.fillStyle = 'rgba(13, 16, 22, 0.92)';
      ctx.beginPath();
      ctx.arc(cx, cy, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.direction = 'ltr';
      ctx.fillStyle = '#F3DFAC';
      ctx.font = '700 32px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('XAU', cx, cy + 4);
      ctx.fillStyle = '#2BB3B1';
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText('GLOBAL GOLD MARKET', cx, cy + 28);

      // Three orbital institutional pillars
      var nodes = [
        { angle: -Math.PI / 2, label: 'ملاذ تاريخي', sub: 'STORE OF VALUE' },
        { angle: Math.PI / 6, label: 'سيولة عالمية', sub: 'GLOBAL LIQUIDITY' },
        { angle: (5 * Math.PI) / 6, label: 'تسعير بالدولار', sub: 'USD DENOMINATED' },
      ];
      nodes.forEach(function (n, idx) {
        var a = n.angle + Math.sin(t * 0.6 + idx) * 0.04;
        var nx = cx + Math.cos(a) * 210;
        var ny = cy + Math.sin(a) * 115;
        ctx.strokeStyle = 'rgba(201, 162, 75, 0.35)';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        ctx.fillStyle = '#11151D';
        ctx.strokeStyle = 'rgba(201, 162, 75, 0.45)';
        roundRect(ctx, nx - 82, ny - 26, 164, 52, 8);
        ctx.fill();
        ctx.stroke();

        ctx.direction = 'rtl';
        ctx.fillStyle = '#F5F3EE';
        ctx.font = '600 15px "IBM Plex Sans Arabic", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, nx, ny - 2);
        ctx.direction = 'ltr';
        ctx.fillStyle = '#C9A24B';
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.fillText(n.sub, nx, ny + 16);
      });
    } else if (chapterIdx === 1) {
      // Chapter 2: How Gold Pricing Works (XAU vs USD dynamic balance beam)
      var tilt = Math.sin(t * 1.4) * 0.08;
      ctx.save();
      ctx.translate(cx, cy + 20);
      ctx.rotate(tilt);

      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-240, 0);
      ctx.lineTo(240, 0);
      ctx.stroke();

      // Left Plate: XAU
      ctx.fillStyle = '#141923';
      ctx.strokeStyle = '#C9A24B';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -295, -58, 150, 76, 10);
      ctx.fill();
      ctx.stroke();
      ctx.direction = 'ltr';
      ctx.fillStyle = '#F3DFAC';
      ctx.font = '700 26px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('1 oz XAU', -220, -22);
      ctx.direction = 'rtl';
      ctx.fillStyle = '#A3A8B2';
      ctx.font = '400 13px "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText('أونصة الذهب الخالص', -220, 2);

      // Right Plate: USD
      ctx.fillStyle = '#141923';
      ctx.strokeStyle = '#2BB3B1';
      roundRect(ctx, 145, -58, 150, 76, 10);
      ctx.fill();
      ctx.stroke();
      ctx.direction = 'ltr';
      ctx.fillStyle = '#66D1CF';
      ctx.font = '700 26px "IBM Plex Mono", monospace';
      ctx.fillText('USD', 220, -22);
      ctx.direction = 'rtl';
      ctx.fillStyle = '#A3A8B2';
      ctx.font = '400 13px "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText('الدولار الأمريكي', 220, 2);
      ctx.restore();

      // Fulcrum triangle
      ctx.beginPath();
      ctx.moveTo(cx, cy + 24);
      ctx.lineTo(cx - 24, cy + 72);
      ctx.lineTo(cx + 24, cy + 72);
      ctx.closePath();
      ctx.fillStyle = 'rgba(201, 162, 75, 0.25)';
      ctx.strokeStyle = '#C9A24B';
      ctx.fill();
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.fillStyle = '#D4D7DD';
      ctx.font = '500 15px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('علاقة تسعير تفاعلية بين الأونصة الذهبية وقوة الدولار في البورصات العالمية', cx, cy + 115);
    } else if (chapterIdx === 2) {
      // Chapter 3: 4 Core Macro Drivers animated horizontal meters
      var drivers = [
        { label: 'أسعار الفائدة الحقيقية', en: 'REAL INTEREST RATES', w: 0.86, color: '#C9A24B' },
        { label: 'مؤشر الدولار الأمريكي (DXY)', en: 'US DOLLAR STRENGTH', w: 0.80, color: '#2BB3B1' },
        { label: 'معدلات التضخم العالمية', en: 'GLOBAL INFLATION', w: 0.74, color: '#C9A24B' },
        { label: 'احتياطيات البنوك المركزية والجيوسياسة', en: 'CENTRAL BANKS & GEOPOLITICS', w: 0.78, color: '#2BB3B1' },
      ];

      var startY = 115;
      drivers.forEach(function (d, i) {
        var rowY = startY + i * 70;
        var fillRatio = Math.min(1, localProgress * 2.2 - i * 0.15) * d.w;
        var barW = Math.max(0, 560 * fillRatio);

        ctx.direction = 'rtl';
        ctx.fillStyle = '#F5F3EE';
        ctx.font = '600 15px "IBM Plex Sans Arabic", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(d.label, W - 120, rowY);

        ctx.direction = 'ltr';
        ctx.fillStyle = '#8E95A2';
        ctx.font = '500 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(d.en, 120, rowY);

        // Track
        ctx.fillStyle = 'rgba(255,255,255,0.07)';
        roundRect(ctx, 120, rowY + 12, 720, 14, 7);
        ctx.fill();

        // Animated Bar
        ctx.fillStyle = d.color;
        roundRect(ctx, 120, rowY + 12, Math.max(8, barW * 1.28), 14, 7);
        ctx.fill();
      });
    } else if (chapterIdx === 3) {
      // Chapter 4: Buying & Selling Concepts — Clean Structural Price Wave
      ctx.strokeStyle = 'rgba(43, 179, 177, 0.25)';
      ctx.fillStyle = 'rgba(43, 179, 177, 0.08)';
      ctx.fillRect(100, 290, 760, 48);
      ctx.strokeRect(100, 290, 760, 48);

      ctx.strokeStyle = 'rgba(201, 162, 75, 0.28)';
      ctx.fillStyle = 'rgba(201, 162, 75, 0.08)';
      ctx.fillRect(100, 118, 760, 44);
      ctx.strokeRect(100, 118, 760, 44);

      ctx.direction = 'rtl';
      ctx.fillStyle = '#E2C275';
      ctx.font = '600 13px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText('منطقة عرض ومقاومة — تقييم جني الأرباح / البيع', 845, 145);

      ctx.fillStyle = '#66D1CF';
      ctx.fillText('منطقة طلب ودعم — دراسة فرص الشراء المنضبطة', 845, 319);

      // Animated price path
      var pts = [
        [120, 298],
        [240, 220],
        [330, 255],
        [440, 152],
        [540, 210],
        [640, 304],
        [755, 182],
        [835, 148],
      ];
      var maxDraw = Math.max(1, Math.floor(localProgress * (pts.length - 1) * 1.35) + 1);
      var visiblePts = pts.slice(0, Math.min(pts.length, maxDraw + 1));
      ctx.strokeStyle = '#F3DFAC';
      ctx.lineWidth = 3;
      ctx.beginPath();
      visiblePts.forEach(function (pt, i) {
        if (i === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
      });
      ctx.stroke();

      // Highlight nodes
      visiblePts.forEach(function (pt, i) {
        if (i === 0 || i === 5 || i === 3) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 6, 0, Math.PI * 2);
          ctx.fillStyle = i === 3 ? '#C9A24B' : '#2BB3B1';
          ctx.fill();
        }
      });
    } else {
      // Chapter 5: Risk Management Discipline Shield & 3 Pillars
      var cards = [
        { x: 110, title: 'حجم العقد المناسب', en: 'POSITION SIZING', desc: 'تناسب حجم الصفقة مع رأس المال', color: '#C9A24B' },
        { x: 365, title: 'وقف الخسارة المسبق', en: 'STOP-LOSS RULE', desc: 'تحديد نقطة الإبطال قبل الدخول', color: '#2BB3B1' },
        { x: 620, title: 'العائد إلى المخاطرة', en: 'RISK / REWARD', desc: 'انضباط رياضي دون مبالغة أو وعود', color: '#C9A24B' },
      ];

      cards.forEach(function (c, idx) {
        var reveal = Math.min(1, Math.max(0, localProgress * 2.5 - idx * 0.25));
        ctx.save();
        ctx.globalAlpha = 0.25 + reveal * 0.75;
        ctx.fillStyle = '#11151E';
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1.4;
        roundRect(ctx, c.x, 140, 230, 175, 12);
        ctx.fill();
        ctx.stroke();

        ctx.direction = 'ltr';
        ctx.fillStyle = c.color;
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(c.en, c.x + 115, 184);

        ctx.direction = 'rtl';
        ctx.fillStyle = '#F5F3EE';
        ctx.font = '700 19px "IBM Plex Sans Arabic", sans-serif';
        ctx.fillText(c.title, c.x + 115, 228);

        ctx.fillStyle = '#A3A8B2';
        ctx.font = '400 13px "IBM Plex Sans Arabic", sans-serif';
        ctx.fillText(c.desc, c.x + 115, 268);
        ctx.restore();
      });
    }
  }

  /* ---------- Canvas Motion Graphic Renderer: Video 2 (GOLD MARKET CHART — XAU/USD) ---------- */
  function drawGoldChartScene(ctx, W, H, t) {
    var padL = 56;
    var padR = 78;
    var padT = 66;
    var padB = 128;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    // Header inside video chart
    ctx.direction = 'ltr';
    ctx.fillStyle = '#E2C275';
    ctx.font = '600 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('XAU / USD  ·  ILLUSTRATIVE TECHNICAL CHART MODEL', padL, 38);

    ctx.fillStyle = '#8E95A2';
    ctx.textAlign = 'right';
    ctx.fillText('SCALE 100 (EDUCATIONAL)', W - padR, 38);

    var minP = 95.0;
    var maxP = 112.0;
    function yOf(p) {
      return padT + plotH * (1 - (p - minP) / (maxP - minP));
    }

    // Grid & Right Price Axis
    for (var i = 0; i <= 4; i++) {
      var val = minP + ((maxP - minP) * i) / 4;
      var y = yOf(val);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();

      ctx.direction = 'ltr';
      ctx.fillStyle = '#7E8694';
      ctx.font = '400 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(val.toFixed(1), W - padR + 10, y + 4);
    }

    // Reveal support & resistance zones from t >= 4.5s
    var zoneAlpha = Math.min(1, Math.max(0, (t - 4.5) / 2.5));
    if (zoneAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = zoneAlpha;

      // Support Zone (96.2 - 97.6)
      var supTop = yOf(97.6);
      var supBot = yOf(96.2);
      ctx.fillStyle = 'rgba(43, 179, 177, 0.14)';
      ctx.strokeStyle = 'rgba(43, 179, 177, 0.45)';
      ctx.fillRect(padL, supTop, plotW, supBot - supTop);
      ctx.strokeRect(padL, supTop, plotW, supBot - supTop);
      ctx.direction = 'rtl';
      ctx.fillStyle = '#66D1CF';
      ctx.font = '600 11px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('منطقة دعم محورية (Support)', padL + 10, supBot - 6);

      // Resistance -> Breakout Pivot Zone (102.2 - 103.3)
      var resTop = yOf(103.3);
      var resBot = yOf(102.2);
      ctx.fillStyle = 'rgba(201, 162, 75, 0.14)';
      ctx.strokeStyle = 'rgba(201, 162, 75, 0.45)';
      ctx.fillRect(padL, resTop, plotW, resBot - resTop);
      ctx.strokeRect(padL, resTop, plotW, resBot - resTop);
      ctx.fillStyle = '#E2C275';
      ctx.fillText('منطقة مقاومة / اختبار الاختراق (Pivot)', padL + 10, resTop + 14);
      ctx.restore();
    }

    // Progressive candlesticks animated across 0..21s
    var progress = Math.min(1, t / 21);
    var exactCount = Math.max(2, progress * GOLD_CANDLES.length);
    var fullCount = Math.floor(exactCount);
    var stepX = plotW / GOLD_CANDLES.length;

    // Smooth EMA Line
    ctx.beginPath();
    for (var j = 0; j < Math.min(GOLD_CANDLES.length, fullCount + 1); j++) {
      var emaX = padL + stepX * j + stepX / 2;
      var avg = (GOLD_CANDLES[j].o + GOLD_CANDLES[j].c) / 2 - 0.9;
      var emaY = yOf(avg);
      if (j === 0) ctx.moveTo(emaX, emaY);
      else ctx.lineTo(emaX, emaY);
    }
    ctx.strokeStyle = 'rgba(201, 162, 75, 0.72)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw Candlesticks
    for (var k = 0; k < Math.min(GOLD_CANDLES.length, fullCount + 1); k++) {
      var c = GOLD_CANDLES[k];
      var partial = k === fullCount ? exactCount - fullCount : 1;
      var animClose = c.o + (c.c - c.o) * partial;
      var animHigh = Math.max(c.o, animClose) + (c.h - Math.max(c.o, c.c)) * partial;
      var animLow = Math.min(c.o, animClose) - (Math.min(c.o, c.c) - c.l) * partial;

      var x = padL + stepX * k + stepX / 2;
      var bullish = animClose >= c.o;
      var candleW = Math.min(24, stepX * 0.56);

      // Wick
      ctx.strokeStyle = bullish ? '#2BB3B1' : '#C9A24B';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, yOf(animHigh));
      ctx.lineTo(x, yOf(animLow));
      ctx.stroke();

      // Body
      var topY = Math.min(yOf(c.o), yOf(animClose));
      var bodyH = Math.max(3, Math.abs(yOf(animClose) - yOf(c.o)));
      ctx.fillStyle = bullish ? '#2BB3B1' : '#141923';
      ctx.strokeStyle = bullish ? '#66E2DF' : '#C9A24B';
      ctx.lineWidth = 1.6;
      roundRect(ctx, x - candleW / 2, topY, candleW, bodyH, 2);
      ctx.fill();
      ctx.stroke();
    }

    // Breakout & Retest Circle Highlight (t >= 15s)
    if (t >= 15) {
      var pulse = Math.min(1, (t - 15) / 1.5);
      var rx = padL + stepX * 13 + stepX / 2;
      var ry = yOf(103.6);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(rx, ry, 18, 0, Math.PI * 2);
      ctx.strokeStyle = '#E2C275';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#0D1016';
      ctx.strokeStyle = '#E2C275';
      roundRect(ctx, rx - 78, ry - 52, 156, 26, 5);
      ctx.fill();
      ctx.stroke();
      ctx.direction = 'rtl';
      ctx.fillStyle = '#F3DFAC';
      ctx.font = '600 11px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('إعادة اختبار فنية (Retest)', rx, ry - 35);
      ctx.restore();
    }

    // Risk-to-Reward Educational Setup Box (t >= 21.5s)
    if (t >= 21.5) {
      var rrAlpha = Math.min(1, (t - 21.5) / 1.6);
      var boxX = padL + stepX * 13.5;
      var boxW = plotW - stepX * 13.5 - 6;
      var entryY = yOf(104.0);
      var targetY = yOf(110.2);
      var stopY = yOf(101.4);

      ctx.save();
      ctx.globalAlpha = rrAlpha;

      // Reward Educational Zone
      ctx.fillStyle = 'rgba(43, 179, 177, 0.16)';
      ctx.strokeStyle = 'rgba(43, 179, 177, 0.6)';
      ctx.fillRect(boxX, targetY, boxW, entryY - targetY);
      ctx.strokeRect(boxX, targetY, boxW, entryY - targetY);

      // Risk / Invalidation Zone
      ctx.fillStyle = 'rgba(201, 162, 75, 0.14)';
      ctx.strokeStyle = 'rgba(201, 162, 75, 0.6)';
      ctx.fillRect(boxX, entryY, boxW, stopY - entryY);
      ctx.strokeRect(boxX, entryY, boxW, stopY - entryY);

      ctx.direction = 'rtl';
      ctx.fillStyle = '#66D1CF';
      ctx.font = '600 11px "IBM Plex Sans Arabic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('منطقة مستهدفة توضيحية', boxX + boxW / 2, targetY + 18);

      ctx.fillStyle = '#E2C275';
      ctx.fillText('حد إبطال / مخاطرة', boxX + boxW / 2, stopY - 8);
      ctx.restore();
    }
  }

  /* ---------- Burnt-In Arabic Subtitle Renderer (Used During Video Export) ---------- */
  function wrapTextLines(ctx, text, maxWidth) {
    var words = text.split(' ');
    var lines = [];
    var currentLine = '';

    for (var i = 0; i < words.length; i++) {
      var testLine = currentLine ? currentLine + ' ' + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
    return lines;
  }

  function drawSubtitleOverlayOnCanvas(ctx, W, H, chapter) {
    var padX = 28;
    var bottomPad = 20;
    var lineHeight = 26;

    ctx.save();
    ctx.direction = 'rtl';
    ctx.font = '400 16px "IBM Plex Sans Arabic", sans-serif';
    var captionLines = wrapTextLines(ctx, chapter.captionAr, W - padX * 2);

    var textBlockH = 26 + captionLines.length * lineHeight;
    var scrimTop = H - textBlockH - bottomPad - 46;

    var scrimGrad = ctx.createLinearGradient(0, scrimTop, 0, H);
    scrimGrad.addColorStop(0, 'rgba(7, 8, 10, 0)');
    scrimGrad.addColorStop(0.45, 'rgba(7, 8, 10, 0.78)');
    scrimGrad.addColorStop(1, 'rgba(7, 8, 10, 0.96)');
    ctx.fillStyle = scrimGrad;
    ctx.fillRect(0, scrimTop, W, H - scrimTop);

    var metaY = H - bottomPad - captionLines.length * lineHeight - 10;

    // Arabic chapter title (right-aligned for RTL)
    ctx.direction = 'rtl';
    ctx.fillStyle = '#E2C275';
    ctx.font = '600 15px "IBM Plex Sans Arabic", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(chapter.titleAr, W - padX, metaY);

    // English chapter title (left-aligned for LTR)
    ctx.direction = 'ltr';
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(chapter.titleEn, padX, metaY);

    // Synchronized Arabic caption lines
    ctx.direction = 'rtl';
    ctx.fillStyle = 'rgba(245, 243, 238, 0.95)';
    ctx.font = '400 16px "IBM Plex Sans Arabic", sans-serif';
    ctx.textAlign = 'right';
    for (var i = 0; i < captionLines.length; i++) {
      var lineY = metaY + 24 + i * lineHeight;
      ctx.fillText(captionLines[i], W - padX, lineY);
    }
    ctx.restore();
  }

  /* ---------- MediaRecorder Format Negotiation (MP4 Preferred, WebM Fallback) ---------- */
  function selectExportFormat() {
    if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
      return null;
    }

    var candidates = [
      { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4;codecs=avc1.640028', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4;codecs=h264', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/webm;codecs=vp9', ext: 'webm', label: 'WebM' },
      { mimeType: 'video/webm;codecs=vp8', ext: 'webm', label: 'WebM' },
      { mimeType: 'video/webm', ext: 'webm', label: 'WebM' },
    ];

    for (var i = 0; i < candidates.length; i++) {
      if (MediaRecorder.isTypeSupported(candidates[i].mimeType)) {
        return candidates[i];
      }
    }
    return { mimeType: '', ext: 'webm', label: 'WebM' };
  }

  /* ---------- Vanilla JS Player Class ---------- */
  function GoldVideoPlayer(mountEl, options) {
    this.mountEl = mountEl;
    this.mode = options.mode === 'chart' ? 'chart' : 'explained';
    this.badgeEn = options.badgeEn || (this.mode === 'explained' ? 'VIDEO 01 · GOLD EXPLAINED' : 'VIDEO 02 · GOLD MARKET CHART');
    this.titleAr = options.titleAr || (this.mode === 'explained' ? 'شرح سوق الذهب وآلية التداول' : 'التحليل الفني لشارت الذهب (XAU/USD)');
    this.subtitleAr = options.subtitleAr || '';
    this.bgImageUrl = options.bgImageUrl || '';
    this.exportFilename = options.exportFilename || (this.mode === 'explained' ? 'gold-market-explained-xauusd' : 'gold-market-technical-chart-xauusd');

    this.chapters = this.mode === 'explained' ? EXPLAINED_CHAPTERS : CHART_CHAPTERS;
    this.bgImage = null;

    var reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.isPlaying = !reducedMotion;
    this.currentTime = 0;
    this.speed = 1;
    this.isFullscreen = false;
    this.isExporting = false;
    this.rafId = 0;
    this.lastTs = performance.now();
    this.uiSyncAccumulator = 0;
    this.lastChapterId = null;

    this.buildDOM();
    this.loadBackgroundImage();
    this.bindEvents();
    this.syncUI(true);
    this.startLoop();
  }

  GoldVideoPlayer.prototype.buildDOM = function () {
    var self = this;

    this.cardEl = document.createElement('div');
    this.cardEl.className = 'gvp-card';

    // Header
    var headerEl = document.createElement('div');
    headerEl.className = 'gvp-header';

    var headerTextEl = document.createElement('div');
    headerTextEl.className = 'gvp-header-text';

    var badgeEl = document.createElement('div');
    badgeEl.className = 'gvp-badge';
    badgeEl.setAttribute('dir', 'ltr');
    badgeEl.innerHTML =
      '<span></span><span class="gvp-badge-slash" aria-hidden="true">/</span><span class="gvp-badge-pair">XAU · USD</span>';
    badgeEl.firstChild.textContent = this.badgeEn;

    var titleEl = document.createElement('h3');
    titleEl.className = 'gvp-title';
    titleEl.textContent = this.titleAr;

    var subtitleEl = document.createElement('p');
    subtitleEl.className = 'gvp-subtitle';
    subtitleEl.textContent = this.subtitleAr;

    headerTextEl.appendChild(badgeEl);
    headerTextEl.appendChild(titleEl);
    headerTextEl.appendChild(subtitleEl);

    var hdTagEl = document.createElement('span');
    hdTagEl.className = 'gvp-hd-tag';
    hdTagEl.textContent = '16:9 HD';

    headerEl.appendChild(headerTextEl);
    headerEl.appendChild(hdTagEl);

    // 16:9 Viewport + Canvas + Synchronized Arabic Subtitle Scrim
    var viewportEl = document.createElement('div');
    viewportEl.className = 'gvp-viewport';

    this.canvasEl = document.createElement('canvas');
    this.canvasEl.className = 'gvp-canvas';
    this.canvasEl.setAttribute('aria-label', this.titleAr);
    this.ctx = this.canvasEl.getContext('2d');

    var scrimEl = document.createElement('div');
    scrimEl.className = 'gvp-subtitle-scrim';

    var scrimMetaEl = document.createElement('div');
    scrimMetaEl.className = 'gvp-subtitle-meta';

    this.chapterTitleArEl = document.createElement('span');
    this.chapterTitleArEl.className = 'gvp-chapter-title-ar';

    this.chapterTitleEnEl = document.createElement('span');
    this.chapterTitleEnEl.className = 'gvp-chapter-title-en';
    this.chapterTitleEnEl.setAttribute('dir', 'ltr');

    scrimMetaEl.appendChild(this.chapterTitleArEl);
    scrimMetaEl.appendChild(this.chapterTitleEnEl);

    this.captionArEl = document.createElement('p');
    this.captionArEl.className = 'gvp-caption-ar';

    scrimEl.appendChild(scrimMetaEl);
    scrimEl.appendChild(this.captionArEl);

    viewportEl.appendChild(this.canvasEl);
    viewportEl.appendChild(scrimEl);

    // Control Bar
    var controlsEl = document.createElement('div');
    controlsEl.className = 'gvp-controls';

    // Scrubber Row
    var scrubberRow = document.createElement('div');
    scrubberRow.className = 'gvp-scrubber-row';
    scrubberRow.setAttribute('dir', 'ltr');

    this.currentTimeEl = document.createElement('span');
    this.currentTimeEl.className = 'gvp-time gvp-time-current';
    this.currentTimeEl.textContent = '00:00';

    this.rangeEl = document.createElement('input');
    this.rangeEl.type = 'range';
    this.rangeEl.min = '0';
    this.rangeEl.max = String(DURATION);
    this.rangeEl.step = '0.1';
    this.rangeEl.value = '0';
    this.rangeEl.className = 'gvp-range';
    this.rangeEl.setAttribute('aria-label', 'شريط تقدم الفيديو: ' + this.titleAr);

    var durationEl = document.createElement('span');
    durationEl.className = 'gvp-time gvp-time-duration';
    durationEl.textContent = formatTime(DURATION);

    scrubberRow.appendChild(this.currentTimeEl);
    scrubberRow.appendChild(this.rangeEl);
    scrubberRow.appendChild(durationEl);

    // Action Buttons Row
    var actionsRow = document.createElement('div');
    actionsRow.className = 'gvp-actions-row';

    var startGroup = document.createElement('div');
    startGroup.className = 'gvp-btn-group';

    this.playBtnEl = document.createElement('button');
    this.playBtnEl.type = 'button';
    this.playBtnEl.className = 'gvp-btn gvp-btn-primary';

    this.restartBtnEl = document.createElement('button');
    this.restartBtnEl.type = 'button';
    this.restartBtnEl.className = 'gvp-btn gvp-btn-secondary gvp-btn-icon';
    this.restartBtnEl.setAttribute('aria-label', 'إعادة التشغيل من البداية');
    this.restartBtnEl.setAttribute('title', 'إعادة التشغيل');
    this.restartBtnEl.innerHTML = ICONS.restart;

    this.speedBtnEl = document.createElement('button');
    this.speedBtnEl.type = 'button';
    this.speedBtnEl.className = 'gvp-btn gvp-btn-secondary gvp-btn-mono';
    this.speedBtnEl.setAttribute('aria-label', 'سرعة التشغيل');
    this.speedBtnEl.textContent = '1x';

    startGroup.appendChild(this.playBtnEl);
    startGroup.appendChild(this.restartBtnEl);
    startGroup.appendChild(this.speedBtnEl);

    var endGroup = document.createElement('div');
    endGroup.className = 'gvp-btn-group';

    this.exportBtnEl = document.createElement('button');
    this.exportBtnEl.type = 'button';
    this.exportBtnEl.className = 'gvp-btn gvp-btn-secondary gvp-btn-export';
    this.exportBtnEl.setAttribute('aria-label', 'تصدير الفيديو بصيغة MP4 أو WebM');
    this.exportBtnEl.innerHTML = ICONS.download + '<span>تصدير 30ث</span>';

    this.fullscreenBtnEl = document.createElement('button');
    this.fullscreenBtnEl.type = 'button';
    this.fullscreenBtnEl.className = 'gvp-btn gvp-btn-secondary';

    endGroup.appendChild(this.exportBtnEl);
    endGroup.appendChild(this.fullscreenBtnEl);

    actionsRow.appendChild(startGroup);
    actionsRow.appendChild(endGroup);

    // Export Status Bar
    this.exportStatusEl = document.createElement('div');
    this.exportStatusEl.className = 'gvp-export-status';
    this.exportStatusEl.setAttribute('role', 'status');
    this.exportStatusEl.setAttribute('aria-live', 'polite');

    this.exportStatusTextEl = document.createElement('span');
    this.exportProgressTrackEl = document.createElement('div');
    this.exportProgressTrackEl.className = 'gvp-export-progress-track';
    this.exportProgressFillEl = document.createElement('div');
    this.exportProgressFillEl.className = 'gvp-export-progress-fill';
    this.exportProgressTrackEl.appendChild(this.exportProgressFillEl);

    this.exportStatusEl.appendChild(this.exportStatusTextEl);
    this.exportStatusEl.appendChild(this.exportProgressTrackEl);

    // Interactive Chapter Selector
    var chaptersEl = document.createElement('div');
    chaptersEl.className = 'gvp-chapters';
    this.chapterBtnEls = [];

    this.chapters.forEach(function (ch, idx) {
      var chBtn = document.createElement('button');
      chBtn.type = 'button';
      chBtn.className = 'gvp-chapter-btn';
      chBtn.textContent = idx + 1 + '. ' + ch.titleAr;
      chBtn.dataset.chapterId = ch.id;
      chBtn.addEventListener('click', function () {
        self.seek(ch.startSec + 0.05);
        self.setPlaying(true);
      });
      chaptersEl.appendChild(chBtn);
      self.chapterBtnEls.push(chBtn);
    });

    controlsEl.appendChild(scrubberRow);
    controlsEl.appendChild(actionsRow);
    controlsEl.appendChild(this.exportStatusEl);
    controlsEl.appendChild(chaptersEl);

    this.cardEl.appendChild(headerEl);
    this.cardEl.appendChild(viewportEl);
    this.cardEl.appendChild(controlsEl);

    this.mountEl.innerHTML = '';
    this.mountEl.appendChild(this.cardEl);
  };

  GoldVideoPlayer.prototype.loadBackgroundImage = function () {
    var self = this;
    if (this.mode !== 'explained' || !this.bgImageUrl) return;
    var img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      self.bgImage = img;
    };
    img.onerror = function () {
      // Retry without crossOrigin attribute if server does not send CORS headers
      var fallbackImg = new Image();
      fallbackImg.onload = function () {
        self.bgImage = fallbackImg;
      };
      fallbackImg.src = self.bgImageUrl;
    };
    img.src = this.bgImageUrl;
  };

  GoldVideoPlayer.prototype.bindEvents = function () {
    var self = this;

    this.canvasEl.addEventListener('click', function () {
      self.setPlaying(!self.isPlaying);
    });

    this.playBtnEl.addEventListener('click', function () {
      self.setPlaying(!self.isPlaying);
    });

    this.restartBtnEl.addEventListener('click', function () {
      self.seek(0);
      self.setPlaying(true);
    });

    this.speedBtnEl.addEventListener('click', function () {
      self.speed = self.speed === 1 ? 1.25 : self.speed === 1.25 ? 1.5 : 1;
      self.speedBtnEl.textContent = self.speed + 'x';
    });

    this.rangeEl.addEventListener('input', function (e) {
      var val = parseFloat(e.target.value);
      if (!isNaN(val)) {
        self.seek(val);
      }
    });

    this.fullscreenBtnEl.addEventListener('click', function () {
      self.toggleFullscreen();
    });

    this.exportBtnEl.addEventListener('click', function () {
      if (!self.isExporting) {
        self.exportVideo();
      }
    });

    this.handleFullscreenChange = function () {
      self.isFullscreen = document.fullscreenElement === self.cardEl;
      self.updateFullscreenButton();
    };
    document.addEventListener('fullscreenchange', this.handleFullscreenChange);
  };

  GoldVideoPlayer.prototype.setPlaying = function (playing) {
    this.isPlaying = playing;
    this.updatePlayButton();
  };

  GoldVideoPlayer.prototype.seek = function (sec) {
    this.currentTime = Math.max(0, Math.min(DURATION, sec));
    this.syncUI(true);
    this.renderFrame(this.currentTime);
  };

  GoldVideoPlayer.prototype.toggleFullscreen = function () {
    var el = this.cardEl;
    if (!el) return;
    try {
      if (document.fullscreenElement === el) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      } else if (el.requestFullscreen) {
        el.requestFullscreen();
      }
    } catch (err) {
      // Gracefully ignore if fullscreen is blocked by embed policy
    }
  };

  GoldVideoPlayer.prototype.updatePlayButton = function () {
    this.playBtnEl.setAttribute('aria-label', this.isPlaying ? 'إيقاف مؤقت' : 'تشغيل');
    this.playBtnEl.innerHTML =
      (this.isPlaying ? ICONS.pause : ICONS.play) +
      '<span>' +
      (this.isPlaying ? 'إيقاف مؤقت' : 'تشغيل') +
      '</span>';
  };

  GoldVideoPlayer.prototype.updateFullscreenButton = function () {
    this.fullscreenBtnEl.setAttribute('aria-label', this.isFullscreen ? 'إنهاء ملء الشاشة' : 'ملء الشاشة');
    this.fullscreenBtnEl.innerHTML =
      (this.isFullscreen ? ICONS.minimize : ICONS.maximize) +
      '<span class="gvp-btn-label-desktop">' +
      (this.isFullscreen ? 'تصغير' : 'ملء الشاشة') +
      '</span>';
  };

  GoldVideoPlayer.prototype.syncUI = function (forceChapter) {
    this.currentTimeEl.textContent = formatTime(this.currentTime);
    this.rangeEl.value = this.currentTime.toFixed(1);

    var ch = getChapterAtTime(this.chapters, this.currentTime);
    if (forceChapter || ch.id !== this.lastChapterId) {
      this.lastChapterId = ch.id;
      this.chapterTitleArEl.textContent = ch.titleAr;
      this.chapterTitleEnEl.textContent = ch.titleEn;
      this.captionArEl.textContent = ch.captionAr;

      for (var i = 0; i < this.chapterBtnEls.length; i++) {
        var btn = this.chapterBtnEls[i];
        if (btn.dataset.chapterId === ch.id) {
          btn.classList.add('is-active');
        } else {
          btn.classList.remove('is-active');
        }
      }
    }

    if (forceChapter) {
      this.updatePlayButton();
      this.updateFullscreenButton();
    }
  };

  GoldVideoPlayer.prototype.renderFrame = function (t) {
    var canvas = this.canvasEl;
    var ctx = this.ctx;
    if (!canvas || !ctx) return;

    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var targetW = Math.max(640, Math.round(rect.width * dpr));
    var targetH = Math.max(360, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.save();
    ctx.scale(targetW / VIRTUAL_W, targetH / VIRTUAL_H);
    drawBaseBackground(ctx, VIRTUAL_W, VIRTUAL_H);

    if (this.mode === 'explained') {
      drawExplainedScene(ctx, VIRTUAL_W, VIRTUAL_H, t, this.bgImage);
    } else {
      drawGoldChartScene(ctx, VIRTUAL_W, VIRTUAL_H, t);
    }
    ctx.restore();
  };

  GoldVideoPlayer.prototype.startLoop = function () {
    var self = this;

    function tick(now) {
      var dt = Math.min((now - self.lastTs) / 1000, 0.1);
      self.lastTs = now;

      if (self.isPlaying) {
        self.currentTime = (self.currentTime + dt * self.speed) % DURATION;
        self.uiSyncAccumulator += dt;
        if (self.uiSyncAccumulator >= 0.12) {
          self.syncUI(false);
          self.uiSyncAccumulator = 0;
        }
      }

      self.renderFrame(self.currentTime);
      self.rafId = requestAnimationFrame(tick);
    }

    this.renderFrame(this.currentTime);
    this.rafId = requestAnimationFrame(tick);
  };

  /* ---------- Browser-Side 30-Second Video Export (MP4 if supported, else WebM) ---------- */
  GoldVideoPlayer.prototype.showExportStatus = function (message, progressPct, isError) {
    this.exportStatusEl.classList.add('is-visible');
    if (isError) {
      this.exportStatusEl.classList.add('is-error');
      this.exportProgressTrackEl.style.display = 'none';
    } else {
      this.exportStatusEl.classList.remove('is-error');
      this.exportProgressTrackEl.style.display = 'block';
      this.exportProgressFillEl.style.width = Math.max(0, Math.min(100, progressPct)) + '%';
    }
    this.exportStatusTextEl.textContent = message;
  };

  GoldVideoPlayer.prototype.exportVideo = async function () {
    var self = this;
    var format = selectExportFormat();

    if (!format || typeof HTMLCanvasElement.prototype.captureStream !== 'function') {
      this.showExportStatus(
        'متصفحك لا يدعم تسجيل الفيديو المباشر (MediaRecorder / captureStream). يرجى استخدام Chrome أو Edge أو Safari الحديث.',
        0,
        true
      );
      return;
    }

    this.isExporting = true;
    this.exportBtnEl.disabled = true;
    this.exportBtnEl.classList.add('is-exporting');
    this.exportBtnEl.innerHTML = ICONS.download + '<span>جاري التصدير 0%</span>';
    this.showExportStatus('جاري تجهيز الخطوط وتسجيل الفيديو بدقة 1920×1080 (' + format.label + ')...', 0, false);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      var exportCanvas = document.createElement('canvas');
      exportCanvas.width = EXPORT_W;
      exportCanvas.height = EXPORT_H;
      exportCanvas.dir = 'rtl';
      var exportCtx = exportCanvas.getContext('2d');

      if (!exportCtx) {
        throw new Error('تعذر إنشاء سياق الرسم للتصدير.');
      }

      var drawExportFrame = function (t) {
        exportCtx.save();
        exportCtx.scale(EXPORT_W / VIRTUAL_W, EXPORT_H / VIRTUAL_H);
        drawBaseBackground(exportCtx, VIRTUAL_W, VIRTUAL_H);

        if (self.mode === 'explained') {
          drawExplainedScene(exportCtx, VIRTUAL_W, VIRTUAL_H, t, self.bgImage);
        } else {
          drawGoldChartScene(exportCtx, VIRTUAL_W, VIRTUAL_H, t);
        }

        var chapter = getChapterAtTime(self.chapters, t);
        drawSubtitleOverlayOnCanvas(exportCtx, VIRTUAL_W, VIRTUAL_H, chapter);
        exportCtx.restore();
      };

      // Draw initial frame at t = 0 before starting captureStream
      drawExportFrame(0);

      var stream = exportCanvas.captureStream(EXPORT_FPS);
      var recorderOptions = { videoBitsPerSecond: 6000000 };
      if (format.mimeType) {
        recorderOptions.mimeType = format.mimeType;
      }

      var recorder = new MediaRecorder(stream, recorderOptions);
      var chunks = [];

      recorder.ondataavailable = function (event) {
        if (event.data && event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      var exportComplete = new Promise(function (resolve, reject) {
        recorder.onstop = function () {
          try {
            var blobType = recorder.mimeType || format.mimeType || 'video/webm';
            var actualExt = blobType.indexOf('mp4') !== -1 ? 'mp4' : 'webm';
            var blob = new Blob(chunks, { type: blobType });
            var url = URL.createObjectURL(blob);

            var link = document.createElement('a');
            link.href = url;
            link.download = self.exportFilename + '.' + actualExt;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(function () {
              URL.revokeObjectURL(url);
            }, 5000);

            resolve(actualExt.toUpperCase());
          } catch (err) {
            reject(err);
          }
        };

        recorder.onerror = function (event) {
          reject(event.error || new Error('فشل تسجيل الفيديو.'));
        };
      });

      recorder.start(250);

      var startTime = performance.now();
      var finished = false;

      var stepRecording = function (now) {
        if (finished) return;
        var elapsed = (now - startTime) / 1000;
        var clampedT = Math.min(DURATION - 0.001, Math.max(0, elapsed));
        var pct = Math.min(100, Math.round((elapsed / DURATION) * 100));

        drawExportFrame(clampedT);
        self.exportBtnEl.innerHTML = ICONS.download + '<span>جاري التصدير ' + pct + '%</span>';
        self.showExportStatus(
          'جاري تسجيل 30 ثانية مع الترجمة العربية (' + format.label + ') — ' + formatTime(Math.min(DURATION, elapsed)) + ' / 00:30',
          pct,
          false
        );

        if (elapsed >= DURATION) {
          finished = true;
          setTimeout(function () {
            if (recorder.state !== 'inactive') {
              recorder.stop();
            }
          }, 150);
          return;
        }

        requestAnimationFrame(stepRecording);
      };

      requestAnimationFrame(stepRecording);

      var savedFormat = await exportComplete;
      this.showExportStatus('تم تصدير الفيديو بنجاح بصيغة ' + savedFormat + ' (1920×1080 · 30 ثانية).', 100, false);

      setTimeout(function () {
        if (!self.isExporting) {
          self.exportStatusEl.classList.remove('is-visible');
        }
      }, 6000);
    } catch (err) {
      var msg =
        err && err.name === 'SecurityError'
          ? 'تعذر التصدير بسبب قيود الأمان (Canvas Tainted). يرجى تشغيل الصفحة عبر خادم HTTP/HTTPS وليس كملف محلي file://.'
          : 'تعذر إكمال التصدير: ' + (err && err.message ? err.message : 'خطأ غير متوقع');
      this.showExportStatus(msg, 0, true);
    } finally {
      this.isExporting = false;
      this.exportBtnEl.disabled = false;
      this.exportBtnEl.classList.remove('is-exporting');
      this.exportBtnEl.innerHTML = ICONS.download + '<span>تصدير 30ث</span>';
    }
  };

  GoldVideoPlayer.prototype.destroy = function () {
    cancelAnimationFrame(this.rafId);
    document.removeEventListener('fullscreenchange', this.handleFullscreenChange);
  };

  function initAllGoldVideoPlayers() {
    var nodes = document.querySelectorAll('[data-gold-video-player]');
    var instances = [];
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__gvpInstance) continue;
      var instance = new GoldVideoPlayer(el, {
        mode: el.dataset.mode || 'explained',
        badgeEn: el.dataset.badgeEn || '',
        titleAr: el.dataset.titleAr || '',
        subtitleAr: el.dataset.subtitleAr || '',
        bgImageUrl: el.dataset.bgImage || '',
        exportFilename: el.dataset.exportFilename || '',
      });
      el.__gvpInstance = instance;
      instances.push(instance);
    }
    return instances;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllGoldVideoPlayers);
  } else {
    initAllGoldVideoPlayers();
  }

  global.GoldVideoPlayer = GoldVideoPlayer;
  global.initAllGoldVideoPlayers = initAllGoldVideoPlayers;
})(window);