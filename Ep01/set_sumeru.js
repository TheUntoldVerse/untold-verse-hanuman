/**
 * ============================================================================
 * SET 4 (v2.0 CINEMA OVERHAUL): set_sumeru.js — SWARNA SUMERU PARVAT (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 1, 4 & 6 Exact Script Fidelity:
 *   - Part 4: "समय आने पर उनका विवाह महापराक्रमी और यशस्वी वानर-श्रेष्ठ केसरी
 *              के साथ हुआ। वाल्मीकि रामायण के उत्तर कांड में महर्षि अगस्त्य बताते
 *              हैं कि हनुमान जी के पिता केसरी सुमेरु पर्वत पर राज्य करते थे — वह
 *              दिव्य सुमेरु पर्वत, जिसे स्वयं सूर्यदेव के वरदान से स्वर्ण जैसी आभा
 *              प्राप्त हुई थी। इसी स्वर्णिम पर्वत पर केसरी और अंजना निवास करते थे।"
 *   - Part 6: "महापराक्रमी केसरी का वानर कुल... केसरीनंदन!"
 *
 * v2.0 Cinema Overhaul Fixes:
 *   - Replaced Single-Pillar Mushroom Lamps in Golden Kingdom with Grand Royal
 *     Double-Pillar Vedic Chhatri Pavilions + Zero Flag/Pillar Overlap!
 *   - Rebuilt Swarna Sumeru Mountain with High-Resolution Organic Alpine Ridges,
 *     Curved Sunlit Metallic-Gold Spurs (Zero Abrupt Polygon Cutoffs!), Lush
 *     Terraced Foothills & Natural Misty Broken Cliff Waterfalls (Zero Spikes!)
 *   - Replaced Flat Cardboard Citadel Walls & Round Olive-Ball Trees with Multi-
 *     Tiered Cliffside Burj Towers, Carved Jharokha Balconies & Organic Foliage!
 *   - Moved Carved Stone Balustrade onto Unified L4 Gallery Plinth Cleanly
 *     Between Pillars (ZERO Parallax Slicing Across Pillar Bases!)
 *   - Grounded Pleated Banarasi Mandap Drapes Down to Plinth with Golden Zari
 *     Tie-Backs + Fixed Foreground Column Blocks, Clipped 3D Floral Wraps &
 *     Zero Toran/Mandap Roof Collisions!
 *   - Upgraded Billowing Sunlit Cumulus Clouds, Marble Floor Reflections &
 *     Sculpted Multi-Tier Brass Dipastambh + Detailed Vedic Havan-Kund!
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
  // 2. TWO PAINTERLY SWARNA SUMERU CINEMA PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    golden_kingdom: {
      groundY: 936,
      horizonY: 575,
      charLighting: 'sumeru_gold',
      skyStops: ['#12204E', '#3A3E7A', '#A35A50', '#EB9E42', '#FFF1B8'],
      celestialX: 960, celestialY: 222, celestialR: 78,
      sunCore: '#FFFFFF', sunEdge: '#FFD666', glowRgba: '255, 226, 136',
      starAlpha: 0.30,
      cirrusCol: 'rgba(255, 234, 174, 0.26)',
      cloudRim: '#FFFEE6', cloudTop: '#FFE4A8', cloudMid: '#C9896B', cloudDeep: '#664159',
      peakGoldBright: '#FFE999', peakGoldMid: '#DDA03A', peakGoldDark: '#9A601E', peakShadow: '#57363E', peakDeep: '#2C1B2A',
      farHillLit: '#C48A56', farHillMid: '#7D514F', farHillDark: '#472E3E', valleyMistRgba: '255, 224, 160',
      citadelWallLit: '#F7D294', citadelWallMid: '#C99052', citadelWallDark: '#693E2B', citadelGold: '#FFD65E', citadelWindow: '#FFF6BA',
      bannerMain: '#C91C32', bannerTrim: '#FFD65E',
      waterfallCol: 'rgba(255, 246, 212, 0.72)', waterfallMistRgba: '255, 232, 180',
      marbleLight: '#FFF6E6', marbleMid: '#E8CBA5', marbleShadow: '#B08463', marbleDeep: '#5E3D34',
      goldBright: '#FFF8C7', goldMid: '#F0B635', goldDark: '#854B08', goldOutline: '#452204',
      curtainLight: '#D1243E', curtainBase: '#8C1028', curtainDark: '#470512',
      gemMain: '#00C2E0', gemLight: '#C9FCFF', gemDark: '#064761',
      gemRuby: '#E31B36', gemRubyLight: '#FFB5C0', gemRubyDark: '#5E0412',
      floorLight: '#FCECD2', floorMid: '#DFBE96', floorDark: '#997054', inlayGold: '#E8A832',
      foreDark: '#1F1114', foreMid: '#4D2C1E', foreGold: '#DE9F32',
      foliageDark: '#132B1E', foliageMid: '#244E31', foliageLit: '#548540',
      blossomCol1: '#FF7B24', blossomCol2: '#FFD64D',
      mistRgba: '255, 228, 175', sparkRgba: '255, 238, 155',
      vignetteRgba: '28, 14, 16',
      isVivah: false
    },

    vivah_mandap: {
      groundY: 936,
      horizonY: 575,
      charLighting: 'sumeru_gold',
      skyStops: ['#141038', '#52224E', '#B3433D', '#ED943B', '#FFE59C'],
      celestialX: 1110, celestialY: 248, celestialR: 74,
      sunCore: '#FFFDF0', sunEdge: '#FFB847', glowRgba: '255, 206, 114',
      starAlpha: 0.48,
      cirrusCol: 'rgba(255, 214, 148, 0.25)',
      cloudRim: '#FFF4C8', cloudTop: '#FFC27A', cloudMid: '#AC525C', cloudDeep: '#482040',
      peakGoldBright: '#FFDC80', peakGoldMid: '#D1892E', peakGoldDark: '#8C4D1A', peakShadow: '#4C2736', peakDeep: '#241122',
      farHillLit: '#B36E46', farHillMid: '#6E3B46', farHillDark: '#3E2133', valleyMistRgba: '255, 206, 144',
      citadelWallLit: '#F0BC7A', citadelWallMid: '#B87846', citadelWallDark: '#5C3126', citadelGold: '#FFC84D', citadelWindow: '#FFF3A8',
      bannerMain: '#D61E34', bannerTrim: '#FFE066',
      waterfallCol: 'rgba(255, 234, 188, 0.68)', waterfallMistRgba: '255, 214, 155',
      marbleLight: '#FFF0D9', marbleMid: '#DFBA94', marbleShadow: '#A17357', marbleDeep: '#522E2B',
      goldBright: '#FFF5B8', goldMid: '#EBAC2A', goldDark: '#7D4206', goldOutline: '#3D1B03',
      curtainLight: '#DC2440', curtainBase: '#960E28', curtainDark: '#4A0412',
      gemMain: '#00C8E0', gemLight: '#D0FCFF', gemDark: '#064860',
      gemRuby: '#EB1A38', gemRubyLight: '#FFB8C2', gemRubyDark: '#5E0312',
      floorLight: '#F7E0C1', floorMid: '#D4AD84', floorDark: '#8A5D46', inlayGold: '#E6A028',
      foreDark: '#1E0D12', foreMid: '#4A241A', foreGold: '#D9942A',
      foliageDark: '#11261B', foliageMid: '#1F472B', foliageLit: '#4C7D39',
      blossomCol1: '#FF6B1A', blossomCol2: '#FFD23F',
      mistRgba: '255, 210, 148', sparkRgba: '255, 224, 128',
      vignetteRgba: '28, 9, 16',
      isVivah: true
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetSumeru (v2.0 Studio-Locked Cinema Overhaul)
  // --------------------------------------------------------------------------
  class SetSumeru {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'golden_kingdom';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.85;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showCitadelAndFlags = options.showCitadelAndFlags !== undefined ? options.showCitadelAndFlags : true;
      this.showMountainCascades = options.showMountainCascades !== undefined ? options.showMountainCascades : true;
      this.showHavanAndKalash = options.showHavanAndKalash !== undefined ? options.showHavanAndKalash : true;
      this.showMandapGarlands = options.showMandapGarlands !== undefined ? options.showMandapGarlands : true;
      this.showAshokaBoughs = options.showAshokaBoughs !== undefined ? options.showAshokaBoughs : true;
      this.showPetalsAndSparks = options.showPetalsAndSparks !== undefined ? options.showPetalsAndSparks : true;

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
        label: '👑 Swarna Sumeru',
        groundY: 936,
        modes: [
          { id: 'golden_kingdom', label: '👑 Golden Kingdom',     groundY: 936, charLighting: 'sumeru_gold' },
          { id: 'vivah_mandap',   label: '🌺 Royal Vivah Mandap', groundY: 936, charLighting: 'sumeru_gold' }
        ],
        toggles: [
          { key: 'showCitadelAndFlags',  label: 'Show Kesari Citadel & Royal Flags' },
          { key: 'showMountainCascades', label: 'Show Golden Cliff Waterfalls' },
          { key: 'showHavanAndKalash',   label: 'Show Havan-Kund, Kalash & Lamps' },
          { key: 'showMandapGarlands',   label: 'Show Toran Garlands, Drapes & Bells' },
          { key: 'showAshokaBoughs',     label: 'Show Fore Ashoka & Mango Boughs' },
          { key: 'showPetalsAndSparks',  label: 'Show Wedding Petals, Sparks & Birds' }
        ],
        layerNames: [
          'L1 Solar Sky', 'L2 Gilded Clouds', 'L3 Swarna Sumeru',
          'L4 Citadel / Mandap', 'L5 Royal Terrace', 'L6 Golden Mist',
          'L7 Fore Columns', 'L8 Light & Petals'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.golden_kingdom).groundY;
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
      const key = `${this.mode}|${this.showCitadelAndFlags}|${this.showMountainCascades}|${this.showHavanAndKalash}|${this.showMandapGarlands}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._forePillarCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.golden_kingdom;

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
      this._bakeLayer3SwarnaSumeru(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4CitadelAndMandap(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5RoyalTerrace(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._forePillarCanvas);
      this._bakeLayer7ForegroundColumns(fore.ctx, pal);
      this._forePillarCanvas = fore.canvas;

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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.golden_kingdom;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1SolarSky(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2GildedClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.26);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveSolarShimmerAndMist(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.56);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveDetails(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveTerraceFlames(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.84);
        this._drawLayer6GoldenMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.golden_kingdom;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._forePillarCanvas) ctx.drawImage(this._forePillarCanvas, -OX, -OY);
        this._drawLayer7LiveForeground(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontAtmosphereAndPetals(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: SURYADEV-BLESSED GOLDEN SKY DOME & SOLAR HALO
    // ------------------------------------------------------------------------
    _drawLayer1SolarSky(ctx, pal, t) {
      const hY = pal.horizonY + 140;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.26, pal.skyStops[1]);
      sky.addColorStop(0.54, pal.skyStops[2]);
      sky.addColorStop(0.80, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      // Subtle Twinkling Stars Near Upper Zenith
      for (let i = 0; i < 64; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 5) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 9) * 360;
        const r = 0.8 + MathUtils.hash(i * 7 + 3) * 1.5;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.1) + i * 2.7) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 400, 0, 1);
        ctx.fillStyle = `rgba(255, 245, 205, ${tw * fade * pal.starAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      // Expansive Solar Halo (GPU-Safe Native-Radius Elliptical Glow!)
      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.2) * 0.028;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 11.4 * pulse, rad * 6.6 * pulse, [
        [0.00, `rgba(${pal.glowRgba}, ${0.72 * this.fxIntensity})`],
        [0.25, `rgba(${pal.glowRgba}, ${0.34 * this.fxIntensity})`],
        [0.60, `rgba(${pal.glowRgba}, ${0.12 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      // Radiant Suryadev Solar Disc
      ctx.save();
      const discG = ctx.createRadialGradient(cx - rad * 0.14, cy - rad * 0.14, rad * 0.06, cx, cy, rad);
      discG.addColorStop(0.00, pal.sunCore);
      discG.addColorStop(0.70, pal.sunEdge);
      discG.addColorStop(1.00, `rgba(${pal.glowRgba}, 0)`);
      ctx.fillStyle = discG;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 2: BILLOWING SUN-GILDED CUMULUS CLOUDS (ZERO PANCAKE STRIPES!)
    // ------------------------------------------------------------------------
    _drawPainterlyGoldenCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = alpha;

      const bumps = 6 + Math.floor(MathUtils.hash(seed * 3) * 3);
      const hw = width * 0.5;
      const pts = [];
      for (let i = 0; i <= bumps; i++) {
        const u = i / bumps;
        const x = -hw + u * width;
        const env = Math.pow(Math.sin(u * Math.PI), 0.70);
        const asym = 0.55 + 0.72 * MathUtils.hash(seed * 17 + i * 11);
        pts.push({ x, y: -env * height * asym });
      }

      const traceCloud = () => {
        ctx.beginPath();
        ctx.moveTo(-hw, 6);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (16 + MathUtils.hash(seed * 29 + i * 7) * 32) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift, p1.x, p1.y);
        }
        const b1 = 14 + MathUtils.hash(seed * 41) * 14;
        const b2 = 22 + MathUtils.hash(seed * 43) * 14;
        const b3 = 14 + MathUtils.hash(seed * 47) * 12;
        ctx.quadraticCurveTo(hw * 0.70, b1, hw * 0.34, b1 * 0.50);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.54);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 6);
        ctx.closePath();
      };

      // Smooth Luminous Volumetric Cloud Body Fill (No Harsh Mid-Stripe!)
      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.18, 0, 28);
      bg.addColorStop(0.00, pal.cloudRim);
      bg.addColorStop(0.28, pal.cloudTop);
      bg.addColorStop(0.68, pal.cloudMid);
      bg.addColorStop(1.00, pal.cloudDeep);
      ctx.fillStyle = bg;
      ctx.fill();

      // Clipped Soft Sculpted Warm Sun-Kissed Underbelly + Crisp Top Rim
      ctx.save();
      traceCloud();
      ctx.clip();

      // Soft warm horizon bounce light along lowest rim
      const bounceG = ctx.createLinearGradient(0, -height * 0.20, 0, 30);
      bounceG.addColorStop(0.0, 'rgba(255, 224, 150, 0)');
      bounceG.addColorStop(0.7, pal.cloudTop);
      bounceG.addColorStop(1.0, pal.cloudRim);
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = bounceG;
      ctx.fillRect(-hw - 10, -height * 0.25, width + 20, height * 0.3 + 42);

      // Luminous top crest rim stroke along cloud silhouette
      ctx.globalAlpha = 0.72;
      ctx.strokeStyle = pal.cloudRim;
      ctx.lineWidth = 4.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y + 2);
      for (let i = 0; i < bumps; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        const mx = (p0.x + p1.x) * 0.5;
        const lift = (16 + MathUtils.hash(seed * 29 + i * 7) * 32) * Math.sin(((i + 0.5) / bumps) * Math.PI);
        ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift + 2, p1.x, p1.y + 2);
      }
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2GildedClouds(ctx, pal, t) {
      const spd = 7 + this.windStrength * 9;

      // Sweeping High Cirrus Golden Ribbons
      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 340 + t * spd * 0.25) % (BW + 440)) - OX - 220;
        const cy = 34 + (i % 4) * 42;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      const clouds = [
        { x: 180,  y: 225, w: 620, h: 112, sp: 0.45, a: 0.80, s: 13 },
        { x: 840,  y: 148, w: 660, h: 100, sp: 0.34, a: 0.66, s: 29 },
        { x: 1540, y: 205, w: 640, h: 114, sp: 0.54, a: 0.82, s: 47 },
        { x: 2060, y: 268, w: 580, h: 98,  sp: 0.60, a: 0.76, s: 61 },
        { x: 350,  y: 412, w: 720, h: 102, sp: 0.72, a: 0.76, s: 79 },
        { x: 1580, y: 418, w: 700, h: 100, sp: 0.66, a: 0.76, s: 91 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 840;
        const dx = ((C.x + t * spd * C.sp + 420) % wrapW) - 420 - OX * 0.45;
        this._drawPainterlyGoldenCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.horizonY - 55, 960, 220, [
        [0.00, `rgba(${pal.glowRgba}, ${0.30 * this.fxIntensity})`],
        [0.50, `rgba(${pal.glowRgba}, ${0.10 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): ORGANIC PAINTERLY SWARNA SUMERU ALPINE RANGE!
    //         (ZERO Origami Polygons & ZERO Needle-Spike Waterfalls!)
    // ------------------------------------------------------------------------
    _drawOrganicAlpineSpur(ctx, peakX, peakY, leftSpan, rightSpan, baseY, litSide, pal, alpha = 1.0) {
      // Sculpted Multi-Curved Mountain Massif with Seamless Curved Ridge Spine & Soft Shading!
      const lx = peakX - leftSpan, rx = peakX + rightSpan;
      const tracePeak = () => {
        ctx.beginPath();
        ctx.moveTo(lx, baseY);
        ctx.bezierCurveTo(
          lx + leftSpan * 0.28, baseY - (baseY - peakY) * 0.34,
          peakX - leftSpan * 0.34, peakY + (baseY - peakY) * 0.22,
          peakX, peakY
        );
        ctx.bezierCurveTo(
          peakX + rightSpan * 0.34, peakY + (baseY - peakY) * 0.20,
          rx - rightSpan * 0.28, baseY - (baseY - peakY) * 0.36,
          rx, baseY
        );
        ctx.closePath();
      };

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Seamless Vertical Golden-to-Bronze Base Gradient
      tracePeak();
      const baseG = ctx.createLinearGradient(peakX, peakY, peakX, baseY);
      baseG.addColorStop(0.00, pal.peakGoldMid);
      baseG.addColorStop(0.45, pal.peakGoldDark);
      baseG.addColorStop(0.84, pal.peakShadow);
      baseG.addColorStop(1.00, pal.peakDeep);
      ctx.fillStyle = baseG;
      ctx.fill();

      // 2. Clipped Curved Organic Sunlit Face vs Shadowed Canyon Extending All the Way to baseY!
      ctx.save();
      tracePeak();
      ctx.clip();

      // Curved geological ridge spine winding organically down the mountain!
      const spineX1 = peakX - litSide * (leftSpan * 0.08);
      const spineY1 = MathUtils.lerp(peakY, baseY, 0.34);
      const spineX2 = peakX + litSide * (rightSpan * 0.07);
      const spineY2 = MathUtils.lerp(peakY, baseY, 0.68);
      const spineEnd = peakX - litSide * (leftSpan * 0.12);

      // Blazing Suryadev Sunlit Golden Face (Right or Left depending on litSide!)
      const litEdgeX = litSide > 0 ? rx + 40 : lx - 40;
      const litG = ctx.createLinearGradient(peakX, peakY, peakX + litSide * (rightSpan * 0.72), baseY * 0.96);
      litG.addColorStop(0.00, pal.peakGoldBright);
      litG.addColorStop(0.38, pal.peakGoldMid);
      litG.addColorStop(0.78, pal.peakGoldDark);
      litG.addColorStop(1.00, pal.peakShadow);
      ctx.fillStyle = litG;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY - 10);
      ctx.bezierCurveTo(spineX1, spineY1, spineX2, spineY2, spineEnd, baseY + 20);
      ctx.lineTo(litEdgeX, baseY + 20);
      ctx.lineTo(litEdgeX, peakY - 10);
      ctx.closePath(); ctx.fill();

      // Secondary Curved Sunlit Sub-Ridge Buttress on Shadowed Flank (Adds Realism!)
      ctx.fillStyle = pal.peakGoldDark; ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(peakX - litSide * leftSpan * 0.24, peakY + (baseY - peakY) * 0.24);
      ctx.bezierCurveTo(
        peakX - litSide * leftSpan * 0.42, peakY + (baseY - peakY) * 0.56,
        peakX - litSide * leftSpan * 0.55, baseY - 60,
        peakX - litSide * leftSpan * 0.70, baseY + 20
      );
      ctx.lineTo(peakX - litSide * leftSpan * 0.25, baseY + 20);
      ctx.quadraticCurveTo(peakX - litSide * leftSpan * 0.20, peakY + (baseY - peakY) * 0.55, peakX - litSide * leftSpan * 0.24, peakY + (baseY - peakY) * 0.24);
      ctx.closePath(); ctx.fill();

      // Deep Curved Atmospheric Shadow Gully Next to Spine (Softly Fading Into Valley Base!)
      const shG = ctx.createLinearGradient(peakX, peakY, peakX - litSide * leftSpan * 0.5, baseY);
      shG.addColorStop(0.0, 'rgba(38, 20, 32, 0.36)');
      shG.addColorStop(0.65, 'rgba(38, 20, 32, 0.22)');
      shG.addColorStop(1.0, 'rgba(38, 20, 32, 0)');
      ctx.fillStyle = shG; ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.bezierCurveTo(spineX1, spineY1, spineX2, spineY2, spineEnd, baseY + 20);
      ctx.lineTo(peakX - litSide * leftSpan * 0.48, baseY + 20);
      ctx.bezierCurveTo(peakX - litSide * leftSpan * 0.32, spineY2, peakX - litSide * leftSpan * 0.16, spineY1, peakX, peakY);
      ctx.closePath(); ctx.fill();

      // Soft Sunlit Metallic Rim Kissing the Upper Mountain Crest!
      ctx.strokeStyle = pal.peakGoldBright; ctx.globalAlpha = 0.68; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(peakX - leftSpan * 0.42, peakY + (baseY - peakY) * 0.26);
      ctx.quadraticCurveTo(peakX - leftSpan * 0.18, peakY + (baseY - peakY) * 0.08, peakX, peakY + 2);
      ctx.quadraticCurveTo(peakX + rightSpan * 0.20, peakY + (baseY - peakY) * 0.08, peakX + rightSpan * 0.46, peakY + (baseY - peakY) * 0.28);
      ctx.stroke();

      // Soft Valley Mist Wash Seamlessly Blending Mountain Base Into Valley Fog (ZERO Hard Cutoffs!)
      const mFade = ctx.createLinearGradient(0, baseY - 140, 0, baseY);
      mFade.addColorStop(0.0, `rgba(${pal.valleyMistRgba}, 0)`);
      mFade.addColorStop(1.0, `rgba(${pal.valleyMistRgba}, 0.52)`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = mFade;
      ctx.fillRect(lx - 20, baseY - 140, leftSpan + rightSpan + 40, 150);

      ctx.restore();
      ctx.restore();
    }

    _drawPainterlyFoliageCluster(ctx, cx, cy, rx, ry, seed, pal, litDir = 1) {
      // Organic Multi-Lobe Painterly Tree Canopy (ZERO Round Olive Balls!)
      ctx.save();
      ctx.translate(cx, cy);
      const lobes = 7;
      const pts = [];
      for (let i = 0; i < lobes; i++) {
        const a = (i / lobes) * Math.PI * 2;
        const j = 0.78 + MathUtils.hash(seed * 13 + i * 7) * 0.36;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }
      const traceCanopy = () => {
        ctx.beginPath();
        const last = pts[lobes - 1];
        ctx.moveTo((last.x + pts[0].x) * 0.5, (last.y + pts[0].y) * 0.5);
        for (let i = 0; i < lobes; i++) {
          const nxt = pts[(i + 1) % lobes];
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + nxt.x) * 0.5, (pts[i].y + nxt.y) * 0.5);
        }
        ctx.closePath();
      };

      traceCanopy();
      const g = ctx.createLinearGradient(-rx * litDir, -ry, rx * litDir, ry);
      g.addColorStop(0.0, pal.foliageLit);
      g.addColorStop(0.5, pal.foliageMid);
      g.addColorStop(1.0, pal.foliageDark);
      ctx.fillStyle = g;
      ctx.fill();

      // Clipped Sunlit Leaf Highlights & Delicate Ashoka Blossom Dots
      ctx.save();
      traceCanopy();
      ctx.clip();
      ctx.fillStyle = pal.foliageLit; ctx.globalAlpha = 0.45;
      for (let k = 0; k < 4; k++) {
        const bx = -rx * litDir * 0.25 + (MathUtils.hash(seed + k * 5) - 0.5) * rx * 0.85;
        const by = -ry * 0.28 + (MathUtils.hash(seed + k * 11) - 0.5) * ry * 0.65;
        ctx.beginPath(); ctx.ellipse(bx, by, rx * 0.32, ry * 0.28, 0.2, 0, Math.PI * 2); ctx.fill();
      }
      // Tiny Delicate Warm Golden-Orange Ashoka Blossoms Scattered Naturally
      for (let f = 0; f < 6; f++) {
        const fx = (MathUtils.hash(seed * 3 + f * 17) - 0.5) * rx * 1.1;
        const fy = (MathUtils.hash(seed * 7 + f * 13) - 0.5) * ry * 0.9;
        ctx.fillStyle = f % 2 === 0 ? pal.blossomCol1 : pal.blossomCol2;
        ctx.globalAlpha = 0.78;
        ctx.beginPath(); ctx.arc(fx, fy, 3.2 + MathUtils.hash(f + seed) * 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }

    _bakeLayer3SwarnaSumeru(ctx, pal) {
      const hY = pal.horizonY;

      // 1. Far Misty Background Himalayan-Golden Peaks (High Aerial Perspective)
      const farPeaks = [
        [210, 445, 420, 440, 1], [640, 410, 390, 410, 1],
        [1320, 405, 410, 420, -1], [1740, 440, 420, 430, -1]
      ];
      for (const P of farPeaks) {
        this._drawOrganicAlpineSpur(ctx, P[0], P[1], P[2], P[3], 820, P[4], pal, 0.46);
      }

      // Soft Luminous Golden Haze Separating Far Peaks From Hero Swarna Sumeru
      const haze1 = ctx.createLinearGradient(0, hY - 140, 0, hY + 130);
      haze1.addColorStop(0.0, `rgba(${pal.valleyMistRgba}, 0)`);
      haze1.addColorStop(0.5, `rgba(${pal.valleyMistRgba}, 0.42)`);
      haze1.addColorStop(1.0, `rgba(${pal.valleyMistRgba}, 0)`);
      ctx.fillStyle = haze1;
      ctx.fillRect(-OX, hY - 140, BW, 270);

      // 2. HERO SWARNA SUMERU MASSIF — Layered Grand Overlapping Organic Peaks!
      // Flanking Golden Shoulder Peaks First (Behind Central Sovereign Crown!)
      this._drawOrganicAlpineSpur(ctx, 645,  422, 410, 370, 825,  1, pal, 0.88);
      this._drawOrganicAlpineSpur(ctx, 1285, 418, 380, 420, 825, -1, pal, 0.88);
      // Sovereign Central Swarna Sumeru Crown Peak!
      this._drawOrganicAlpineSpur(ctx, 960,  288, 495, 515, 835,  1, pal, 1.00);
      // Lower Foreground Golden Spur Ridges Framing Valley Basin!
      this._drawOrganicAlpineSpur(ctx, 435,  525, 360, 315, 845,  1, pal, 0.94);
      this._drawOrganicAlpineSpur(ctx, 1495, 520, 320, 365, 845, -1, pal, 0.94);

      // Soft Solar Halo Bloom Wrapping Behind Sumeru's Golden Peak Crest
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, 960, 305, 310, 140, [
        [0.00, `rgba(${pal.glowRgba}, 0.44)`],
        [0.52, `rgba(${pal.glowRgba}, 0.14)`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      // 3. Natural Multi-Tier Cascading Cliff Waterfalls (Broken Soft Water Veils — ZERO Spikes!)
      if (this.showMountainCascades) {
        const falls = [
          { x: 678, topY: 565, botY: 742, w: 18 },
          { x: 1245, topY: 562, botY: 746, w: 20 }
        ];
        for (const F of falls) {
          // Soft Curved Waterfall Ribbon Widening Naturally as It Drops Into Spray!
          const wfG = ctx.createLinearGradient(F.x, F.topY, F.x, F.botY);
          wfG.addColorStop(0.00, `rgba(${pal.waterfallMistRgba}, 0.20)`);
          wfG.addColorStop(0.18, pal.waterfallCol);
          wfG.addColorStop(0.75, `rgba(${pal.waterfallMistRgba}, 0.48)`);
          wfG.addColorStop(1.00, `rgba(${pal.waterfallMistRgba}, 0)`);
          ctx.fillStyle = wfG;
          ctx.beginPath();
          ctx.moveTo(F.x - F.w * 0.28, F.topY);
          ctx.bezierCurveTo(F.x + F.w * 0.35, F.topY + 55, F.x - F.w * 0.20, F.topY + 115, F.x + F.w * 0.95, F.botY);
          ctx.lineTo(F.x - F.w * 0.95, F.botY);
          ctx.bezierCurveTo(F.x - F.w * 0.55, F.topY + 115, F.x - F.w * 0.38, F.topY + 55, F.x - F.w * 0.28, F.topY);
          ctx.closePath(); ctx.fill();

          // Soft Billowy Mist Cloud at Waterfall Plunge Pool!
          this._drawEllipticalGlow(ctx, F.x, F.botY - 8, 72, 32, [
            [0.00, `rgba(${pal.waterfallMistRgba}, 0.55)`],
            [0.55, `rgba(${pal.waterfallMistRgba}, 0.22)`],
            [1.00, `rgba(${pal.waterfallMistRgba}, 0)`]
          ]);
        }
      }

      // 4. Layered Sunlit Emerald-Gold Mountain Valley Foothills & Forest Canopies!
      const drawForestSlope = (baseY, amp, colTop, colBot, seed) => {
        const g = ctx.createLinearGradient(0, baseY - amp, 0, baseY + 170);
        g.addColorStop(0.0, colTop); g.addColorStop(1.0, colBot);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-OX, H + OY);
        for (let x = -OX; x <= W + OX; x += 52) {
          const n = Math.sin(x * 0.0044 + seed) * amp + Math.cos(x * 0.011 - seed) * (amp * 0.45);
          ctx.lineTo(x, baseY + n);
        }
        ctx.lineTo(W + OX, H + OY); ctx.closePath(); ctx.fill();
      };
      drawForestSlope(712, 26, pal.farHillMid, pal.foliageDark, 1.4);
      drawForestSlope(762, 22, pal.foliageMid, pal.peakDeep, 4.1);

      // Subtle Distant Forest Canopy Texture Along Valley Floor
      for (let i = 0; i < 18; i++) {
        const tx = 440 + i * 62 + (MathUtils.hash(i * 11) - 0.5) * 28;
        const ty = 748 + MathUtils.hash(i * 17) * 56;
        this._drawPainterlyFoliageCluster(ctx, tx, ty, 38 + MathUtils.hash(i * 7) * 22, 18 + MathUtils.hash(i * 5) * 10, i * 19 + 3, pal, 1);
      }
    }

    _drawLayer3LiveSolarShimmerAndMist(ctx, pal, t) {
      const spd = 6 + this.windStrength * 7;

      // Live Animated Cascade Droplet Shimmer on Both Mountain Waterfalls!
      if (this.showMountainCascades) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (const F of [{ x: 678, topY: 572, botY: 735, s: 1 }, { x: 1245, topY: 570, botY: 738, s: 2 }]) {
          for (let d = 0; d < 6; d++) {
            const p = (t * 0.58 + d / 6 + F.s * 0.25) % 1.0;
            const dy = MathUtils.lerp(F.topY, F.botY, p);
            const dx = F.x + Math.sin(p * 5 + d) * 3.5;
            ctx.fillStyle = `rgba(${pal.waterfallMistRgba}, ${(1 - p * 0.4) * 0.62 * this.fxIntensity})`;
            ctx.beginPath(); ctx.ellipse(dx, dy, 2.2 + p * 2.4, 10 + p * 8, 0, 0, Math.PI * 2); ctx.fill();
          }
          const puff = 1 + Math.sin(t * 2.2 + F.s) * 0.12;
          this._drawEllipticalGlow(ctx, F.x, F.botY + 2, 58 * puff, 24 * puff, [
            [0.0, `rgba(${pal.waterfallMistRgba}, ${0.38 * this.fxIntensity})`],
            [1.0, `rgba(${pal.waterfallMistRgba}, 0)`]
          ]);
        }
        ctx.restore();
      }

      // Suryadev Boon Golden Shimmer Sparkles Along Sumeru's Sunlit Ridges
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const glints = [
        [960, 308], [998, 368], [928, 392], [1042, 438], [662, 448], [1268, 444], [888, 495], [1115, 512]
      ];
      glints.forEach((pt, idx) => {
        const tw = Math.pow(Math.sin(t * (1.8 + (idx % 3) * 0.5) + idx * 2.2) * 0.5 + 0.5, 3);
        const a = tw * 0.62 * this.fxIntensity;
        if (a > 0.06) {
          this._drawEllipticalGlow(ctx, pt[0], pt[1], 18 + tw * 14, 18 + tw * 14, [
            [0.0, `rgba(255, 250, 212, ${a})`],
            [1.0, 'rgba(255, 214, 110, 0)']
          ]);
        }
      });
      ctx.restore();

      // Slow-Drifting Golden Valley Mist Blanket Over Foothills
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * spd * (0.45 + (i % 3) * 0.14)) % (BW + 560)) - OX - 280;
        const my = 758 + (i % 3) * 24 + Math.sin(t * 0.65 + i) * 8;
        this._drawEllipticalGlow(ctx, mx, my, 380 + (i % 2) * 95, 62, [
          [0.00, `rgba(${pal.valleyMistRgba}, ${0.36 * this.fxIntensity})`],
          [0.52, `rgba(${pal.valleyMistRgba}, ${0.14 * this.fxIntensity})`],
          [1.00, `rgba(${pal.valleyMistRgba}, 0)`]
        ]);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): LAYERED KESARI CITADEL, ROYAL CHHATRI PAVILIONS,
    //                         VIVAH MANDAP & UNIFIED BALUSTRADE PLINTH!
    // ------------------------------------------------------------------------
    _drawNagaraSpire(ctx, cx, baseY, bw, h, pal) {
      const spG = ctx.createLinearGradient(cx - bw * 0.5, baseY - h, cx + bw * 0.5, baseY);
      spG.addColorStop(0.00, pal.citadelWallDark);
      spG.addColorStop(0.36, pal.citadelWallLit);
      spG.addColorStop(0.68, pal.citadelGold);
      spG.addColorStop(1.00, pal.citadelWallDark);

      ctx.fillStyle = spG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - bw * 0.5, baseY);
      ctx.bezierCurveTo(cx - bw * 0.45, baseY - h * 0.52, cx - bw * 0.18, baseY - h * 0.85, cx, baseY - h);
      ctx.bezierCurveTo(cx + bw * 0.18, baseY - h * 0.85, cx + bw * 0.45, baseY - h * 0.52, cx + bw * 0.5, baseY);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Carved Horizontal Nagara Molding Tiers & Vertical Ribbing
      ctx.strokeStyle = 'rgba(255, 245, 200, 0.46)'; ctx.lineWidth = 1.4;
      for (const f of [0.22, 0.42, 0.62, 0.80]) {
        const w = bw * (1 - f * 0.64) * 0.46;
        ctx.beginPath(); ctx.moveTo(cx - w, baseY - h * f); ctx.lineTo(cx + w, baseY - h * f); ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(92, 46, 8, 0.25)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cx, baseY - h * 0.92); ctx.lineTo(cx, baseY); ctx.stroke();

      // Amalaka Crown Disc, Kalash Finial & Flag Mast
      ctx.fillStyle = pal.goldBright; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(cx, baseY - h - 3, bw * 0.15, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, baseY - h - 12, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(cx, baseY - h - 15); ctx.lineTo(cx, baseY - h - 52); ctx.stroke();
    }

    _drawCitadelWing(ctx, side, pal) {
      // Multi-Tiered Ancient Indian Cliffside Citadel (ZERO Flat Boxes & ZERO Olive-Ball Trees!)
      ctx.save();

      // 1. Sculpted Craggy Cliff Foundation Supporting Palace Walls (Organic Multi-Faceted Rock!)
      const rockG = ctx.createLinearGradient(0, 560, 0, 880);
      rockG.addColorStop(0.0, pal.peakGoldDark);
      rockG.addColorStop(0.45, pal.peakShadow);
      rockG.addColorStop(1.0, pal.peakDeep);
      ctx.fillStyle = rockG;
      ctx.beginPath();
      if (side < 0) {
        ctx.moveTo(-OX, 920); ctx.lineTo(-OX, 575);
        ctx.bezierCurveTo(-120, 595, 110, 610, 290, 622);
        ctx.bezierCurveTo(375, 628, 435, 675, 485, 742);
        ctx.bezierCurveTo(518, 788, 545, 832, 575, 920);
      } else {
        ctx.moveTo(W + OX, 920); ctx.lineTo(W + OX, 575);
        ctx.bezierCurveTo(W + 120, 595, W - 110, 610, W - 290, 622);
        ctx.bezierCurveTo(W - 375, 628, W - 435, 675, W - 485, 742);
        ctx.bezierCurveTo(W - 518, 788, W - 545, 832, W - 575, 920);
      }
      ctx.closePath(); ctx.fill();

      // 2. Layered Upper & Lower Fortification Walls + Sculpted Jharokha Balconies!
      const wx = side < 0 ? -240 : W - 310;
      const ww = 550;
      const wallG = ctx.createLinearGradient(wx, 505, wx + ww, 680);
      wallG.addColorStop(0.0, pal.citadelWallDark);
      wallG.addColorStop(0.42, pal.citadelWallLit);
      wallG.addColorStop(0.80, pal.citadelWallMid);
      wallG.addColorStop(1.0, pal.citadelWallDark);

      // Stepped Stone Base Plinth
      ctx.fillStyle = pal.citadelWallDark; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.8;
      ctx.fillRect(wx, 636, ww, 32); ctx.strokeRect(wx, 636, ww, 32);

      // Main Sandstone Citadel Wall with Subtle Stone Masonry Courses
      ctx.fillStyle = wallG;
      ctx.fillRect(wx, 524, ww, 114); ctx.strokeRect(wx, 524, ww, 114);

      ctx.strokeStyle = 'rgba(85, 42, 16, 0.22)'; ctx.lineWidth = 1.2;
      for (const my of [552, 580, 608]) {
        ctx.beginPath(); ctx.moveTo(wx, my); ctx.lineTo(wx + ww, my); ctx.stroke();
      }

      // Carved Overhanging Cornice + Lotus Merlon Crenellations
      ctx.fillStyle = pal.goldMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
      ctx.fillRect(wx - 4, 514, ww + 8, 12); ctx.strokeRect(wx - 4, 514, ww + 8, 12);
      for (let cx = wx + 18; cx < wx + ww - 18; cx += 32) {
        ctx.beginPath(); ctx.arc(cx, 514, 9.5, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Sculpted Projecting Jharokha Balcony Bays (NOT Flat Cutout Holes!)
      for (let i = 0; i < 4; i++) {
        const jx = wx + 88 + i * 116;
        // Overhanging Curved Chhajja Eave Above Window
        ctx.fillStyle = pal.goldMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(jx - 26, 560); ctx.lineTo(jx + 26, 560); ctx.lineTo(jx + 20, 550); ctx.lineTo(jx - 20, 550);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Arched Lit Window Alcove
        ctx.fillStyle = pal.citadelWallDark;
        ctx.beginPath(); ctx.arc(jx, 578, 14, Math.PI, Math.PI * 2); ctx.lineTo(jx + 14, 614); ctx.lineTo(jx - 14, 614); ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.citadelWindow; ctx.globalAlpha = 0.86;
        ctx.beginPath(); ctx.arc(jx, 580, 9.5, Math.PI, Math.PI * 2); ctx.lineTo(jx + 9.5, 610); ctx.lineTo(jx - 9.5, 610); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;
        // Carved Supporting Stone Corbel Under Window
        ctx.fillStyle = pal.goldMid;
        ctx.beginPath(); ctx.roundRect(jx - 20, 614, 40, 8, 2); ctx.fill(); ctx.stroke();
      }

      // Octagonal Corner Burj Watchtower Anchoring Inner Edge of Citadel!
      const bx = side < 0 ? 316 : W - 316;
      const bG = ctx.createLinearGradient(bx - 42, 470, bx + 42, 675);
      bG.addColorStop(0, pal.citadelWallDark); bG.addColorStop(0.45, pal.citadelWallLit); bG.addColorStop(1, pal.citadelWallDark);
      ctx.fillStyle = bG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(bx - 38, 492, 76, 178, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.goldMid;
      ctx.fillRect(bx - 44, 484, 88, 12); ctx.strokeRect(bx - 44, 484, 88, 12);
      // Graceful Ribbed Golden Chhatri Dome Atop Burj Tower!
      const dG = ctx.createLinearGradient(bx - 44, 420, bx + 44, 486);
      dG.addColorStop(0, pal.goldDark); dG.addColorStop(0.45, pal.goldBright); dG.addColorStop(1, pal.goldDark);
      ctx.fillStyle = dG;
      ctx.beginPath();
      ctx.moveTo(bx - 42, 484); ctx.bezierCurveTo(bx - 36, 442, bx - 12, 430, bx, 420);
      ctx.bezierCurveTo(bx + 12, 430, bx + 36, 442, bx + 42, 484); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.goldBright; ctx.beginPath(); ctx.arc(bx, 414, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // 3. Towering Golden Nagara Palace Shikharas Positioned Cleanly Behind Wall (ZERO Pillar Overlap!)
      const s1 = side < 0 ? 52  : W - 52;
      const s2 = side < 0 ? 188 : W - 188;
      this._drawNagaraSpire(ctx, s1, 514, 102, 205, pal);
      this._drawNagaraSpire(ctx, s2, 514, 126, 258, pal);

      // 4. Organic Multi-Lobe Painterly Ashoka & Palace Garden Foliage Framing Cliff Terrace!
      const canopySpots = side < 0
        ? [[225, 678, 56, 36, 11], [312, 694, 62, 40, 23], [398, 722, 54, 34, 37], [468, 756, 48, 30, 51]]
        : [[W - 225, 678, 56, 36, 63], [W - 312, 694, 62, 40, 77], [W - 398, 722, 54, 34, 89], [W - 468, 756, 48, 30, 97]];
      for (const C of canopySpots) {
        this._drawPainterlyFoliageCluster(ctx, C[0], C[1], C[2], C[3], C[4], pal, side < 0 ? -1 : 1);
      }

      ctx.restore();
    }

    _drawCarvedSumeruPillar(ctx, cx, topY, botY, colW, pal, wrapped = false) {
      const hw = colW * 0.5, h = botY - topY;
      const goldG = ctx.createLinearGradient(cx - hw * 1.6, 0, cx + hw * 1.6, 0);
      goldG.addColorStop(0, pal.goldDark); goldG.addColorStop(0.32, pal.goldMid);
      goldG.addColorStop(0.54, pal.goldBright); goldG.addColorStop(0.84, pal.goldMid); goldG.addColorStop(1, pal.goldDark);

      // Stepped Carved Pedestal Resting Solidly on Unified L4 Plinth!
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.roundRect(cx - hw * 1.54, botY - 24, colW * 1.54, 24, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(cx - hw * 1.30, botY - 46, colW * 1.30, 22, 3); ctx.fill(); ctx.stroke();

      // Carved Upward Lotus Petals Cleanly Above Balustrade Line!
      ctx.fillStyle = pal.marbleLight; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
      for (const ox of [-hw * 0.78, -hw * 0.26, hw * 0.26, hw * 0.78]) {
        ctx.beginPath(); ctx.moveTo(cx + ox - 9, botY - 46); ctx.quadraticCurveTo(cx + ox, botY - 72, cx + ox + 9, botY - 46); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Fluted Golden-Sandstone Column Shaft
      const shG = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
      shG.addColorStop(0, pal.marbleDeep); shG.addColorStop(0.24, pal.marbleMid);
      shG.addColorStop(0.50, pal.marbleLight); shG.addColorStop(0.80, pal.marbleShadow); shG.addColorStop(1, pal.marbleDeep);
      ctx.fillStyle = shG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.rect(cx - hw, topY + 60, colW, h - 106); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(74, 38, 4, 0.24)'; ctx.lineWidth = 1.5;
      for (const f of [-0.60, -0.22, 0.22, 0.60]) {
        ctx.beginPath(); ctx.moveTo(cx + hw * f, topY + 66); ctx.lineTo(cx + hw * f, botY - 52); ctx.stroke();
      }

      // Clipped Lush Spiraling Floral Wedding Garland Around Shaft!
      if (wrapped) {
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - hw - 4, topY + 62, colW + 8, h - 110); ctx.clip();
        const turns = 6;
        for (let k = 0; k < turns; k++) {
          const sy = MathUtils.lerp(topY + 92, botY - 94, k / (turns - 1));
          ctx.fillStyle = pal.foliageMid; ctx.strokeStyle = '#0D2618'; ctx.lineWidth = 0.9;
          for (let d = -2; d <= 2; d++) {
            const dx = cx + d * (hw * 0.44), dy = sy + d * 8.5;
            ctx.beginPath(); ctx.ellipse(dx, dy + 6, 6.2, 9.8, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          for (let d = -2; d <= 2; d++) {
            const dx = cx + d * (hw * 0.44), dy = sy + d * 8.5;
            ctx.fillStyle = (k + d) % 3 === 0 ? '#E31E34' : ((k + d) % 2 === 0 ? '#FF8212' : '#FFD43B');
            ctx.strokeStyle = '#6B2C04'; ctx.lineWidth = 0.9;
            ctx.beginPath(); ctx.arc(dx, dy, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }
        ctx.restore();
      } else {
        for (const fy of [0.36, 0.68]) {
          const ry = topY + h * fy;
          ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.roundRect(cx - hw * 1.18, ry - 11, colW * 1.18, 22, 4); ctx.fill(); ctx.stroke();
          this._drawJewel(ctx, cx, ry, 5.2, 5.2, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
        }
      }

      // Bell-Shaped Carved Lotus Capital
      ctx.fillStyle = goldG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(cx - hw, topY + 62);
      ctx.bezierCurveTo(cx - hw * 1.48, topY + 50, cx - hw * 1.82, topY + 30, cx - hw * 1.92, topY + 16);
      ctx.lineTo(cx + hw * 1.92, topY + 16);
      ctx.bezierCurveTo(cx + hw * 1.82, topY + 30, cx + hw * 1.48, topY + 50, cx + hw, topY + 62);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.beginPath(); ctx.roundRect(cx - hw * 1.72, topY, colW * 1.72, 20, 3); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, topY + 38, 6.8, 7.8, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
    }

    _drawScallopedMandapArch(ctx, x1, x2, archTopY, archDrop, pal, cusps = 9) {
      const midX = (x1 + x2) * 0.5;
      const g = ctx.createLinearGradient(x1, archTopY, x2, archTopY + archDrop);
      g.addColorStop(0, pal.goldDark); g.addColorStop(0.32, pal.goldMid);
      g.addColorStop(0.54, pal.goldBright); g.addColorStop(0.82, pal.goldMid); g.addColorStop(1, pal.goldDark);

      ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(x1, archTopY); ctx.lineTo(x2, archTopY); ctx.lineTo(x2, archTopY + archDrop);
      for (let i = cusps; i >= 1; i--) {
        const u0 = i / cusps, u1 = (i - 1) / cusps, um = (u0 + u1) * 0.5;
        const px1 = MathUtils.lerp(x1, x2, u1), pmx = MathUtils.lerp(x1, x2, um);
        const py1 = archTopY + archDrop - Math.sin(u1 * Math.PI) * (archDrop * 0.78);
        const pmy = archTopY + archDrop - Math.sin(um * Math.PI) * (archDrop * 0.78) - 16;
        ctx.quadraticCurveTo(pmx, pmy, px1, py1);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, midX, archTopY + 20, 8.8, 8.8, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
    }

    _drawRoyalChhatriPavilion(ctx, x1, x2, roofY, plinthY, pal) {
      // FIXED Mode 1 Hero Flanking Pavilion: Twin Carved Pillars + Cusped Arch + Ribbed Chhatri Dome!
      const midX = (x1 + x2) * 0.5, span = x2 - x1;
      const beamG = ctx.createLinearGradient(x1 - 40, roofY - 40, x2 + 40, roofY + 18);
      beamG.addColorStop(0, pal.goldDark); beamG.addColorStop(0.32, pal.goldMid);
      beamG.addColorStop(0.54, pal.goldBright); beamG.addColorStop(0.84, pal.goldMid); beamG.addColorStop(1, pal.goldDark);

      // Scalloped Cusped Vedic Arch Connecting Twin Pillars
      this._drawScallopedMandapArch(ctx, x1, x2, roofY + 8, 92, pal, 5);

      // Twin Carved Marble-Gold Columns Anchored Cleanly on Plinth
      this._drawCarvedSumeruPillar(ctx, x1, roofY + 8, plinthY, 44, pal, false);
      this._drawCarvedSumeruPillar(ctx, x2, roofY + 8, plinthY, 44, pal, false);

      // Sculpted Curved Kapota Eave & Embossed Cornice Beam
      ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(x1 - 56, roofY + 8);
      ctx.quadraticCurveTo(x1 - 36, roofY - 16, x1 - 24, roofY - 24);
      ctx.lineTo(x2 + 24, roofY - 24);
      ctx.quadraticCurveTo(x2 + 36, roofY - 16, x2 + 56, roofY + 8);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Stepped Drum Base
      ctx.fillStyle = pal.marbleMid;
      ctx.beginPath(); ctx.roundRect(midX - span * 0.36, roofY - 46, span * 0.72, 22, 3); ctx.fill(); ctx.stroke();

      // Regal Ribbed Golden Lotus Chhatri Dome + Amalaka & Kalash Finial!
      const dG = ctx.createLinearGradient(midX - span * 0.44, roofY - 168, midX + span * 0.44, roofY - 44);
      dG.addColorStop(0.0, pal.goldDark); dG.addColorStop(0.34, pal.goldMid);
      dG.addColorStop(0.52, pal.goldBright); dG.addColorStop(0.82, pal.goldMid); dG.addColorStop(1.0, pal.goldDark);
      ctx.fillStyle = dG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(midX - span * 0.42, roofY - 46);
      ctx.bezierCurveTo(midX - span * 0.44, roofY - 118, midX - span * 0.16, roofY - 148, midX, roofY - 168);
      ctx.bezierCurveTo(midX + span * 0.16, roofY - 148, midX + span * 0.44, roofY - 118, midX + span * 0.42, roofY - 46);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Delicate Sculpted Vertical Dome Ribs
      ctx.strokeStyle = 'rgba(74, 34, 4, 0.34)'; ctx.lineWidth = 1.5;
      for (const f of [-0.26, -0.10, 0.10, 0.26]) {
        ctx.beginPath();
        ctx.moveTo(midX + span * f, roofY - 46);
        ctx.quadraticCurveTo(midX + span * f * 1.15, roofY - 108, midX, roofY - 166);
        ctx.stroke();
      }

      // Inverted Lotus Cap & Golden Kalash Spire
      ctx.fillStyle = pal.goldBright; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(midX, roofY - 168, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(midX, roofY - 180, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(midX, roofY - 186); ctx.lineTo(midX, roofY - 208); ctx.stroke();
    }

    _drawGroundedBanarasiDrapes(ctx, leftX, rightX, topY, plinthY, pal) {
      // FIXED: Pleated Crimson-Gold Banarasi Silk Drapes Tied Gracefully to Pillars All the Way to Plinth!
      const h = plinthY - topY;
      for (const side of [-1, 1]) {
        const ax = side < 0 ? leftX : rightX;
        const inDir = -side; // +1 for left (points right), -1 for right (points left)
        const span = Math.abs(rightX - leftX);
        const topInnerX = ax + inDir * (span * 0.33);
        const tieY = topY + h * 0.54;
        const tieX = ax + inDir * 24;

        const g = ctx.createLinearGradient(ax - 35, topY, topInnerX, plinthY);
        g.addColorStop(0.0, pal.curtainDark); g.addColorStop(0.42, pal.curtainBase);
        g.addColorStop(0.75, pal.curtainLight); g.addColorStop(1.0, pal.curtainDark);

        ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ax, topY + 18);
        ctx.lineTo(topInnerX, topY + 18);
        // Sweeping cinched curve inward to the pillar tie-back!
        ctx.bezierCurveTo(topInnerX - inDir * 22, topY + h * 0.28, tieX + inDir * 58, tieY - 46, tieX, tieY);
        // Graceful pleated lower drape flowing ALL THE WAY DOWN to the balustrade plinth!
        ctx.bezierCurveTo(tieX + inDir * 44, tieY + h * 0.16, tieX + inDir * 56, plinthY - 48, ax + inDir * 52, plinthY - 4);
        ctx.lineTo(ax, plinthY - 4);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Soft Fabric Pleat Shadows Inside Drape
        ctx.strokeStyle = 'rgba(54, 4, 14, 0.36)'; ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(ax + inDir * (span * 0.16), topY + 24);
        ctx.quadraticCurveTo(tieX + inDir * 24, tieY - 32, tieX - inDir * 6, tieY);
        ctx.quadraticCurveTo(tieX + inDir * 22, tieY + h * 0.22, ax + inDir * 26, plinthY - 6);
        ctx.stroke();

        // Rich Golden Zari Border Trim Along Inner Edge
        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.moveTo(topInnerX, topY + 20);
        ctx.bezierCurveTo(topInnerX - inDir * 22, topY + h * 0.28, tieX + inDir * 58, tieY - 46, tieX, tieY);
        ctx.bezierCurveTo(tieX + inDir * 44, tieY + h * 0.16, tieX + inDir * 56, plinthY - 48, ax + inDir * 52, plinthY - 4);
        ctx.stroke();

        // Braided Golden Tie-Back Cord & Hanging Silk Tassel!
        ctx.fillStyle = pal.goldBright; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(ax - 32, tieY - 7, 64, 14, 5); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(tieX, tieY + 12, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = pal.goldMid;
        ctx.beginPath(); ctx.moveTo(tieX - 5, tieY + 18); ctx.lineTo(tieX + 5, tieY + 18); ctx.lineTo(tieX + 9, tieY + 46); ctx.lineTo(tieX - 9, tieY + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    _drawUnifiedBalustradeSpans(ctx, spans, railY, plinthY, pal) {
      const railG = ctx.createLinearGradient(0, railY, 0, plinthY);
      railG.addColorStop(0.0, pal.goldBright); railG.addColorStop(0.45, pal.marbleLight); railG.addColorStop(1.0, pal.marbleShadow);

      for (const [sx1, sx2] of spans) {
        if (sx2 - sx1 < 24) continue;
        ctx.fillStyle = railG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.fillRect(sx1, railY, sx2 - sx1, 11); ctx.strokeRect(sx1, railY, sx2 - sx1, 11);
        ctx.fillRect(sx1, plinthY - 14, sx2 - sx1, 14); ctx.strokeRect(sx1, plinthY - 14, sx2 - sx1, 14);

        for (let bx = sx1 + 22; bx <= sx2 - 20; bx += 42) {
          ctx.fillStyle = pal.marbleLight; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(bx - 5.2, railY + 11); ctx.quadraticCurveTo(bx - 10, railY + 28, bx - 5.2, plinthY - 14);
          ctx.lineTo(bx + 5.2, plinthY - 14); ctx.quadraticCurveTo(bx + 10, railY + 28, bx + 5.2, railY + 11);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }
    }

    _bakeLayer4CitadelAndMandap(ctx, pal) {
      const plinthY = 856;
      const railY = 804;

      // 1. Kesari's Layered Cliffside Golden Citadel Wings
      if (this.showCitadelAndFlags) {
        this._drawCitadelWing(ctx, -1, pal);
        this._drawCitadelWing(ctx,  1, pal);
      }

      // 2. Mode-Specific Royal Midground Architecture + UNIFIED BALUSTRADE (ZERO Pillar Clash!)
      if (pal.isVivah) {
        const roofY = 132;
        const leftX = 505, rightX = 1415;

        // Unified Balustrade Cleanly Between & Outside Mandap Pillars!
        this._drawUnifiedBalustradeSpans(ctx, [[-OX, leftX - 42], [leftX + 42, rightX - 42], [rightX + 42, W + OX]], railY, plinthY, pal);

        // Grounded Pleated Banarasi Crimson-Gold Silk Drapes Flowing All the Way to Plinth!
        if (this.showMandapGarlands) {
          this._drawGroundedBanarasiDrapes(ctx, leftX, rightX, roofY + 8, plinthY, pal);
        }

        // Grand Scalloped Carved Golden Wedding Canopy Arch
        this._drawScallopedMandapArch(ctx, leftX, rightX, roofY + 8, 146, pal, 9);

        // Sculpted Overhead Stepped Golden Mandap Entablature + Ribbed Chandova Dome!
        const beamG = ctx.createLinearGradient(0, roofY - 68, 0, roofY + 22);
        beamG.addColorStop(0, pal.goldDark); beamG.addColorStop(0.36, pal.goldMid);
        beamG.addColorStop(0.56, pal.goldBright); beamG.addColorStop(1, pal.goldDark);

        ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.roundRect(leftX - 82, roofY - 38, (rightX - leftX) + 164, 48, 6); ctx.fill(); ctx.stroke();

        // Central Crimson-Gold Domed Chandova Canopy + Twin Flanking Mini-Kalash Domes!
        const cx = W * 0.5;
        ctx.fillStyle = pal.curtainBase; ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - 315, roofY - 38);
        ctx.bezierCurveTo(cx - 252, roofY - 100, cx - 108, roofY - 124, cx, roofY - 138);
        ctx.bezierCurveTo(cx + 108, roofY - 124, cx + 252, roofY - 100, cx + 315, roofY - 38);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.0;
        for (const ox of [-185, -92, 0, 92, 185]) {
          ctx.beginPath(); ctx.moveTo(cx + ox, roofY - 38); ctx.quadraticCurveTo(cx + ox * 0.46, roofY - 96, cx, roofY - 136); ctx.stroke();
        }
        ctx.fillStyle = pal.goldBright; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx, roofY - 146, 8.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Twin Flanking Golden Mini-Chhatri Crowns Above Mandap Pillars
        for (const px of [leftX, rightX]) {
          ctx.fillStyle = beamG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(px - 42, roofY - 38); ctx.quadraticCurveTo(px - 22, roofY - 82, px, roofY - 92);
          ctx.quadraticCurveTo(px + 22, roofY - 82, px + 42, roofY - 38); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(px, roofY - 98, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

        // Twin Garland-Wrapped Carved Golden Mandap Pillars Standing Solidly on Plinth!
        this._drawCarvedSumeruPillar(ctx, leftX,  roofY + 8, plinthY, 56, pal, this.showMandapGarlands);
        this._drawCarvedSumeruPillar(ctx, rightX, roofY + 8, plinthY, 56, pal, this.showMandapGarlands);
      } else {
        // Mode 1 (Golden Kingdom): Flanking Grand Royal Double-Pillar Chhatri Pavilions!
        // Leaves massive 1060px wide unobstructed panoramic vista of Swarna Sumeru in center!
        const l1 = 165, l2 = 425;
        const r1 = W - 425, r2 = W - 165;

        // Unified Balustrade Spanning Cleanly Between All Pavilion Pillars!
        this._drawUnifiedBalustradeSpans(ctx, [
          [-OX, l1 - 34], [l1 + 34, l2 - 34], [l2 + 34, r1 - 34], [r1 + 34, r2 - 34], [r2 + 34, W + OX]
        ], railY, plinthY, pal);

        this._drawRoyalChhatriPavilion(ctx, l1, l2, 305, plinthY, pal);
        this._drawRoyalChhatriPavilion(ctx, r1, r2, 305, plinthY, pal);
      }
    }

    _drawRoyalBanner(ctx, x, y, len, dir, pal, t, seed) {
      const wind = Math.max(0.35, this.windStrength);
      const w1 = Math.sin(t * (3.8 + wind) + seed) * (6 + wind * 7);
      const w2 = Math.cos(t * (4.4 + wind) + seed * 1.7) * (8 + wind * 9);
      ctx.save();
      ctx.fillStyle = pal.bannerMain; ctx.strokeStyle = pal.bannerTrim; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dir * len * 0.5, y + w1 - 4, x + dir * len, y + 6 + w2);
      ctx.lineTo(x + dir * len * 0.78, y + 14 + w2 * 0.7);
      ctx.lineTo(x + dir * len * 0.96, y + 24 + w2);
      ctx.quadraticCurveTo(x + dir * len * 0.48, y + 22 + w1, x, y + 20);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawHangingBell(ctx, bx, topY, chainLen, pal, t, seed) {
      const sw = Math.sin(t * 2.1 + seed) * (0.045 + this.windStrength * 0.04);
      ctx.save(); ctx.translate(bx, topY); ctx.rotate(sw);
      ctx.fillStyle = pal.goldMid; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.0;
      for (let cy = 4; cy < chainLen; cy += 9) {
        ctx.beginPath(); ctx.ellipse(0, cy, 2.8, 5.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      const bg = ctx.createLinearGradient(-16, chainLen, 16, chainLen + 42);
      bg.addColorStop(0, pal.goldDark); bg.addColorStop(0.45, pal.goldBright); bg.addColorStop(1, pal.goldDark);
      ctx.fillStyle = bg; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-7, chainLen);
      ctx.bezierCurveTo(-12, chainLen + 16, -19, chainLen + 30, -23, chainLen + 40);
      ctx.quadraticCurveTo(0, chainLen + 48, 23, chainLen + 40);
      ctx.bezierCurveTo(19, chainLen + 30, 12, chainLen + 16, 7, chainLen);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.goldBright; ctx.beginPath(); ctx.arc(0, chainLen + 45, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawFloralToranGarland(ctx, x1, x2, topY, sagBase, steps, pal, t, seed) {
      const sag = sagBase + Math.sin(t * 2.1 + seed) * (3.5 + this.windStrength * 3.5);
      ctx.fillStyle = pal.foliageMid; ctx.strokeStyle = '#0D2918'; ctx.lineWidth = 0.9;
      for (let k = 1; k < steps; k += 2) {
        const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = topY + Math.sin(u * Math.PI) * sag;
        ctx.beginPath(); ctx.ellipse(fx - 5, fy + 9, 4.5, 11.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(fx + 5, fy + 9, 4.5, 11.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      for (let k = 1; k < steps; k++) {
        const u = k / steps, fx = MathUtils.lerp(x1, x2, u), fy = topY + Math.sin(u * Math.PI) * sag;
        const isMid = k === Math.floor(steps / 2);
        const r = isMid ? 11.0 : (k % 3 === 0 ? 7.4 : 8.8);
        ctx.fillStyle = isMid ? '#E31B36' : (k % 3 === 0 ? '#FFFDF2' : (k % 2 === 0 ? '#FF7D10' : '#FFD63B'));
        ctx.strokeStyle = '#6E2B04'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(fx, fy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFF5B8'; ctx.beginPath(); ctx.arc(fx, fy, r * 0.32, 0, Math.PI * 2); ctx.fill();
      }
    }

    _drawLayer4LiveDetails(ctx, pal, t) {
      // 1. Live Fluttering Royal Crimson-Gold Dhwaja Pennants (100% Clear of Pillars!)
      if (this.showCitadelAndFlags) {
        const banners = [
          [52,  258, 58,  1, 1.1], [188, 206, 72,  1, 2.3],
          [W - 52, 258, 58, -1, 4.2], [W - 188, 206, 72, -1, 5.6]
        ];
        for (const B of banners) {
          this._drawRoyalBanner(ctx, B[0], B[1], B[2], B[3], pal, t, B[4]);
        }
      }

      // 2. Mode 2 Live Swaying Mandap Wedding Torans, Brass Bells & Glowing Parapet Diyas!
      if (pal.isVivah) {
        if (this.showMandapGarlands) {
          this._drawFloralToranGarland(ctx, 505, 960,  168, 56, 21, pal, t, 1.2);
          this._drawFloralToranGarland(ctx, 960, 1415, 168, 56, 21, pal, t, 2.8);
          this._drawHangingBell(ctx, 685,  178, 56, pal, t, 0.8);
          this._drawHangingBell(ctx, 960,  164, 64, pal, t, 2.1);
          this._drawHangingBell(ctx, 1235, 178, 56, pal, t, 3.4);
        }

        // Glowing Clay Wedding Diyas Resting Cleanly on the Unified L4 Balustrade Coping!
        if (this.showHavanAndKalash) {
          for (const dx of [175, 345, 650, 810, 1110, 1270, 1575, 1745]) {
            ctx.fillStyle = '#9E3818';
            ctx.beginPath(); ctx.ellipse(dx, 803, 9, 4.2, 0, 0, Math.PI * 2); ctx.fill();
            this._drawFlickeringSacredFlame(ctx, dx, 800, 0.36, t + dx * 0.01);
          }
        }
      } else {
        // Mode 1: Subtle Hanging Temple Bells Inside Both Flanking Chhatri Pavilions!
        if (this.showMandapGarlands) {
          this._drawHangingBell(ctx, 295, 345, 52, pal, t, 1.4);
          this._drawHangingBell(ctx, W - 295, 345, 52, pal, t, 3.9);
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): POLISHED MARBLE ROYAL TERRACE, HAVAN-KUND & LAMPS
    // ------------------------------------------------------------------------
    _drawVedicHavanKund(ctx, cx, baseY, pal) {
      ctx.save();
      ctx.translate(cx, baseY);

      // Vibrant Auspicious 16-Petal Wedding Rangoli / Alpana Underneath Havan-Kund!
      ctx.save(); ctx.scale(1.0, 0.25);
      ctx.strokeStyle = 'rgba(255, 248, 232, 0.78)'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(0, 18, 134, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(230, 38, 60, 0.72)' : 'rgba(255, 206, 52, 0.78)';
        ctx.beginPath(); ctx.ellipse(Math.cos(a) * 108, 18 + Math.sin(a) * 108, 18, 9.5, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Grounded Contact Shadow
      ctx.fillStyle = 'rgba(24, 8, 6, 0.56)';
      ctx.beginPath(); ctx.ellipse(0, 6, 108, 18, 0, 0, Math.PI * 2); ctx.fill();

      // 3 Stepped Sculpted Vermilion-and-Gold Vedic Mekhala Altar Tiers!
      const tiers = [
        { y: -15, w: 176, h: 17, c1: '#A82E1E', c2: '#63140D' },
        { y: -30, w: 148, h: 16, c1: '#C94422', c2: '#7D1E10' },
        { y: -45, w: 120, h: 16, c1: pal.goldMid, c2: pal.goldDark }
      ];
      for (const T of tiers) {
        const g = ctx.createLinearGradient(-T.w * 0.5, T.y, T.w * 0.5, T.y + T.h);
        g.addColorStop(0.0, T.c2); g.addColorStop(0.38, T.c1); g.addColorStop(0.75, T.c1); g.addColorStop(1.0, T.c2);
        ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(-T.w * 0.5, T.y, T.w, T.h, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-T.w * 0.48, T.y + 2); ctx.lineTo(T.w * 0.48, T.y + 2); ctx.stroke();
      }
      // Embossed Sacred Golden Relief Studs Along Front Altar Face
      ctx.fillStyle = pal.goldBright;
      for (const ox of [-48, -24, 0, 24, 48]) {
        ctx.beginPath(); ctx.arc(ox, -22, 2.6, 0, Math.PI * 2); ctx.fill();
      }

      // Recessed Copper Fire Pit Rim + Stacked Sacred Mango Wood Logs + Glowing Coals
      ctx.fillStyle = '#2B0C06'; ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, -45, 52, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#5C2C14'; ctx.lineWidth = 5.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-28, -42); ctx.lineTo(26, -49); ctx.moveTo(28, -42); ctx.lineTo(-26, -49); ctx.stroke();
      ctx.fillStyle = '#FF5812';
      ctx.beginPath(); ctx.ellipse(0, -46, 32, 7.0, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFD966';
      ctx.beginPath(); ctx.ellipse(0, -47, 20, 4.2, 0, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    }

    _drawMangalKalash(ctx, cx, baseY, sc, pal) {
      ctx.save(); ctx.translate(cx, baseY); ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(26, 10, 8, 0.46)';
      ctx.beginPath(); ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.foliageMid; ctx.strokeStyle = '#0D2618'; ctx.lineWidth = 1.2;
      for (const ang of [-1.05, -0.55, 0, 0.55, 1.05]) {
        ctx.save(); ctx.translate(0, -52); ctx.rotate(ang);
        ctx.beginPath(); ctx.ellipse(0, -16, 7.5, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      const cocG = ctx.createRadialGradient(-4, -66, 2, 0, -62, 16);
      cocG.addColorStop(0, '#9E6234'); cocG.addColorStop(0.65, '#66381A'); cocG.addColorStop(1, '#361A0A');
      ctx.fillStyle = cocG; ctx.strokeStyle = '#261006'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(0, -64, 14, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E8222E';
      ctx.beginPath(); ctx.ellipse(0, -64, 3.2, 6.5, 0, 0, Math.PI * 2); ctx.fill();

      const potG = ctx.createLinearGradient(-28, -50, 28, 0);
      potG.addColorStop(0.0, pal.goldDark); potG.addColorStop(0.36, pal.goldBright);
      potG.addColorStop(0.76, pal.goldMid); potG.addColorStop(1.0, pal.goldDark);
      ctx.fillStyle = potG; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16, -50);
      ctx.bezierCurveTo(-34, -40, -34, -10, -14, 0);
      ctx.lineTo(14, 0);
      ctx.bezierCurveTo(34, -10, 34, -40, 16, -50);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#E01E32'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-16, -45); ctx.quadraticCurveTo(0, -40, 16, -45); ctx.stroke();
      ctx.strokeStyle = '#D91E2A'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-6, -24); ctx.lineTo(6, -24); ctx.moveTo(0, -30); ctx.lineTo(0, -18); ctx.stroke();
      ctx.restore();
    }

    _drawDipastambhWithReflection(ctx, cx, botY, pal) {
      // Soft Inverted Golden Reflection on Polished Marble Courtyard!
      ctx.save();
      ctx.globalAlpha = 0.24;
      const refG = ctx.createLinearGradient(cx, botY, cx, botY + 125);
      refG.addColorStop(0, pal.goldMid); refG.addColorStop(1, 'rgba(242, 188, 61, 0)');
      ctx.fillStyle = refG;
      ctx.beginPath(); ctx.moveTo(cx - 28, botY + 4); ctx.lineTo(cx + 28, botY + 4); ctx.lineTo(cx + 12, botY + 125); ctx.lineTo(cx - 12, botY + 125); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Grounded Contact Shadow
      const shG = ctx.createRadialGradient(cx, botY + 2, 10, cx, botY + 2, 68);
      shG.addColorStop(0, 'rgba(28, 12, 10, 0.54)'); shG.addColorStop(0.65, 'rgba(28, 12, 10, 0.20)'); shG.addColorStop(1, 'rgba(28, 12, 10, 0)');
      ctx.fillStyle = shG; ctx.beginPath(); ctx.ellipse(cx, botY + 3, 68, 15, 0, 0, Math.PI * 2); ctx.fill();

      // Ornate Multi-Tier Sculpted Brass Dipastambh Lamp Tower
      const g = ctx.createLinearGradient(cx - 28, botY - 245, cx + 28, botY);
      g.addColorStop(0, pal.goldDark); g.addColorStop(0.42, pal.goldBright); g.addColorStop(0.8, pal.goldMid); g.addColorStop(1, pal.goldDark);
      ctx.fillStyle = g; ctx.strokeStyle = pal.goldOutline; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(cx, botY, 42, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 25, botY - 4); ctx.lineTo(cx - 8.5, botY - 224); ctx.lineTo(cx + 8.5, botY - 224); ctx.lineTo(cx + 25, botY - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const tier of [{ y: botY - 108, w: 50 }, { y: botY - 168, w: 38 }, { y: botY - 220, w: 28 }]) {
        ctx.beginPath(); ctx.moveTo(cx - tier.w, tier.y); ctx.quadraticCurveTo(cx, tier.y + 17, cx + tier.w, tier.y); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(cx - 6.5, botY - 226); ctx.quadraticCurveTo(cx, botY - 258, cx, botY - 262); ctx.quadraticCurveTo(cx, botY - 258, cx + 6.5, botY - 226); ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    _bakeLayer5RoyalTerrace(ctx, pal) {
      const deckTop = 852;

      // 1. Polished Golden-Sandstone & Cream Marble Royal Courtyard Deck!
      const flG = ctx.createLinearGradient(0, deckTop, 0, H + OY);
      flG.addColorStop(0.00, pal.floorDark);
      flG.addColorStop(0.14, pal.floorMid);
      flG.addColorStop(0.56, pal.floorLight);
      flG.addColorStop(1.00, pal.floorDark);
      ctx.fillStyle = flG;
      ctx.fillRect(-OX, deckTop, BW, BH - deckTop + OY);

      // Golden Inlaid Courtyard Rim Border
      const trimG = ctx.createLinearGradient(0, deckTop, 0, deckTop + 10);
      trimG.addColorStop(0, pal.goldBright); trimG.addColorStop(0.5, pal.goldMid); trimG.addColorStop(1, pal.goldDark);
      ctx.fillStyle = trimG; ctx.fillRect(-OX, deckTop, BW, 9);

      ctx.save();
      ctx.beginPath(); ctx.rect(-OX, deckTop + 9, BW, BH - deckTop + OY); ctx.clip();

      // Subtle Natural Sandstone Marble Veining
      ctx.strokeStyle = 'rgba(130, 82, 46, 0.13)'; ctx.lineWidth = 1.6;
      for (let v = 0; v < 24; v++) {
        const vx = -220 + MathUtils.hash(v * 17 + 3) * 2360;
        const vy = deckTop + 16 + MathUtils.hash(v * 23 + 7) * 260;
        ctx.beginPath(); ctx.moveTo(vx, vy);
        ctx.bezierCurveTo(vx + 75, vy + 12, vx + 140, vy - 10, vx + 225, vy + 15); ctx.stroke();
      }

      // Soft Polished Marble Specular Reflections of Back Pillars!
      ctx.fillStyle = 'rgba(255, 246, 220, 0.15)';
      const refXs = pal.isVivah ? [505, 1415] : [165, 425, W - 425, W - 165];
      for (const px of refXs) {
        ctx.fillRect(px - 24, deckTop + 9, 48, 185);
      }

      // Warm Suryadev Sunlight Pool Spilling Gently Across Center Courtyard!
      this._drawEllipticalGlow(ctx, W * 0.5, 936, 560, 120, [
        [0.00, `rgba(${pal.glowRgba}, 0.24)`],
        [0.65, `rgba(${pal.glowRgba}, 0.08)`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);

      // Refined Perspective Sandstone Tile Grid
      ctx.strokeStyle = 'rgba(110, 62, 28, 0.22)'; ctx.lineWidth = 1.5;
      const vpX = W * 0.5;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath(); ctx.moveTo(vpX + i * 74, deckTop + 9); ctx.lineTo(vpX + i * 220, H + OY); ctx.stroke();
      }
      for (const y of [874, 898, 928, 964, 1010, 1068, 1140]) {
        ctx.beginPath(); ctx.moveTo(-OX, y); ctx.lineTo(W + OX, y); ctx.stroke();
      }

      // GRAND SURYA-LOTUS GOLDEN COURTYARD INLAY CENTERED AT groundY = 936!
      ctx.save(); ctx.translate(W * 0.5, 938); ctx.scale(1.0, 0.23);
      const mG = ctx.createRadialGradient(0, 0, 40, 0, 0, 420);
      mG.addColorStop(0, 'rgba(255, 232, 148, 0.58)'); mG.addColorStop(0.65, 'rgba(235, 172, 46, 0.30)'); mG.addColorStop(1, 'rgba(133, 77, 8, 0)');
      ctx.fillStyle = mG; ctx.beginPath(); ctx.arc(0, 0, 420, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = pal.inlayGold; ctx.lineWidth = 8.0;
      ctx.beginPath(); ctx.arc(0, 0, 366, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, 0, 336, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 200, 0, Math.PI * 2); ctx.stroke();

      for (let i = 0; i < 12; i++) {
        ctx.save(); ctx.rotate((i / 12) * Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 226, 120, 0.44)' : 'rgba(224, 142, 34, 0.30)';
        ctx.strokeStyle = pal.goldDark; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(0, -110); ctx.quadraticCurveTo(54, -230, 0, -334); ctx.quadraticCurveTo(-54, -230, 0, -110); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();

      // 2. Mode-Specific Grounded Hero Courtyard Props (Zero Cast Slot Overlap!)
      if (this.showHavanAndKalash) {
        // Multi-Tier Brass Dipastambh Royal Lamp Towers with Marble Floor Reflections!
        this._drawDipastambhWithReflection(ctx, 255,  930, pal);
        this._drawDipastambhWithReflection(ctx, 1665, 930, pal);

        if (pal.isVivah) {
          // Center Compact Stepped Vedic Havan-Kund (Flanked Cleanly by Slot 1 & Slot 2!)
          this._drawVedicHavanKund(ctx, W * 0.5, 952, pal);
          // Ceremonial Painted Mangal Kalash Pots Flanking Mandap Entrance
          this._drawMangalKalash(ctx, 405,  930, 1.12, pal);
          this._drawMangalKalash(ctx, 1515, 930, 1.12, pal);
        }
      }

      // 3. Scattered Fresh Marigold, Rose & Jasmine Petals on Warm Courtyard Tiles
      const petalCount = pal.isVivah ? 64 : 28;
      for (let i = 0; i < petalCount; i++) {
        const px = 85 + MathUtils.hash(i * 19 + 3) * 1750;
        const py = 868 + MathUtils.hash(i * 23 + 7) * 192;
        ctx.save(); ctx.translate(px, py); ctx.rotate(MathUtils.hash(i * 7) * Math.PI);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 212, 68, 0.85)' : (i % 3 === 1 ? 'rgba(230, 42, 68, 0.80)' : 'rgba(255, 250, 232, 0.82)');
        ctx.beginPath(); ctx.ellipse(0, 0, 7.8, 3.3, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    _drawLayer5LiveTerraceFlames(ctx, pal, t) {
      if (!this.showHavanAndKalash) return;

      // 1. Live Multi-Tier Brass Dipastambh Flames + Warm Floor Glow Pools!
      for (const cx of [255, 1665]) {
        const botY = 930;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, cx, botY, 175, 40, [
          [0.0, `rgba(255, 204, 92, ${0.34 * this.fxIntensity})`],
          [1.0, 'rgba(255, 150, 30, 0)']
        ]);
        ctx.restore();
        for (const [idx, pt] of [
          [cx - 45, botY - 109], [cx + 45, botY - 109], [cx - 35, botY - 169], [cx + 35, botY - 169],
          [cx - 24, botY - 221], [cx + 24, botY - 221], [cx, botY - 262]
        ].entries()) {
          this._drawFlickeringSacredFlame(ctx, pt[0], pt[1], 0.54, t + idx * 0.9 + cx * 0.01);
        }
      }

      // 2. Mode 2: Blazing Sacred Vedic Havan-Kund Flames & Soft Rising Incense Smoke!
      if (pal.isVivah) {
        const pulse = 1 + Math.sin(t * 11) * 0.06;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, W * 0.5, 944, 265 * pulse, 68 * pulse, [
          [0.00, `rgba(255, 195, 78, ${0.44 * this.fxIntensity})`],
          [0.55, `rgba(255, 128, 26, ${0.18 * this.fxIntensity})`],
          [1.00, 'rgba(255, 90, 0, 0)']
        ]);
        ctx.restore();

        this._drawFlickeringSacredFlame(ctx, W * 0.5 - 18, 906, 0.96, t + 0.6);
        this._drawFlickeringSacredFlame(ctx, W * 0.5 + 18, 906, 0.98, t + 1.9);
        this._drawFlickeringSacredFlame(ctx, W * 0.5,      906, 1.54, t);

        ctx.save();
        for (let s = 0; s < 4; s++) {
          const life = (t * 0.34 + s * 0.25) % 1.0;
          const sx = W * 0.5 + Math.sin(life * 5 + s * 2) * (14 + life * 22) + this.windStrength * life * 24;
          const sy = 872 - life * 175;
          const r = 14 + life * 36;
          const a = Math.sin(life * Math.PI) * 0.16 * this.fxIntensity;
          this._drawEllipticalGlow(ctx, sx, sy, r, r * 0.72, [
            [0.0, `rgba(255, 242, 218, ${a})`],
            [1.0, 'rgba(255, 232, 198, 0)']
          ]);
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: DRIFTING GOLDEN VALLEY MIST BEHIND STAGE CHARACTERS
    // ------------------------------------------------------------------------
    _drawLayer6GoldenMist(ctx, pal, t) {
      const wind = Math.max(0.4, this.windStrength);
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * (18 + i * 3) * wind) % (BW + 400)) - OX - 200;
        const my = 836 + Math.sin(t * 0.9 + i * 1.3) * 12;
        this._drawEllipticalGlow(ctx, mx, my, 400, 72, [
          [0.00, `rgba(${pal.mistRgba}, ${0.28 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.10 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): SLEEK CARVED FOREGROUND COLUMNS & BOUGHS
    //         (ZERO Giant Square Corner Blocks & ZERO Candy-Cane Overflows!)
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundColumns(ctx, pal) {
      // Sleek Sculpted Dark-Bronze & Gold Foreground Framing Columns Tucked Cleanly at Frame Edges!
      for (const sx of [-1, 1]) {
        const cx = sx < 0 ? -28 : W + 28;
        const hw = 54;

        const shG = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
        if (sx < 0) {
          shG.addColorStop(0.0, pal.foreDark); shG.addColorStop(0.55, pal.foreMid);
          shG.addColorStop(0.88, pal.foreGold); shG.addColorStop(1.0, pal.goldBright);
        } else {
          shG.addColorStop(0.0, pal.goldBright); shG.addColorStop(0.12, pal.foreGold);
          shG.addColorStop(0.45, pal.foreMid); shG.addColorStop(1.0, pal.foreDark);
        }

        // Fluted Column Shaft
        ctx.fillStyle = shG; ctx.strokeStyle = '#140808'; ctx.lineWidth = 2.4;
        ctx.fillRect(cx - hw, 92, hw * 2, 888);
        ctx.strokeRect(cx - hw, 92, hw * 2, 888);

        ctx.strokeStyle = 'rgba(15, 6, 8, 0.44)'; ctx.lineWidth = 2.2;
        for (const f of [-0.62, -0.30, 0.02, 0.34, 0.64]) {
          ctx.beginPath(); ctx.moveTo(cx + hw * f, 96); ctx.lineTo(cx + hw * f, 976); ctx.stroke();
        }

        // FIXED: Strictly Clipped 3D-Shaded Silk & Plush Floral Wrap (ZERO Candy-Cane Overflows!)
        if (pal.isVivah && this.showMandapGarlands) {
          ctx.save();
          ctx.beginPath(); ctx.rect(cx - hw, 94, hw * 2, 884); ctx.clip();
          for (let g = 0; g < 6; g++) {
            const gy = 200 + g * 126;
            // Curved 3D Crimson Banarasi Silk Sash Wrapping Around Cylindrical Shaft!
            ctx.strokeStyle = pal.curtainDark; ctx.lineWidth = 20;
            ctx.beginPath(); ctx.moveTo(cx - hw - 10, gy - 20); ctx.quadraticCurveTo(cx, gy + 8, cx + hw + 10, gy + 22); ctx.stroke();
            ctx.strokeStyle = pal.curtainBase; ctx.lineWidth = 14;
            ctx.beginPath(); ctx.moveTo(cx - hw - 10, gy - 20); ctx.quadraticCurveTo(cx, gy + 8, cx + hw + 10, gy + 22); ctx.stroke();
            ctx.strokeStyle = pal.goldBright; ctx.lineWidth = 2.0;
            ctx.beginPath(); ctx.moveTo(cx - hw - 10, gy - 12); ctx.quadraticCurveTo(cx, gy + 16, cx + hw + 10, gy + 30); ctx.stroke();

            // Plush Marigold & Jasmine Blossoms Sitting Snugly Along Silk Ribbon!
            for (let k = -2; k <= 2; k++) {
              const bx = cx + k * 21, by = gy + k * 8.5 + (1 - Math.abs(k) * 0.25) * 4;
              ctx.fillStyle = k % 2 === 0 ? '#FF8212' : '#FFD43B'; ctx.strokeStyle = '#5E2404'; ctx.lineWidth = 1.0;
              ctx.beginPath(); ctx.arc(bx, by, 7.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
          }
          // Cylindrical Shadow Overlay Over Wrap So It Blends Naturally With 3D Column Depth!
          const cylShade = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
          if (sx < 0) {
            cylShade.addColorStop(0.0, 'rgba(18, 6, 8, 0.58)'); cylShade.addColorStop(0.65, 'rgba(18, 6, 8, 0)'); cylShade.addColorStop(1.0, 'rgba(255, 224, 140, 0.18)');
          } else {
            cylShade.addColorStop(0.0, 'rgba(255, 224, 140, 0.18)'); cylShade.addColorStop(0.35, 'rgba(18, 6, 8, 0)'); cylShade.addColorStop(1.0, 'rgba(18, 6, 8, 0.58)');
          }
          ctx.fillStyle = cylShade;
          ctx.fillRect(cx - hw, 94, hw * 2, 884);
          ctx.restore();
        } else {
          // Carved Mid-Shaft Gold-Ruby Band
          ctx.fillStyle = shG; ctx.strokeStyle = '#140808'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.roundRect(cx - hw * 1.16, 494, hw * 2.32, 36, 5); ctx.fill(); ctx.stroke();
          this._drawJewel(ctx, cx - sx * 24, 512, 7.8, 7.8, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
        }

        // Stepped Carved Pedestal Anchored Cleanly Below Bottom Frame
        ctx.fillStyle = shG; ctx.strokeStyle = '#140808'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.32, 972, hw * 2.64, 38, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(cx - hw * 1.56, 1010, hw * 3.12, 260, 4); ctx.fill(); ctx.stroke();

        // FIXED: Sleek Carved Lotus Capital + Graceful Slim Bracket (ZERO Giant Square Sky Blocks!)
        ctx.beginPath();
        ctx.moveTo(cx - hw, 96);
        ctx.bezierCurveTo(cx - hw * 1.35, 76, cx - hw * 1.62, 48, cx - hw * 1.72, 16);
        ctx.lineTo(cx + hw * 1.72, 16);
        ctx.bezierCurveTo(cx + hw * 1.62, 48, cx + hw * 1.35, 76, cx + hw, 96);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Slim Architectural Architrave Cap Tucked Strictly Above Top Frame Edge (y = -180..18)
        ctx.fillRect(cx - hw * 1.90, -180, hw * 3.80, 198);
        ctx.strokeRect(cx - hw * 1.90, -180, hw * 3.80, 198);

        // Graceful Concave Carved Corner Bracket Extending Gently Inward
        const inDir = -sx;
        ctx.beginPath();
        ctx.moveTo(cx + inDir * hw, 92);
        ctx.quadraticCurveTo(cx + inDir * (hw + 72), 82, cx + inDir * (hw + 148), 16);
        ctx.lineTo(cx + inDir * hw, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, cx + inDir * 36, 56, 8.2, 9.2, pal.gemRuby, pal.gemRubyLight, pal.gemRubyDark);
      }
    }

    _drawSwayingAshokaBough(ctx, rootX, rootY, dir, pal, t, seed) {
      const wind = Math.max(0.35, this.windStrength);
      ctx.save();
      ctx.translate(rootX, rootY); ctx.scale(dir, 1);
      ctx.rotate(Math.sin(t * 1.85 + seed) * (0.030 + wind * 0.026));

      ctx.strokeStyle = '#29150E'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-25, -22); ctx.bezierCurveTo(92, 22, 195, 40, 315, 114); ctx.stroke();
      ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(114, 28); ctx.quadraticCurveTo(182, 108, 232, 170); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(184, 52); ctx.quadraticCurveTo(260, 32, 336, 52); ctx.stroke();

      for (const [i, pt] of [[92, 28], [156, 58], [210, 118], [232, 168], [248, 64], [306, 106], [330, 52]].entries()) {
        const [lx, ly] = pt;
        const fl = Math.sin(t * 2.5 + i + seed) * 0.07;
        ctx.fillStyle = i % 2 === 0 ? pal.foliageDark : pal.foliageMid;
        ctx.strokeStyle = '#091A10'; ctx.lineWidth = 1.1;
        for (const a of [-0.65, 0.15, 0.95]) {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(a + fl);
          ctx.beginPath(); ctx.ellipse(21, 0, 24, 8.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        ctx.save(); ctx.translate(lx + 6, ly + 4);
        for (let b = 0; b < 6; b++) {
          const ba = (b / 6) * Math.PI * 2;
          ctx.fillStyle = b % 2 === 0 ? pal.blossomCol1 : pal.blossomCol2;
          ctx.beginPath(); ctx.arc(Math.cos(ba) * 7.2, Math.sin(ba) * 7.2, 4.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#FFF5B8'; ctx.beginPath(); ctx.arc(0, 0, 3.0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawLayer7LiveForeground(ctx, pal, t) {
      // 1. Live Swaying Upper Corner Ashoka & Mango Boughs (Cleanly Tucked at Extreme Top Corners!)
      if (this.showAshokaBoughs) {
        this._drawSwayingAshokaBough(ctx, -28, 32,  1, pal, t, 1.1);
        this._drawSwayingAshokaBough(ctx, W + 28, 32, -1, pal, t + 1.4, 3.8);
      }

      // 2. FIXED: In Vivah Mode, Delicate High-Corner Wedding Swags Framing ONLY Extreme Top Corners
      //    (Spanning 14..385 & W-385..W-14 — 100% CLEAR of Midground Mandap Roof!)
      if (pal.isVivah && this.showMandapGarlands) {
        this._drawFloralToranGarland(ctx, 18,      385, 8, 44, 15, pal, t, 5.2);
        this._drawFloralToranGarland(ctx, W - 385, W - 18, 8, 44, 15, pal, t, 7.6);
      }

      // 3. Soft Lower Corner Warm Golden Atmospheric Glow
      for (const side of [-1, 1]) {
        const gx = side < 0 ? 60 : W - 60;
        this._drawEllipticalGlow(ctx, gx, 1110, 340, 110, [
          [0.0, `rgba(${pal.mistRgba}, ${0.24 * this.fxIntensity})`],
          [1.0, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): SOFT SOLAR WRAP, WEDDING PETALS, BIRDS & VIGNETTE!
    // ------------------------------------------------------------------------
    _drawLayer8FrontAtmosphereAndPetals(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.35, this.windStrength);

      // 1. Ultra-Soft Wide Solar Light Wrap OVER Scene (ZERO Straight Bars / Cones!)
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 140, 1240, 740, [
        [0.00, `rgba(${pal.glowRgba}, ${0.13 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.04 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      // 2. Distant Soaring Mountain Birds in Golden Kingdom Mode
      if (this.showPetalsAndSparks && !pal.isVivah) {
        ctx.save();
        ctx.strokeStyle = 'rgba(68, 32, 24, 0.72)'; ctx.lineCap = 'round';
        for (let i = 0; i < 5; i++) {
          const bx = ((i * 420 + t * (36 + (i % 3) * 12)) % (W + 320)) - 160;
          const by = 148 + (i % 3) * 58 + Math.sin(t * 1.9 + i * 1.5) * 12;
          const flap = Math.sin(t * (4.6 + (i % 3) * 0.7) + i * 2.1) * 6;
          const sc = 0.70 + (i % 3) * 0.22;
          ctx.lineWidth = 2.2 * sc;
          ctx.beginPath();
          ctx.moveTo(bx - 15 * sc, by - flap * sc);
          ctx.quadraticCurveTo(bx - 6 * sc, by - 5 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 6 * sc, by - 5 * sc, bx + 15 * sc, by - flap * sc);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Rising Golden Solar Sparks / Havan Embers & Fluttering Wedding Petals!
      if (this.showPetalsAndSparks) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const sparkCount = pal.isVivah ? 42 : 30;
        for (let i = 0; i < sparkCount; i++) {
          const s = i + 17;
          const life = (t * (0.18 + MathUtils.hash(s * 3) * 0.24) + MathUtils.hash(s * 7)) % 1.0;
          const sx = MathUtils.hash(s * 13) * W + Math.sin(t * 1.9 + i) * 38;
          const sy = H + 30 - life * (H + 90);
          const a = Math.sin(life * Math.PI) * 0.84 * fx;
          ctx.fillStyle = `rgba(${pal.sparkRgba}, ${a})`;
          ctx.beginPath(); ctx.arc(sx, sy, 1.5 + MathUtils.hash(s * 19) * 2.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        const petalCount = pal.isVivah ? 36 : 14;
        const pCols = pal.isVivah
          ? ['#FF7D1A', '#FFD84A', '#E62244', '#FFFDF2', '#FF99B4']
          : ['#FFD859', '#FF8E2B', '#FFF9E2'];
        for (let i = 0; i < petalCount; i++) {
          const s = i + 59;
          const life = (t * (0.14 + MathUtils.hash(s * 5) * 0.16) + MathUtils.hash(s * 11)) % 1.0;
          const px = ((MathUtils.hash(s * 7) * (W + 300) + life * 240 * wind) % (W + 240)) - 120 + Math.sin(t * 2.2 + i) * 30;
          const py = -35 + life * (H + 80);
          const a = Math.sin(life * Math.PI) * 0.86 * fx;
          ctx.save(); ctx.translate(px, py); ctx.rotate(t * (1.5 + (i % 3) * 0.6) + i); ctx.globalAlpha = a;
          ctx.fillStyle = pCols[i % pCols.length];
          ctx.beginPath(); ctx.ellipse(0, 0, 8.2, 4.0, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      // 4. Balanced Theatrical Warm Cinema Vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.45, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, 0.46)`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }

    // ------------------------------------------------------------------------
    // SHARED SACRED FLAME & FACETED JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawFlickeringSacredFlame(ctx, x, y, sc, t) {
      const f = 1 + Math.sin(t * 14) * 0.08 + Math.cos(t * 23) * 0.05;
      const sway = Math.sin(t * 11) * 3.2 * this.windStrength;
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
  global.SetSumeru = SetSumeru;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Sumeru = SetSumeru;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetSumeru;
  }
})(typeof window !== 'undefined' ? window : globalThis);