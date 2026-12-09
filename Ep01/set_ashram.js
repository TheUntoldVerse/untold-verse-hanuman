/**
 * ============================================================================
 * SET 7 (v1.0 STUDIO-GRADE): set_ashram.js — VALMIKI GURUKUL ASHRAM (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 1, 3, 4 & 7 Exact Script Fidelity:
 *   - Part 1: "आज हम श्रीमद् वाल्मीकि रामायण के किष्किंधा कांड और उत्तर कांड
 *              में वर्णित उस प्रमाणिक और अद्भुत कथा को जानेंगे..."
 *   - Part 3: "मूल वाल्मीकि रामायण की प्रमाणिक कथा के साथ आगे बढ़ेंगे..."
 *   - Part 4: "वाल्मीकि रामायण के उत्तर कांड में महर्षि अगस्त्य बताते हैं..."
 *   - Part 7: "महर्षि वाल्मीकि वर्णन करते हैं..."
 *
 * Architecture & Visual Discipline:
 *   - 8-Layer Split-Depth Multiplane Pipeline (drawBack L1–L6 / drawFront L7–L8)
 *   - 2640x1480 Overscan Static Layer Baking (OX=360, OY=200) -> Locked 60fps
 *   - 100% Deterministic MathUtils.hash() (ZERO Math.random)
 *   - GPU-Safe Native-Radius Elliptical Radial Glows (ZERO Dome Cutoffs)
 *   - Smooth Velvety Clouds (ZERO Hard-Cut Outlines / ZERO Soap Bubbles)
 *   - Horizontal Shattered Sun/Moon River Reflections & Organic Foliage Canopies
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
  // 2. TWO DEVOTIONAL TAMASA ASHRAM PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    dawn_ashram: {
      groundY: 936,
      horizonY: 575,
      charLighting: 'ashram_gold',
      isEvening: false,
      skyStops: ['#163366', '#3D6296', '#BA7B66', '#F2B260', '#FFF2C0'],
      celestialX: 1045, celestialY: 422, celestialR: 72,
      sunCore: '#FFFDF0', sunEdge: '#FFBC54', glowRgba: '255, 214, 128',
      starAlpha: 0.22,
      cirrusCol: 'rgba(255, 232, 182, 0.28)',
      cloudRim: '#FFF6D8', cloudRimRgb: '255, 246, 216', cloudTop: '#FFCF8A', cloudMid: '#C28270', cloudDeep: '#6B4861',
      farHillLit: '#B88464', farHillMid: '#6E5A6E', farHillDark: '#3E3E54',
      farForestLit: '#4B6B4E', farForestDark: '#233D38',
      riverStops: ['#B0785E', '#4C6A82', '#2B4E6B', '#1B364F'],
      riverGlintRgb: '255, 228, 152', riverMistRgba: '255, 232, 182',
      thatchLit: '#E6B25E', thatchMid: '#B57B36', thatchDark: '#6B4118', thatchDeep: '#3D220B',
      wallLit: '#F5DFBE', wallMid: '#D6B68C', wallDark: '#8F6B4C',
      woodLit: '#824E2A', woodMid: '#543018', woodDark: '#2E170A',
      ghatLit: '#D9BC96', ghatMid: '#A68768', ghatDark: '#634B3C',
      barkLit: '#6E513B', barkMid: '#453024', barkDark: '#241712', barkRim: '#F5C478',
      leafLit: '#639448', leafMid: '#2D5932', leafDark: '#14301D', leafDeep: '#0B1C12',
      floorLit: '#E3C396', floorMid: '#C29B6F', floorDark: '#825F43', floorDeep: '#473022',
      floorSunRgba: '255, 224, 146',
      goldBright: '#FFF4BC', goldMid: '#E6A830', goldDark: '#7D4708', goldOutline: '#3D1E04',
      blossom1: '#FF7D18', blossom2: '#FFD43B', hibiscus: '#E0243C',
      mistRgba: '255, 230, 180', sparkRgba: '255, 236, 158', birdCol: 'rgba(255, 248, 228, 0.85)',
      vignetteRgba: '28, 18, 14'
    },

    evening_diya_ashram: {
      groundY: 936,
      horizonY: 575,
      charLighting: 'cave_warmth',
      isEvening: true,
      skyStops: ['#050920', '#121E48', '#3F2759', '#99424B', '#E38442'],
      celestialX: 1125, celestialY: 222, celestialR: 50,
      sunCore: '#FFFDF5', sunEdge: '#C7E2FF', glowRgba: '175, 212, 255',
      starAlpha: 0.88,
      cirrusCol: 'rgba(225, 162, 138, 0.18)',
      cloudRim: '#F5BA8C', cloudRimRgb: '245, 186, 140', cloudTop: '#9E5466', cloudMid: '#4A2B54', cloudDeep: '#1A1230',
      farHillLit: '#6B4256', farHillMid: '#36274A', farHillDark: '#1A1633',
      farForestLit: '#22363D', farForestDark: '#0F1D26',
      riverStops: ['#5C364A', '#1E2C52', '#101D3B', '#081024'],
      riverGlintRgb: '255, 206, 128', riverMistRgba: '178, 196, 235',
      thatchLit: '#A66F38', thatchMid: '#6E4520', thatchDark: '#3B2210', thatchDeep: '#1E1008',
      wallLit: '#C99E76', wallMid: '#8F684E', wallDark: '#4D3329',
      woodLit: '#5E361E', woodMid: '#381E12', woodDark: '#1C0E08',
      ghatLit: '#947560', ghatMid: '#5E473D', ghatDark: '#302221',
      barkLit: '#4D362B', barkMid: '#2E1F1B', barkDark: '#160E0D', barkRim: '#FFA852',
      leafLit: '#2D4D34', leafMid: '#163024', leafDark: '#0A1A16', leafDeep: '#050D0C',
      floorLit: '#A37B5B', floorMid: '#6E4E3D', floorDark: '#3D2924', floorDeep: '#1E1212',
      floorSunRgba: '255, 178, 86',
      goldBright: '#FFF0B2', goldMid: '#DB9A28', goldDark: '#703D06', goldOutline: '#2E1403',
      blossom1: '#FF6B14', blossom2: '#FFC83B', hibiscus: '#CC1C36',
      mistRgba: '198, 186, 224', sparkRgba: '255, 212, 118', birdCol: 'rgba(205, 225, 248, 0.65)',
      vignetteRgba: '12, 8, 18'
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetAshram (v1.0 Studio-Grade Cinema Edition)
  // --------------------------------------------------------------------------
  class SetAshram {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'dawn_ashram';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.72;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showKutirAndBanyan = options.showKutirAndBanyan !== undefined ? options.showKutirAndBanyan : true;
      this.showAshramProps = options.showAshramProps !== undefined ? options.showAshramProps : true;
      this.showRiverDiyasLotus = options.showRiverDiyasLotus !== undefined ? options.showRiverDiyasLotus : true;
      this.showForeFoliage = options.showForeFoliage !== undefined ? options.showForeFoliage : true;
      this.showRiverMistSmoke = options.showRiverMistSmoke !== undefined ? options.showRiverMistSmoke : true;
      this.showFirefliesBirds = options.showFirefliesBirds !== undefined ? options.showFirefliesBirds : true;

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
        label: '🪔 Valmiki Ashram',
        groundY: 936,
        modes: [
          { id: 'dawn_ashram',         label: '🌅 Dawn Tamasa Ashram',   groundY: 936, charLighting: 'ashram_gold' },
          { id: 'evening_diya_ashram', label: '🪔 Evening Diya Sandhya', groundY: 936, charLighting: 'cave_warmth' }
        ],
        toggles: [
          { key: 'showKutirAndBanyan',  label: 'Show Gurukul Kutir & Sacred Banyan' },
          { key: 'showAshramProps',     label: 'Show Yajna-Vedi, Vyasapeeth & Tulsi' },
          { key: 'showRiverDiyasLotus', label: 'Show Tamasa Lotuses & Deepdaan Diyas' },
          { key: 'showForeFoliage',     label: 'Show Fore Banyan Boughs & Shrubs' },
          { key: 'showRiverMistSmoke',  label: 'Show Tamasa Mist & Yajna Incense' },
          { key: 'showFirefliesBirds',  label: 'Show River Cranes, Motes & Fireflies' }
        ],
        layerNames: [
          'L1 Dawn / Dusk Sky', 'L2 Velvety Clouds', 'L3 Hills & Tamasa',
          'L4 Kutir & Banyan', 'L5 Courtyard & Vedi', 'L6 River Mist',
          'L7 Fore Boughs', 'L8 Glow & Fireflies'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_ashram).groundY;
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

    // GPU-Safe Native-Radius Elliptical Radial Glow (ZERO Dome Arc Cutoffs!)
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
      const key = `${this.mode}|${this.showKutirAndBanyan}|${this.showAshramProps}|${this.showRiverDiyasLotus}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._foreCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_ashram;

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
      this._bakeLayer3FarHillsAndTamasaBank(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4KutirBanyanAndGhat(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5AshramCourtyard(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._foreCanvas);
      this._bakeLayer7ForegroundAnchors(fore.ctx, pal);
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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_ashram;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1DevotionalSky(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2VelvetyClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.25);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveTamasaRiver(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.56);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveKutirAndBanyanMotion(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveCourtyardFlames(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.84);
        this._drawLayer6TamasaMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_ashram;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCanvas) ctx.drawImage(this._foreCanvas, -OX, -OY);
        this._drawLayer7LiveForegroundBoughs(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontGlowFirefliesAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: DAWN GOLDEN SKY / EVENING SANDHYA DUSK & SUN / CRESCENT MOON!
    // ------------------------------------------------------------------------
    _drawLayer1DevotionalSky(ctx, pal, t) {
      const hY = pal.horizonY + 45;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.28, pal.skyStops[1]);
      sky.addColorStop(0.56, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      // Twinkling Stars (Delicate in Dawn, Radiant in Evening Sandhya!)
      const starCount = pal.isEvening ? 115 : 42;
      for (let i = 0; i < starCount; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 7) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 3) * (pal.isEvening ? 470 : 320);
        const r = 0.75 + MathUtils.hash(i * 7 + 5) * (pal.isEvening ? 1.8 : 1.2);
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.1) + i * 2.5) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 520, 0, 1);
        ctx.fillStyle = `rgba(245, 248, 255, ${tw * fade * pal.starAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.25) * 0.028;

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 10.5 * pulse, rad * 5.8 * pulse, [
        [0.00, `rgba(${pal.glowRgba}, ${(pal.isEvening ? 0.45 : 0.70) * this.fxIntensity})`],
        [0.26, `rgba(${pal.glowRgba}, ${(pal.isEvening ? 0.20 : 0.34) * this.fxIntensity})`],
        [0.62, `rgba(${pal.glowRgba}, 0.10)`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      if (pal.isEvening) {
        // Luminous Devotional Twilight Crescent Moon (Chandra)!
        ctx.save();
        ctx.translate(cx, cy);
        const mg = ctx.createRadialGradient(-8, -8, 4, 0, 0, rad);
        mg.addColorStop(0.0, pal.sunCore); mg.addColorStop(0.75, pal.sunEdge); mg.addColorStop(1.0, 'rgba(180, 218, 255, 0.85)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(0, 0, rad, 0.35, Math.PI * 1.65, false);
        ctx.bezierCurveTo(-rad * 0.22, -rad * 0.55, -rad * 0.22, rad * 0.55, Math.cos(0.35) * rad, Math.sin(0.35) * rad);
        ctx.closePath(); ctx.fill();
        ctx.restore();

        // Warm Dusk Sunset Horizon Glow Near Far Hills
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, 960, pal.horizonY + 10, 940, 210, [
          [0.00, `rgba(255, 148, 72, ${0.36 * this.fxIntensity})`],
          [0.55, `rgba(220, 88, 62, ${0.14 * this.fxIntensity})`],
          [1.00, 'rgba(220, 88, 62, 0)']
        ]);
        ctx.restore();
      } else {
        // Serene Velvety Morning Sun Rising Over Tamasa Hills
        ctx.save();
        const sg = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad * 1.05);
        sg.addColorStop(0.00, pal.sunCore);
        sg.addColorStop(0.68, pal.sunEdge);
        sg.addColorStop(0.95, 'rgba(255, 168, 68, 0.85)');
        sg.addColorStop(1.00, 'rgba(255, 168, 68, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 1.05, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 2: SMOOTH VELVETY PAINTERLY CLOUDS (ZERO HARD-CUT OUTLINES!)
    // ------------------------------------------------------------------------
    _drawVelvetyAshramCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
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

      // Soft outer halo easing cloud seam into sky
      ctx.save(); ctx.globalAlpha = alpha * 0.22;
      this._drawEllipticalGlow(ctx, 0, -height * 0.35, hw * 0.94, height * 0.72, [
        [0.00, `rgba(${pal.cloudRimRgb}, 0.38)`],
        [1.00, `rgba(${pal.cloudRimRgb}, 0)`]
      ]);
      ctx.restore();

      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.15, 0, 28);
      bg.addColorStop(0.00, pal.cloudDeep);
      bg.addColorStop(0.42, pal.cloudMid);
      bg.addColorStop(0.78, pal.cloudTop);
      bg.addColorStop(1.00, pal.cloudRim);
      ctx.fillStyle = bg; ctx.fill();

      ctx.save(); traceCloud(); ctx.clip();
      const underG = ctx.createLinearGradient(0, -height * 0.36, 0, 30);
      underG.addColorStop(0.0, 'rgba(255, 224, 150, 0)');
      underG.addColorStop(0.6, pal.cloudTop);
      underG.addColorStop(1.0, pal.cloudRim);
      ctx.globalAlpha = 0.50;
      ctx.fillStyle = underG;
      ctx.fillRect(-hw - 10, -height * 0.38, width + 20, height * 0.42 + 40);
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2VelvetyClouds(ctx, pal, t) {
      const spd = 6 + this.windStrength * 8;

      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 340 + t * spd * 0.25) % (BW + 440)) - OX - 220;
        const cy = 40 + (i % 4) * 44;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      const clouds = [
        { x: 240,  y: 220, w: 620, h: 98, sp: 0.44, a: 0.76, s: 13 },
        { x: 920,  y: 162, w: 660, h: 92, sp: 0.34, a: 0.64, s: 29 },
        { x: 1640, y: 215, w: 640, h: 96, sp: 0.52, a: 0.78, s: 47 },
        { x: 480,  y: 418, w: 680, h: 86, sp: 0.68, a: 0.72, s: 61 },
        { x: 1580, y: 412, w: 660, h: 84, sp: 0.62, a: 0.72, s: 79 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 840;
        const dx = ((C.x + t * spd * C.sp + 420) % wrapW) - 420 - OX * 0.45;
        this._drawVelvetyAshramCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): FAR FORESTED HILLS & TRANQUIL TAMASA RIVER!
    // ------------------------------------------------------------------------
    _bakeLayer3FarHillsAndTamasaBank(ctx, pal) {
      const hY = pal.horizonY;

      // 1. Far Misty Rolling River Hills (Continuous Organic Profile — ZERO Cones!)
      const drawHillRange = (baseY, amp, topC, botC, seed, serratedTrees = false) => {
        const g = ctx.createLinearGradient(0, baseY - amp * 1.4, 0, baseY + 120);
        g.addColorStop(0.0, topC); g.addColorStop(1.0, botC);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-OX, hY + 60);
        const step = serratedTrees ? 18 : 42;
        for (let x = -OX; x <= W + OX; x += step) {
          const n = Math.sin(x * 0.0032 + seed) * amp + Math.cos(x * 0.0085 - seed) * (amp * 0.42);
          const treeTip = serratedTrees ? ((Math.floor(x / step) % 2 === 0 ? -1 : 1) * (4 + MathUtils.hash(x * 0.1 + seed) * 8)) : 0;
          ctx.lineTo(x, baseY - Math.abs(n) * 0.75 + treeTip);
        }
        ctx.lineTo(W + OX, hY + 60); ctx.closePath(); ctx.fill();
      };

      drawHillRange(hY - 8, 108, pal.farHillLit, pal.farHillDark, 1.6, false);

      // Soft Aerial River Mist Between Hills & Far Bank Forest
      const mG = ctx.createLinearGradient(0, hY - 70, 0, hY + 35);
      mG.addColorStop(0.0, `rgba(${pal.riverMistRgba}, 0)`);
      mG.addColorStop(0.55, `rgba(${pal.riverMistRgba}, 0.36)`);
      mG.addColorStop(1.0, `rgba(${pal.riverMistRgba}, 0)`);
      ctx.fillStyle = mG; ctx.fillRect(-OX, hY - 70, BW, 105);

      // 2. Far Tamasa Riverbank Forested Treeline (Dense Serrated Forest Silhouette!)
      drawHillRange(hY + 10, 42, pal.farForestLit, pal.farForestDark, 4.3, true);

      // Distant Ancient Tiny Riverbank Temple Spire Silhouetted Across the Far Bend!
      const tx = 875, ty = hY + 2;
      ctx.save(); ctx.globalAlpha = 0.56;
      ctx.fillStyle = pal.farHillDark;
      ctx.beginPath(); ctx.moveTo(tx - 16, ty); ctx.bezierCurveTo(tx - 13, ty - 28, tx - 5, ty - 42, tx, ty - 52);
      ctx.bezierCurveTo(tx + 5, ty - 42, tx + 13, ty - 28, tx + 16, ty); ctx.closePath(); ctx.fill();
      ctx.fillRect(tx - 28, ty - 14, 56, 16);
      ctx.restore();

      // 3. Tranquil Tamasa River Base Water Plane (y = hY+6 down to 875)
      const rivG = ctx.createLinearGradient(0, hY + 6, 0, 880);
      rivG.addColorStop(0.00, pal.riverStops[0]);
      rivG.addColorStop(0.24, pal.riverStops[1]);
      rivG.addColorStop(0.62, pal.riverStops[2]);
      rivG.addColorStop(1.00, pal.riverStops[3]);
      ctx.fillStyle = rivG;
      ctx.fillRect(-OX, hY + 6, BW, 320);

      // Soft Inverted Forest Reflection Along Far Shoreline
      ctx.save(); ctx.globalAlpha = 0.28;
      const refG = ctx.createLinearGradient(0, hY + 6, 0, hY + 68);
      refG.addColorStop(0.0, pal.farForestDark); refG.addColorStop(1.0, 'rgba(0,0,0,0)');
      ctx.fillStyle = refG; ctx.fillRect(-OX, hY + 6, BW, 64);
      ctx.restore();
    }

    _drawFloatingLotusAndDeepdaan(ctx, x, y, sc, pal, t, isDiya = false) {
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
      const bob = Math.sin(t * 2.2 + x * 0.03) * 2.0;
      ctx.translate(0, bob);

      // Water Ripple Ring
      ctx.strokeStyle = `rgba(${pal.riverGlintRgb}, 0.28)`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 4, 24, 5.5, 0, 0, Math.PI * 2); ctx.stroke();

      // Organic Notched Lily Pad / Green Leaf Boat
      ctx.fillStyle = pal.leafMid; ctx.strokeStyle = pal.leafDeep; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.ellipse(0, 2, 18, 6.2, 0, 0.25, Math.PI * 2 - 0.25); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

      if (isDiya) {
        // Tiny Glowing Clay Deepdaan Diya Floating on Leaf Boat!
        ctx.fillStyle = '#B84A24';
        ctx.beginPath(); ctx.ellipse(0, -1, 8.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        this._drawFlickeringSacredFlame(ctx, 0, -2, 0.42, t + x * 0.05);
        // Shimmering Golden Reflection Below Floating Diya!
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, 0, 14, 22, 6, [
          [0.0, `rgba(255, 206, 108, ${0.55 * this.fxIntensity})`], [1.0, 'rgba(255, 160, 50, 0)']
        ]);
        ctx.restore();
      } else {
        // Sacred Pink/White Blooming Tamasa Lotus Flower!
        for (const a of [-0.75, -0.35, 0, 0.35, 0.75]) {
          ctx.save(); ctx.rotate(a);
          ctx.fillStyle = Math.abs(a) < 0.4 ? '#FFD4E2' : '#F28CB0';
          ctx.beginPath(); ctx.moveTo(0, 1); ctx.quadraticCurveTo(5, -10, 0, -16); ctx.quadraticCurveTo(-5, -10, 0, 1); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.arc(0, -3, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawLayer3LiveTamasaRiver(ctx, pal, t) {
      const hY = pal.horizonY + 8;
      const gx = pal.celestialX;

      // 1. Soft Horizontal Shattered Sun/Moon Reflection Path Across Calm Tamasa River!
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, gx, hY + 68, 280, 92, [
        [0.00, `rgba(${pal.riverGlintRgb}, ${0.36 * this.fxIntensity})`],
        [0.55, `rgba(${pal.riverGlintRgb}, ${0.12 * this.fxIntensity})`],
        [1.00, `rgba(${pal.riverGlintRgb}, 0)`]
      ]);

      for (let i = 0; i < 34; i++) {
        const u = i / 33;
        const depth = Math.pow(u, 1.5);
        const ry = hY + 6 + depth * 195;
        const spread = 52 + depth * 260;
        const shift = Math.sin(t * (1.6 + (i % 4) * 0.35) + i * 2.1) * (8 + depth * 20);
        const rw = (20 + MathUtils.hash(i * 11) * 52) * (0.45 + depth * 0.9);
        const sh = 0.35 + 0.65 * Math.pow(Math.sin(t * 2.6 + i * 1.9) * 0.5 + 0.5, 2);
        ctx.fillStyle = `rgba(${pal.riverGlintRgb}, ${sh * (0.56 - depth * 0.22) * this.fxIntensity})`;
        ctx.beginPath();
        ctx.ellipse(gx + (MathUtils.hash(i * 17) - 0.5) * spread + shift, ry, rw, 1.4 + depth * 2.0, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gentle Horizontal Tranquil Current Ripples Across Full River Width
      ctx.strokeStyle = `rgba(${pal.riverGlintRgb}, ${0.14 * this.fxIntensity})`;
      ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      for (let r = 0; r < 14; r++) {
        const rx = ((r * 210 + t * (14 + (r % 3) * 5)) % (BW + 240)) - OX - 120;
        const ry = hY + 26 + (r % 6) * 32;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 65 + (r % 3) * 35, ry); ctx.stroke();
      }
      ctx.restore();

      // 2. Live Floating Tamasa Lotuses & Evening Deepdaan Floating Diyas!
      if (this.showRiverDiyasLotus) {
        const lotuses = [[670, 742, 0.92], [745, 765, 1.05], [1165, 748, 0.95], [1248, 768, 1.08]];
        for (const L of lotuses) {
          this._drawFloatingLotusAndDeepdaan(ctx, L[0], L[1], L[2], pal, t, false);
        }
        if (pal.isEvening) {
          for (let d = 0; d < 5; d++) {
            const dx = 610 + ((d * 145 + t * (11 + (d % 3) * 3)) % 720);
            const dy = 668 + (d % 3) * 28;
            this._drawFloatingLotusAndDeepdaan(ctx, dx, dy, 0.72 + (d % 3) * 0.14, pal, t, true);
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): VEDIC PARNAKUTI KUTIR (LEFT), SACRED BANYAN
    //                         TREE (RIGHT) & STEPPED TAMASA STONE GHAT!
    // ------------------------------------------------------------------------
    _drawPainterlyTreeCanopyMass(ctx, cx, cy, rx, ry, seed, pal) {
      // Multi-Lobe Organic Painterly Banyan Foliage Mass (ZERO Round Olive Balls!)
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
      const g = ctx.createLinearGradient(-rx * 0.6, -ry, rx * 0.4, ry);
      g.addColorStop(0.0, pal.leafLit); g.addColorStop(0.48, pal.leafMid); g.addColorStop(1.0, pal.leafDark);
      ctx.fillStyle = g; ctx.fill();

      ctx.save(); trace(); ctx.clip();
      // Dappled warm golden leaf highlight clusters on sun-facing upper-left edge
      ctx.fillStyle = pal.leafLit; ctx.globalAlpha = 0.48;
      for (let k = 0; k < 5; k++) {
        const bx = -rx * 0.28 + (MathUtils.hash(seed + k * 7) - 0.5) * rx * 0.85;
        const by = -ry * 0.30 + (MathUtils.hash(seed + k * 11) - 0.5) * ry * 0.62;
        ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.28, ry * 0.24, 0.25, 0, Math.PI * 2); ctx.fill();
      }
      // Deep inner foliage shadow fold along lower canopy underside
      ctx.fillStyle = pal.leafDeep; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.ellipse(rx * 0.14, ry * 0.44, rx * 0.92, ry * 0.52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    _drawVedicParnakutiKutir(ctx, baseX, plinthY, pal) {
      // Hand-Crafted Ancient Vedic Gurukul Hermitage Kutir (Left Midground!)
      ctx.save();
      ctx.translate(baseX, plinthY);

      // 1. Raised Mud-Plaster & Stone Plinth (Chabutara) with Auspicious White Alpana Trim!
      const pG = ctx.createLinearGradient(-290, -48, 290, 0);
      pG.addColorStop(0.0, pal.wallDark); pG.addColorStop(0.45, pal.wallMid); pG.addColorStop(1.0, pal.wallDark);
      ctx.fillStyle = pG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.roundRect(-295, -42, 590, 44, 4); ctx.fill(); ctx.stroke();

      // Subtle White Chalk Alpana Lotus Scallops Along Mud Plinth Front
      ctx.strokeStyle = 'rgba(255, 248, 232, 0.52)'; ctx.lineWidth = 1.6;
      for (let ax = -255; ax <= 255; ax += 42) {
        ctx.beginPath(); ctx.arc(ax, -16, 12, Math.PI, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(ax, -14, 2.2, 0, Math.PI * 2); ctx.stroke();
      }

      // 2. Warm Sun-Baked Clay Hermitage Walls + Recessed Glowing Doorway & Wooden Jali Window!
      const wG = ctx.createLinearGradient(-240, -295, 240, -42);
      wG.addColorStop(0.0, pal.wallDark); wG.addColorStop(0.48, pal.wallLit); wG.addColorStop(1.0, pal.wallMid);
      ctx.fillStyle = wG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 2.0;
      ctx.fillRect(-245, -285, 490, 244); ctx.strokeRect(-245, -285, 490, 244);

      // Decorative Warm Red-Ochre Geru Band Along Base of Clay Wall
      ctx.fillStyle = 'rgba(155, 58, 32, 0.42)';
      ctx.fillRect(-244, -92, 488, 50);

      // Arched Carved Teak Doorway Glowing Warmly From Interior Oil Lamp!
      ctx.fillStyle = pal.woodMid; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(-64, -224, 128, 182, [58, 58, 0, 0]); ctx.fill(); ctx.stroke();
      const doorGlow = ctx.createRadialGradient(0, -125, 10, 0, -135, 95);
      doorGlow.addColorStop(0.0, '#FFCC68'); doorGlow.addColorStop(0.55, '#B85422'); doorGlow.addColorStop(1.0, '#29110A');
      ctx.fillStyle = doorGlow;
      ctx.beginPath(); ctx.roundRect(-48, -208, 96, 166, [46, 46, 0, 0]); ctx.fill();

      // Flanking Carved Wooden Lattice (Jali) Windows Glowing Warmly!
      for (const wx of [-158, 158]) {
        ctx.fillStyle = pal.woodDark; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.roundRect(wx - 34, -198, 68, 72, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.isEvening ? 'rgba(255, 198, 92, 0.78)' : 'rgba(255, 224, 142, 0.55)';
        ctx.fillRect(wx - 28, -192, 56, 60);
        // Criss-cross wooden bamboo lattice bars
        ctx.strokeStyle = pal.woodMid; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(wx, -192); ctx.lineTo(wx, -132);
        ctx.moveTo(wx - 28, -162); ctx.lineTo(wx + 28, -162);
        ctx.stroke();
      }

      // 3. Hand-Carved Dark Teak Veranda Pillars Supporting Overhanging Porch Eaves!
      for (const px of [-262, -92, 92, 262]) {
        const colG = ctx.createLinearGradient(px - 12, 0, px + 12, 0);
        colG.addColorStop(0.0, pal.woodDark); colG.addColorStop(0.45, pal.woodLit); colG.addColorStop(1.0, pal.woodDark);
        ctx.fillStyle = colG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.6;
        ctx.fillRect(px - 10, -296, 20, 254); ctx.strokeRect(px - 10, -296, 20, 254);
        // Carved Wooden Capital Bracket
        ctx.beginPath(); ctx.moveTo(px - 24, -296); ctx.lineTo(px + 24, -296); ctx.lineTo(px + 12, -274); ctx.lineTo(px - 12, -274); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // 4. RICH MULTI-LAYERED GOLDEN-STRAW & BAMBOO THATCHED CHHAPPAR ROOF!
      // Deep shadow under overhanging roof eave
      ctx.fillStyle = 'rgba(24, 10, 6, 0.52)';
      ctx.beginPath(); ctx.moveTo(-345, -285); ctx.lineTo(345, -285); ctx.lineTo(295, -264); ctx.lineTo(-295, -264); ctx.closePath(); ctx.fill();

      // Main Curved Sloping Vedic Thatched Roof Silhouette
      const roofG = ctx.createLinearGradient(0, -495, 0, -278);
      roofG.addColorStop(0.00, pal.thatchLit);
      roofG.addColorStop(0.42, pal.thatchMid);
      roofG.addColorStop(0.84, pal.thatchDark);
      roofG.addColorStop(1.00, pal.thatchDeep);
      ctx.fillStyle = roofG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 2.4;

      const traceRoof = () => {
        ctx.beginPath();
        ctx.moveTo(-360, -280);
        ctx.bezierCurveTo(-290, -372, -165, -455, -82, -492);
        ctx.lineTo(82, -492);
        ctx.bezierCurveTo(165, -455, 290, -372, 360, -280);
        // Soft natural jagged straw eave fringe along bottom edge!
        for (let ex = 340; ex >= -340; ex -= 28) {
          ctx.lineTo(ex, -272 - (Math.abs(ex) % 56 === 0 ? 7 : 0));
        }
        ctx.closePath();
      };
      traceRoof(); ctx.fill(); ctx.stroke();

      // Clipped Layered Straw Thatch Ridges & Overlapping Bamboo Binding Strips!
      ctx.save(); traceRoof(); ctx.clip();
      // Overlapping thatch grass striations
      ctx.strokeStyle = 'rgba(65, 34, 10, 0.36)'; ctx.lineWidth = 2.0;
      for (let i = -14; i <= 14; i++) {
        const u = i / 14;
        ctx.beginPath();
        ctx.moveTo(u * 80, -492);
        ctx.quadraticCurveTo(u * 205, -390, u * 355, -274);
        ctx.stroke();
      }
      // Horizontal bound bamboo tiers across thatch
      ctx.strokeStyle = pal.thatchLit; ctx.globalAlpha = 0.42; ctx.lineWidth = 3.2;
      for (const ry of [-442, -388, -334]) {
        ctx.beginPath(); ctx.moveTo(-360, ry); ctx.quadraticCurveTo(0, ry + 14, 360, ry); ctx.stroke();
      }
      ctx.restore();

      // Sculpted Terracotta & Bamboo Roof Crown Ridge + Twin Sacred Kalash Finials!
      ctx.fillStyle = pal.thatchLit; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-94, -506, 188, 18, 8); ctx.fill(); ctx.stroke();
      for (const fx of [-72, 72]) {
        ctx.fillStyle = pal.goldMid;
        ctx.beginPath(); ctx.arc(fx, -514, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      // Warm Glowing Terracotta Diyas Lining Kutir Porch Plinth!
      for (const dx of [-210, -110, 110, 210]) {
        ctx.fillStyle = '#B84A24';
        ctx.beginPath(); ctx.ellipse(dx, -44, 10, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    _drawSacredBanyanTree(ctx, cx, baseY, pal) {
      // Monumental Ancient Vat-Vriksha (Sacred Banyan Tree) on Carved Stone Shrine Platform!
      ctx.save();
      ctx.translate(cx, baseY);

      // 1. Stepped Circular Carved Stone Platform (Chabutara) Surrounding Banyan Base!
      const stG = ctx.createLinearGradient(-195, -54, 195, 0);
      stG.addColorStop(0.0, pal.ghatDark); stG.addColorStop(0.45, pal.ghatLit); stG.addColorStop(1.0, pal.ghatDark);
      ctx.fillStyle = stG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.roundRect(-190, -48, 380, 50, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.ghatLit;
      ctx.beginPath(); ctx.roundRect(-200, -58, 400, 14, 4); ctx.fill(); ctx.stroke();

      // 2. Massive Deeply Grooved Gnarled Banyan Trunk + Buttress Roots!
      const trG = ctx.createLinearGradient(-110, -340, 110, -48);
      trG.addColorStop(0.00, pal.barkLit);
      trG.addColorStop(0.45, pal.barkMid);
      trG.addColorStop(1.00, pal.barkDark);
      ctx.fillStyle = trG; ctx.strokeStyle = pal.barkDark; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-145, -52);
      ctx.bezierCurveTo(-110, -110, -96, -210, -90, -340);
      ctx.bezierCurveTo(-165, -420, -295, -460, -415, -485); // Sweeping grand left bough!
      ctx.lineTo(-395, -522);
      ctx.bezierCurveTo(-245, -505, -130, -465, -42, -415);
      ctx.bezierCurveTo(25, -465, 165, -515, 315, -525);
      ctx.lineTo(325, -485);
      ctx.bezierCurveTo(215, -455, 125, -405, 88, -335);
      ctx.bezierCurveTo(96, -205, 116, -110, 152, -52);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Vertical Gnarled Bark Grooves + Sunlit Warm Bark Rim on Left Flank!
      ctx.strokeStyle = 'rgba(18, 9, 6, 0.52)'; ctx.lineWidth = 3.2;
      for (const ox of [-58, -18, 22, 62]) {
        ctx.beginPath(); ctx.moveTo(ox * 1.3, -58); ctx.bezierCurveTo(ox, -165, ox * 0.85, -265, ox * 0.9, -355); ctx.stroke();
      }
      ctx.strokeStyle = pal.barkRim; ctx.globalAlpha = 0.50; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-142, -56); ctx.bezierCurveTo(-108, -112, -94, -212, -88, -340); ctx.stroke();
      ctx.globalAlpha = 1;

      // Sacred Red-and-Gold Cotton Ribbon (Mauli / Kalava) Tied Devotionally Around Trunk!
      ctx.strokeStyle = '#C91E2E'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(-94, -185); ctx.quadraticCurveTo(0, -168, 94, -185); ctx.stroke();
      ctx.strokeStyle = '#FFD44D'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-94, -180); ctx.quadraticCurveTo(0, -163, 94, -180); ctx.stroke();

      // 3. Lush Multi-Tiered Organic Painterly Banyan Leaf Canopy (7 Overlapping Masses!)
      const canopies = [
        [-315, -505, 195, 112, 11], [-125, -565, 225, 128, 23], [115, -575, 240, 134, 37],
        [295, -510, 205, 118, 51], [-210, -455, 175, 92, 67], [25, -485, 205, 102, 79],
        [215, -455, 185, 96, 91]
      ];
      for (const C of canopies) {
        this._drawPainterlyTreeCanopyMass(ctx, C[0], C[1], C[2], C[3], C[4], pal);
      }

      // Warm Glowing Terracotta Diyas Resting Along Stone Banyan Chabutara Rim!
      for (const dx of [-135, -45, 45, 135]) {
        ctx.fillStyle = '#B84A24';
        ctx.beginPath(); ctx.ellipse(dx, -60, 10, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _bakeLayer4KutirBanyanAndGhat(ctx, pal) {
      const ghatTop = 824;

      // 1. Weathered Stepped Sandstone Tamasa Riverbank Ghat Descending Into Water!
      for (let s = 0; s < 3; s++) {
        const sy = ghatTop - 36 + s * 14;
        ctx.fillStyle = s === 0 ? pal.ghatLit : (s === 1 ? pal.ghatMid : pal.ghatDark);
        ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.5;
        ctx.fillRect(-OX, sy, BW, 16); ctx.strokeRect(-OX, sy, BW, 16);
      }

      // Carved Low Sandstone Riverside Ghat Pillars Flanking Open River View!
      for (const gx of [655, 1265]) {
        const pG = ctx.createLinearGradient(gx - 22, ghatTop - 88, gx + 22, ghatTop);
        pG.addColorStop(0.0, pal.ghatDark); pG.addColorStop(0.45, pal.ghatLit); pG.addColorStop(1.0, pal.ghatDark);
        ctx.fillStyle = pG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(gx - 22, ghatTop - 82, 44, 82, 3); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(gx - 28, ghatTop - 94, 56, 14, 3); ctx.fill(); ctx.stroke();
        // Terracotta Oil Lamp Resting Atop Each Ghat Stone Pillar!
        ctx.fillStyle = '#B84A24';
        ctx.beginPath(); ctx.ellipse(gx, ghatTop - 96, 12, 5.2, 0, 0, Math.PI * 2); ctx.fill();
      }

      // 2. Hero Left Landmark: Maharishi's Thatched Gurukul Kutir!
      if (this.showKutirAndBanyan) {
        this._drawVedicParnakutiKutir(ctx, 278, ghatTop + 26, pal);
        // Hero Right Landmark: Monumental Sacred Banyan Tree (Vat-Vriksha)!
        this._drawSacredBanyanTree(ctx, 1625, ghatTop + 26, pal);
      }
    }

    _drawLayer4LiveKutirAndBanyanMotion(ctx, pal, t) {
      if (!this.showKutirAndBanyan) return;
      const wind = Math.max(0.30, this.windStrength);

      // 1. Live Swaying Fresh Mango-Leaf & Marigold Toran Across Kutir Porch!
      const x1 = 278 - 262, x2 = 278 + 262, topY = 850 - 292;
      const sag = 34 + Math.sin(t * 2.1) * (3 + wind * 3.5);
      const steps = 19;
      ctx.fillStyle = pal.leafMid; ctx.strokeStyle = pal.leafDeep; ctx.lineWidth = 0.9;
      for (let k = 1; k < steps; k += 2) {
        const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = topY + Math.sin(u * Math.PI) * sag;
        ctx.beginPath(); ctx.ellipse(fx - 4, fy + 8, 4.2, 10.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(fx + 4, fy + 8, 4.2, 10.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      for (let k = 1; k < steps; k++) {
        const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = topY + Math.sin(u * Math.PI) * sag;
        ctx.fillStyle = k % 3 === 0 ? '#FFFDF2' : (k % 2 === 0 ? pal.blossom1 : pal.blossom2);
        ctx.strokeStyle = '#6E2B04'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(fx, fy, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      // 2. Gently Curling White Morning/Evening Hearth Smoke Rising Behind Kutir Roof!
      if (this.showRiverMistSmoke) {
        ctx.save();
        for (let s = 0; s < 5; s++) {
          const life = (t * 0.22 + s * 0.20) % 1.0;
          const sx = 210 + life * (65 * wind) + Math.sin(life * 5 + s) * 18;
          const sy = 365 - life * 240;
          const r = 18 + life * 48;
          const a = Math.sin(life * Math.PI) * 0.16 * this.fxIntensity;
          this._drawEllipticalGlow(ctx, sx, sy, r, r * 0.72, [
            [0.0, `rgba(${pal.mistRgba}, ${a})`], [1.0, `rgba(${pal.mistRgba}, 0)`]
          ]);
        }
        ctx.restore();
      }

      // 3. Cascading Swaying Aerial Banyan Prop-Roots (Jata) Hanging From Massive Limbs!
      const rootSpots = [
        [1315, 365, 295, 1.1], [1395, 355, 345, 2.3], [1475, 375, 285, 3.7],
        [1735, 368, 325, 4.9], [1825, 378, 290, 6.2]
      ];
      ctx.save(); ctx.strokeStyle = pal.barkMid; ctx.lineCap = 'round';
      for (const R of rootSpots) {
        const sw = Math.sin(t * (1.7 + wind * 0.5) + R[3]) * (8 + wind * 12);
        ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.moveTo(R[0], R[1]);
        ctx.quadraticCurveTo(R[0] + sw * 0.45, R[1] + R[2] * 0.55, R[0] + sw, R[1] + R[2]); ctx.stroke();
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(R[0] + 10, R[1] + 12);
        ctx.quadraticCurveTo(R[0] + 10 + sw * 0.55, R[1] + R[2] * 0.5, R[0] + 14 + sw * 1.15, R[1] + R[2] * 0.86); ctx.stroke();
      }
      ctx.restore();

      // 4. Flickering Warm Diya Flames on Kutir Porch, Banyan Platform & Ghat Pillars!
      const flameScale = pal.isEvening ? 0.56 : 0.44;
      for (const dx of [68, 168, 388, 488]) this._drawFlickeringSacredFlame(ctx, dx, 804, flameScale, t + dx * 0.02);
      for (const dx of [1490, 1580, 1670, 1760]) this._drawFlickeringSacredFlame(ctx, dx, 788, flameScale, t + dx * 0.02);
      this._drawFlickeringSacredFlame(ctx, 655,  726, flameScale * 1.15, t + 0.5);
      this._drawFlickeringSacredFlame(ctx, 1265, 726, flameScale * 1.15, t + 2.1);
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): SWEPT ASHRAM COURTYARD (groundY = 936),
    //                         YAJNA-VEDI, PALM-LEAF VYASAPEETH & TULSI ALTAR!
    // ------------------------------------------------------------------------
    _drawSacredYajnaVedi(ctx, cx, baseY, pal) {
      ctx.save(); ctx.translate(cx, baseY);
      ctx.fillStyle = 'rgba(20, 8, 6, 0.52)';
      ctx.beginPath(); ctx.ellipse(0, 6, 98, 16, 0, 0, Math.PI * 2); ctx.fill();

      // 3 Stepped Mud-Brick & Ochre Vedic Yajna Altar Tiers
      const tiers = [
        { y: -14, w: 158, h: 16, c1: '#A83A22', c2: '#5E1B0E' },
        { y: -28, w: 132, h: 15, c1: '#C9562E', c2: '#782814' },
        { y: -42, w: 108, h: 15, c1: '#E09A54', c2: '#8A4E22' }
      ];
      for (const T of tiers) {
        const g = ctx.createLinearGradient(-T.w * 0.5, T.y, T.w * 0.5, T.y + T.h);
        g.addColorStop(0.0, T.c2); g.addColorStop(0.42, T.c1); g.addColorStop(0.76, T.c1); g.addColorStop(1.0, T.c2);
        ctx.fillStyle = g; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-T.w * 0.5, T.y, T.w, T.h, 3); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#240A05'; ctx.strokeStyle = pal.goldMid; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, -42, 46, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#5C2C14'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-24, -40); ctx.lineTo(22, -46); ctx.moveTo(24, -40); ctx.lineTo(-22, -46); ctx.stroke();
      ctx.fillStyle = '#FF5812'; ctx.beginPath(); ctx.ellipse(0, -43, 28, 6.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE07A'; ctx.beginPath(); ctx.ellipse(0, -44, 16, 3.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawValmikiVyasapeethAndKamandal(ctx, cx, baseY, pal) {
      // Carved Teak Vyasapeeth (Rehal Bookstand) with Palm-Leaf Tadpatra Ramayana + Brass Kamandal!
      ctx.save(); ctx.translate(cx, baseY);

      ctx.fillStyle = 'rgba(20, 8, 6, 0.48)';
      ctx.beginPath(); ctx.ellipse(-18, 5, 62, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(62, 5, 32, 9, 0, 0, Math.PI * 2); ctx.fill();

      // 1. Carved Crossed Wooden Rehal / Vyasapeeth Stand
      ctx.fillStyle = pal.woodLit; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-58, 2); ctx.lineTo(-14, -42); ctx.lineTo(22, 2); ctx.lineTo(8, 2);
      ctx.lineTo(-18, -26); ctx.lineTo(-44, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Cradle Top Resting Plank
      ctx.beginPath();
      ctx.moveTo(-66, -62); ctx.lineTo(-18, -38); ctx.lineTo(30, -62); ctx.lineTo(22, -52);
      ctx.lineTo(-18, -30); ctx.lineTo(-58, -52); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Sacred Palm-Leaf Tadpatra Ramayana Manuscript Resting Open on Vyasapeeth!
      ctx.fillStyle = '#F7E5B8'; ctx.strokeStyle = '#7A4E22'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-58, -66); ctx.lineTo(-18, -44); ctx.lineTo(22, -66); ctx.lineTo(18, -74);
      ctx.lineTo(-18, -52); ctx.lineTo(-54, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Tiny Crimson Silk Binding Ribbon + Peacock-Feather Quill Resting Beside Scroll!
      ctx.strokeStyle = '#C92030'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-18, -52); ctx.lineTo(-18, -44); ctx.stroke();
      ctx.strokeStyle = '#2B7A54'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(8, -56); ctx.quadraticCurveTo(32, -82, 46, -98); ctx.stroke();
      ctx.fillStyle = '#0D5296'; ctx.beginPath(); ctx.ellipse(46, -98, 9, 5.5, -0.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4CE0B3'; ctx.beginPath(); ctx.arc(46, -98, 3.2, 0, Math.PI * 2); ctx.fill();

      // 2. Sacred Burnished Brass Sage's Kamandal (Spouted Water Vessel with Handle)!
      const kG = ctx.createLinearGradient(40, -56, 84, 4);
      kG.addColorStop(0.0, pal.goldDark); kG.addColorStop(0.4, pal.goldBright); kG.addColorStop(1.0, pal.goldDark);
      ctx.fillStyle = kG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(52, -40); ctx.bezierCurveTo(34, -32, 34, -6, 52, 2);
      ctx.lineTo(72, 2); ctx.bezierCurveTo(90, -6, 90, -32, 72, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Graceful Arch Handle & Spout
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(62, -44, 15, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(82, -22); ctx.quadraticCurveTo(98, -28, 96, -42); ctx.stroke();
      ctx.restore();
    }

    _drawTulsiVrindavan(ctx, cx, baseY, pal) {
      ctx.save(); ctx.translate(cx, baseY);
      ctx.fillStyle = 'rgba(20, 8, 6, 0.48)';
      ctx.beginPath(); ctx.ellipse(0, 5, 58, 12, 0, 0, Math.PI * 2); ctx.fill();

      // Sculpted Terracotta-Ochre Stepped Tulsi Pedestal Planter
      const pG = ctx.createLinearGradient(-44, -95, 44, 2);
      pG.addColorStop(0.0, '#6E2A16'); pG.addColorStop(0.45, '#CC6238'); pG.addColorStop(1.0, '#4A180C');
      ctx.fillStyle = pG; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-48, -16, 96, 18, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-36, -16); ctx.lineTo(-30, -78); ctx.lineTo(30, -78); ctx.lineTo(36, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-44, -92, 88, 16, 3); ctx.fill(); ctx.stroke();

      // Delicate White Chalk Swastik Emblem on Front of Tulsi Altar
      ctx.strokeStyle = 'rgba(255, 248, 232, 0.78)'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-10, -48); ctx.lineTo(10, -48); ctx.moveTo(0, -58); ctx.lineTo(0, -38);
      ctx.moveTo(0, -58); ctx.lineTo(9, -58); ctx.moveTo(10, -48); ctx.lineTo(10, -39);
      ctx.moveTo(0, -38); ctx.lineTo(-9, -38); ctx.moveTo(-10, -48); ctx.lineTo(-10, -57); ctx.stroke();

      // Lush Green Holy Tulsi Plant Crown + Manjari Blossoms!
      this._drawPainterlyTreeCanopyMass(ctx, 0, -112, 48, 28, 77, pal);
      ctx.strokeStyle = '#759E48'; ctx.lineWidth = 1.8;
      for (const sx of [-22, -6, 10, 24]) {
        ctx.beginPath(); ctx.moveTo(sx, -124); ctx.lineTo(sx + sx * 0.15, -148); ctx.stroke();
      }
      // Small Clay Diya Niche on Tulsi Front Ledge
      ctx.fillStyle = '#B84A24';
      ctx.beginPath(); ctx.ellipse(0, -17, 10, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawDipastambhLamp(ctx, cx, botY, pal) {
      ctx.save();
      ctx.fillStyle = 'rgba(20, 8, 6, 0.50)';
      ctx.beginPath(); ctx.ellipse(cx, botY + 3, 52, 12, 0, 0, Math.PI * 2); ctx.fill();

      const g = ctx.createLinearGradient(cx - 24, botY - 220, cx + 24, botY);
      g.addColorStop(0, pal.goldDark); g.addColorStop(0.42, pal.goldBright); g.addColorStop(0.8, pal.goldMid); g.addColorStop(1, pal.goldDark);
      ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, botY, 36, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 21, botY - 4); ctx.lineTo(cx - 7.5, botY - 196); ctx.lineTo(cx + 7.5, botY - 196); ctx.lineTo(cx + 21, botY - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const tier of [{ y: botY - 96, w: 44 }, { y: botY - 150, w: 34 }, { y: botY - 194, w: 24 }]) {
        ctx.beginPath(); ctx.moveTo(cx - tier.w, tier.y); ctx.quadraticCurveTo(cx, tier.y + 15, cx + tier.w, tier.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx - 6, botY - 198); ctx.quadraticCurveTo(cx, botY - 226, cx, botY - 230); ctx.quadraticCurveTo(cx, botY - 226, cx + 6, botY - 198); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _bakeLayer5AshramCourtyard(ctx, pal) {
      const deckTop = 842;

      // 1. Warm Swept Earthy-Sandstone Ashram Courtyard Deck (Exact groundY = 936!)
      const flG = ctx.createLinearGradient(0, deckTop, 0, H + OY);
      flG.addColorStop(0.00, pal.floorDark);
      flG.addColorStop(0.16, pal.floorMid);
      flG.addColorStop(0.58, pal.floorLit);
      flG.addColorStop(1.00, pal.floorDeep);
      ctx.fillStyle = flG;
      ctx.fillRect(-OX, deckTop, BW, BH - deckTop + OY);

      // Carved Low Sandstone Riverbank Retaining Curb Along Courtyard Rear Rim
      ctx.fillStyle = pal.ghatLit; ctx.strokeStyle = pal.woodDark; ctx.lineWidth = 1.6;
      ctx.fillRect(-OX, deckTop - 8, BW, 14); ctx.strokeRect(-OX, deckTop - 8, BW, 14);

      // Warm Golden Morning Sunlight / Twilight Glow Pool Across Hero Courtyard Center!
      this._drawEllipticalGlow(ctx, W * 0.5, 936, 560, 120, [
        [0.00, `rgba(${pal.floorSunRgba}, ${pal.isEvening ? 0.22 : 0.34})`],
        [0.62, `rgba(${pal.floorSunRgba}, 0.08)`],
        [1.00, `rgba(${pal.floorSunRgba}, 0)`]
      ]);

      // Subtle Hand-Swept Earth & Worn Flagstone Texture Contours
      ctx.strokeStyle = 'rgba(72, 42, 22, 0.16)'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 20; i++) {
        const vx = -180 + MathUtils.hash(i * 19 + 3) * 2280;
        const vy = deckTop + 18 + MathUtils.hash(i * 23 + 7) * 240;
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.quadraticCurveTo(vx + 95, vy + 10, vx + 190, vy - 4); ctx.stroke();
      }

      // Delicate Auspicious White-Chalk & Ochre Lotus Alpana Centerpiece (Under Hero Sage Seat at groundY = 936!)
      ctx.save(); ctx.translate(W * 0.5, 938); ctx.scale(1.0, 0.23);
      ctx.strokeStyle = 'rgba(255, 248, 232, 0.44)'; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.arc(0, 0, 265, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 235, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 128, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        ctx.save(); ctx.rotate((i / 12) * Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 248, 232, 0.46)' : 'rgba(225, 118, 52, 0.42)';
        ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(0, -128); ctx.quadraticCurveTo(42, -184, 0, -234); ctx.quadraticCurveTo(-42, -184, 0, -128); ctx.closePath(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // 2. Grounded Sacred Ashram Props Flanking Center Stage Cleanly!
      if (this.showAshramProps) {
        this._drawTulsiVrindavan(ctx, 325, 926, pal);
        this._drawSacredYajnaVedi(ctx, 545, 944, pal);
        this._drawValmikiVyasapeethAndKamandal(ctx, 1365, 936, pal);
        this._drawDipastambhLamp(ctx, 1585, 930, pal);

        // Evening Clay Diyas Lining Courtyard Stone Rim
        for (const dx of [745, 865, 1055, 1175]) {
          ctx.fillStyle = '#B84A24';
          ctx.beginPath(); ctx.ellipse(dx, deckTop - 9, 9.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
        }
      }

      // 3. Fallen Yellow Marigold & Parijat Blossoms Scattered Softly Across Ashram Earth
      for (let i = 0; i < 34; i++) {
        const px = 110 + MathUtils.hash(i * 19 + 5) * 1700;
        const py = 866 + MathUtils.hash(i * 23 + 9) * 188;
        ctx.save(); ctx.translate(px, py); ctx.rotate(MathUtils.hash(i * 7) * Math.PI);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 214, 72, 0.80)' : (i % 3 === 1 ? 'rgba(255, 132, 42, 0.76)' : 'rgba(255, 250, 232, 0.78)');
        ctx.beginPath(); ctx.ellipse(0, 0, 6.8, 3.0, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    _drawLayer5LiveCourtyardFlames(ctx, pal, t) {
      if (!this.showAshramProps) return;
      const fireBoost = pal.isEvening ? 1.25 : 0.92;

      // 1. Sacred Yajna-Vedi Live Flames, Warm Floor Firelight & Aromatic Rising Smoke!
      const pulse = 1 + Math.sin(t * 11) * 0.06;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, 545, 938, 255 * pulse, 66 * pulse, [
        [0.00, `rgba(255, 192, 74, ${0.44 * fireBoost * this.fxIntensity})`],
        [0.55, `rgba(255, 122, 24, ${0.18 * fireBoost * this.fxIntensity})`],
        [1.00, 'rgba(255, 80, 0, 0)']
      ]);
      ctx.restore();

      this._drawFlickeringSacredFlame(ctx, 529, 902, 0.88, t + 0.5);
      this._drawFlickeringSacredFlame(ctx, 561, 902, 0.90, t + 1.9);
      this._drawFlickeringSacredFlame(ctx, 545, 902, 1.38, t);

      if (this.showRiverMistSmoke) {
        ctx.save();
        for (let s = 0; s < 4; s++) {
          const life = (t * 0.30 + s * 0.25) % 1.0;
          const sx = 545 + Math.sin(life * 5 + s * 2) * (12 + life * 20) + this.windStrength * life * 24;
          const sy = 868 - life * 170;
          const r = 14 + life * 34;
          const a = Math.sin(life * Math.PI) * 0.16 * this.fxIntensity;
          this._drawEllipticalGlow(ctx, sx, sy, r, r * 0.72, [
            [0.0, `rgba(255, 244, 220, ${a})`], [1.0, 'rgba(255, 232, 198, 0)']
          ]);
        }
        ctx.restore();
      }

      // 2. Tulsi Altar Diya + Brass Dipastambh Multi-Tier Oil Lamps + Courtyard Curb Diyas!
      this._drawFlickeringSacredFlame(ctx, 325, 906, pal.isEvening ? 0.55 : 0.42, t + 1.1);

      const dcx = 1585, dbot = 930;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, dcx, dbot, 175, 42, [
        [0.0, `rgba(255, 202, 88, ${0.36 * fireBoost * this.fxIntensity})`],
        [1.0, 'rgba(255, 145, 30, 0)']
      ]);
      ctx.restore();
      for (const [idx, pt] of [
        [dcx - 39, dbot - 97], [dcx + 39, dbot - 97], [dcx - 30, dbot - 151], [dcx + 30, dbot - 151],
        [dcx - 21, dbot - 195], [dcx + 21, dbot - 195], [dcx, dbot - 230]
      ].entries()) {
        this._drawFlickeringSacredFlame(ctx, pt[0], pt[1], pal.isEvening ? 0.56 : 0.44, t + idx * 0.9);
      }

      for (const dx of [745, 865, 1055, 1175]) {
        this._drawFlickeringSacredFlame(ctx, dx, 830, pal.isEvening ? 0.50 : 0.36, t + dx * 0.02);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: SERENE TAMASA RIVERBANK MIST BEHIND STAGE CHARACTERS
    // ------------------------------------------------------------------------
    _drawLayer6TamasaMist(ctx, pal, t) {
      if (!this.showRiverMistSmoke) return;
      const wind = Math.max(0.35, this.windStrength);
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * (14 + i * 3) * wind) % (BW + 420)) - OX - 210;
        const my = 818 + Math.sin(t * 0.85 + i * 1.4) * 12;
        this._drawEllipticalGlow(ctx, mx, my, 390, 68, [
          [0.00, `rgba(${pal.mistRgba}, ${0.26 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.10 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): FOREGROUND BANYAN BOUGHS & GARDEN SHRUBS
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundAnchors(ctx, pal) {
      // Subtle Sculpted Mossy Riverbank Corner Stones Framing Extreme Bottom Corners ONLY!
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.fillStyle = pal.barkDark;
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(-OX, 1280); ctx.lineTo(-OX, 955); ctx.lineTo(-85, 978);
          ctx.lineTo(18, 1012); ctx.lineTo(120, 1048); ctx.lineTo(195, 1280);
        } else {
          ctx.moveTo(W + OX, 1280); ctx.lineTo(W + OX, 950); ctx.lineTo(W + 85, 976);
          ctx.lineTo(W - 18, 1010); ctx.lineTo(W - 120, 1046); ctx.lineTo(W - 195, 1280);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    _drawForegroundCornerBough(ctx, rootX, rootY, dir, pal, t, seed, isBanyan = false) {
      const wind = Math.max(0.30, this.windStrength);
      ctx.save();
      ctx.translate(rootX, rootY); ctx.scale(dir, 1);
      ctx.rotate(Math.sin(t * 1.7 + seed) * (0.026 + wind * 0.024));

      ctx.strokeStyle = pal.barkDark; ctx.lineWidth = isBanyan ? 15 : 11; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-40, -25); ctx.bezierCurveTo(95, 18, 215, 38, 345, 110); ctx.stroke();
      ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(118, 26); ctx.quadraticCurveTo(188, 104, 240, 166); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(205, 48); ctx.quadraticCurveTo(285, 28, 365, 52); ctx.stroke();

      // Cascading Foreground Aerial Banyan Tendrils on Right Upper Bough!
      if (isBanyan) {
        ctx.strokeStyle = pal.barkMid; ctx.lineWidth = 3.2;
        for (const ax of [125, 235, 315]) {
          const sw = Math.sin(t * 2.1 + ax * 0.02) * (10 + wind * 10);
          ctx.beginPath(); ctx.moveTo(ax, 42); ctx.quadraticCurveTo(ax + sw * 0.5, 155, ax + sw, 265); ctx.stroke();
        }
      }

      const nodes = [[88, 24], [158, 54], [218, 114], [242, 162], [268, 62], [326, 102], [352, 50]];
      nodes.forEach((N, idx) => {
        const [lx, ly] = N;
        const fl = Math.sin(t * 2.4 + idx + seed) * 0.06;
        for (const a of [-0.65, 0.15, 0.95]) {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + fl);
          ctx.fillStyle = idx % 2 === 0 ? pal.leafDark : pal.leafMid;
          ctx.beginPath(); ctx.ellipse(22, 0, 26, 9.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        if (!isBanyan) {
          // Golden-Orange Kadamba / Marigold Blossoms on Left Bough
          ctx.fillStyle = idx % 2 === 0 ? pal.blossom1 : pal.blossom2;
          ctx.beginPath(); ctx.arc(lx + 8, ly + 8, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFF8C8'; ctx.beginPath(); ctx.arc(lx + 6, ly + 6, 2.8, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();
    }

    _drawLayer7LiveForegroundBoughs(ctx, pal, t) {
      if (!this.showForeFoliage) return;
      const wind = Math.max(0.30, this.windStrength);

      // 1. Upper Corner Banyan & Kadamba Boughs
      this._drawForegroundCornerBough(ctx, -30, 32,  1, pal, t, 1.2, false);
      this._drawForegroundCornerBough(ctx, W + 30, 22, -1, pal, t + 1.5, 4.3, true);

      // 2. Blooming Lower Corner Ashram Garden Shrubs (Marigold & Sacred Red Hibiscus!)
      for (const side of [-1, 1]) {
        const bx = side < 0 ? 78 : W - 78;
        for (let b = 0; b < 9; b++) {
          const sw = Math.sin(t * (2.4 + wind * 0.6) + b * 0.8 + side) * (7 + wind * 9);
          const gx = bx + (b - 4) * 20, gh = 78 + (b % 3) * 32;
          const tx = gx + sw + side * (-14 - b * 2), ty = 1096 - gh;
          ctx.fillStyle = b % 2 === 0 ? pal.leafDeep : pal.leafDark;
          ctx.beginPath();
          ctx.moveTo(gx - 6, 1098); ctx.quadraticCurveTo(gx + sw * 0.4, 1098 - gh * 0.55, tx, ty);
          ctx.quadraticCurveTo(gx + sw * 0.4 + 9, 1098 - gh * 0.50, gx + 7, 1098); ctx.closePath(); ctx.fill();

          // Sacred Red Hibiscus & Marigold Blooms Along Garden Corner Shrubs
          if (b % 3 === 1) {
            ctx.fillStyle = b === 4 ? pal.hibiscus : pal.blossom1;
            ctx.beginPath(); ctx.arc(tx, ty, 6.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = pal.blossom2; ctx.beginPath(); ctx.arc(tx, ty, 2.4, 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): DEVOTIONAL LIGHT WRAP, CRANES, FIREFLIES & VIGNETTE!
    // ------------------------------------------------------------------------
    _drawLayer8FrontGlowFirefliesAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.30, this.windStrength);

      // 1. Ultra-Soft Wide Atmospheric Light Wrap OVER Stage
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 180, 1220, 720, [
        [0.00, `rgba(${pal.glowRgba}, ${(pal.isEvening ? 0.08 : 0.14) * fx})`],
        [0.52, `rgba(${pal.glowRgba}, 0.04)`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      if (this.showFirefliesBirds) {
        if (!pal.isEvening) {
          // DAWN: Graceful White River Cranes Gliding Over the Sacred Tamasa!
          ctx.save();
          ctx.strokeStyle = pal.birdCol; ctx.lineCap = 'round';
          for (let i = 0; i < 5; i++) {
            const bx = ((i * 390 + t * (34 + (i % 3) * 11)) % (W + 320)) - 160;
            const by = 188 + (i % 3) * 52 + Math.sin(t * 1.8 + i * 1.5) * 10;
            const flap = Math.sin(t * (4.2 + (i % 3) * 0.6) + i * 2.0) * 6;
            const sc = 0.68 + (i % 3) * 0.20;
            ctx.lineWidth = 2.2 * sc;
            ctx.beginPath();
            ctx.moveTo(bx - 16 * sc, by - flap * sc);
            ctx.quadraticCurveTo(bx - 6 * sc, by - 5 * sc, bx, by);
            ctx.quadraticCurveTo(bx + 6 * sc, by - 5 * sc, bx + 16 * sc, by - flap * sc);
            ctx.stroke();
          }
          ctx.restore();

          // Dawn Illuminated Golden Morning Pollen & Sacred Incense Dust Motes
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 30; i++) {
            const s = i + 23;
            const life = (t * (0.14 + MathUtils.hash(s * 3) * 0.18) + MathUtils.hash(s * 7)) % 1.0;
            const sx = ((MathUtils.hash(s * 13) * (W + 200) + life * 220 * wind) % (W + 200)) - 100;
            const sy = 220 + MathUtils.hash(s * 11) * 760 - life * 110 + Math.sin(t * 1.6 + i) * 20;
            const a = Math.sin(life * Math.PI) * 0.65 * fx;
            this._drawEllipticalGlow(ctx, sx, sy, 5.5, 5.5, [
              [0.0, `rgba(255, 250, 214, ${a})`], [1.0, 'rgba(255, 218, 128, 0)']
            ]);
          }
          ctx.restore();
        } else {
          // EVENING SANDHYA: Magical Golden-Lime Twilight Fireflies (Jugnu) + Warm Rising Yajna Sparks!
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 28; i++) {
            const s = i + 41;
            const fxPos = MathUtils.hash(s * 13) * W + Math.sin(t * (0.9 + (i % 4) * 0.25) + i * 2.1) * 58;
            const fyPos = 420 + MathUtils.hash(s * 17) * 580 + Math.cos(t * (1.1 + (i % 3) * 0.3) + i * 1.7) * 34;
            const blink = Math.pow(Math.sin(t * (2.2 + MathUtils.hash(s * 5) * 1.8) + i * 2.9) * 0.5 + 0.5, 2.5);
            if (blink > 0.08) {
              this._drawEllipticalGlow(ctx, fxPos, fyPos, 15, 15, [
                [0.00, `rgba(245, 255, 185, ${blink * 0.92 * fx})`],
                [0.35, `rgba(205, 245, 112, ${blink * 0.48 * fx})`],
                [1.00, 'rgba(140, 210, 80, 0)']
              ]);
            }
          }
          // Warm Rising Yajna Embers
          for (let i = 0; i < 16; i++) {
            const s = i + 83;
            const life = (t * (0.18 + MathUtils.hash(s * 3) * 0.20) + MathUtils.hash(s * 7)) % 1.0;
            const sx = 545 + (MathUtils.hash(s * 11) - 0.5) * 260 + Math.sin(t * 2.2 + i) * 26;
            const sy = 920 - life * 540;
            const a = Math.sin(life * Math.PI) * 0.80 * fx;
            this._drawEllipticalGlow(ctx, sx, sy, 6.0, 6.0, [
              [0.0, `rgba(255, 232, 145, ${a})`], [1.0, 'rgba(255, 130, 36, 0)']
            ]);
          }
          ctx.restore();
        }
      }

      // 3. Balanced Devotional Cinema Vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, ${pal.isEvening ? 0.52 : 0.42})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    // ------------------------------------------------------------------------
    // SHARED SACRED FLAME HELPER
    // ------------------------------------------------------------------------
    _drawFlickeringSacredFlame(ctx, x, y, sc, t) {
      const f = 1 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.05;
      const sway = Math.sin(t * 11) * 3.0 * this.windStrength;
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, 0, -18, 56 * f, 56 * f, [
        [0.0, `rgba(255, 232, 130, ${0.72 * this.fxIntensity})`],
        [0.5, `rgba(255, 132, 28, ${0.32 * this.fxIntensity})`],
        [1.0, 'rgba(255, 80, 0, 0)']
      ]);
      ctx.restore();

      ctx.fillStyle = '#FF7A18';
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-11, -18, sway, -38 * f); ctx.quadraticCurveTo(11, -18, 9, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFF7B8';
      ctx.beginPath(); ctx.moveTo(-4.5, -1); ctx.quadraticCurveTo(-5.5, -12, sway * 0.5, -24 * f); ctx.quadraticCurveTo(5.5, -12, 4.5, -1); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetAshram = SetAshram;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Ashram = SetAshram;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetAshram;
  }
})(typeof window !== 'undefined' ? window : globalThis);