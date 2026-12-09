/**
 * ============================================================================
 * SET 8 (v1.0 STUDIO-GRADE): set_van.js — KISHKINDHA & FRUIT VAN (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 2 & 7 Exact Script Fidelity:
 *   - Part 2: "तुम्हारा तेज और तुम्हारा बल वानरराज सुग्रीव से कम नहीं है...
 *              तुम तो शक्ति और पराक्रम में स्वयं प्रभु श्रीराम और लक्ष्मण के
 *              समतुल्य हो!" (Kishkindha / Rishyamukha Forest Backdrop)
 *   - Part 7: "वाल्मीकि रामायण बताती है कि एक प्रातः माता अंजना वन में फल
 *              लाने के लिए गईं।" (Morning Mountain Fruit Forest)
 *
 * Architecture & Visual Discipline:
 *   - 8-Layer Split-Depth Multiplane Pipeline (drawBack L1–L6 / drawFront L7–L8)
 *   - 2640x1480 Overscan Static Layer Baking (OX=360, OY=200) -> Locked 60fps
 *   - 100% Deterministic MathUtils.hash() (ZERO Math.random)
 *   - GPU-Safe Native-Radius Elliptical Radial Glows (ZERO Dome Cutoffs / Hard Rays)
 *   - Multi-Lobe Organic Layered Tree Canopies & Grounded Trunks (ZERO Olive Balls)
 *   - Natural Winding Crystal Brook with Horizontal Sun/Sunset Glints & Butterflies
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
  // 2. TWO ENCHANTED FOREST CINEMA PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    morning_fruit_van: {
      groundY: 938,
      horizonY: 565,
      charLighting: 'golden_glory',
      isDusk: false,
      skyStops: ['#16447A', '#3479B0', '#84BAD0', '#E8CE88', '#FFF7CB'],
      celestialX: 1065, celestialY: 295, celestialR: 78,
      sunCore: '#FFFFFF', sunEdge: '#FFE084', glowRgba: '255, 232, 148',
      starAlpha: 0.14,
      cirrusCol: 'rgba(255, 246, 214, 0.30)',
      cloudRim: '#FFFDF0', cloudRimRgb: '255, 253, 240', cloudTop: '#FFECB8', cloudMid: '#B5C7C4', cloudDeep: '#6B8899',
      farMtnLit: '#94B3B0', farMtnMid: '#587E8C', farMtnDark: '#34546B',
      hillForestLit: '#548058', hillForestDark: '#244A3B', valleyMistRgba: '238, 246, 214',
      trunkLit: '#7D583E', trunkMid: '#4F3526', trunkDark: '#261812', trunkRim: '#FFE08E',
      leafLit: '#70A844', leafMid: '#316634', leafDark: '#163820', leafDeep: '#0B1F13',
      mango1: '#FFB824', mango2: '#FF7D1A', pome1: '#E62C28', fruitSpec: '#FFF6C4',
      vineDark: '#18331E', vineMid: '#2E5C2E', vineLit: '#6E9E44',
      earthLit: '#CCA46E', earthMid: '#966E46', earthDark: '#593D28', earthDeep: '#2C1C14',
      mossLit: '#5D9444', mossMid: '#305E2E', mossDark: '#17361C',
      streamSky: '#B8E4F2', streamMid: '#4C8FA6', streamDeep: '#1E4659', streamGlintRgb: '255, 246, 198',
      cascadeCol: 'rgba(235, 250, 255, 0.78)',
      grassDark: '#16381D', grassMid: '#2D632E', grassLit: '#75A848',
      flower1: '#FFFBE0', flower2: '#FFC838', flower3: '#FF7048',
      dappleRgba: '255, 238, 162', mistRgba: '248, 244, 205',
      sparkRgba: '255, 244, 175', birdCol: 'rgba(42, 62, 54, 0.72)',
      vignetteRgba: '18, 28, 16'
    },

    kishkindha_dusk: {
      groundY: 938,
      horizonY: 565,
      charLighting: 'ocean_sunset',
      isDusk: true,
      skyStops: ['#111030', '#4A1F4A', '#A83B40', '#EB7C34', '#FFD374'],
      celestialX: 1015, celestialY: 445, celestialR: 84,
      sunCore: '#FFFBE0', sunEdge: '#FF9A38', glowRgba: '255, 186, 92',
      starAlpha: 0.44,
      cirrusCol: 'rgba(255, 196, 134, 0.24)',
      cloudRim: '#FFE6A8', cloudRimRgb: '255, 230, 168', cloudTop: '#F09458', cloudMid: '#8C3B54', cloudDeep: '#361836',
      farMtnLit: '#C46C52', farMtnMid: '#6E364C', farMtnDark: '#331A36',
      hillForestLit: '#4E3B3E', hillForestDark: '#1E1A2B', valleyMistRgba: '255, 192, 136',
      trunkLit: '#784634', trunkMid: '#422422', trunkDark: '#1C0E12', trunkRim: '#FFAE5C',
      leafLit: '#6E7A38', leafMid: '#2B4229', leafDark: '#13241B', leafDeep: '#081210',
      mango1: '#F59B24', mango2: '#DE5B18', pome1: '#CC1E24', fruitSpec: '#FFE8A8',
      vineDark: '#121F16', vineMid: '#243D24', vineLit: '#667A38',
      earthLit: '#9E6B4B', earthMid: '#694032', earthDark: '#38201E', earthDeep: '#1A0D10',
      mossLit: '#4C6634', mossMid: '#243D24', mossDark: '#112116',
      streamSky: '#E68A52', streamMid: '#5E384E', streamDeep: '#1A1429', streamGlintRgb: '255, 214, 132',
      cascadeCol: 'rgba(255, 224, 182, 0.72)',
      grassDark: '#132418', grassMid: '#264224', grassLit: '#6B7D38',
      flower1: '#FFF0C2', flower2: '#FFA832', flower3: '#E04238',
      dappleRgba: '255, 192, 108', mistRgba: '255, 194, 138',
      sparkRgba: '255, 218, 128', birdCol: 'rgba(48, 18, 26, 0.76)',
      vignetteRgba: '22, 9, 16'
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetVan (v1.0 Studio-Grade Cinema Edition)
  // --------------------------------------------------------------------------
  class SetVan {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'morning_fruit_van';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.75;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showRipeFruits = options.showRipeFruits !== undefined ? options.showRipeFruits : true;
      this.showForestStream = options.showForestStream !== undefined ? options.showForestStream : true;
      this.showDappledLight = options.showDappledLight !== undefined ? options.showDappledLight : true;
      this.showTrailFloraAndProps = options.showTrailFloraAndProps !== undefined ? options.showTrailFloraAndProps : true;
      this.showForeFruitTrees = options.showForeFruitTrees !== undefined ? options.showForeFruitTrees : true;
      this.showButterfliesAndMotes = options.showButterfliesAndMotes !== undefined ? options.showButterfliesAndMotes : true;

      this.layers = {
        l1: true, l2: true, l3: true, l4: true,
        l5: true, l6: true, l7: true, l8: true
      };

      this.time = 0;
      this._cacheKey = null;
      this._farCanvas = null;
      this._midCanvas = null;
      this._groundCanvas = null;
      this._foreCanvas = null;
    }

    static get STUDIO_META() {
      return {
        label: '🌳 Kishkindha Van',
        groundY: 938,
        modes: [
          { id: 'morning_fruit_van', label: '🌅 Morning Fruit Van', groundY: 938, charLighting: 'golden_glory' },
          { id: 'kishkindha_dusk',   label: '🌇 Kishkindha Dusk',   groundY: 938, charLighting: 'ocean_sunset' }
        ],
        toggles: [
          { key: 'showRipeFruits',         label: 'Show Ripe Mangoes & Pomegranates' },
          { key: 'showForestStream',       label: 'Show Sparkling Brook & Cascade' },
          { key: 'showDappledLight',       label: 'Show Dappled Canopy Sun-Washes' },
          { key: 'showTrailFloraAndProps', label: 'Show Wildflowers, Ferns & Basket' },
          { key: 'showForeFruitTrees',     label: 'Show Fore Tree Trunks & Boughs' },
          { key: 'showButterfliesAndMotes',label: 'Show Butterflies, Fireflies & Leaves' }
        ],
        layerNames: [
          'L1 Morning/Dusk Sky', 'L2 Clouds & Sun-Wash', 'L3 Rishyamukha Hills',
          'L4 Ancient Fruit Grove', 'L5 Trail & Brook', 'L6 Glade Mist',
          'L7 Fore Fruit Trees', 'L8 Wildlife & Glow'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.morning_fruit_van).groundY;
    }

    invalidateCache() {
      this._cacheKey = null;
    }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime;
      else this.time += dt;
    }

    _applyParallax(ctx, cam, factor) {
      const z = (cam && cam.zoom) || 1.0;
      const px = (cam && cam.panX) || 0;
      const py = (cam && cam.panY) || 0;
      const sx = (cam && cam.shakeX) || 0;
      const sy = (cam && cam.shakeY) || 0;

      ctx.translate(W * 0.5 + sx, H * 0.5 + sy);
      ctx.scale(z, z);
      ctx.translate(-W * 0.5 - px * factor, -H * 0.5 - py * factor);
    }

    // GPU-Safe Native-Radius Elliptical Radial Glow (ZERO Dome Cutoffs!)
    _drawEllipticalGlow(ctx, cx, cy, rx, ry, stops) {
      if (rx <= 2 || ry <= 2) return;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1.0, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      for (const [off, col] of stops) g.addColorStop(off, col);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _ensureStaticCache() {
      const key = `${this.mode}|${this.showRipeFruits}|${this.showForestStream}|${this.showTrailFloraAndProps}|${this.showForeFruitTrees}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._foreCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.morning_fruit_van;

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
      this._bakeLayer3RishyamukhaAndHills(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4AncientFruitGrove(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5ForestTrailAndBrook(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._foreCanvas);
      this._bakeLayer7ForegroundTrunksAndRocks(fore.ctx, pal);
      this._foreCanvas = fore.canvas;

      this._cacheKey = key;
    }

    // ------------------------------------------------------------------------
    // MASTER SPLIT RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx, cam = {}) {
      this.drawBack(ctx, cam);
      this.drawFront(ctx, cam);
    }

    drawBack(ctx, cam = {}) {
      this._ensureStaticCache();
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.morning_fruit_van;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1ForestSkyDome(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2VelvetyCloudsAndSunWash(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.25);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveHillMist(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.54);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveVinesAndCascade(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveBrookAndWildflowers(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.84);
        this._drawLayer6GladeMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.morning_fruit_van;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCanvas) ctx.drawImage(this._foreCanvas, -OX, -OY);
        this._drawLayer7LiveFruitBoughsAndFerns(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontWildlifeLeavesAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: GOLDEN MORNING / KISHKINDHA SUNSET SKY DOME & SUN
    // ------------------------------------------------------------------------
    _drawLayer1ForestSkyDome(ctx, pal, t) {
      const hY = pal.horizonY + 120;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.28, pal.skyStops[1]);
      sky.addColorStop(0.56, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      for (let i = 0; i < 56; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 7) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 3) * 380;
        const r = 0.75 + MathUtils.hash(i * 7 + 5) * 1.4;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.1) + i * 2.5) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 410, 0, 1);
        ctx.fillStyle = `rgba(255, 246, 224, ${tw * fade * pal.starAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.2) * 0.028;

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 10.6 * pulse, rad * 6.0 * pulse, [
        [0.00, `rgba(${pal.glowRgba}, ${0.72 * this.fxIntensity})`],
        [0.26, `rgba(${pal.glowRgba}, ${0.34 * this.fxIntensity})`],
        [0.62, `rgba(${pal.glowRgba}, ${0.12 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      ctx.save();
      const sg = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad * 1.05);
      sg.addColorStop(0.00, pal.sunCore);
      sg.addColorStop(0.68, pal.sunEdge);
      sg.addColorStop(0.94, `rgba(${pal.glowRgba}, 0.85)`);
      sg.addColorStop(1.00, `rgba(${pal.glowRgba}, 0)`);
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(cx, cy, rad * 1.05, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 2: SMOOTH VELVETY CLOUDS & ULTRA-SOFT DAPPLED CANOPY SUN-WASHES!
    // ------------------------------------------------------------------------
    _drawVelvetyForestCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;

      const bumps = 6 + Math.floor(MathUtils.hash(seed * 3) * 3);
      const hw = width * 0.5;
      const pts = [];
      for (let i = 0; i <= bumps; i++) {
        const u = i / bumps;
        const x = -hw + u * width;
        const env = Math.pow(Math.sin(u * Math.PI), 0.72);
        const asym = 0.56 + 0.70 * MathUtils.hash(seed * 19 + i * 11);
        pts.push({ x, y: -env * height * asym });
      }

      const traceCloud = () => {
        ctx.beginPath();
        ctx.moveTo(-hw, 8);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (14 + MathUtils.hash(seed * 29 + i * 7) * 28) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift, p1.x, p1.y);
        }
        const b1 = 16 + MathUtils.hash(seed * 41) * 14;
        const b2 = 24 + MathUtils.hash(seed * 43) * 16;
        const b3 = 16 + MathUtils.hash(seed * 47) * 12;
        ctx.quadraticCurveTo(hw * 0.70, b1, hw * 0.34, b1 * 0.52);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.56);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 8);
        ctx.closePath();
      };

      ctx.save(); ctx.globalAlpha = alpha * 0.22;
      this._drawEllipticalGlow(ctx, 0, -height * 0.35, hw * 0.94, height * 0.72, [
        [0.00, `rgba(${pal.cloudRimRgb}, 0.38)`],
        [1.00, `rgba(${pal.cloudRimRgb}, 0)`]
      ]);
      ctx.restore();

      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.15, 0, 28);
      if (pal.isDusk) {
        bg.addColorStop(0.00, pal.cloudDeep); bg.addColorStop(0.42, pal.cloudMid);
        bg.addColorStop(0.78, pal.cloudTop); bg.addColorStop(1.00, pal.cloudRim);
      } else {
        bg.addColorStop(0.00, pal.cloudRim); bg.addColorStop(0.36, pal.cloudTop);
        bg.addColorStop(0.76, pal.cloudMid); bg.addColorStop(1.00, pal.cloudDeep);
      }
      ctx.fillStyle = bg; ctx.fill();

      ctx.save(); traceCloud(); ctx.clip();
      const shelfG = ctx.createLinearGradient(0, -height * 0.36, 0, 30);
      shelfG.addColorStop(0.0, 'rgba(255, 240, 190, 0)');
      shelfG.addColorStop(0.65, pal.cloudTop);
      shelfG.addColorStop(1.0, pal.cloudRim);
      ctx.globalAlpha = 0.44;
      ctx.fillStyle = shelfG;
      ctx.fillRect(-hw - 10, -height * 0.38, width + 20, height * 0.42 + 40);
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2VelvetyCloudsAndSunWash(ctx, pal, t) {
      const spd = 6 + this.windStrength * 8;

      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 340 + t * spd * 0.25) % (BW + 440)) - OX - 220;
        const cy = 38 + (i % 4) * 44;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      const clouds = [
        { x: 240,  y: 225, w: 600, h: 98, sp: 0.44, a: 0.78, s: 13 },
        { x: 880,  y: 165, w: 640, h: 92, sp: 0.34, a: 0.66, s: 29 },
        { x: 1620, y: 215, w: 620, h: 96, sp: 0.52, a: 0.78, s: 47 },
        { x: 520,  y: 422, w: 660, h: 86, sp: 0.68, a: 0.72, s: 61 },
        { x: 1580, y: 416, w: 640, h: 84, sp: 0.62, a: 0.72, s: 79 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 840;
        const dx = ((C.x + t * spd * C.sp + 420) % wrapW) - 420 - OX * 0.45;
        this._drawVelvetyForestCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      // Ultra-Soft Feathered Dappled Canopy Sun-Washes (ZERO Hard Bars / ZERO Pinch Cones!)
      if (this.showDappledLight) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const washes = [
          { x: 640,  y: 420, rx: 145, ry: 520, ang: -0.26, ph: 0.0 },
          { x: 980,  y: 410, rx: 190, ry: 560, ang: -0.14, ph: 1.5 },
          { x: 1320, y: 430, rx: 150, ry: 520, ang: -0.04, ph: 2.9 }
        ];
        for (const S of washes) {
          const pulse = (0.68 + 0.32 * Math.sin(t * 0.8 + S.ph)) * this.fxIntensity;
          ctx.save();
          ctx.translate(S.x + Math.sin(t * 0.3 + S.ph) * 20, S.y);
          ctx.rotate(S.ang);
          this._drawEllipticalGlow(ctx, 0, 0, S.rx, S.ry, [
            [0.00, `rgba(${pal.dappleRgba}, ${0.18 * pulse})`],
            [0.50, `rgba(${pal.dappleRgba}, ${0.07 * pulse})`],
            [1.00, `rgba(${pal.dappleRgba}, 0)`]
          ]);
          ctx.restore();
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): RISHYAMUKHA MOUNTAIN RIDGES & FOREST HILLS!
    // ------------------------------------------------------------------------
    _drawContinuousRange(ctx, baseY, amp, litCol, midCol, darkCol, seed, serratedTrees = false) {
      const pts = [];
      const step = serratedTrees ? 20 : 38;
      for (let x = -OX; x <= W + OX; x += step) {
        const n1 = Math.sin(x * 0.0028 + seed) * amp;
        const n2 = Math.sin(x * 0.0074 - seed * 1.5) * (amp * 0.45);
        const n3 = Math.cos(x * 0.016 + seed * 2.8) * (amp * 0.18);
        const treeTip = serratedTrees ? ((Math.floor((x + OX) / step) % 2 === 0 ? -1 : 1) * (4 + MathUtils.hash(x * 0.09 + seed) * 8)) : 0;
        pts.push({ x, y: baseY - Math.abs(n1 + n2) * 0.82 - n3 + treeTip });
      }

      const traceRange = () => {
        ctx.beginPath(); ctx.moveTo(-OX, H + OY);
        ctx.lineTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1], cur = pts[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + cur.x) * 0.5, (prev.y + cur.y) * 0.5);
        }
        ctx.lineTo(W + OX, H + OY); ctx.closePath();
      };

      traceRange();
      const g = ctx.createLinearGradient(0, baseY - amp * 1.4, 0, baseY + 260);
      g.addColorStop(0.0, midCol); g.addColorStop(0.55, darkCol); g.addColorStop(1.0, darkCol);
      ctx.fillStyle = g; ctx.fill();

      if (!serratedTrees) {
        ctx.save(); traceRange(); ctx.clip();
        for (let i = 2; i < pts.length - 2; i++) {
          const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
          if (p1.y < p0.y && p1.y <= p2.y) {
            const fG = ctx.createLinearGradient(p1.x, p1.y, p1.x + 175, p1.y + 230);
            fG.addColorStop(0.0, litCol); fG.addColorStop(0.55, midCol); fG.addColorStop(1.0, 'rgba(0,0,0,0)');
            ctx.fillStyle = fG; ctx.globalAlpha = 0.54;
            ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p1.x + 145, p1.y + 92);
            ctx.lineTo(p1.x + 210, p1.y + 290); ctx.lineTo(p1.x - 16, p1.y + 280); ctx.closePath(); ctx.fill();
          }
        }
        ctx.restore();
      }
    }

    _bakeLayer3RishyamukhaAndHills(ctx, pal) {
      const hY = pal.horizonY;

      // 1. Far Misty Rishyamukha Craggy Mountain Peaks Peeking Through Forest Clearing!
      this._drawContinuousRange(ctx, hY + 26, 138, pal.farMtnLit, pal.farMtnMid, pal.farMtnDark, 2.2, false);

      // Soft Aerial Morning / Sunset Valley Haze
      const m1 = ctx.createLinearGradient(0, hY - 30, 0, hY + 135);
      m1.addColorStop(0.0, `rgba(${pal.valleyMistRgba}, 0)`);
      m1.addColorStop(0.5, `rgba(${pal.valleyMistRgba}, 0.42)`);
      m1.addColorStop(1.0, `rgba(${pal.valleyMistRgba}, 0)`);
      ctx.fillStyle = m1; ctx.fillRect(-OX, hY - 30, BW, 165);

      // 2. Rolling Mid-Far Kishkindha Woodland Hills with Dense Serrated Forest Treelines!
      this._drawContinuousRange(ctx, hY + 112, 74, pal.hillForestLit, pal.hillForestLit, pal.hillForestDark, 5.1, true);
      this._drawContinuousRange(ctx, hY + 178, 48, pal.leafMid, pal.hillForestDark, pal.leafDeep, 8.4, true);
    }

    _drawLayer3LiveHillMist(ctx, pal, t) {
      const spd = 5 + this.windStrength * 6;
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * spd * (0.45 + (i % 3) * 0.14)) % (BW + 540)) - OX - 270;
        const my = pal.horizonY + 148 + (i % 3) * 28 + Math.sin(t * 0.6 + i) * 8;
        this._drawEllipticalGlow(ctx, mx, my, 380 + (i % 2) * 90, 58, [
          [0.00, `rgba(${pal.valleyMistRgba}, ${0.32 * this.fxIntensity})`],
          [0.52, `rgba(${pal.valleyMistRgba}, ${0.12 * this.fxIntensity})`],
          [1.00, `rgba(${pal.valleyMistRgba}, 0)`]
        ]);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): ANCIENT MANGO & POMEGRANATE FRUIT GROVE + BROOK!
    // ------------------------------------------------------------------------
    _drawPainterlyCanopyMass(ctx, cx, cy, rx, ry, seed, pal, litDir = 1, withFruits = false) {
      ctx.save(); ctx.translate(cx, cy);
      const lobes = 9;
      const pts = [];
      for (let i = 0; i < lobes; i++) {
        const a = (i / lobes) * Math.PI * 2;
        const j = 0.76 + MathUtils.hash(seed * 13 + i * 7) * 0.36;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }
      const trace = () => {
        ctx.beginPath();
        const last = pts[lobes - 1];
        ctx.moveTo((last.x + pts[0].x) * 0.5, (last.y + pts[0].y) * 0.5);
        for (let i = 0; i < lobes; i++) {
          const nxt = pts[(i + 1) % lobes];
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + nxt.x) * 0.5, (pts[i].y + nxt.y) * 0.5);
        }
        ctx.closePath();
      };

      trace();
      const g = ctx.createLinearGradient(-rx * litDir * 0.6, -ry, rx * litDir * 0.5, ry);
      g.addColorStop(0.0, pal.leafLit); g.addColorStop(0.48, pal.leafMid); g.addColorStop(1.0, pal.leafDark);
      ctx.fillStyle = g; ctx.fill();

      ctx.save(); trace(); ctx.clip();
      ctx.fillStyle = pal.leafLit; ctx.globalAlpha = 0.46;
      for (let k = 0; k < 5; k++) {
        const bx = -rx * litDir * 0.25 + (MathUtils.hash(seed + k * 7) - 0.5) * rx * 0.85;
        const by = -ry * 0.30 + (MathUtils.hash(seed + k * 11) - 0.5) * ry * 0.62;
        ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.28, ry * 0.24, 0.22, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal.leafDeep; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.ellipse(rx * litDir * 0.14, ry * 0.46, rx * 0.92, ry * 0.50, 0, 0, Math.PI * 2); ctx.fill();

      // Sunlit Clusters of Ripe Golden Mangoes & Scarlet Pomegranates Nestled Naturally in Canopy!
      if (withFruits) {
        ctx.globalAlpha = 0.94;
        const fCount = 7;
        for (let f = 0; f < fCount; f++) {
          const fx = (MathUtils.hash(seed * 5 + f * 17) - 0.5) * rx * 1.18;
          const fy = -ry * 0.12 + MathUtils.hash(seed * 11 + f * 13) * ry * 0.75;
          const isMango = (f + seed) % 3 !== 0;
          ctx.fillStyle = isMango ? (f % 2 === 0 ? pal.mango1 : pal.mango2) : pal.pome1;
          ctx.strokeStyle = '#3D1408'; ctx.lineWidth = 1.0;
          ctx.beginPath();
          if (isMango) ctx.ellipse(fx, fy, 6.2, 8.8, 0.22, 0, Math.PI * 2);
          else ctx.arc(fx, fy, 6.8, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = pal.fruitSpec;
          ctx.beginPath(); ctx.arc(fx - 2.0, fy - 2.4, 2.0, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
      ctx.restore();
    }

    _drawAncientForestFruitTree(ctx, baseX, baseY, height, trunkW, leanDir, seed, pal) {
      ctx.save();
      ctx.translate(baseX, baseY);

      // 1. Gnarled Textured Trunk With Spreading Buttress Roots & Sweeping Main Limbs!
      const topX = leanDir * 42, topY = -height;
      const trG = ctx.createLinearGradient(-trunkW, topY, trunkW, 0);
      if (leanDir > 0) {
        trG.addColorStop(0.0, pal.trunkDark); trG.addColorStop(0.55, pal.trunkMid); trG.addColorStop(1.0, pal.trunkLit);
      } else {
        trG.addColorStop(0.0, pal.trunkLit); trG.addColorStop(0.45, pal.trunkMid); trG.addColorStop(1.0, pal.trunkDark);
      }
      ctx.fillStyle = trG; ctx.strokeStyle = pal.trunkDark; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-trunkW * 1.45, 8);
      ctx.bezierCurveTo(-trunkW * 0.85, -height * 0.18, -trunkW * 0.58, -height * 0.62, topX - trunkW * 0.42, topY);
      ctx.lineTo(topX + trunkW * 0.42, topY);
      ctx.bezierCurveTo(trunkW * 0.58, -height * 0.62, trunkW * 0.85, -height * 0.18, trunkW * 1.45, 8);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Reaching Upper Boughs
      ctx.strokeStyle = pal.trunkMid; ctx.lineWidth = trunkW * 0.36; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(topX, topY + 25); ctx.quadraticCurveTo(topX + leanDir * 125, topY - 48, topX + leanDir * 220, topY - 82);
      ctx.moveTo(topX, topY + 28); ctx.quadraticCurveTo(topX - leanDir * 95, topY - 52, topX - leanDir * 175, topY - 76);
      ctx.stroke();

      // Textured Vertical Bark Grooves & Luminous Sunlit Rim Light Facing Clearing!
      ctx.strokeStyle = 'rgba(18, 9, 6, 0.46)'; ctx.lineWidth = 2.4;
      for (const f of [-0.35, 0.05, 0.38]) {
        ctx.beginPath(); ctx.moveTo(trunkW * f * 1.4, -4);
        ctx.quadraticCurveTo(trunkW * f, -height * 0.5, topX + trunkW * f * 0.5, topY + 12); ctx.stroke();
      }
      ctx.strokeStyle = pal.trunkRim; ctx.globalAlpha = 0.52; ctx.lineWidth = 2.8;
      const rx = leanDir > 0 ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(rx * trunkW * 1.38, 0);
      ctx.bezierCurveTo(rx * trunkW * 0.82, -height * 0.18, rx * trunkW * 0.56, -height * 0.62, topX + rx * trunkW * 0.40, topY + 4);
      ctx.stroke(); ctx.globalAlpha = 1;

      // 2. Lush Multi-Tiered Organic Painterly Fruit Canopy (5 Overlapping Masses!)
      const litDir = -leanDir;
      const masses = [
        [topX - 135, topY - 62, 165, 92, seed + 11],
        [topX + 145, topY - 58, 172, 95, seed + 23],
        [topX,       topY - 122, 198, 112, seed + 37],
        [topX + leanDir * 95, topY - 18, 152, 78, seed + 51],
        [topX - leanDir * 85, topY - 14, 145, 76, seed + 67]
      ];
      for (const M of masses) {
        this._drawPainterlyCanopyMass(ctx, M[0], M[1], M[2], M[3], M[4], pal, litDir, this.showRipeFruits);
      }
      ctx.restore();
    }

    _bakeLayer4AncientFruitGrove(ctx, pal) {
      // 1. Undulating Mossy Mid-Forest Floor Banks Flanking Central Glade Opening!
      const bankG = ctx.createLinearGradient(0, 740, 0, 910);
      bankG.addColorStop(0.0, pal.mossMid); bankG.addColorStop(0.55, pal.mossDark); bankG.addColorStop(1.0, pal.earthDeep);
      ctx.fillStyle = bankG;
      ctx.beginPath(); ctx.moveTo(-OX, 920);
      for (let x = -OX; x <= W + OX; x += 52) {
        const dip = Math.exp(-Math.pow((x - 960) / 380, 2)) * 42;
        const y = 788 + Math.sin(x * 0.005 + 1.1) * 18 + dip;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + OX, 920); ctx.closePath(); ctx.fill();

      // 2. Gentle Rocky Mountain Brook Cascade Tumbling Down Right-Center Clearing Bank!
      if (this.showForestStream) {
        const cx = 1195;
        // Mossy flanking waterfall boulders
        ctx.fillStyle = pal.earthDark;
        ctx.beginPath(); ctx.ellipse(cx - 58, 818, 54, 28, -0.1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 62, 822, 58, 30, 0.1, 0, Math.PI * 2); ctx.fill();
        // Flowing mountain brook cascade veil
        const wfG = ctx.createLinearGradient(cx, 756, cx, 855);
        wfG.addColorStop(0.0, pal.cascadeCol);
        wfG.addColorStop(0.6, `rgba(${pal.streamGlintRgb}, 0.45)`);
        wfG.addColorStop(1.0, `rgba(${pal.streamGlintRgb}, 0)`);
        ctx.fillStyle = wfG;
        ctx.beginPath();
        ctx.moveTo(cx - 22, 758); ctx.quadraticCurveTo(cx + 8, 804, cx + 38, 855);
        ctx.lineTo(cx - 34, 855); ctx.quadraticCurveTo(cx - 26, 804, cx - 22, 758);
        ctx.closePath(); ctx.fill();
      }

      // 3. Depth-Staggered Ancient Mango & Pomegranate Trees Framing Wide Open Central Glade!
      // Back grove silhouettes (soft atmospheric depth)
      ctx.save(); ctx.globalAlpha = 0.72;
      this._drawAncientForestFruitTree(ctx, 545,  812, 395, 34,  1, 13, pal);
      this._drawAncientForestFruitTree(ctx, 1385, 816, 405, 36, -1, 29, pal);
      ctx.restore();

      // Hero flanking ancient Mango & Pomegranate fruit trees!
      this._drawAncientForestFruitTree(ctx, 215,  838, 520, 56,  1, 47, pal);
      this._drawAncientForestFruitTree(ctx, -45,  848, 555, 62,  1, 61, pal);
      this._drawAncientForestFruitTree(ctx, 1695, 836, 525, 58, -1, 79, pal);
      this._drawAncientForestFruitTree(ctx, 1965, 848, 560, 64, -1, 93, pal);

      // 4. Lush Midground Forest Understory Ferns & Berry Bushes Framing Tree Roots
      const bushes = [
        [360, 834, 82, 42, 11], [590, 826, 74, 36, 23],
        [1335, 828, 76, 38, 37], [1545, 836, 86, 44, 51]
      ];
      for (const B of bushes) {
        this._drawPainterlyCanopyMass(ctx, B[0], B[1], B[2], B[3], B[4], pal, B[0] < 960 ? 1 : -1, this.showRipeFruits);
      }

      // Subtle Ancient Weathered Mossy Forest Shrine Stone Tucked Near Left Tree Root!
      if (this.showTrailFloraAndProps) {
        const sx = 468, sy = 834;
        ctx.fillStyle = pal.earthDark; ctx.strokeStyle = pal.trunkDark; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(sx - 26, sy); ctx.bezierCurveTo(sx - 24, sy - 42, sx - 8, sy - 58, sx, sy - 64);
        ctx.bezierCurveTo(sx + 8, sy - 58, sx + 24, sy - 42, sx + 26, sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Vermilion Sindoor Sacred Tilak Stripes on Weathered Forest Shila
        ctx.strokeStyle = '#E64624'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(sx - 10, sy - 38); ctx.lineTo(sx + 10, sy - 38);
        ctx.moveTo(sx - 8, sy - 31); ctx.lineTo(sx + 8, sy - 31); ctx.stroke();
      }
    }

    _drawSwayingForestVine(ctx, rx, ry, len, pal, t, seed) {
      const wind = Math.max(0.28, this.windStrength);
      const sw = Math.sin(t * (1.7 + wind * 0.5) + seed) * (9 + wind * 13);
      ctx.save();
      ctx.strokeStyle = pal.vineDark; ctx.lineWidth = 3.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + sw * 0.5, ry + len * 0.52, rx + sw, ry + len); ctx.stroke();
      const leaves = Math.floor(len / 28);
      for (let i = 1; i <= leaves; i++) {
        const u = i / leaves, mu = 1 - u;
        const lx = mu * mu * rx + 2 * mu * u * (rx + sw * 0.5) + u * u * (rx + sw);
        const ly = mu * mu * ry + 2 * mu * u * (ry + len * 0.52) + u * u * (ry + len);
        const side = i % 2 === 0 ? 1 : -1;
        ctx.fillStyle = i % 3 === 0 ? pal.vineLit : pal.vineMid;
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(side * 0.65 + sw * 0.01);
        ctx.beginPath(); ctx.ellipse(side * 8, 0, 9.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawLayer4LiveVinesAndCascade(ctx, pal, t) {
      // 1. Gently Swaying Forest Canopy Lianas / Hanging Vines
      const vines = [
        [365, 295, 195, 1.1], [485, 345, 155, 2.4], [1435, 338, 165, 3.7], [1565, 290, 205, 5.0]
      ];
      for (const V of vines) this._drawSwayingForestVine(ctx, V[0], V[1], V[2], pal, t, V[3]);

      // 2. Live Glistening Brook Cascade Streaks & Spray Mist Puff!
      if (this.showForestStream) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (let d = 0; d < 6; d++) {
          const p = (t * 0.65 + d / 6) % 1.0;
          const dy = MathUtils.lerp(762, 848, p);
          const dx = 1195 + Math.sin(p * 5 + d) * 6;
          ctx.fillStyle = `rgba(${pal.streamGlintRgb}, ${(1 - p * 0.35) * 0.65 * this.fxIntensity})`;
          ctx.beginPath(); ctx.ellipse(dx, dy, 2.4 + p * 2.5, 9 + p * 6, 0, 0, Math.PI * 2); ctx.fill();
        }
        const puff = 1 + Math.sin(t * 2.4) * 0.12;
        this._drawEllipticalGlow(ctx, 1195, 848, 56 * puff, 22 * puff, [
          [0.0, `rgba(${pal.streamGlintRgb}, ${0.42 * this.fxIntensity})`],
          [1.0, `rgba(${pal.streamGlintRgb}, 0)`]
        ]);
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): SUN-DAPPLED FOREST TRAIL (groundY = 938),
    //                         SPARKLING MOUNTAIN BROOK & HARVEST BASKET!
    // ------------------------------------------------------------------------
    _drawMossyForestBoulder(ctx, cx, cy, rx, ry, seed, pal) {
      ctx.save(); ctx.translate(cx, cy);
      const pts = [];
      const steps = 10;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps, a = Math.PI + u * Math.PI;
        const j = 0.84 + MathUtils.hash(seed * 13 + i * 7) * 0.28;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }
      const trace = () => {
        ctx.beginPath(); ctx.moveTo(-rx * 1.04, ry * 0.16);
        for (let i = 0; i < steps; i++) {
          const xc = (pts[i].x + pts[i + 1].x) * 0.5, yc = (pts[i].y + pts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
        }
        ctx.lineTo(rx * 1.04, ry * 0.16);
        ctx.quadraticCurveTo(0, ry * 0.32, -rx * 1.04, ry * 0.16); ctx.closePath();
      };

      ctx.fillStyle = 'rgba(10, 12, 8, 0.44)';
      ctx.beginPath(); ctx.ellipse(0, ry * 0.22, rx * 1.08, ry * 0.22, 0, 0, Math.PI * 2); ctx.fill();

      trace();
      const g = ctx.createLinearGradient(-rx, -ry, rx, ry * 0.3);
      g.addColorStop(0.0, pal.earthDark); g.addColorStop(0.5, pal.earthMid); g.addColorStop(1.0, pal.earthDeep);
      ctx.fillStyle = g; ctx.fill();

      ctx.save(); trace(); ctx.clip();
      ctx.fillStyle = pal.mossLit; ctx.globalAlpha = 0.62;
      ctx.beginPath(); ctx.ellipse(-rx * 0.12, -ry * 0.72, rx * 0.58, ry * 0.26, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.trunkRim; ctx.globalAlpha = 0.48; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 2; i <= 8; i++) {
        if (i === 2) ctx.moveTo(pts[i].x, pts[i].y + 1.5); else ctx.lineTo(pts[i].x, pts[i].y + 1.5);
      }
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawMorningHarvestBasket(ctx, cx, cy, pal) {
      // Mata Anjana's Woven Bamboo Fruit Harvest Basket Nestled Beside Trailside Boulder!
      ctx.save(); ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(14, 10, 6, 0.48)';
      ctx.beginPath(); ctx.ellipse(0, 6, 60, 13, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.leafMid; ctx.strokeStyle = pal.leafDeep; ctx.lineWidth = 1.2;
      for (const ang of [-0.85, -0.4, 0.4, 0.85]) {
        ctx.save(); ctx.translate(0, -34); ctx.rotate(ang);
        ctx.beginPath(); ctx.ellipse(0, -16, 10, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      const bG = ctx.createLinearGradient(-56, -36, 56, 6);
      bG.addColorStop(0.0, '#5E3818'); bG.addColorStop(0.45, '#C48E48'); bG.addColorStop(1.0, '#4F2C12');
      ctx.fillStyle = bG; ctx.strokeStyle = '#2B1608'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-56, -34); ctx.bezierCurveTo(-50, -4, -34, 6, 0, 6);
      ctx.bezierCurveTo(34, 6, 50, -4, 56, -34); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(54, 26, 8, 0.48)'; ctx.lineWidth = 1.3;
      for (let bx = -42; bx <= 42; bx += 14) {
        ctx.beginPath(); ctx.moveTo(bx, -32); ctx.lineTo(bx + 3, 4); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-48, -16); ctx.quadraticCurveTo(0, -10, 48, -16); ctx.stroke();

      const fruits = [
        [-28, -40, 13, pal.pome1], [0, -46, 14, pal.mango1], [28, -40, 13, pal.pome1],
        [-14, -36, 12, pal.mango2], [16, -36, 12, pal.mango1]
      ];
      for (const F of fruits) {
        ctx.fillStyle = F[3]; ctx.strokeStyle = '#4A1808'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(F[0], F[1], F[2], 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.fruitSpec; ctx.beginPath(); ctx.arc(F[0] - 3.5, F[1] - 3.5, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _bakeLayer5ForestTrailAndBrook(ctx, pal) {
      // 1. Lush Velvet Moss & Woodland Floor Meadow Ground Plane!
      const grG = ctx.createLinearGradient(0, 845, 0, H + OY);
      grG.addColorStop(0.00, pal.mossLit);
      grG.addColorStop(0.22, pal.mossMid);
      grG.addColorStop(0.68, pal.mossDark);
      grG.addColorStop(1.00, pal.leafDeep);
      ctx.fillStyle = grG;
      ctx.beginPath();
      ctx.moveTo(-OX, 868);
      ctx.bezierCurveTo(280, 838, 720, 852, 980, 848);
      ctx.bezierCurveTo(1320, 844, 1680, 838, W + OX, 866);
      ctx.lineTo(W + OX, H + OY); ctx.lineTo(-OX, H + OY);
      ctx.closePath(); ctx.fill();

      // 2. Winding Sun-Dappled Earthen Forest Footpath Across Hero Stage (groundY = 938!)
      const pathG = ctx.createLinearGradient(0, 862, 0, 1120);
      pathG.addColorStop(0.00, pal.earthMid);
      pathG.addColorStop(0.35, pal.earthLit);
      pathG.addColorStop(0.80, pal.earthMid);
      pathG.addColorStop(1.00, pal.earthDark);
      ctx.fillStyle = pathG;
      ctx.beginPath();
      ctx.moveTo(760, 850);
      ctx.bezierCurveTo(640, 875, 420, 886, 180, 916);
      ctx.lineTo(-OX, 965); ctx.lineTo(-OX, 1140);
      ctx.bezierCurveTo(260, 1085, 680, 1055, 1080, 1055);
      ctx.bezierCurveTo(1260, 1055, 1340, 995, 1280, 935);
      ctx.bezierCurveTo(1220, 885, 1120, 866, 1060, 850);
      ctx.closePath(); ctx.fill();

      // Soft Sun-Dappled Canopy Light Pools Glowing Organically Across Forest Trail!
      if (this.showDappledLight) {
        for (const D of [[760, 922, 235, 44], [1010, 945, 290, 54], [540, 962, 185, 36], [910, 1018, 240, 42]]) {
          this._drawEllipticalGlow(ctx, D[0], D[1], D[2], D[3], [
            [0.00, `rgba(${pal.dappleRgba}, ${pal.isDusk ? 0.24 : 0.34})`],
            [0.62, `rgba(${pal.dappleRgba}, 0.10)`],
            [1.00, `rgba(${pal.dappleRgba}, 0)`]
          ]);
        }
      }

      // 3. CRYSTAL SPARKLING MOUNTAIN FOREST BROOK WINDING ALONG RIGHT STAGE!
      if (this.showForestStream) {
        const traceBrook = () => {
          ctx.beginPath();
          ctx.moveTo(1165, 848);
          ctx.bezierCurveTo(1245, 878, 1295, 925, 1405, 976);
          ctx.bezierCurveTo(1525, 1030, 1690, 1085, 1860, 1190);
          ctx.lineTo(W + OX, 1190); ctx.lineTo(W + OX, 995);
          ctx.bezierCurveTo(1745, 948, 1595, 916, 1470, 886);
          ctx.bezierCurveTo(1365, 862, 1280, 852, 1235, 848);
          ctx.closePath();
        };

        // Soft Wet Dark Riverbank Margin Around Brook
        ctx.save(); ctx.translate(-8, 6);
        traceBrook();
        ctx.fillStyle = pal.earthDeep; ctx.globalAlpha = 0.45; ctx.fill();
        ctx.restore();

        // Sky-Reflecting Crystal Brook Water Gradient
        traceBrook();
        const stG = ctx.createLinearGradient(1200, 848, 1680, 1140);
        stG.addColorStop(0.00, pal.streamSky);
        stG.addColorStop(0.38, pal.streamMid);
        stG.addColorStop(0.85, pal.streamDeep);
        stG.addColorStop(1.00, pal.streamDeep);
        ctx.fillStyle = stG; ctx.fill();

        // Smooth Mossy Stepping Stones & Submerged River Pebbles Nestled Along Brook Bank!
        this._drawMossyForestBoulder(ctx, 1348, 932, 46, 18, 11, pal);
        this._drawMossyForestBoulder(ctx, 1485, 962, 54, 22, 27, pal);
        this._drawMossyForestBoulder(ctx, 1272, 892, 36, 14, 41, pal);
        this._drawMossyForestBoulder(ctx, 1635, 996, 62, 26, 59, pal);
      }

      // 4. Mossy Trailside Boulders + Mata Anjana's Morning Fruit Harvest Basket (Mode 1!)
      this._drawMossyForestBoulder(ctx, 255,  908, 122, 48, 17, pal);
      this._drawMossyForestBoulder(ctx, 1715, 912, 128, 52, 31, pal);

      if (this.showTrailFloraAndProps) {
        if (!pal.isDusk) {
          this._drawMorningHarvestBasket(ctx, 425, 932, pal);
        } else {
          // Kishkindha Dusk Trailside Mossy Landmark Boulder Cluster
          this._drawMossyForestBoulder(ctx, 415, 922, 74, 34, 71, pal);
        }

        // Scattered Fallen Forest Leaves & Wildflower Petals Along Trail
        for (let i = 0; i < 36; i++) {
          const px = 120 + MathUtils.hash(i * 19 + 5) * 1680;
          const py = 868 + MathUtils.hash(i * 23 + 9) * 188;
          ctx.save(); ctx.translate(px, py); ctx.rotate(MathUtils.hash(i * 7) * Math.PI);
          ctx.fillStyle = i % 3 === 0 ? pal.flower2 : (i % 3 === 1 ? pal.leafLit : pal.flower1);
          ctx.globalAlpha = 0.72;
          ctx.beginPath(); ctx.ellipse(0, 0, 7.2, 3.0, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
    }

    _drawLayer5LiveBrookAndWildflowers(ctx, pal, t) {
      const wind = Math.max(0.30, this.windStrength);

      // 1. Live Horizontal Sparkles & Ripples Glinting Along the Crystal Forest Brook!
      if (this.showForestStream) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const glints = [
          [1235, 874, 32], [1315, 902, 42], [1425, 936, 52],
          [1545, 978, 62], [1685, 1026, 68], [1390, 962, 38], [1515, 1012, 46]
        ];
        glints.forEach((G, idx) => {
          const sh = 0.38 + 0.62 * Math.pow(Math.sin(t * (2.2 + (idx % 3) * 0.45) + idx * 1.9) * 0.5 + 0.5, 2);
          ctx.fillStyle = `rgba(${pal.streamGlintRgb}, ${sh * 0.54 * this.fxIntensity})`;
          ctx.beginPath();
          ctx.ellipse(G[0] + Math.sin(t * 1.7 + idx) * 7, G[1], G[2], 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // 2. Live Swaying Forest Grass Clumps, Lush Ferns & Blooming Mountain Wildflowers!
      if (this.showTrailFloraAndProps) {
        const tufts = [
          { x: 215, y: 928, c: 10, sc: 1.08 }, { x: 525, y: 902, c: 9, sc: 0.94 },
          { x: 675, y: 882, c: 8, sc: 0.86 },  { x: 1125, y: 884, c: 8, sc: 0.88 },
          { x: 1290, y: 942, c: 9, sc: 0.96 }, { x: 1595, y: 916, c: 10, sc: 1.02 },
          { x: 465, y: 1018, c: 9, sc: 1.04 }, { x: 1240, y: 1022, c: 9, sc: 1.02 }
        ];
        for (let ti = 0; ti < tufts.length; ti++) {
          const T = tufts[ti];
          for (let b = 0; b < T.c; b++) {
            const seed = ti * 31 + b * 7;
            const bx = T.x + (b - T.c * 0.5) * 10 * T.sc;
            const bh = (28 + MathUtils.hash(seed) * 34) * T.sc;
            const lean = (6 + wind * 14) + Math.sin(t * (2.5 + wind * 0.8) + seed * 0.4) * (5 + wind * 7);
            const tx = bx + lean, ty = T.y - bh * 0.92;
            ctx.fillStyle = b % 3 === 0 ? pal.grassLit : (b % 2 === 0 ? pal.grassMid : pal.grassDark);
            ctx.beginPath();
            ctx.moveTo(bx - 2.6, T.y);
            ctx.quadraticCurveTo(bx + lean * 0.4, T.y - bh * 0.55, tx, ty);
            ctx.quadraticCurveTo(bx + lean * 0.4 + 4.2, T.y - bh * 0.52, bx + 2.8, T.y);
            ctx.closePath(); ctx.fill();

            // Delicate Forest Wildflowers Nodding on Select Stems
            if (b % 3 === 1) {
              ctx.save(); ctx.translate(tx, ty);
              const fCol = (ti + b) % 3 === 0 ? pal.flower1 : ((ti + b) % 3 === 1 ? pal.flower2 : pal.flower3);
              ctx.fillStyle = fCol;
              for (let p = 0; p < 5; p++) {
                const a = (p / 5) * Math.PI * 2;
                ctx.beginPath(); ctx.ellipse(Math.cos(a) * 3.8, Math.sin(a) * 3.8, 3.0, 2.0, a, 0, Math.PI * 2); ctx.fill();
              }
              ctx.fillStyle = '#FFE478'; ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: SUNLIT FOREST GLADE MIST BEHIND STAGE CHARACTERS
    // ------------------------------------------------------------------------
    _drawLayer6GladeMist(ctx, pal, t) {
      const wind = Math.max(0.32, this.windStrength);
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * (14 + i * 3) * wind) % (BW + 420)) - OX - 210;
        const my = 816 + Math.sin(t * 0.85 + i * 1.4) * 14;
        this._drawEllipticalGlow(ctx, mx, my, 400, 74, [
          [0.00, `rgba(${pal.mistRgba}, ${0.26 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.10 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): GROUNDED FOREGROUND FRUIT-TREE TRUNKS,
    //                                 OVERHANGING MANGO BOUGHS & FERNS!
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundTrunksAndRocks(ctx, pal) {
      if (!this.showForeFruitTrees) return;

      // Grounded Gnarled Foreground Ancient Tree Trunks Tucked Cleanly at Extreme Frame Edges!
      for (const side of [-1, 1]) {
        const cx = side < 0 ? -48 : W + 48;
        const inDir = -side;
        ctx.save();
        const trG = ctx.createLinearGradient(cx - 85, 0, cx + 85, 0);
        if (side < 0) {
          trG.addColorStop(0.0, pal.trunkDark); trG.addColorStop(0.65, pal.trunkMid); trG.addColorStop(1.0, pal.trunkLit);
        } else {
          trG.addColorStop(0.0, pal.trunkLit); trG.addColorStop(0.35, pal.trunkMid); trG.addColorStop(1.0, pal.trunkDark);
        }
        ctx.fillStyle = trG; ctx.strokeStyle = '#0D0808'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - inDir * 135, 1280);
        ctx.lineTo(cx - inDir * 135, -180);
        ctx.lineTo(cx + inDir * 64, -180);
        ctx.bezierCurveTo(cx + inDir * 52, 240, cx + inDir * 44, 620, cx + inDir * 96, 1020);
        ctx.lineTo(cx + inDir * 165, 1280);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Warm Sunlit Rim Highlight Hugging Inner Trunk Edge Facing Clearing!
        ctx.strokeStyle = pal.trunkRim; ctx.globalAlpha = 0.50; ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx + inDir * 62, -160);
        ctx.bezierCurveTo(cx + inDir * 50, 240, cx + inDir * 42, 620, cx + inDir * 94, 1015);
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawForegroundMangoBough(ctx, rootX, rootY, dir, pal, t, seed) {
      const wind = Math.max(0.32, this.windStrength);
      ctx.save();
      ctx.translate(rootX, rootY); ctx.scale(dir, 1);
      ctx.rotate(Math.sin(t * 1.8 + seed) * (0.028 + wind * 0.025));

      // Stout Dark Branch Growing Out of Foreground Tree Trunk!
      ctx.strokeStyle = pal.trunkDark; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-25, 0); ctx.bezierCurveTo(95, 22, 220, 38, 355, 108); ctx.stroke();
      ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.moveTo(122, 28); ctx.quadraticCurveTo(192, 104, 246, 166); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(210, 48); ctx.quadraticCurveTo(295, 26, 376, 48); ctx.stroke();

      const nodes = [[88, 22], [164, 52], [224, 112], [244, 162], [274, 60], [334, 98], [360, 46]];
      nodes.forEach((N, idx) => {
        const [lx, ly] = N;
        const fl = Math.sin(t * 2.5 + idx + seed) * 0.06;
        // Long Glossy Mango Leaves Fanning Out Organically!
        for (const a of [-0.72, -0.15, 0.45, 1.05]) {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + fl);
          ctx.fillStyle = idx % 2 === 0 ? pal.leafDark : pal.leafMid;
          ctx.beginPath(); ctx.ellipse(24, 0, 28, 8.2, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        // Ripe Sunlit Golden-Red Mangoes & Pomegranates Hanging Gently on Twigs!
        if (this.showRipeFruits && idx % 2 === 1) {
          ctx.save(); ctx.translate(lx + 10, ly + 26);
          ctx.rotate(Math.sin(t * 2.4 + idx) * 0.08);
          ctx.strokeStyle = pal.trunkMid; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 0); ctx.stroke();
          const isMango = idx !== 5;
          const fg = ctx.createRadialGradient(-4, 6, 2, 0, 10, 15);
          fg.addColorStop(0.0, pal.fruitSpec);
          fg.addColorStop(0.48, isMango ? pal.mango1 : pal.pome1);
          fg.addColorStop(1.0, isMango ? '#B8420C' : '#6E0A0B');
          ctx.fillStyle = fg; ctx.strokeStyle = '#3B1206'; ctx.lineWidth = 1.2;
          ctx.beginPath();
          if (isMango) ctx.ellipse(0, 11, 11.5, 15.5, 0.16, 0, Math.PI * 2);
          else ctx.arc(0, 10, 12.5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      });
      ctx.restore();
    }

    _drawLayer7LiveFruitBoughsAndFerns(ctx, pal, t) {
      const wind = Math.max(0.32, this.windStrength);

      if (this.showForeFruitTrees) {
        this._drawForegroundMangoBough(ctx, 2,     68,  1, pal, t, 1.2);
        this._drawForegroundMangoBough(ctx, W - 2, 58, -1, pal, t + 1.6, 4.7);
      }

      // Lush Foreground Woodland Ferns & Wildflowers Framing Extreme Bottom Corners!
      for (const side of [-1, 1]) {
        const bx = side < 0 ? 84 : W - 84;
        for (let b = 0; b < 10; b++) {
          const sw = Math.sin(t * (2.6 + wind * 0.7) + b * 0.75 + side) * (8 + wind * 11);
          const gx = bx + (b - 4.5) * 20, gh = 86 + (b % 3) * 38;
          const tx = gx + sw + side * (-16 - b * 2), ty = 1098 - gh;
          ctx.fillStyle = b % 2 === 0 ? pal.leafDeep : pal.leafDark;
          ctx.beginPath();
          ctx.moveTo(gx - 6, 1100); ctx.quadraticCurveTo(gx + sw * 0.45, 1100 - gh * 0.55, tx, ty);
          ctx.quadraticCurveTo(gx + sw * 0.45 + 9, 1100 - gh * 0.50, gx + 7, 1100); ctx.closePath(); ctx.fill();

          if (b % 3 === 1) {
            ctx.fillStyle = b === 4 ? pal.flower3 : pal.flower2;
            ctx.beginPath(); ctx.arc(tx, ty, 5.4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = pal.flower1; ctx.beginPath(); ctx.arc(tx, ty, 2.0, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): CANOPY SUN-BLOOM, BUTTERFLIES, FIREFLIES & LEAVES!
    // ------------------------------------------------------------------------
    _drawFlutteringButterfly(ctx, x, y, sc, col, t, seed) {
      const flap = Math.abs(Math.sin(t * 11.5 + seed));
      const wingW = 10 * (0.25 + flap * 0.75);
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
      ctx.rotate(Math.sin(t * 2.5 + seed) * 0.22);
      ctx.fillStyle = col;
      // Left & right delicate fluttering wings
      ctx.beginPath(); ctx.ellipse(-wingW * 0.55, -3, wingW * 0.65, 5.5, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse( wingW * 0.55, -3, wingW * 0.65, 5.5,  0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-wingW * 0.42,  4, wingW * 0.45, 4.0,  0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse( wingW * 0.42,  4, wingW * 0.45, 4.0, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2B180C'; ctx.fillRect(-1, -5, 2, 11);
      ctx.restore();
    }

    _drawLayer8FrontWildlifeLeavesAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.32, this.windStrength);

      // 1. Ultra-Soft Wide Woodland Atmospheric Sun-Bloom OVER Stage
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 180, 1240, 740, [
        [0.00, `rgba(${pal.glowRgba}, ${0.14 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.05 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      if (this.showButterfliesAndMotes) {
        // 2. Distant Forest Birds Gliding High Across the Clearing Sky
        ctx.save(); ctx.strokeStyle = pal.birdCol; ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
          const bx = 560 + ((i * 260 + t * (32 + i * 9)) % 880);
          const by = 185 + (i % 3) * 48 + Math.sin(t * 1.9 + i) * 10;
          const flap = Math.sin(t * (4.8 + i * 0.5) + i * 2.1) * 5.5;
          const sc = 0.65 + (i % 3) * 0.16;
          ctx.lineWidth = 2.0 * sc;
          ctx.beginPath();
          ctx.moveTo(bx - 14 * sc, by - flap * sc); ctx.quadraticCurveTo(bx - 5 * sc, by - 5 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 5 * sc, by - 5 * sc, bx + 14 * sc, by - flap * sc); ctx.stroke();
        }
        ctx.restore();

        // 3. Mode-Specific Woodland Life: Morning Butterflies vs Dusk Fireflies!
        if (!pal.isDusk) {
          const bCols = ['#FFD84A', '#FFFDF0', '#FFA842', '#FFE87A'];
          for (let i = 0; i < 5; i++) {
            const bx = 380 + i * 265 + Math.sin(t * (0.75 + i * 0.14) + i * 2.1) * 135;
            const by = 695 + (i % 3) * 78 + Math.cos(t * (1.2 + i * 0.18) + i) * 46;
            this._drawFlutteringButterfly(ctx, bx, by, 0.85 + (i % 3) * 0.16, bCols[i % bCols.length], t, i * 2.4);
          }

          // Illuminated Golden Morning Pollen Motes
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 32; i++) {
            const s = i + 23;
            const life = (t * (0.14 + MathUtils.hash(s * 3) * 0.18) + MathUtils.hash(s * 7)) % 1.0;
            const sx = ((MathUtils.hash(s * 13) * (W + 220) + life * 240 * wind) % (W + 220)) - 110;
            const sy = 180 + MathUtils.hash(s * 11) * 820 - life * 110 + Math.sin(t * 1.6 + i) * 22;
            const a = Math.sin(life * Math.PI) * 0.68 * fx;
            this._drawEllipticalGlow(ctx, sx, sy, 5.5, 5.5, [
              [0.0, `rgba(255, 252, 218, ${a})`], [1.0, 'rgba(255, 224, 128, 0)']
            ]);
          }
          ctx.restore();
        } else {
          // Kishkindha Dusk Glowing Fireflies (Jugnu) & Warm Sunset Dust!
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 28; i++) {
            const s = i + 41;
            const fxPos = MathUtils.hash(s * 13) * W + Math.sin(t * (0.9 + (i % 4) * 0.25) + i * 2.1) * 58;
            const fyPos = 450 + MathUtils.hash(s * 17) * 560 + Math.cos(t * (1.1 + (i % 3) * 0.3) + i * 1.7) * 34;
            const blink = Math.pow(Math.sin(t * (2.2 + MathUtils.hash(s * 5) * 1.8) + i * 2.9) * 0.5 + 0.5, 2.5);
            if (blink > 0.08) {
              this._drawEllipticalGlow(ctx, fxPos, fyPos, 15, 15, [
                [0.00, `rgba(255, 252, 185, ${blink * 0.90 * fx})`],
                [0.36, `rgba(220, 240, 112, ${blink * 0.46 * fx})`],
                [1.00, 'rgba(150, 200, 70, 0)']
              ]);
            }
          }
          ctx.restore();
        }

        // 4. Gently Drifting Sunlit Forest Leaves Floating Down on Breeze!
        for (let i = 0; i < 14; i++) {
          const s = i + 73;
          const life = (t * (0.12 + MathUtils.hash(s * 5) * 0.14) + MathUtils.hash(s * 11)) % 1.0;
          const lx = ((MathUtils.hash(s * 7) * (W + 300) + life * 260 * wind) % (W + 240)) - 120 + Math.sin(t * 2.0 + i) * 34;
          const ly = -30 + life * (H + 70);
          const a = Math.sin(life * Math.PI) * 0.78 * fx;
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(t * (1.3 + (i % 3) * 0.5) + i); ctx.globalAlpha = a;
          ctx.fillStyle = i % 3 === 0 ? pal.mango1 : pal.leafLit;
          ctx.beginPath(); ctx.ellipse(0, 0, 9.0, 3.8, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      // 5. Balanced Woodland Cinema Vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, ${pal.isDusk ? 0.50 : 0.40})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetVan = SetVan;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Van = SetVan;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetVan;
  }
})(typeof window !== 'undefined' ? window : globalThis);