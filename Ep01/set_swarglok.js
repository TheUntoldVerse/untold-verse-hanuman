/**
 * ============================================================================
 * SET 1 (v2 CINEMA OVERHAUL): set_swarglok.js — AMARAVATI SWARGLOK (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v2 Visual Audit Overhaul Fixes:
 *   - 100% Eliminated Pinch-Point Spotlight Cone Rays & Hard-Edged Front Bars
 *     -> Replaced with Ultra-Soft Feathered Painterly Atmospheric Sun-Glows!
 *   - Option B Foreground Columns (L7): Full Sculpted Fluted Dark-Gold Temple
 *     Columns with Stepped Pedestals, Lotus Capitals, Carved Corner Brackets,
 *     Swaying Parijat Flowering Branches & Soft Bottom Corner Cloud Puffs!
 *   - Monumental Vedic Mandapa Roofline (L4): Curved Cast-Shadow Kapota Eave,
 *     Embossed Cornice Frieze & Towering Central Golden Shikhara Crown Peak!
 *   - Unified Pillar-to-Balustrade Grounding: Carved Stone Jali Railing Spans
 *     Cleanly Between Midground Pillars on Raised Plinth (Zero Parallax Clash!)
 *   - Grounded Marble Sabha Terrace (L5): Natural Marble Veining, Contact
 *     Shadows, Inverted Golden Dipastambh Floor Reflections & 16-Petal Lotus!
 *   - Braided Golden Bell Chains, Lush Mango-Leaf Marigold Toran Garlands,
 *     Craggy Sunlit Floating Sky-Islands + Distant Grand Amaravati Citadel!
 *   - Complete 'shraap_sky' Overhaul: Unique Asymmetrical Unified-Contour
 *     Painterly Storm Clouds (ZERO Rubber Stamps & ZERO Overlapping Oval Rings!),
 *     Swirling Volumetric Karmic Mist & Distant Misty Earth Mountains/River!
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Locked 60fps @ 1920x1080)
 * ============================================================================
 */

(function (global) {
  'use strict';

  const W = 1920;
  const H = 1080;
  const OX = 360;
  const OY = 200;
  const BW = W + OX * 2; // 2640
  const BH = H + OY * 2; // 1480

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH ENGINE (ZERO Math.random!)
  // --------------------------------------------------------------------------
  const MathUtils = {
    clamp(v, min, max) { return v < min ? min : v > max ? max : v; },
    lerp(a, b, t) { return a + (b - a) * t; },
    hash(n) {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }
  };

  // --------------------------------------------------------------------------
  // 2. THREE MODE CINEMA PALETTES
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    devta_sabha: {
      groundY: 936,
      charLighting: 'swarglok_divine',
      skyStops: ['#12183E', '#3D2A68', '#964A6E', '#EB9E56', '#FFF0C2'],
      sunCore: 'rgba(255, 248, 208, 0.78)',
      sunMid: 'rgba(255, 188, 102, 0.36)',
      godRayRgba: '255, 232, 168',
      cloudRim: '#FFF7E6',
      cloudTop: '#F8D4B8',
      cloudMid: '#B57D96',
      cloudDeep: '#4B3263',
      farRockLit: '#C98F7C',
      farRockMid: '#734F7D',
      farRockDark: '#301E45',
      farGold: '#E8B86B',
      farTree: '#2C424D',
      farMist: 'rgba(255, 208, 165, 0.44)',
      marbleLight: '#FFF8EE',
      marbleMid: '#EAD7C2',
      marbleShadow: '#B39382',
      marbleDeep: '#6B4D4D',
      goldBright: '#FFF8CE',
      goldMid: '#F2BC3D',
      goldDark: '#824B08',
      goldOutline: '#4A2604',
      curtainLight: '#CF2648',
      curtainBase: '#8C102D',
      curtainDark: '#470515',
      gemMain: '#00C4E8', gemLight: '#C7FCFF', gemDark: '#064866',
      gemRuby: '#E01B32', gemRubyLight: '#FFB0B8', gemRubyDark: '#5E0410',
      floorLight: '#FDF2E3',
      floorMid: '#E6CEBA',
      floorDark: '#A37F74',
      foreDark: '#1F1118',
      foreMid: '#4A2B24',
      foreGold: '#D99E36',
      mistRgba: '255, 236, 210',
      vignetteRgba: '22, 10, 32',
      isStorm: false,
      isShraap: false
    },

    indra_sinhasan: {
      groundY: 936,
      charLighting: 'storm_tempest',
      skyStops: ['#080C22', '#19234F', '#383469', '#824D4A', '#CC8250'],
      sunCore: 'rgba(175, 232, 255, 0.62)',
      sunMid: 'rgba(95, 162, 245, 0.30)',
      godRayRgba: '160, 222, 255',
      cloudRim: '#CFE4F7',
      cloudTop: '#8899BD',
      cloudMid: '#46507A',
      cloudDeep: '#1A1F3D',
      farRockLit: '#6E7A9E',
      farRockMid: '#373F66',
      farRockDark: '#171C36',
      farGold: '#B89658',
      farTree: '#1B2D3D',
      farMist: 'rgba(130, 175, 224, 0.34)',
      marbleLight: '#DCE2ED',
      marbleMid: '#A6B0C9',
      marbleShadow: '#616B8A',
      marbleDeep: '#303752',
      goldBright: '#FFF4C2',
      goldMid: '#DBA334',
      goldDark: '#693C06',
      goldOutline: '#2B1604',
      curtainLight: '#B01E38',
      curtainBase: '#6E0C22',
      curtainDark: '#360410',
      gemMain: '#00D0FF', gemLight: '#D4FCFF', gemDark: '#044266',
      gemRuby: '#E61E34', gemRubyLight: '#FFB5BD', gemRubyDark: '#59040E',
      floorLight: '#CDD6E6',
      floorMid: '#94A0BC',
      floorDark: '#505A78',
      foreDark: '#0F1324',
      foreMid: '#2B324D',
      foreGold: '#C79232',
      mistRgba: '150, 202, 245',
      vignetteRgba: '10, 14, 34',
      isStorm: true,
      isShraap: false
    },

    shraap_sky: {
      groundY: 820,
      charLighting: 'shraap_crimson',
      skyStops: ['#090414', '#26092E', '#5E1336', '#A6282B', '#DF6936'],
      sunCore: 'rgba(255, 138, 82, 0.72)',
      sunMid: 'rgba(205, 36, 58, 0.38)',
      godRayRgba: '255, 118, 68',
      cloudRim: '#FF9A75',
      cloudTop: '#B54759',
      cloudMid: '#591D3D',
      cloudDeep: '#1A0721',
      farRockLit: '#A64E54',
      farRockMid: '#4A1B38',
      farRockDark: '#1A081E',
      farGold: '#CC6B3B',
      farTree: '#291224',
      farMist: 'rgba(220, 74, 56, 0.34)',
      marbleLight: '#D9A8A8',
      marbleMid: '#8F5666',
      marbleShadow: '#4A243B',
      marbleDeep: '#210D1E',
      goldBright: '#FFCE8A',
      goldMid: '#C76E28',
      goldDark: '#592408',
      goldOutline: '#240A06',
      curtainLight: '#9E1832',
      curtainBase: '#590A1E',
      curtainDark: '#26030C',
      gemMain: '#FF5238', gemLight: '#FFD4B8', gemDark: '#6B0D06',
      gemRuby: '#E01838', gemRubyLight: '#FFA8B8', gemRubyDark: '#520310',
      floorLight: '#A65466',
      floorMid: '#59203B',
      floorDark: '#240B1F',
      foreDark: '#120518',
      foreMid: '#36112B',
      foreGold: '#B85C2A',
      mistRgba: '235, 92, 72',
      vignetteRgba: '16, 4, 22',
      isStorm: true,
      isShraap: true
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetSwarglok (v2 Studio-Locked Cinema Edition)
  // --------------------------------------------------------------------------
  class SetSwarglok {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'devta_sabha';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.85;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showFloatingIslands = options.showFloatingIslands !== undefined ? options.showFloatingIslands : true;
      this.showDrapesAndBells = options.showDrapesAndBells !== undefined ? options.showDrapesAndBells : true;
      this.showDipastambhLamps = options.showDipastambhLamps !== undefined ? options.showDipastambhLamps : true;
      this.showParijatBranches = options.showParijatBranches !== undefined ? options.showParijatBranches : true;
      this.showPetalsAndSparks = options.showPetalsAndSparks !== undefined ? options.showPetalsAndSparks : true;
      this.throneTremor = options.throneTremor !== undefined ? options.throneTremor : true;

      this.layers = {
        l1: true, l2: true, l3: true, l4: true,
        l5: true, l6: true, l7: true, l8: true
      };

      this.time = 0;
      this._cacheKey = null;
      this._farCanvas = null;
      this._midCanvas = null;
      this._groundCanvas = null;
      this._forePillarCanvas = null;
    }

    static get STUDIO_META() {
      return {
        label: '🏛️ Amaravati Swarglok',
        groundY: 936,
        modes: [
          { id: 'devta_sabha',    label: '🏛️ Indra-Sabha Court',       groundY: 936, charLighting: 'swarglok_divine' },
          { id: 'indra_sinhasan', label: '⚡ Indra Shaking Sinhasan',  groundY: 936, charLighting: 'storm_tempest' },
          { id: 'shraap_sky',     label: '🌩️ Shraap Descent Sky',      groundY: 820, charLighting: 'shraap_crimson' }
        ],
        toggles: [
          { key: 'showFloatingIslands', label: 'Show Floating Sky-Islands & Citadel' },
          { key: 'showDrapesAndBells',  label: 'Show Silk Drapes, Bells & Torans' },
          { key: 'showDipastambhLamps', label: 'Show Brass Dipastambh Oil Lamps' },
          { key: 'showParijatBranches', label: 'Show Foreground Parijat Branches' },
          { key: 'showPetalsAndSparks', label: 'Show Falling Petals & Divine Sparks' },
          { key: 'throneTremor',        label: 'Enable Indra Throne Shake (Mode 2)' }
        ],
        layerNames: [
          'L1 Celestial Sky', 'L2 Clouds & Glow', 'L3 Sky Islands',
          'L4 Palace / Throne', 'L5 Sabha Marble', 'L6 Back Mist',
          'L7 Carved Fore', 'L8 Soft Light & FX'
        ]
      };
    }

    setMode(modeId) {
      if (MODE_PALETTES[modeId] && modeId !== this.mode) {
        this.mode = modeId;
        this.invalidateCache();
      }
    }

    getGroundY() {
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.devta_sabha).groundY;
    }

    invalidateCache() {
      this._cacheKey = null;
    }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime;
      else this.time += dt;
    }

    _applyParallax(ctx, cam, factor, extraX = 0, extraY = 0) {
      const z = (cam && cam.zoom) || 1.0;
      const px = (cam && cam.panX) || 0;
      const py = (cam && cam.panY) || 0;
      const sx = (cam && cam.shakeX) || 0;
      const sy = (cam && cam.shakeY) || 0;

      ctx.translate(W * 0.5 + sx + extraX, H * 0.5 + sy + extraY);
      ctx.scale(z, z);
      ctx.translate(-W * 0.5 - px * factor, -H * 0.5 - py * factor);
    }

    _ensureStaticCache() {
      const key = `${this.mode}|${this.showFloatingIslands}|${this.showDrapesAndBells}|${this.showDipastambhLamps}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._forePillarCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.devta_sabha;

      const makeLayer = (existing) => {
        const c = existing || document.createElement('canvas');
        if (c.width !== BW || c.height !== BH) { c.width = BW; c.height = BH; }
        const g = c.getContext('2d');
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.clearRect(0, 0, BW, BH);
        g.translate(OX, OY);
        return { canvas: c, ctx: g };
      };

      const far = makeLayer(this._farCanvas);
      this._bakeLayer3FarVista(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4MidPalace(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5GroundStage(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._forePillarCanvas);
      this._bakeLayer7ForegroundColumns(fore.ctx, pal);
      this._forePillarCanvas = fore.canvas;

      this._cacheKey = key;
    }

    // ------------------------------------------------------------------------
    // MASTER SPLIT DRAW CALLS
    // ------------------------------------------------------------------------
    draw(ctx, cam = {}) {
      this.drawBack(ctx, cam);
      this.drawFront(ctx, cam);
    }

    drawBack(ctx, cam = {}) {
      this._ensureStaticCache();
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.devta_sabha;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1SkyAndCelestials(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.16);
        this._drawLayer2PainterlyCloudsAndGlow(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.30);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveMotion(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        const tremor = (this.mode === 'indra_sinhasan' && this.throneTremor)
          ? { x: Math.sin(t * 36) * 3.2, y: Math.cos(t * 43) * 2.2 }
          : { x: 0, y: 0 };
        this._applyParallax(ctx, cam, 0.58, tremor.x, tremor.y);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LivePalaceDetails(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveGroundDetails(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.85);
        this._drawLayer6BackMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.devta_sabha;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._forePillarCanvas) ctx.drawImage(this._forePillarCanvas, -OX, -OY);
        this._drawLayer7LiveForeground(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontAtmosphereAndVFX(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // UNIFIED SMOOTH-CONTOUR PAINTERLY CLOUD GENERATOR (ZERO OVAL RING ARTIFACTS!)
    // ------------------------------------------------------------------------
    _drawPainterlyCloudMass(ctx, cx, cy, width, height, seed, pal, alpha = 1.0, rimBoost = 1.0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;

      // Build ONE Continuous Asymmetrical Billowing Cloud Silhouette (Never overlapping ovals!)
      const bumps = 6 + Math.floor(MathUtils.hash(seed * 3) * 3); // 6 to 8 unique peaks per cloud!
      const hw = width * 0.5;
      const pts = [];
      for (let i = 0; i <= bumps; i++) {
        const u = i / bumps;
        const x = -hw + u * width;
        const env = Math.sin(u * Math.PI); // 0 at ends, 1 at middle
        const asym = 0.65 + 0.72 * MathUtils.hash(seed * 17 + i * 11);
        const y = -env * height * asym;
        pts.push({ x, y });
      }

      const traceCloudPath = () => {
        ctx.beginPath();
        ctx.moveTo(-hw, 8);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const peakLift = (18 + MathUtils.hash(seed * 29 + i * 7) * 38) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          const my = Math.min(p0.y, p1.y) - peakLift;
          ctx.quadraticCurveTo(mx, my, p1.x, p1.y);
        }
        // Soft undulating cloud underside closing cleanly into ONE unified shape!
        const botMid = 18 + MathUtils.hash(seed * 41) * 20;
        ctx.quadraticCurveTo(hw * 0.55, botMid + 14, 0, botMid);
        ctx.quadraticCurveTo(-hw * 0.55, botMid + 12, -hw, 8);
        ctx.closePath();
      };

      // 1. Rich Multi-Stop Painterly Body Fill
      traceCloudPath();
      const bodyG = ctx.createLinearGradient(0, -height * 1.15, 0, 34);
      bodyG.addColorStop(0.00, pal.cloudTop);
      bodyG.addColorStop(0.42, pal.cloudMid);
      bodyG.addColorStop(0.86, pal.cloudDeep);
      bodyG.addColorStop(1.00, pal.cloudDeep);
      ctx.fillStyle = bodyG;
      ctx.fill();

      // 2. Clipped Internal Sculpted Cloud-Roll Highlights & Backlit Rim Crest!
      ctx.save();
      traceCloudPath();
      ctx.clip();

      // Soft sculpted inner cloud puffs (Strictly clipped inside unified body!)
      for (let i = 1; i < bumps; i++) {
        const rx = (width / bumps) * (0.75 + MathUtils.hash(seed + i * 5) * 0.45);
        const ry = height * (0.34 + MathUtils.hash(seed + i * 9) * 0.24);
        const px = pts[i].x, py = pts[i].y + ry * 0.45;
        const ig = ctx.createRadialGradient(px, py - ry * 0.4, 4, px, py, Math.max(rx, ry));
        ig.addColorStop(0, pal.cloudTop);
        ig.addColorStop(0.55, 'rgba(255, 220, 200, 0.14)');
        ig.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ig;
        ctx.beginPath(); ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Luminous Sunlit / Fiery Top Edge Rim Highlight!
      ctx.strokeStyle = pal.cloudRim;
      ctx.globalAlpha = 0.68 * rimBoost;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y + 2);
      for (let i = 0; i < bumps; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        const mx = (p0.x + p1.x) * 0.5;
        const peakLift = (18 + MathUtils.hash(seed * 29 + i * 7) * 38) * Math.sin(((i + 0.5) / bumps) * Math.PI);
        ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - peakLift + 2, p1.x, p1.y + 2);
      }
      ctx.stroke();

      // Soft bottom atmospheric fade-out (Melts naturally into mist — ZERO dark outline ring!)
      const bFade = ctx.createLinearGradient(0, -14, 0, 36);
      bFade.addColorStop(0, 'rgba(0,0,0,0)');
      bFade.addColorStop(1, pal.cloudDeep);
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = bFade;
      ctx.fillRect(-hw - 10, -14, width + 20, 60);
      ctx.restore();

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 1: PAINTERLY CELESTIAL SKY DOME, STARFIELD & SOFT SOLAR HORIZON
    // ------------------------------------------------------------------------
    _drawLayer1SkyAndCelestials(ctx, pal, t) {
      const sky = ctx.createLinearGradient(0, -OY, 0, H + OY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.28, pal.skyStops[1]);
      sky.addColorStop(0.56, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Soft Painterly Upper Cosmic Nebula Clouds
      for (let i = 0; i < 4; i++) {
        const nx = 320 + i * 440 + Math.sin(t * 0.14 + i) * 28;
        const ny = 120 + (i % 2) * 125;
        const ng = ctx.createRadialGradient(nx, ny, 20, nx, ny, 380);
        ng.addColorStop(0, pal.isShraap ? 'rgba(185, 35, 85, 0.24)' : 'rgba(255, 202, 142, 0.14)');
        ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ng;
        ctx.beginPath(); ctx.ellipse(nx, ny, 440, 155, -0.15 + i * 0.08, 0, Math.PI * 2); ctx.fill();
      }

      // 95 Deterministic Twinkling Stars
      for (let i = 0; i < 95; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 1) * 2400;
        const sy = -140 + MathUtils.hash(i * 19 + 3) * 560;
        const r = 0.8 + MathUtils.hash(i * 7 + 5) * 2.0;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.4) + i * 3.1) * 0.5 + 0.5, 2);
        ctx.fillStyle = i % 5 === 0 ? `rgba(255, 232, 165, ${tw})` : `rgba(240, 248, 255, ${tw * 0.85})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        if (r > 2.2 && tw > 0.72) {
          ctx.strokeStyle = `rgba(255, 245, 200, ${tw * 0.52})`; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(sx - 6, sy); ctx.lineTo(sx + 6, sy); ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6); ctx.stroke();
        }
      }

      // Balanced Atmospheric Celestial Horizon Glow (Soft & Wide — Never Washes Out Center!)
      const cx = W * 0.5, cy = pal.isShraap ? 650 : 540;
      const pulse = 1 + Math.sin(t * 1.3) * 0.03;
      const sg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 680 * pulse);
      sg.addColorStop(0, pal.sunCore);
      sg.addColorStop(0.42, pal.sunMid);
      sg.addColorStop(1, 'rgba(255, 160, 60, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.ellipse(cx, cy, 760 * pulse, 520 * pulse, 0, 0, Math.PI * 2); ctx.fill();

      // Storm Lightning (Indra Throne / Shraap Modes ONLY)
      if (pal.isStorm) this._drawStormSkyLightning(ctx, pal, t);
      ctx.restore();
    }

    _drawStormSkyLightning(ctx, pal, t) {
      for (let b = 0; b < 2; b++) {
        const cyc = (t * 0.52 + b * 0.47) % 1.0;
        if (cyc > 0.13) continue;
        const flash = Math.sin((cyc / 0.13) * Math.PI);
        const tick = Math.floor(t * 3 + b * 7);
        let x = 280 + MathUtils.hash(tick * 11 + b) * 1360, y = -90;

        ctx.save();
        ctx.strokeStyle = pal.isShraap ? `rgba(255, 145, 92, ${0.88 * flash})` : `rgba(175, 242, 255, ${0.92 * flash})`;
        ctx.lineWidth = 6.5 * flash; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y);
        const pts = [{ x, y }];
        for (let s = 1; s <= 7; s++) {
          x += (MathUtils.hash(tick * 17 + s * 5 + b) - 0.5) * 110;
          y += 72 + MathUtils.hash(tick * 23 + s) * 32;
          pts.push({ x, y });
          ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${flash})`; ctx.lineWidth = 2.2 * flash;
        ctx.stroke();
        const mid = pts[3];
        ctx.beginPath(); ctx.moveTo(mid.x, mid.y);
        ctx.lineTo(mid.x + (b === 0 ? 70 : -70), mid.y + 66);
        ctx.lineTo(mid.x + (b === 0 ? 110 : -110), mid.y + 128);
        ctx.stroke();
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 2: UNIQUE PAINTERLY CLOUDS & ULTRA-SOFT FEATHERED ATMOSPHERIC GLOW
    //          (ZERO Pinch-Point Spotlight Cone!)
    // ------------------------------------------------------------------------
    _drawLayer2PainterlyCloudsAndGlow(ctx, pal, t) {
      const spd = 10 + this.windStrength * 12;

      const clouds = [
        { x: 180,  y: 260, w: 540, h: 110, sp: 0.65, a: 0.78, s: 11 },
        { x: 960,  y: 210, w: 620, h: 120, sp: 0.45, a: 0.62, s: 23 },
        { x: 1720, y: 270, w: 560, h: 115, sp: 0.75, a: 0.80, s: 37 },
        { x: 380,  y: 590, w: 720, h: 145, sp: 0.95, a: 0.88, s: 51 },
        { x: 1460, y: 600, w: 740, h: 148, sp: 0.85, a: 0.88, s: 67 },
        { x: 960,  y: 690, w: 860, h: 155, sp: 0.55, a: 0.86, s: 83 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 700;
        const dx = ((C.x + t * spd * C.sp + 350) % wrapW) - 350 - OX * 0.45;
        this._drawPainterlyCloudMass(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      // FIXED: Ultra-Soft Feathered Atmospheric Sun-Washes (Stretched Radial Ellipses — ZERO Sharp Edges & ZERO Pinch Cone!)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const shafts = [
        { x: 460,  y: 360, rx: 145, ry: 580, ang: -0.24, ph: 0.0 },
        { x: 960,  y: 380, rx: 210, ry: 620, ang: -0.06, ph: 1.4 },
        { x: 1460, y: 360, rx: 145, ry: 580, ang:  0.14, ph: 2.7 }
      ];
      for (const S of shafts) {
        const pulse = (0.65 + 0.35 * Math.sin(t * 0.85 + S.ph)) * this.fxIntensity;
        ctx.save();
        ctx.translate(S.x + Math.sin(t * 0.3 + S.ph) * 24, S.y);
        ctx.rotate(S.ang);
        ctx.scale(1.0, S.ry / S.rx);
        const g = ctx.createRadialGradient(0, 0, 8, 0, 0, S.rx);
        g.addColorStop(0.00, `rgba(${pal.godRayRgba}, ${0.18 * pulse})`);
        g.addColorStop(0.45, `rgba(${pal.godRayRgba}, ${0.08 * pulse})`);
        g.addColorStop(1.00, `rgba(${pal.godRayRgba}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, 0, S.rx, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED): CRAGGY FLOATING SKY-ISLANDS, CITADEL & EARTH VISTA!
    // ------------------------------------------------------------------------
    _drawCraggySkyIsland(ctx, cx, cy, sc, seed, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);

      // 1. Sculpted Multi-Faceted Craggy Celestial Cliff (NO Flat Grey V-Triangle!)
      ctx.fillStyle = pal.farRockDark;
      ctx.beginPath();
      ctx.moveTo(-185, 0); ctx.lineTo(185, 0);
      ctx.lineTo(162, 46); ctx.lineTo(118, 72); ctx.lineTo(94, 134);
      ctx.lineTo(42, 168); ctx.lineTo(14, 224); ctx.lineTo(-22, 198);
      ctx.lineTo(-56, 152); ctx.lineTo(-108, 128); ctx.lineTo(-144, 68);
      ctx.closePath(); ctx.fill();

      // Sunlit Left/Center Cliff Rock Facets for True 3D Depth!
      const litG = ctx.createLinearGradient(-150, 0, 80, 210);
      litG.addColorStop(0, pal.farRockLit); litG.addColorStop(0.55, pal.farRockMid); litG.addColorStop(1, pal.farRockDark);
      ctx.fillStyle = litG;
      ctx.beginPath();
      ctx.moveTo(-170, 0); ctx.lineTo(75, 0); ctx.lineTo(52, 92); ctx.lineTo(14, 218);
      ctx.lineTo(-42, 145); ctx.lineTo(-118, 92); ctx.closePath(); ctx.fill();

      // Craggy Highlight Ridge & Crevice Lines
      ctx.strokeStyle = 'rgba(255, 228, 185, 0.32)'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-105, 8); ctx.lineTo(-76, 68); ctx.lineTo(-35, 138);
      ctx.moveTo(28, 6); ctx.lineTo(46, 86); ctx.lineTo(14, 210); ctx.stroke();

      // 2. Soft Cascading Misty Celestial Waterfall Dissolving into Vapor!
      const wfG = ctx.createLinearGradient(0, 2, 0, 235);
      wfG.addColorStop(0, 'rgba(255, 252, 238, 0.85)');
      wfG.addColorStop(0.55, 'rgba(205, 238, 255, 0.42)');
      wfG.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = wfG;
      ctx.beginPath(); ctx.moveTo(42, 0); ctx.quadraticCurveTo(54, 95, 44, 225); ctx.lineTo(74, 225); ctx.quadraticCurveTo(64, 95, 58, 0); ctx.closePath(); ctx.fill();

      // Soft Mist Vapor Pool Around Waterfall Base
      const mistG = ctx.createRadialGradient(58, 205, 6, 58, 205, 65);
      mistG.addColorStop(0, 'rgba(255, 248, 235, 0.52)'); mistG.addColorStop(1, 'rgba(255, 248, 235, 0)');
      ctx.fillStyle = mistG; ctx.beginPath(); ctx.ellipse(58, 205, 68, 26, 0, 0, Math.PI * 2); ctx.fill();

      // 3. Lush Heavenly Garden Trees Lining Cliff Top!
      ctx.fillStyle = pal.farTree;
      for (const T of [[-155, -8, 26], [-126, -14, 30], [116, -12, 28], [150, -6, 24]]) {
        ctx.beginPath(); ctx.arc(T[0], T[1], T[2], 0, Math.PI * 2); ctx.fill();
      }

      // 4. Tiered Golden Amaravati Temple Domes with Warm Glowing Arched Windows!
      const drawSpire = (sx, bw, h) => {
        const spG = ctx.createLinearGradient(sx - bw * 0.5, -h, sx + bw * 0.5, 0);
        spG.addColorStop(0, pal.farRockMid); spG.addColorStop(0.48, pal.farGold); spG.addColorStop(1, pal.farRockDark);
        ctx.fillStyle = spG;
        ctx.beginPath();
        ctx.moveTo(sx - bw * 0.5, 0);
        ctx.bezierCurveTo(sx - bw * 0.44, -h * 0.55, sx - bw * 0.16, -h * 0.85, sx, -h);
        ctx.bezierCurveTo(sx + bw * 0.16, -h * 0.85, sx + bw * 0.44, -h * 0.55, sx + bw * 0.5, 0);
        ctx.closePath(); ctx.fill();

        ctx.strokeStyle = 'rgba(255, 245, 205, 0.48)'; ctx.lineWidth = 1.6;
        for (const f of [0.26, 0.50, 0.72]) {
          const w = bw * (1 - f * 0.62) * 0.46;
          ctx.beginPath(); ctx.moveTo(sx - w, -h * f); ctx.lineTo(sx + w, -h * f); ctx.stroke();
        }
        // Warm Glowing Celestial Window Arch
        ctx.fillStyle = 'rgba(255, 244, 185, 0.78)';
        ctx.beginPath(); ctx.arc(sx, -16, bw * 0.10, Math.PI, Math.PI * 2); ctx.lineTo(sx + bw * 0.10, -4); ctx.lineTo(sx - bw * 0.10, -4); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFF8CE'; ctx.beginPath(); ctx.arc(sx, -h - 6, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(sx, -h - 24); ctx.lineTo(sx + 16, -h - 17); ctx.lineTo(sx, -h - 11); ctx.closePath(); ctx.fill();
      };

      ctx.fillStyle = pal.farRockMid; ctx.fillRect(-130, -28, 260, 30);
      drawSpire(-92, 54, 88);
      drawSpire(-44, 64, 128);
      drawSpire(0,   88, 178);
      drawSpire(48,  64, 124);
      drawSpire(94,  52, 86);

      // Unified Painterly Cloud Cradle Under Island
      this._drawPainterlyCloudMass(ctx, 0, 26, 420, 68, seed + 5, pal, 0.62, 0.7);
      ctx.restore();
    }

    _bakeLayer3FarVista(ctx, pal) {
      if (pal.isShraap) {
        // PART 3 SHRAAP SKY: Painterly Misty Distant Earth Mountains & Winding River Below the Cloud Rift!
        const earthGlow = ctx.createRadialGradient(W * 0.5, 1180, 120, W * 0.5, 1180, 920);
        earthGlow.addColorStop(0, 'rgba(255, 175, 98, 0.42)');
        earthGlow.addColorStop(0.55, 'rgba(84, 118, 102, 0.34)');
        earthGlow.addColorStop(1, 'rgba(20, 12, 32, 0)');
        ctx.fillStyle = earthGlow;
        ctx.fillRect(-OX, 680, BW, 640);

        // Layered Distant Earth Mountain Ridges Peeking Below!
        const drawRidge = (baseY, col, seed, amp) => {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.moveTo(-OX, H + OY);
          for (let x = -OX; x <= W + OX; x += 65) {
            const n = Math.sin(x * 0.004 + seed) * amp + Math.cos(x * 0.011 + seed * 2) * (amp * 0.45);
            ctx.lineTo(x, baseY + n);
          }
          ctx.lineTo(W + OX, H + OY); ctx.closePath(); ctx.fill();
        };
        drawRidge(905, '#2E404A', 1.4, 34);
        drawRidge(955, '#1D3338', 3.7, 28);
        drawRidge(1010,'#132426', 6.2, 22);

        // Distant Winding Golden-Sunlit River Across Earth Valley!
        const rivG = ctx.createLinearGradient(680, 920, 1180, 1120);
        rivG.addColorStop(0, 'rgba(255, 195, 115, 0.15)');
        rivG.addColorStop(0.5, 'rgba(255, 222, 148, 0.55)');
        rivG.addColorStop(1, 'rgba(130, 195, 185, 0.25)');
        ctx.strokeStyle = rivG; ctx.lineWidth = 18; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(860, 915); ctx.bezierCurveTo(1060, 965, 780, 1025, 1090, 1110); ctx.stroke();

        // Faded Distant Swarglok Floating Islands High Above!
        if (this.showFloatingIslands) {
          ctx.save(); ctx.globalAlpha = 0.42;
          this._drawCraggySkyIsland(ctx, 270, 215, 0.68, 13, pal);
          this._drawCraggySkyIsland(ctx, 1650, 200, 0.70, 29, pal);
          ctx.restore();
        }
        return;
      }

      if (!this.showFloatingIslands) return;

      // Distant Grand Amaravati Citadel Silhouetted Majestically Through Center Sabha Arch!
      ctx.save(); ctx.globalAlpha = 0.42;
      this._drawCraggySkyIsland(ctx, W * 0.5, 555, 1.05, 44, pal);
      ctx.restore();

      // Flanking Floating Amaravati Sky-Islands
      this._drawCraggySkyIsland(ctx, 180,  475, 0.85, 11, pal);
      this._drawCraggySkyIsland(ctx, 595,  425, 0.58, 22, pal);
      this._drawCraggySkyIsland(ctx, 1325, 420, 0.60, 33, pal);
      this._drawCraggySkyIsland(ctx, 1740, 470, 0.86, 55, pal);

      // Soft Aerial Perspective Golden Horizon Haze
      const haze = ctx.createLinearGradient(0, 420, 0, 790);
      haze.addColorStop(0, 'rgba(255, 225, 190, 0)');
      haze.addColorStop(0.55, pal.farMist);
      haze.addColorStop(1, 'rgba(255, 225, 190, 0)');
      ctx.fillStyle = haze;
      ctx.fillRect(-OX, 420, BW, 370);
    }

    _drawLayer3LiveMotion(ctx, pal, t) {
      if (pal.isShraap || !this.showFloatingIslands) return;
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const bx = ((i * 380 + t * (26 + (i % 3) * 8)) % (W + 500)) - 250;
        const by = 300 + (i % 3) * 56 + Math.sin(t * 2.2 + i) * 9;
        const flap = Math.sin(t * 5.0 + i * 1.4) * 5;
        ctx.strokeStyle = 'rgba(255, 245, 200, 0.72)'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx - 12, by - flap); ctx.quadraticCurveTo(bx - 5, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 5, by - 5, bx + 12, by - flap); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): MONUMENTAL AMARAVATI PALACE, BALUSTRADE & THRONE
    // ------------------------------------------------------------------------
    _drawCarvedVedicPillar(ctx, cx, topY, botY, colW, pal) {
      const hw = colW * 0.5, h = botY - topY;
      const goldG = ctx.createLinearGradient(cx - hw * 1.65, 0, cx + hw * 1.65, 0);
      goldG.addColorStop(0, pal.goldDark); goldG.addColorStop(0.30, pal.goldMid); goldG.addColorStop(0.54, pal.goldBright); goldG.addColorStop(0.84, pal.goldMid); goldG.addColorStop(1, pal.goldDark);

      // Stepped Carved Pedestal Base (Resting Solidly on Raised Back-Gallery Plinth!)
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.roundRect(cx - hw * 1.60, botY - 24, colW * 1.60, 24, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(cx - hw * 1.34, botY - 46, colW * 1.34, 22, 3); ctx.fill(); ctx.stroke();

      // Carved Upward Lotus Petals Cleanly Above Balustrade Line!
      ctx.fillStyle = pal.marbleLight; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
      for (const ox of [-hw * 0.82, -hw * 0.27, hw * 0.27, hw * 0.82]) {
        ctx.beginPath(); ctx.moveTo(cx + ox - 10, botY - 46); ctx.quadraticCurveTo(cx + ox, botY - 76, cx + ox + 10, botY - 46); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Fluted Cylindrical Marble & Gold Shaft
      const shG = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
      shG.addColorStop(0, pal.marbleDeep); shG.addColorStop(0.24, pal.marbleMid); shG.addColorStop(0.48, pal.marbleLight); shG.addColorStop(0.78, pal.marbleShadow); shG.addColorStop(1, pal.marbleDeep);
      ctx.fillStyle = shG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.rect(cx - hw, topY + 62, colW, h - 108); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(74, 38, 4, 0.26)'; ctx.lineWidth = 1.5;
      for (const f of [-0.66, -0.34, 0, 0.34, 0.66]) {
        ctx.beginPath(); ctx.moveTo(cx + hw * f, topY + 68); ctx.lineTo(cx + hw * f, botY - 52); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(255, 252, 232, 0.55)'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(cx - hw * 0.16, topY + 68); ctx.lineTo(cx - hw * 0.16, botY - 52); ctx.stroke();

      // Ornate Jewel-Studded Golden Mid-Shaft Rings
      for (const fy of [0.36, 0.68]) {
        const ry = topY + h * fy;
        ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.55;
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.18, ry - 11, colW * 1.18, 22, 4); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, cx, ry, 5.4, 5.4, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx, cx - hw * 0.68, ry, 3.5, 3.5, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
        this._drawJewel(ctx, cx + hw * 0.68, ry, 3.5, 3.5, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
      }

      // Bell-Shaped Sculpted Lotus Capital & Bracket
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.95;
      ctx.beginPath();
      ctx.moveTo(cx - hw, topY + 64);
      ctx.bezierCurveTo(cx - hw * 1.5, topY + 52, cx - hw * 1.85, topY + 32, cx - hw * 1.95, topY + 18);
      ctx.lineTo(cx + hw * 1.95, topY + 18);
      ctx.bezierCurveTo(cx + hw * 1.85, topY + 32, cx + hw * 1.5, topY + 52, cx + hw, topY + 64);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath(); ctx.roundRect(cx - hw * 1.75, topY, colW * 1.75, 22, 3); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, topY + 40, 7.0, 8.0, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
    }

    _drawScallopedVedicArch(ctx, x1, x2, archTopY, archDrop, pal) {
      const midX = (x1 + x2) * 0.5, span = x2 - x1;
      const g = ctx.createLinearGradient(x1, archTopY, x2, archTopY + archDrop);
      g.addColorStop(0, pal.goldDark); g.addColorStop(0.32, pal.goldMid); g.addColorStop(0.54, pal.goldBright); g.addColorStop(0.82, pal.goldMid); g.addColorStop(1, pal.goldDark);

      ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.95;
      ctx.beginPath();
      ctx.moveTo(x1, archTopY); ctx.lineTo(x2, archTopY); ctx.lineTo(x2, archTopY + archDrop);
      const cusps = 7;
      for (let i = cusps; i >= 1; i--) {
        const u0 = i / cusps, u1 = (i - 1) / cusps, um = (u0 + u1) * 0.5;
        const px1 = MathUtils.lerp(x1, x2, u1), pmx = MathUtils.lerp(x1, x2, um);
        const py1 = archTopY + archDrop - Math.sin(u1 * Math.PI) * (archDrop * 0.82);
        const pmy = archTopY + archDrop - Math.sin(um * Math.PI) * (archDrop * 0.82) - 18;
        ctx.quadraticCurveTo(pmx, pmy, px1, py1);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(92, 46, 4, 0.42)'; ctx.lineWidth = 1.5;
      for (const sx of [-1, 1]) {
        const spX = midX + sx * (span * 0.36), spY = archTopY + 30;
        ctx.beginPath(); ctx.arc(spX, spY, 15, 0, Math.PI * 1.7); ctx.stroke();
      }
      this._drawJewel(ctx, midX, archTopY + 20, 8.2, 8.2, pal.gemMain, pal.gemLight, pal.gemDark);
    }

    _drawMonumentalMandapaRoof(ctx, roofY, pal) {
      // REPLACED Flat Ruler Bar -> Rich Carved Stepped Vedic Mandapa Roof + Central Golden Crown Spire!
      const beamG = ctx.createLinearGradient(0, roofY - 76, 0, roofY + 34);
      beamG.addColorStop(0, pal.goldDark); beamG.addColorStop(0.32, pal.goldMid); beamG.addColorStop(0.55, pal.goldBright); beamG.addColorStop(0.84, pal.goldMid); beamG.addColorStop(1, pal.goldDark);

      // Deep Cast Underside Shadow Beneath Curved Kapota Overhang
      ctx.fillStyle = 'rgba(28, 12, 18, 0.45)';
      ctx.fillRect(-OX, roofY + 12, BW, 22);

      // Curved Sculpted Kapota Eave & Carved Frieze Band
      ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.2;
      ctx.fillRect(-OX, roofY - 40, BW, 52);
      ctx.strokeRect(-OX, roofY - 40, BW, 52);

      // Upper Stepped Cornice Tier
      ctx.fillStyle = pal.marbleMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.8;
      ctx.fillRect(-OX, roofY - 64, BW, 24);
      ctx.strokeRect(-OX, roofY - 64, BW, 24);

      // Embossed Golden Diamond Frieze & Sculpted Kudu Horseshoe Ornaments!
      ctx.fillStyle = pal.goldBright; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.25;
      for (let mx = -300; mx <= W + 300; mx += 72) {
        // Kudu Arch Ornament on Upper Cornice
        ctx.beginPath(); ctx.arc(mx, roofY - 42, 14, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.gemRuby; ctx.beginPath(); ctx.arc(mx, roofY - 47, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.goldBright;
        // Diamond Motif on Main Beam
        ctx.beginPath(); ctx.moveTo(mx + 36, roofY - 22); ctx.lineTo(mx + 44, roofY - 14); ctx.lineTo(mx + 36, roofY - 6); ctx.lineTo(mx + 28, roofY - 14); ctx.closePath(); ctx.fill();
      }

      // Sculpted Scalloped Golden Pearl Festoons Trimming Eave Underside
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 1.8;
      for (let fx = -300; fx <= W + 300; fx += 52) {
        ctx.beginPath(); ctx.moveTo(fx, roofY + 12); ctx.quadraticCurveTo(fx + 26, roofY + 26, fx + 52, roofY + 12); ctx.stroke();
        ctx.fillStyle = '#FFFDF5'; ctx.beginPath(); ctx.arc(fx + 26, roofY + 21, 2.4, 0, Math.PI * 2); ctx.fill();
      }

      // GRAND CENTRAL STEPPED GOLDEN SHIKHARA / MANDAPA CROWN PEAK ABOVE CENTER ARCH!
      const cx = W * 0.5;
      ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 260, roofY - 40);
      ctx.bezierCurveTo(cx - 220, roofY - 82, cx - 120, roofY - 108, cx, roofY - 126);
      ctx.bezierCurveTo(cx + 120, roofY - 108, cx + 220, roofY - 82, cx + 260, roofY - 40);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Central Sun-Ruby Crown Medallion + Flanking Mini Kalash Spires!
      this._drawJewel(ctx, cx, roofY - 72, 13, 15, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
      for (const sx of [-1, 1]) {
        ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(cx + sx * 195 - 12, roofY - 64); ctx.quadraticCurveTo(cx + sx * 195, roofY - 106, cx + sx * 195, roofY - 110);
        ctx.quadraticCurveTo(cx + sx * 195, roofY - 106, cx + sx * 195 + 12, roofY - 64); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    _drawSilkPalaceDrape(ctx, x1, x2, topY, dropH, pal) {
      const g = ctx.createLinearGradient(x1, topY, x2, topY + dropH);
      g.addColorStop(0, pal.curtainDark); g.addColorStop(0.45, pal.curtainBase); g.addColorStop(0.75, pal.curtainLight); g.addColorStop(1, pal.curtainDark);
      for (const side of [-1, 1]) {
        const ax = side < 0 ? x1 : x2, midX = (x1 + x2) * 0.5;
        ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ax, topY + 20); ctx.lineTo(midX - side * 8, topY + 20);
        ctx.bezierCurveTo(midX - side * 22, topY + dropH * 0.38, ax + side * 42, topY + dropH * 0.56, ax + side * 26, topY + dropH * 0.72);
        ctx.lineTo(ax + side * 52, topY + dropH); ctx.lineTo(ax, topY + dropH); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(midX - side * 8, topY + 22);
        ctx.bezierCurveTo(midX - side * 22, topY + dropH * 0.38, ax + side * 42, topY + dropH * 0.56, ax + side * 26, topY + dropH * 0.72); ctx.stroke();
      }
    }

    _drawIndraGoldenSinhasan(ctx, cx, baseY, pal) {
      ctx.save();
      const goldG = ctx.createLinearGradient(cx - 210, baseY - 540, cx + 210, baseY);
      goldG.addColorStop(0, pal.goldDark); goldG.addColorStop(0.28, pal.goldMid); goldG.addColorStop(0.54, pal.goldBright); goldG.addColorStop(0.82, pal.goldMid); goldG.addColorStop(1, pal.goldDark);

      for (let s = 0; s < 3; s++) {
        const w = 520 - s * 76, h = 24, y = baseY - (s + 1) * h;
        ctx.fillStyle = s === 2 ? goldG : pal.marbleMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.roundRect(cx - w * 0.5, y, w, h, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(cx - w * 0.5 + 8, y + 5); ctx.lineTo(cx + w * 0.5 - 8, y + 5); ctx.stroke();
      }
      const carpG = ctx.createLinearGradient(cx - 86, baseY - 74, cx + 86, baseY + 12);
      carpG.addColorStop(0, pal.curtainLight); carpG.addColorStop(0.55, pal.curtainBase); carpG.addColorStop(1, pal.curtainDark);
      ctx.fillStyle = carpG;
      ctx.beginPath(); ctx.moveTo(cx - 72, baseY - 72); ctx.lineTo(cx + 72, baseY - 72); ctx.lineTo(cx + 96, baseY + 4); ctx.lineTo(cx - 96, baseY + 4); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.0; ctx.stroke();

      const seatY = baseY - 148;
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx - 148, seatY);
      ctx.bezierCurveTo(cx - 188, seatY - 145, cx - 122, seatY - 295, cx, seatY - 345);
      ctx.bezierCurveTo(cx + 122, seatY - 295, cx + 188, seatY - 145, cx + 148, seatY); ctx.closePath(); ctx.fill(); ctx.stroke();

      for (let i = -5; i <= 5; i++) {
        const a = (i / 5) * 1.15;
        const rx = cx + Math.sin(a) * 164, ry = seatY - 155 - Math.cos(a) * 185;
        const tx = cx + Math.sin(a) * 204, ty = seatY - 155 - Math.cos(a) * 228;
        ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(rx - 9, ry); ctx.lineTo(tx, ty); ctx.lineTo(rx + 9, ry); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = pal.curtainBase; ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(cx - 116, seatY - 8);
      ctx.bezierCurveTo(cx - 144, seatY - 128, cx - 94, seatY - 250, cx, seatY - 292);
      ctx.bezierCurveTo(cx + 94, seatY - 250, cx + 144, seatY - 128, cx + 116, seatY - 8); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(cx, seatY - 242); ctx.lineTo(cx, seatY - 94); ctx.stroke();
      for (const dir of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(cx, seatY - 168 + dir * 24);
        ctx.bezierCurveTo(cx - 34, seatY - 168 + dir * 48, cx - 26, seatY - 168 + dir * 72, cx, seatY - 168 + dir * 82);
        ctx.bezierCurveTo(cx + 26, seatY - 168 + dir * 72, cx + 34, seatY - 168 + dir * 48, cx, seatY - 168 + dir * 24); ctx.stroke();
      }
      this._drawJewel(ctx, cx, seatY - 168, 11, 11, pal.gemMain, pal.gemLight, pal.gemDark);
      this._drawJewel(ctx, cx, seatY - 318, 9.5, 11, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);

      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(cx - 156, seatY, 312, 76, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.curtainLight; ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.roundRect(cx - 128, seatY - 22, 256, 28, 12); ctx.fill(); ctx.stroke();

      for (const sx of [-1, 1]) {
        const ax = cx + sx * 144;
        ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(ax - sx * 16, seatY + 4);
        ctx.bezierCurveTo(ax + sx * 34, seatY - 4, ax + sx * 42, seatY - 78, ax + sx * 12, seatY - 94);
        ctx.quadraticCurveTo(ax - sx * 18, seatY - 98, ax - sx * 16, seatY - 58); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFF9E8'; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ax + sx * 22, seatY - 54); ctx.quadraticCurveTo(ax + sx * 54, seatY - 48, ax + sx * 50, seatY - 82);
        ctx.quadraticCurveTo(ax + sx * 38, seatY - 64, ax + sx * 18, seatY - 64); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, ax + sx * 12, seatY - 72, 4.5, 4.5, pal.gemMain, pal.gemLight, pal.gemDark);
      }

      const canY = seatY - 418;
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx - 210, canY);
      ctx.bezierCurveTo(cx - 165, canY - 74, cx - 55, canY - 96, cx, canY - 108);
      ctx.bezierCurveTo(cx + 55, canY - 96, cx + 165, canY - 74, cx + 210, canY);
      ctx.quadraticCurveTo(cx, canY + 18, cx - 210, canY); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFDF5';
      for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.arc(cx + i * 21, canY + 15 + (1 - Math.abs(i) / 10) * 8, 3.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }

    _bakeLayer4MidPalace(ctx, pal) {
      if (pal.isShraap) {
        // FIXED: Unique Asymmetrical Painterly Storm Cloud Canyon Walls (ZERO Rubber Stamps & ZERO Oval Rings!)
        const leftClouds = [
          { x: -30, y: 170, w: 640, h: 165, s: 101 },
          { x: -10, y: 400, w: 720, h: 185, s: 117 },
          { x: 110, y: 650, w: 780, h: 195, s: 133 },
          { x: 240, y: 850, w: 840, h: 160, s: 149 }
        ];
        const rightClouds = [
          { x: W + 30,  y: 190, w: 660, h: 170, s: 205 },
          { x: W + 10,  y: 420, w: 740, h: 190, s: 221 },
          { x: W - 110, y: 660, w: 790, h: 195, s: 237 },
          { x: W - 240, y: 850, w: 840, h: 160, s: 253 }
        ];
        for (const C of [...leftClouds, ...rightClouds]) {
          this._drawPainterlyCloudMass(ctx, C.x, C.y, C.w, C.h, C.s, pal, 0.96, 1.15);
        }
        return;
      }

      const roofY = 82, plinthY = 856;
      const pillarXs = [105, 425, 710, 1210, 1495, 1815];

      // 1. Royal Silk Drapes Behind Outer Arches
      if (this.showDrapesAndBells) {
        this._drawSilkPalaceDrape(ctx, 105, 425, roofY + 8, 560, pal);
        this._drawSilkPalaceDrape(ctx, 1495, 1815, roofY + 8, 560, pal);
      }

      // 2. Scalloped Vedic Toran Arches Spanning Between Pillars
      this._drawScallopedVedicArch(ctx, -200, 105,  roofY + 8, 120, pal);
      this._drawScallopedVedicArch(ctx, 105,  425,  roofY + 8, 134, pal);
      this._drawScallopedVedicArch(ctx, 425,  710,  roofY + 8, 126, pal);
      this._drawScallopedVedicArch(ctx, 710,  1210, roofY + 8, 162, pal);
      this._drawScallopedVedicArch(ctx, 1210, 1495, roofY + 8, 126, pal);
      this._drawScallopedVedicArch(ctx, 1495, 1815, roofY + 8, 134, pal);
      this._drawScallopedVedicArch(ctx, 1815, 2120, roofY + 8, 120, pal);

      // 3. UNIFIED BALUSTRADE RAILING CLEANLY BETWEEN PILLARS (ZERO Cutting Across Lotus Petals!)
      const railY = 788;
      const railG = ctx.createLinearGradient(0, railY, 0, plinthY);
      railG.addColorStop(0, pal.goldBright); railG.addColorStop(0.5, pal.marbleLight); railG.addColorStop(1, pal.marbleShadow);

      const spans = [[-220, 62], [148, 382], [468, 662], [758, 1162], [1258, 1452], [1538, 1772], [1858, 2140]];
      for (const [sx1, sx2] of spans) {
        if (this.mode === 'indra_sinhasan' && sx1 === 758) continue; // Open space for Throne Dais!
        ctx.fillStyle = railG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.fillRect(sx1, railY, sx2 - sx1, 12); ctx.strokeRect(sx1, railY, sx2 - sx1, 12);
        ctx.fillRect(sx1, plinthY - 18, sx2 - sx1, 18); ctx.strokeRect(sx1, plinthY - 18, sx2 - sx1, 18);
        // Sculpted Balusters Cleanly Contained Inside Each Span!
        for (let bx = sx1 + 24; bx <= sx2 - 20; bx += 42) {
          ctx.fillStyle = pal.marbleLight; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.25;
          ctx.beginPath(); ctx.moveTo(bx - 5.5, railY + 12); ctx.quadraticCurveTo(bx - 11, railY + 34, bx - 5.5, plinthY - 18);
          ctx.lineTo(bx + 5.5, plinthY - 18); ctx.quadraticCurveTo(bx + 11, railY + 34, bx + 5.5, railY + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }

      // 4. All 6 Carved Pillars Resting Solidly on the Raised Gallery Plinth!
      for (let i = 0; i < pillarXs.length; i++) {
        this._drawCarvedVedicPillar(ctx, pillarXs[i], roofY + 8, plinthY, (i === 2 || i === 3) ? 62 : 54, pal);
      }

      // 5. Monumental Stepped Vedic Mandapa Roofline & Central Shikhara Crown Peak!
      this._drawMonumentalMandapaRoof(ctx, roofY, pal);

      // 6. Sculpted Ornate Golden Agni-Stambh Lotus Braziers (Flanking Center Arch!)
      const brG = ctx.createLinearGradient(0, 690, 0, plinthY);
      brG.addColorStop(0, pal.goldBright); brG.addColorStop(0.5, pal.goldMid); brG.addColorStop(1, pal.goldDark);
      for (const bx of [568, 1352]) {
        ctx.fillStyle = brG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.roundRect(bx - 36, plinthY - 22, 72, 22, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(bx - 16, plinthY - 22); ctx.quadraticCurveTo(bx - 22, plinthY - 78, bx - 12, plinthY - 126);
        ctx.lineTo(bx + 12, plinthY - 126); ctx.quadraticCurveTo(bx + 22, plinthY - 78, bx + 16, plinthY - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Ornate Sculpted Lotus Fire Bowl
        ctx.beginPath(); ctx.moveTo(bx - 48, plinthY - 154); ctx.bezierCurveTo(bx - 32, plinthY - 114, bx + 32, plinthY - 114, bx + 48, plinthY - 154); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, bx, plinthY - 134, 6.0, 6.0, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
      }

      // 7. Mode 2 Hero Landmark: Towering Carved Golden Indra-Sinhasan Throne!
      if (this.mode === 'indra_sinhasan') {
        this._drawIndraGoldenSinhasan(ctx, W * 0.5, plinthY + 2, pal);
      }
    }

    _drawLayer4LivePalaceDetails(ctx, pal, t) {
      if (pal.isShraap) {
        // FIXED: Soft Painterly Swirling Karmic Storm-Mist Ribbons (NO Thin Wireframe Ovals!)
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 4; i++) {
          const rx = 280 + i * 110, ry = 85 + i * 32;
          const ang = Math.sin(t * 0.45 + i * 1.2) * 0.14;
          const grad = ctx.createRadialGradient(W * 0.5, 480, rx * 0.65, W * 0.5, 480, rx * 1.12);
          grad.addColorStop(0, 'rgba(255, 92, 54, 0)');
          grad.addColorStop(0.5, `rgba(255, 110, 62, ${0.14 * this.fxIntensity})`);
          grad.addColorStop(1, 'rgba(185, 24, 68, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.ellipse(W * 0.5, 480 + Math.sin(t + i) * 14, rx * 1.35, ry, ang, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
        return;
      }

      // 1. Braided Golden Chains, Embossed Swarglok Bells & Lush Leafy Marigold Toran Garlands!
      if (this.showDrapesAndBells) {
        for (let i = 0; i < 5; i++) {
          const bx = [265, 568, 960, 1352, 1655][i];
          const topY = i === 2 ? 128 : 144;
          const sw = Math.sin(t * 2.1 + i * 1.3) * (0.05 + this.windStrength * 0.045);

          ctx.save(); ctx.translate(bx, topY); ctx.rotate(sw);
          // Braided Golden Temple Chain Links (NO Plain White Line!)
          ctx.fillStyle = pal.goldMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.0;
          for (let cy = 4; cy < 68; cy += 9) {
            ctx.beginPath(); ctx.ellipse(0, cy, 3.0, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // Carved Embossed Golden Temple Bell!
          const bg = ctx.createLinearGradient(-18, 70, 18, 114);
          bg.addColorStop(0, pal.goldDark); bg.addColorStop(0.45, pal.goldBright); bg.addColorStop(1, pal.goldDark);
          ctx.fillStyle = bg; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.55;
          ctx.beginPath(); ctx.moveTo(-7, 70); ctx.bezierCurveTo(-12, 88, -20, 102, -24, 112);
          ctx.quadraticCurveTo(0, 120, 24, 112); ctx.bezierCurveTo(20, 102, 12, 88, 7, 70); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(-16, 102); ctx.quadraticCurveTo(0, 108, 16, 102); ctx.stroke();
          ctx.fillStyle = pal.goldBright; ctx.beginPath(); ctx.arc(0, 117, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }

        // Lush Overlapping Mango-Leaf & Marigold-Jasmine Toran Garlands!
        for (const [x1, x2] of [[105, 425], [425, 710], [1210, 1495], [1495, 1815]]) {
          const sag = 52 + Math.sin(t * 2.2 + x1 * 0.01) * (4 + this.windStrength * 3.5);
          const steps = 19;
          // Fresh Emerald Mango Leaves Backing Garland!
          ctx.fillStyle = pal.isStorm ? '#16382E' : '#1E6B3A'; ctx.strokeStyle = '#0B2B17'; ctx.lineWidth = 0.9;
          for (let k = 1; k < steps; k += 2) {
            const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = 196 + Math.sin(u * Math.PI) * sag;
            ctx.beginPath(); ctx.ellipse(fx - 5, fy + 8, 4.5, 11, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.ellipse(fx + 5, fy + 8, 4.5, 11, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          // Dense Overlapping Marigold & Jasmine Blossoms!
          for (let k = 1; k < steps; k++) {
            const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = 196 + Math.sin(u * Math.PI) * sag;
            const isCenter = k === Math.floor(steps / 2);
            const r = isCenter ? 10.5 : (k % 3 === 0 ? 7.2 : 8.4);
            ctx.fillStyle = isCenter ? '#E01B32' : (k % 3 === 0 ? '#FFFDF2' : (k % 2 === 0 ? '#FF8210' : '#FFD43B'));
            ctx.strokeStyle = '#6E2E04'; ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.arc(fx, fy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#FFF5B8'; ctx.beginPath(); ctx.arc(fx, fy, r * 0.32, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // 2. Live Flickering Agni-Stambh Flames
      for (let i = 0; i < 2; i++) {
        this._drawFlickeringSacredFlame(ctx, i === 0 ? 568 : 1352, 702, 1.38, t + i * 1.9);
      }

      // 3. Electric Crackling Vajra Arcs Around Shaking Indra-Sinhasan!
      if (this.mode === 'indra_sinhasan') {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const tick = Math.floor(t * 14);
        ctx.strokeStyle = 'rgba(175, 244, 255, 0.85)'; ctx.lineWidth = 2.6;
        for (let a = 0; a < 3; a++) {
          const sx = W * 0.5 + (MathUtils.hash(tick * 5 + a) - 0.5) * 280;
          const sy = 440 + MathUtils.hash(tick * 9 + a) * 190;
          ctx.beginPath(); ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (MathUtils.hash(tick * 3 + a) - 0.5) * 55, sy + 28);
          ctx.lineTo(sx + (MathUtils.hash(tick * 7 + a) - 0.5) * 65, sy + 56); ctx.stroke();
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): POLISHED VEINED MARBLE FLOOR, REFLECTIONS & LAMPS
    // ------------------------------------------------------------------------
    _bakeLayer5GroundStage(ctx, pal) {
      if (pal.isShraap) {
        // Unified Smooth-Contour Floating Storm Cloud Ledge at groundY = 820 (ZERO Dark Rings!)
        this._drawPainterlyCloudMass(ctx, W * 0.5 - 390, 895, 720, 145, 311, pal, 0.92, 1.0);
        this._drawPainterlyCloudMass(ctx, W * 0.5 + 390, 895, 720, 145, 329, pal, 0.92, 1.0);
        this._drawPainterlyCloudMass(ctx, W * 0.5, 875, 920, 165, 347, pal, 0.98, 1.25);
        return;
      }

      const deckTop = 848;

      // 1. Polished Marble Swarglok Terrace Floor + Subtle Natural Marble Veining!
      const flG = ctx.createLinearGradient(0, deckTop, 0, H + OY);
      flG.addColorStop(0.00, pal.floorDark);
      flG.addColorStop(0.14, pal.floorMid);
      flG.addColorStop(0.55, pal.floorLight);
      flG.addColorStop(1.00, pal.floorDark);
      ctx.fillStyle = flG;
      ctx.fillRect(-OX, deckTop, BW, BH - deckTop + OY);

      // Golden Raised Gallery Terrace Lip Trim
      const trimG = ctx.createLinearGradient(0, deckTop - 4, 0, deckTop + 14);
      trimG.addColorStop(0, pal.goldBright); trimG.addColorStop(0.5, pal.goldMid); trimG.addColorStop(1, pal.goldDark);
      ctx.fillStyle = trimG; ctx.fillRect(-OX, deckTop, BW, 10);

      ctx.save();
      ctx.beginPath(); ctx.rect(-OX, deckTop + 10, BW, BH - deckTop + OY); ctx.clip();

      // Subtle Natural Hand-Painted Marble Veins Across Floor!
      ctx.strokeStyle = 'rgba(130, 88, 72, 0.12)'; ctx.lineWidth = 1.6;
      for (let v = 0; v < 22; v++) {
        const vx = -200 + MathUtils.hash(v * 19 + 2) * 2320;
        const vy = deckTop + 16 + MathUtils.hash(v * 23 + 5) * 260;
        ctx.beginPath(); ctx.moveTo(vx, vy);
        ctx.bezierCurveTo(vx + 70, vy + 14, vx + 130, vy - 12, vx + 220, vy + 18); ctx.stroke();
      }

      // Soft Polished Marble Specular Reflections of the Back Palace Pillars!
      ctx.fillStyle = 'rgba(255, 246, 224, 0.14)';
      for (const px of [105, 425, 710, 1210, 1495, 1815]) {
        ctx.fillRect(px - 26, deckTop + 10, 52, 195);
      }

      // Refined Perspective Marble Tile Grid
      ctx.strokeStyle = 'rgba(92, 54, 42, 0.20)'; ctx.lineWidth = 1.5;
      const vpX = W * 0.5;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath(); ctx.moveTo(vpX + i * 74, deckTop + 10); ctx.lineTo(vpX + i * 220, H + OY); ctx.stroke();
      }
      for (const y of [872, 896, 926, 962, 1008, 1064, 1135]) {
        ctx.beginPath(); ctx.moveTo(-OX, y); ctx.lineTo(W + OX, y); ctx.stroke();
      }

      // GIANT CENTERPIECE CARVED GOLDEN 16-PETAL LOTUS FLOOR MANDALA (Exact groundY = 936!)
      ctx.save(); ctx.translate(W * 0.5, 938); ctx.scale(1.0, 0.23);
      const mG = ctx.createRadialGradient(0, 0, 40, 0, 0, 420);
      mG.addColorStop(0, 'rgba(255, 240, 175, 0.62)'); mG.addColorStop(0.65, 'rgba(242, 188, 61, 0.34)'); mG.addColorStop(1, 'rgba(133, 77, 8, 0)');
      ctx.fillStyle = mG; ctx.beginPath(); ctx.arc(0, 0, 420, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.goldMid; ctx.lineWidth = 8.0; ctx.beginPath(); ctx.arc(0, 0, 368, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, 340, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 208, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 16; i++) {
        ctx.save(); ctx.rotate((i / 16) * Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 232, 140, 0.44)' : 'rgba(218, 148, 42, 0.28)';
        ctx.strokeStyle = pal.goldDark; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(0, -118); ctx.quadraticCurveTo(46, -240, 0, -336); ctx.quadraticCurveTo(-46, -240, 0, -118); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();

      // 2. Twin Ornate Multi-Tier Brass Dipastambh Oil Lamp Stands WITH Grounded Shadows & Marble Reflections!
      if (this.showDipastambhLamps) {
        this._drawDipastambhWithGroundReflection(ctx, 275, 926, pal);
        this._drawDipastambhWithGroundReflection(ctx, 1645, 926, pal);
      }

      // 3. Fallen Pink & Golden Lotus Petals on Marble Tiles
      for (let i = 0; i < 36; i++) {
        const px = 90 + MathUtils.hash(i * 17 + 4) * 1740;
        const py = 868 + MathUtils.hash(i * 23 + 9) * 188;
        ctx.save(); ctx.translate(px, py); ctx.rotate(MathUtils.hash(i * 7) * Math.PI);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 224, 120, 0.80)' : 'rgba(255, 138, 175, 0.78)';
        ctx.beginPath(); ctx.ellipse(0, 0, 8, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    _drawDipastambhWithGroundReflection(ctx, cx, botY, pal) {
      // Soft Inverted Golden Reflection on Polished Marble Floor!
      ctx.save();
      ctx.globalAlpha = 0.22;
      const refG = ctx.createLinearGradient(cx, botY, cx, botY + 125);
      refG.addColorStop(0, pal.goldMid); refG.addColorStop(1, 'rgba(242, 188, 61, 0)');
      ctx.fillStyle = refG;
      ctx.beginPath(); ctx.moveTo(cx - 28, botY + 4); ctx.lineTo(cx + 28, botY + 4); ctx.lineTo(cx + 12, botY + 125); ctx.lineTo(cx - 12, botY + 125); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Crisp Grounded Contact Shadow Under Lamp Base!
      const shG = ctx.createRadialGradient(cx, botY + 2, 10, cx, botY + 2, 72);
      shG.addColorStop(0, 'rgba(28, 12, 10, 0.55)'); shG.addColorStop(0.65, 'rgba(28, 12, 10, 0.20)'); shG.addColorStop(1, 'rgba(28, 12, 10, 0)');
      ctx.fillStyle = shG; ctx.beginPath(); ctx.ellipse(cx, botY + 3, 72, 16, 0, 0, Math.PI * 2); ctx.fill();

      // Ornate Sculpted Brass Lamp Tower
      const g = ctx.createLinearGradient(cx - 28, botY - 260, cx + 28, botY);
      g.addColorStop(0, pal.goldDark); g.addColorStop(0.42, pal.goldBright); g.addColorStop(0.8, pal.goldMid); g.addColorStop(1, pal.goldDark);
      ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(cx, botY, 44, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 26, botY - 4); ctx.lineTo(cx - 9, botY - 240); ctx.lineTo(cx + 9, botY - 240); ctx.lineTo(cx + 26, botY - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const tier of [{ y: botY - 115, w: 54 }, { y: botY - 178, w: 42 }, { y: botY - 234, w: 30 }]) {
        ctx.beginPath(); ctx.moveTo(cx - tier.w, tier.y); ctx.quadraticCurveTo(cx, tier.y + 18, cx + tier.w, tier.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx - 7, botY - 242); ctx.quadraticCurveTo(cx, botY - 274, cx, botY - 278); ctx.quadraticCurveTo(cx, botY - 274, cx + 7, botY - 242); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    _drawLayer5LiveGroundDetails(ctx, pal, t) {
      if (pal.isShraap || !this.showDipastambhLamps) return;
      for (const cx of [275, 1645]) {
        const botY = 926;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const pool = ctx.createRadialGradient(cx, botY, 10, cx, botY, 185);
        pool.addColorStop(0, `rgba(255, 204, 92, ${0.34 * this.fxIntensity})`); pool.addColorStop(1, 'rgba(255, 150, 30, 0)');
        ctx.fillStyle = pool; ctx.beginPath(); ctx.ellipse(cx, botY, 185, 42, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        for (const [idx, pt] of [
          [cx - 48, botY - 116], [cx + 48, botY - 116], [cx - 38, botY - 179], [cx + 38, botY - 179],
          [cx - 26, botY - 235], [cx + 26, botY - 235], [cx, botY - 278]
        ].entries()) {
          this._drawFlickeringSacredFlame(ctx, pt[0], pt[1], 0.58, t + idx * 0.9 + cx * 0.01);
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: DRIFTING SWARGLOK BACK-MIST
    // ------------------------------------------------------------------------
    _drawLayer6BackMist(ctx, pal, t) {
      ctx.save();
      const mistY = pal.isShraap ? 790 : 842;
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 420 + t * (18 + i * 3) * Math.max(0.4, this.windStrength)) % (BW + 300)) - OX - 150;
        const my = mistY + Math.sin(t * 0.9 + i) * 14;
        const mg = ctx.createRadialGradient(mx, my, 20, mx, my, 320);
        mg.addColorStop(0, `rgba(${pal.mistRgba}, ${0.34 * this.fxIntensity})`);
        mg.addColorStop(1, `rgba(${pal.mistRgba}, 0)`);
        ctx.fillStyle = mg; ctx.beginPath(); ctx.ellipse(mx, my, 340, 72, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — OPTION B!): CARVED FOREGROUND TEMPLE COLUMNS!
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundColumns(ctx, pal) {
      if (pal.isShraap) return;

      // OPTION B: True Sculpted Carved Fluted Dark-Gold Foreground Corner Temple Columns!
      // Positioned cleanly at extreme frame edges (-24 & 1944) with Capitals, Brackets & Pedestals!
      for (const sx of [-1, 1]) {
        const cx = sx < 0 ? -22 : W + 22;
        const hw = 64;

        // 1. Deep Foreground Cylindrical Bronze-Gold Fluted Column Shaft
        const shG = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
        if (sx < 0) {
          shG.addColorStop(0.0, pal.foreDark); shG.addColorStop(0.55, pal.foreMid); shG.addColorStop(0.88, pal.foreGold); shG.addColorStop(1.0, pal.goldBright);
        } else {
          shG.addColorStop(0.0, pal.goldBright); shG.addColorStop(0.12, pal.foreGold); shG.addColorStop(0.45, pal.foreMid); shG.addColorStop(1.0, pal.foreDark);
        }
        ctx.fillStyle = shG; ctx.strokeStyle = '#14080C'; ctx.lineWidth = 2.6;
        ctx.fillRect(cx - hw, 108, hw * 2, 868);
        ctx.strokeRect(cx - hw, 108, hw * 2, 868);

        // Deep Carved Architectural Column Flutes
        ctx.strokeStyle = 'rgba(15, 6, 10, 0.45)'; ctx.lineWidth = 2.4;
        for (const f of [-0.62, -0.30, 0.02, 0.34, 0.64]) {
          ctx.beginPath(); ctx.moveTo(cx + hw * f, 114); ctx.lineTo(cx + hw * f, 970); ctx.stroke();
        }

        // 2. Sculpted Foreground Mid-Shaft Ornate Gold-Jewel Collar (y = 510)
        ctx.fillStyle = shG; ctx.strokeStyle = '#14080C'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.18, 490, hw * 2.36, 40, 6); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(cx - hw * 1.1, 500); ctx.lineTo(cx + hw * 1.1, 500); ctx.moveTo(cx - hw * 1.1, 520); ctx.lineTo(cx + hw * 1.1, 520); ctx.stroke();
        this._drawJewel(ctx, cx - sx * 28, 510, 8.5, 8.5, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);

        // 3. Massive Stepped Carved Foreground Pedestal Anchored Solidly Below Bottom Frame!
        ctx.fillStyle = shG; ctx.strokeStyle = '#14080C'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.38, 966, hw * 2.76, 42, 5); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.65, 1008, hw * 3.30, 260, 5); ctx.fill(); ctx.stroke();
        // Carved Upward Lotus Petals Hugging Foreground Pedestal
        ctx.fillStyle = pal.foreGold;
        for (const ox of [-40, 0, 40]) {
          ctx.beginPath(); ctx.moveTo(cx + ox - 18, 966); ctx.quadraticCurveTo(cx + ox, 922, cx + ox + 18, 966); ctx.closePath(); ctx.fill(); ctx.stroke();
        }

        // 4. Ornate Bell-Shaped Carved Foreground Lotus Capital + Sweeping Corner Toran Bracket!
        ctx.fillStyle = shG; ctx.strokeStyle = '#14080C'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - hw, 114);
        ctx.bezierCurveTo(cx - hw * 1.45, 92, cx - hw * 1.85, 58, cx - hw * 2.0, 26);
        ctx.lineTo(cx + hw * 2.0, 26);
        ctx.bezierCurveTo(cx + hw * 1.85, 58, cx + hw * 1.45, 92, cx + hw, 114);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Top Architrave Block & Sweeping Carved Corner Bracket Extending Inward!
        ctx.fillRect(cx - hw * 2.6, -180, hw * 5.2, 210);
        ctx.strokeRect(cx - hw * 2.6, -180, hw * 5.2, 210);

        const inDir = -sx; // +1 for left pillar (points right), -1 for right pillar (points left)
        ctx.beginPath();
        ctx.moveTo(cx + inDir * hw, 106);
        ctx.quadraticCurveTo(cx + inDir * (hw + 95), 96, cx + inDir * (hw + 175), 26);
        ctx.lineTo(cx + inDir * hw, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, cx + inDir * 44, 68, 9.5, 11, pal.gemMain, pal.gemLight, pal.gemDark);
      }
    }

    _drawLayer7LiveForeground(ctx, pal, t) {
      if (pal.isShraap) {
        // Unified Smooth-Contour Dark Foreground Storm Clouds Framing All 4 Corners!
        this._drawPainterlyCloudMass(ctx, -40,  1040, 760, 195, 401, pal, 0.96, 1.0);
        this._drawPainterlyCloudMass(ctx, W + 40, 1040, 760, 195, 419, pal, 0.96, 1.0);
        this._drawPainterlyCloudMass(ctx, -80,  85,   680, 145, 437, pal, 0.88, 0.9);
        this._drawPainterlyCloudMass(ctx, W + 80, 85,   680, 145, 455, pal, 0.88, 0.9);
        return;
      }

      if (this.showParijatBranches) {
        this._drawSwayingParijatBranch(ctx, -20, 48, 1, pal, t);
        this._drawSwayingParijatBranch(ctx, W + 20, 48, -1, pal, t + 1.6);
      }

      // Soft Unified Foreground Cloud Puffs Framing Bottom Corners
      this._drawPainterlyCloudMass(ctx, 40,    1120, 560, 120, 501, pal, 0.78, 0.8);
      this._drawPainterlyCloudMass(ctx, W - 40, 1120, 560, 120, 519, pal, 0.78, 0.8);
    }

    _drawSwayingParijatBranch(ctx, rootX, rootY, dir, pal, t) {
      ctx.save();
      ctx.translate(rootX, rootY); ctx.scale(dir, 1);
      ctx.rotate(Math.sin(t * 1.85 + dir) * (0.038 + this.windStrength * 0.03));

      ctx.strokeStyle = '#291512'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-20, -20); ctx.bezierCurveTo(95, 28, 195, 42, 315, 118); ctx.stroke();
      ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(115, 34); ctx.quadraticCurveTo(185, 112, 238, 178); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(190, 56); ctx.quadraticCurveTo(265, 36, 342, 58); ctx.stroke();

      for (const [i, pt] of [[95, 32], [155, 62], [212, 122], [238, 175], [248, 72], [308, 112], [336, 58]].entries()) {
        const [lx, ly] = pt;
        ctx.fillStyle = pal.isStorm ? '#162E30' : '#1E543B'; ctx.strokeStyle = '#0D2419'; ctx.lineWidth = 1.2;
        for (const a of [-0.7, 0.1, 0.9]) {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + Math.sin(t * 2.6 + i) * 0.08);
          ctx.beginPath(); ctx.ellipse(16, 0, 20, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        ctx.save(); ctx.translate(lx + 4, ly + 4);
        ctx.fillStyle = '#FFFDF5';
        for (let p = 0; p < 5; p++) {
          const pa = (p / 5) * Math.PI * 2;
          ctx.beginPath(); ctx.ellipse(Math.cos(pa) * 7, Math.sin(pa) * 7, 5.2, 3.2, pa, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#FF6424'; ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): SOFT ATMOSPHERIC GLOW, PETALS, SPARKS & VIGNETTE!
    //          (ZERO Hard-Edged Vertical Translucent Bars!)
    // ------------------------------------------------------------------------
    _drawLayer8FrontAtmosphereAndVFX(ctx, pal, t) {
      const fx = this.fxIntensity;

      // 1. Soft Expansive Painterly Atmospheric Light Wash OVER Scene (Zero Straight Bar Edges!)
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const wash = ctx.createRadialGradient(W * 0.5, 220, 60, W * 0.5, 360, 1080);
      wash.addColorStop(0.00, `rgba(${pal.godRayRgba}, ${0.13 * fx})`);
      wash.addColorStop(0.55, `rgba(${pal.godRayRgba}, ${0.05 * fx})`);
      wash.addColorStop(1.00, `rgba(${pal.godRayRgba}, 0)`);
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // 2. Deterministic Floating Divine Sparks & Cascading Parijat / Lotus Petals!
      if (this.showPetalsAndSparks) {
        const wind = Math.max(0.35, this.windStrength);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 36; i++) {
          const s = i + 11;
          const life = (t * (0.18 + MathUtils.hash(s * 3) * 0.25) + MathUtils.hash(s * 7)) % 1.0;
          const sx = MathUtils.hash(s * 13) * W + Math.sin(t * 1.8 + i) * 38;
          const sy = H + 40 - life * (H + 80);
          const a = Math.sin(life * Math.PI) * 0.85 * fx;
          const r = 1.6 + MathUtils.hash(s * 17) * 3.0;
          ctx.fillStyle = pal.isShraap
            ? `rgba(255, 110, 64, ${a})`
            : (pal.isStorm ? `rgba(165, 240, 255, ${a})` : `rgba(255, 242, 175, ${a})`);
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        if (!pal.isShraap) {
          const cols = ['#FF9BB8', '#FFFDF2', '#FFE07A', '#FFB5C8'];
          for (let i = 0; i < 24; i++) {
            const s = i + 41;
            const life = (t * (0.14 + MathUtils.hash(s * 5) * 0.16) + MathUtils.hash(s * 11)) % 1.0;
            const px = ((MathUtils.hash(s * 7) * (W + 300) + life * 240 * wind) % (W + 200)) - 100 + Math.sin(t * 2.2 + i) * 32;
            const py = -40 + life * (H + 80);
            const a = Math.sin(life * Math.PI) * 0.85 * fx;
            ctx.save(); ctx.translate(px, py); ctx.rotate(t * (1.5 + (i % 3) * 0.6) + i); ctx.globalAlpha = a;
            ctx.fillStyle = cols[i % cols.length];
            ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        }
      }

      // 3. Subtle Storm Lightning Flash Pulse
      if (pal.isStorm) {
        const fCyc = (t * 0.52) % 1.0;
        if (fCyc < 0.08) {
          const fl = Math.sin((fCyc / 0.08) * Math.PI) * 0.14 * fx;
          ctx.fillStyle = pal.isShraap ? `rgba(255, 110, 75, ${fl})` : `rgba(195, 240, 255, ${fl})`;
          ctx.fillRect(0, 0, W, H);
        }
      }

      // 4. Theatrical Cinema Vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, 0.48)`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    // ------------------------------------------------------------------------
    // SHARED FLAME & FACETED JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawFlickeringSacredFlame(ctx, x, y, sc, t) {
      const f = 1 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.05;
      const sway = Math.sin(t * 11) * 3 * this.windStrength;
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(0, -18, 2, 0, -18, 56 * f);
      glow.addColorStop(0, `rgba(255, 232, 130, ${0.72 * this.fxIntensity})`);
      glow.addColorStop(0.5, `rgba(255, 132, 28, ${0.32 * this.fxIntensity})`);
      glow.addColorStop(1, 'rgba(255, 80, 0, 0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -18, 56 * f, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#FF7A18';
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-11, -18, sway, -38 * f); ctx.quadraticCurveTo(11, -18, 9, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFF7B8';
      ctx.beginPath(); ctx.moveTo(-4.5, -1); ctx.quadraticCurveTo(-5.5, -12, sway * 0.5, -24 * f); ctx.quadraticCurveTo(5.5, -12, 4.5, -1); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.48, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetSwarglok = SetSwarglok;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Swarglok = SetSwarglok;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetSwarglok;
  }
})(typeof window !== 'undefined' ? window : globalThis);