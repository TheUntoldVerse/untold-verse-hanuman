/**
 * ============================================================================
 * SET 2 (v2.2 STUDIO-LOCKED): set_samudra.js — DAKSHIN MAHASAGAR (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 1, 2, 3 & 7 Exact Script Fidelity:
 *   - Part 1: "समुद्र के किनारे बिल्कुल शांत बैठे थे..."
 *   - Part 2: "दक्षिण समुद्र के विशाल तट पर... सौ योजन लंबे, गर्जना करते
 *              महासागर के सामने खड़ी थी... समुद्र को लांघकर लंका जाए...
 *              पक्षीराज गरुड़ विशाल समुद्र के ऊपर से सर्पों को उठा ले जाते हैं"
 *   - Part 7: "समुद्र तट पर बैठी वानर सेना के बीच... उठो हनुमान!"
 *
 * v2.2 Cinema Polish Fixes:
 *   - Replaced Flat White Saucer & Spiky Crown Splash on Sea-Stacks with
 *     Soft Frothy Multi-Puff Breaking Surf & Rising Sea-Spray Droplets!
 *   - Replaced Diagonal Snaking Wave Glint Tracks & Uniform White Dashes with
 *     True Horizontal Shattered Sun-Reflection Tapestry, Subsurface Liquid
 *     Water Streaks & Soft Feathered Organic Whitecap Foam!
 *   - Framed Swarna Lanka 100% Clear Between Setting Sun & Right Tropical Palm
 *     with Richer Golden-Silhouette Dravida Gopuram Towers!
 *   - Upgraded Upper Sky with Grand Sweeping Soft-Bottomed Sunset Cloud Banks!
 *   - Refined Stratified Basalt Shore Texture, Soft Wet-Rim Crevice Tide Pools
 *     with Nestled Pebbles & Rim-Lit Graceful Foreground Sea-Grass!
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
  // 2. FOUR PAINTERLY COASTAL & OCEANIC CINEMA PALETTES (100% VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    shore_sunset: {
      groundY: 942, horizonY: 518, charLighting: 'ocean_sunset',
      skyStops: ['#12102B', '#451F42', '#9C3B44', '#E67635', '#FFD272'],
      celestialX: 1185, celestialY: 468, celestialR: 84, isMoon: false,
      sunCore: '#FFFDE6', sunEdge: '#FF9A36', glowRgba: '255, 192, 96',
      cloudRim: '#FFE49C', cloudWarm: '#EC8F56', cloudMid: '#7D3B56', cloudDeep: '#2F1733',
      cirrusCol: 'rgba(255, 178, 118, 0.24)',
      farLand1: '#693448', farLand2: '#3F1E36', farLandLit: '#BF6252',
      lankaGlow: '255, 208, 108', lankaGold: '#F5C45E', lankaDark: '#52252A', lankaWindow: '#FFF4B8',
      seaStops: ['#61293E', '#2D264A', '#172745', '#0D1C36', '#071021'],
      waveTop: '#2E4061', waveMid: '#162745', waveDeep: '#091224', waveSub: '#244A63',
      foamCol: '#FFEBD4', foamRgba: '255, 232, 205', glitterCol: '255, 214, 128',
      rockLit: '#7A4E44', rockMid: '#4A2E30', rockDark: '#26171E', rockDeep: '#120A10',
      rockWet: '#181018', rockRim: '#FFBA72', mossCol: '#293D2D',
      poolSky: '#E68C52', poolMid: '#5E384D', poolDeep: '#1A1324',
      palmDark: '#140B12', palmMid: '#26191D', palmRim: '#F59B4E', trunkMid: '#301B1B',
      mistRgba: '255, 198, 142', vignetteRgba: '20, 9, 18',
      isAerial: false, isAwakening: false, isNight: false
    },

    shore_twilight: {
      groundY: 942, horizonY: 518, charLighting: 'twilight_shore',
      skyStops: ['#040817', '#0B1A3B', '#16335E', '#26507A', '#4B7899'],
      celestialX: 1235, celestialY: 248, celestialR: 60, isMoon: true,
      sunCore: '#F4FAFF', sunEdge: '#A8D8FF', glowRgba: '145, 208, 255',
      cloudRim: '#BFE4FF', cloudWarm: '#5F84A8', cloudMid: '#243C63', cloudDeep: '#0B162E',
      cirrusCol: 'rgba(165, 215, 255, 0.18)',
      farLand1: '#203B5E', farLand2: '#10203B', farLandLit: '#4C749E',
      lankaGlow: '165, 218, 255', lankaGold: '#A8D0F5', lankaDark: '#1A2E4C', lankaWindow: '#E6F5FF',
      seaStops: ['#1B3A5E', '#102645', '#091B36', '#061226', '#030A17'],
      waveTop: '#244A73', waveMid: '#0F2545', waveDeep: '#050F21', waveSub: '#1B4D70',
      foamCol: '#D4EEFF', foamRgba: '208, 236, 255', glitterCol: '190, 232, 255',
      rockLit: '#445F7D', rockMid: '#24354A', rockDark: '#131D2B', rockDeep: '#080D16',
      rockWet: '#0A121F', rockRim: '#8CCBFF', mossCol: '#13292C',
      poolSky: '#4B82B0', poolMid: '#1C3654', poolDeep: '#081221',
      palmDark: '#070D17', palmMid: '#121E30', palmRim: '#78BCEB', trunkMid: '#182436',
      mistRgba: '148, 204, 245', vignetteRgba: '5, 9, 20',
      isAerial: false, isAwakening: false, isNight: true
    },

    awakening_surge: {
      groundY: 942, horizonY: 518, charLighting: 'divine_awakening',
      skyStops: ['#1B0F24', '#632026', '#C74B1C', '#F79826', '#FFF2A6'],
      celestialX: 960, celestialY: 486, celestialR: 108, isMoon: false,
      sunCore: '#FFFFFF', sunEdge: '#FFB82E', glowRgba: '255, 224, 120',
      cloudRim: '#FFF8BF', cloudWarm: '#FFAE42', cloudMid: '#A63D22', cloudDeep: '#3E141A',
      cirrusCol: 'rgba(255, 214, 118, 0.30)',
      farLand1: '#752C28', farLand2: '#42161A', farLandLit: '#E07938',
      lankaGlow: '255, 232, 138', lankaGold: '#FFE47A', lankaDark: '#6B2F18', lankaWindow: '#FFFCE0',
      seaStops: ['#8C3B20', '#452836', '#1F233D', '#10162B', '#080C1A'],
      waveTop: '#593F46', waveMid: '#232842', waveDeep: '#0B0F1F', waveSub: '#473D52',
      foamCol: '#FFF4C8', foamRgba: '255, 238, 185', glitterCol: '255, 235, 145',
      rockLit: '#9C623E', rockMid: '#543226', rockDark: '#291614', rockDeep: '#120809',
      rockWet: '#1C0E10', rockRim: '#FFE482', mossCol: '#384A24',
      poolSky: '#FFA842', poolMid: '#783B2A', poolDeep: '#241118',
      palmDark: '#170B0B', palmMid: '#2E1614', palmRim: '#FFD466', trunkMid: '#3B1C14',
      mistRgba: '255, 218, 132', vignetteRgba: '26, 9, 8',
      isAerial: false, isAwakening: true, isNight: false
    },

    mid_ocean_aerial: {
      groundY: 640, horizonY: 446, charLighting: 'ocean_sunset',
      skyStops: ['#101536', '#452245', '#A13E42', '#EB8036', '#FFD678'],
      celestialX: 1050, celestialY: 396, celestialR: 80, isMoon: false,
      sunCore: '#FFFDE6', sunEdge: '#FFA238', glowRgba: '255, 202, 104',
      cloudRim: '#FFEAAB', cloudWarm: '#F09A5E', cloudMid: '#82405A', cloudDeep: '#331A36',
      cirrusCol: 'rgba(255, 190, 128, 0.26)',
      farLand1: '#693446', farLand2: '#3D1E34', farLandLit: '#BF6250',
      lankaGlow: '255, 218, 118', lankaGold: '#F7CC68', lankaDark: '#5E2D28', lankaWindow: '#FFF6C4',
      seaStops: ['#663042', '#24365C', '#123357', '#0A223D', '#051326'],
      waveTop: '#235078', waveMid: '#103152', waveDeep: '#061529', waveSub: '#1B5E7D',
      foamCol: '#FFF0D8', foamRgba: '255, 238, 212', glitterCol: '255, 220, 135',
      rockLit: '#7A4E44', rockMid: '#4A2E30', rockDark: '#26171E', rockDeep: '#120A10',
      rockWet: '#181018', rockRim: '#FFBA72', mossCol: '#293D2D',
      poolSky: '#E68C52', poolMid: '#5E384D', poolDeep: '#1A1324',
      palmDark: '#140B12', palmMid: '#26191D', palmRim: '#F59B4E', trunkMid: '#301B1B',
      mistRgba: '255, 212, 160', vignetteRgba: '16, 10, 22',
      isAerial: true, isAwakening: false, isNight: false
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetSamudra (v2.2 Studio-Locked Cinema Edition)
  // --------------------------------------------------------------------------
  class SetSamudra {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'shore_sunset';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.95;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showLanka = options.showLanka !== undefined ? options.showLanka : true;
      this.showPalms = options.showPalms !== undefined ? options.showPalms : true;
      this.showMeditationRock = options.showMeditationRock !== undefined ? options.showMeditationRock : true;
      this.showTidePools = options.showTidePools !== undefined ? options.showTidePools : true;
      this.showSeabirds = options.showSeabirds !== undefined ? options.showSeabirds : true;
      this.showSprayAndSparks = options.showSprayAndSparks !== undefined ? options.showSprayAndSparks : true;

      this.layers = {
        l1: true, l2: true, l3: true, l4: true,
        l5: true, l6: true, l7: true, l8: true
      };

      this.time = 0;
      this._cacheKey = null;
      this._farCanvas = null;
      this._groundCanvas = null;
      this._foreCliffCanvas = null;
    }

    static get STUDIO_META() {
      return {
        label: '🌊 Dakshin Samudra',
        groundY: 942,
        modes: [
          { id: 'shore_sunset',     label: '🌅 Sunset Shore',      groundY: 942, charLighting: 'ocean_sunset' },
          { id: 'shore_twilight',   label: '🌙 Twilight Shore',    groundY: 942, charLighting: 'twilight_shore' },
          { id: 'awakening_surge',  label: '🔥 Awakening Surge',   groundY: 942, charLighting: 'divine_awakening' },
          { id: 'mid_ocean_aerial', label: '🦅 100-Yojan Aerial',  groundY: 640, charLighting: 'ocean_sunset' }
        ],
        toggles: [
          { key: 'showLanka',          label: 'Show Distant Golden Swarna Lanka' },
          { key: 'showPalms',          label: 'Show Lush Tropical Coconut Palms' },
          { key: 'showMeditationRock', label: 'Show Hanuman Meditation Boulder' },
          { key: 'showTidePools',      label: 'Show Natural Rock-Crevice Tide Pools' },
          { key: 'showSeabirds',       label: 'Show Gliding Ocean Seabirds' },
          { key: 'showSprayAndSparks', label: 'Show Surf Spray & Awakening Sparks' }
        ],
        layerNames: [
          'L1 Sky & Sun/Moon', 'L2 Painted Clouds', 'L3 Swarna Lanka',
          'L4 7-Tier Ocean', 'L5 Basalt Shore', 'L6 Surf Mist',
          'L7 Cliffs & Palms', 'L8 Wind & Light'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.shore_sunset).groundY;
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
      const key = `${this.mode}|${this.showLanka}|${this.showMeditationRock}|${this.showTidePools}`;
      if (this._cacheKey === key && this._farCanvas && this._groundCanvas && this._foreCliffCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.shore_sunset;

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
      this._bakeLayer3FarHeadlandsAndLanka(far.ctx, pal);
      this._farCanvas = far.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5StratifiedBasaltShore(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._foreCliffCanvas);
      this._bakeLayer7ForegroundCliffs(fore.ctx, pal);
      this._foreCliffCanvas = fore.canvas;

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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.shore_sunset;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1SkyAndCelestials(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2PainterlyClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.25);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.48);
        this._drawLayer4Painted7TierOcean(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (!pal.isAerial) this._drawLayer5LiveShoreSurfBehind(ctx, pal, t);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveShoreOver(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.82);
        this._drawLayer6SeamlessSurfMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.shore_sunset;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCliffCanvas) ctx.drawImage(this._foreCliffCanvas, -OX, -OY);
        this._drawLayer7LushPalmsAndSpray(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8AtmosphereBirdsAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: SEAMLESS COASTAL SKY DOME, SUN/MOON & STARS
    // ------------------------------------------------------------------------
    _drawLayer1SkyAndCelestials(ctx, pal, t) {
      const hY = pal.horizonY;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY + 60);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.30, pal.skyStops[1]);
      sky.addColorStop(0.60, pal.skyStops[2]);
      sky.addColorStop(0.86, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, hY + OY + 120);

      const starCount = pal.isNight ? 135 : 44;
      for (let i = 0; i < starCount; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 3) * 2400;
        const sy = -140 + MathUtils.hash(i * 17 + 7) * (pal.isNight ? hY + 40 : hY * 0.52);
        const r = 0.8 + MathUtils.hash(i * 7 + 11) * (pal.isNight ? 2.0 : 1.3);
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.1 + MathUtils.hash(i * 5) * 2.4) + i * 2.7) * 0.5 + 0.5, 2);
        const baseA = pal.isNight ? 0.90 : 0.42 * (1 - sy / (hY * 0.6));
        ctx.fillStyle = `rgba(240, 248, 255, ${Math.max(0, tw * baseA)})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.3) * 0.025;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 10.5 * pulse, rad * 5.6 * pulse, [
        [0.00, `rgba(${pal.glowRgba}, ${0.72 * this.fxIntensity})`],
        [0.24, `rgba(${pal.glowRgba}, ${0.36 * this.fxIntensity})`],
        [0.58, `rgba(${pal.glowRgba}, ${0.12 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      ctx.save();
      const discG = ctx.createRadialGradient(cx - rad * 0.16, cy - rad * 0.16, rad * 0.06, cx, cy, rad);
      discG.addColorStop(0.00, pal.sunCore);
      discG.addColorStop(0.75, pal.sunEdge);
      discG.addColorStop(1.00, pal.isMoon ? 'rgba(168, 216, 255, 0.88)' : 'rgba(255, 136, 38, 0.92)');
      ctx.fillStyle = discG;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

      if (pal.isMoon) {
        ctx.clip();
        ctx.fillStyle = 'rgba(115, 160, 205, 0.25)';
        for (const M of [[-18, -14, 18], [16, -20, 13], [22, 12, 20], [-14, 22, 14], [4, 4, 11]]) {
          ctx.beginPath(); ctx.arc(cx + M[0], cy + M[1], M[2], 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 2: GRAND SWEEPING SOFT-BOTTOMED SUNSET CLOUDS & WISPY CIRRUS!
    // ------------------------------------------------------------------------
    _drawPainterlySunsetCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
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
        const asym = 0.52 + 0.74 * MathUtils.hash(seed * 17 + i * 11);
        pts.push({ x, y: -env * height * asym });
      }

      // Organic Soft Billowing Lower Edge (NO Sharp Ruler-Cut Flat Bottom!)
      const traceCloud = () => {
        ctx.beginPath();
        ctx.moveTo(-hw, 2);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (10 + MathUtils.hash(seed * 29 + i * 7) * 26) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift, p1.x, p1.y);
        }
        // Soft billowing 3-lobe cloud base!
        const b1 = 16 + MathUtils.hash(seed * 41) * 14;
        const b2 = 22 + MathUtils.hash(seed * 43) * 16;
        const b3 = 14 + MathUtils.hash(seed * 47) * 12;
        ctx.quadraticCurveTo(hw * 0.72, b1, hw * 0.34, b1 * 0.55);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.6);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 2);
        ctx.closePath();
      };

      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.15, 0, 26);
      bg.addColorStop(0.00, pal.cloudDeep);
      bg.addColorStop(0.42, pal.cloudMid);
      bg.addColorStop(0.80, pal.cloudWarm);
      bg.addColorStop(1.00, pal.cloudRim);
      ctx.fillStyle = bg;
      ctx.fill();

      ctx.save();
      traceCloud();
      ctx.clip();

      // Soft Feathered Warm Underbelly Glow (NO Hard Strip!)
      const shelfG = ctx.createLinearGradient(0, -height * 0.42, 0, 26);
      shelfG.addColorStop(0.0, 'rgba(255, 220, 160, 0)');
      shelfG.addColorStop(0.58, pal.cloudWarm);
      shelfG.addColorStop(1.0, pal.cloudRim);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = shelfG;
      ctx.fillRect(-hw - 10, -height * 0.45, width + 20, height * 0.5 + 40);

      // Subtle Sculpted Mid-Cloud Shadow Roll
      ctx.globalAlpha = 0.30;
      ctx.fillStyle = pal.cloudDeep;
      ctx.beginPath();
      ctx.moveTo(-hw, -height * 0.14);
      ctx.bezierCurveTo(-hw * 0.32, -height * 0.58, hw * 0.28, -height * 0.48, hw, -height * 0.10);
      ctx.quadraticCurveTo(0, -height * 0.22, -hw, -height * 0.14);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2PainterlyClouds(ctx, pal, t) {
      const spd = 7 + this.windStrength * 9;
      const hY = pal.horizonY;

      // Sweeping Wispy Upper Cirrus Streaks
      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 340 + t * spd * 0.25) % (BW + 420)) - OX - 210;
        const cy = 58 + (i % 4) * 46;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Balanced Dramatic Sunset Cloud Arch Across Full Sky (Rich Upper-Center Presence!)
      const clouds = [
        { x: 180,  y: 235, w: 620, h: 102, sp: 0.48, a: 0.80, s: 13 },
        { x: 760,  y: 168, w: 720, h: 108, sp: 0.36, a: 0.72, s: 29 },
        { x: 1460, y: 215, w: 660, h: 104, sp: 0.56, a: 0.82, s: 47 },
        { x: 2020, y: 265, w: 580, h: 92,  sp: 0.64, a: 0.78, s: 55 },
        { x: 340,  y: hY - 142, w: 690, h: 96, sp: 0.76, a: 0.86, s: 61 },
        { x: 1580, y: hY - 118, w: 660, h: 92, sp: 0.70, a: 0.84, s: 79 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 820;
        const dx = ((C.x + t * spd * C.sp + 410) % wrapW) - 410 - OX * 0.45;
        this._drawPainterlySunsetCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, hY, 860, 185, [
        [0.00, `rgba(${pal.glowRgba}, ${0.28 * this.fxIntensity})`],
        [0.48, `rgba(${pal.glowRgba}, ${0.10 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED): 3-TIER MAHENDRAGIRI HEADLANDS & CLEAR SWARNA LANKA!
    // ------------------------------------------------------------------------
    _bakeLayer3FarHeadlandsAndLanka(ctx, pal) {
      const hY = pal.horizonY;

      if (!pal.isAerial) {
        ctx.fillStyle = pal.farLand1; ctx.globalAlpha = 0.68;
        ctx.beginPath(); ctx.moveTo(-OX, hY + 6); ctx.lineTo(-OX, hY - 135);
        ctx.bezierCurveTo(-110, hY - 165, 25, hY - 125, 165, hY - 98);
        ctx.bezierCurveTo(285, hY - 76, 420, hY - 42, 620, hY + 6); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 1;

        const capG = ctx.createLinearGradient(-200, hY - 96, 460, hY + 8);
        capG.addColorStop(0, pal.farLand2); capG.addColorStop(0.65, pal.farLand1); capG.addColorStop(1, pal.farLand2);
        ctx.fillStyle = capG;
        ctx.beginPath(); ctx.moveTo(-OX, hY + 6); ctx.lineTo(-OX, hY - 94);
        ctx.lineTo(-140, hY - 102); ctx.lineTo(-20, hY - 78); ctx.lineTo(115, hY - 68);
        ctx.lineTo(235, hY - 42); ctx.lineTo(345, hY - 26); ctx.lineTo(495, hY + 6); ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.farLandLit; ctx.globalAlpha = 0.52; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-140, hY - 102); ctx.lineTo(-20, hY - 78); ctx.lineTo(115, hY - 68); ctx.lineTo(235, hY - 42); ctx.lineTo(480, hY + 4); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // FIXED: Swarna Lanka Framed 100% Clear Between Setting Sun & Right Palm!
      if (this.showLanka) {
        const lx = pal.isAerial ? 1480 : 1465;
        const ly = hY + 3;
        const sc = pal.isAerial ? 1.24 : 0.88;

        ctx.save();
        ctx.translate(lx, ly);
        ctx.scale(sc, sc);

        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, 0, -44, 250, 105, [
          [0.00, `rgba(${pal.lankaGlow}, 0.42)`],
          [0.55, `rgba(${pal.lankaGlow}, 0.14)`],
          [1.00, `rgba(${pal.lankaGlow}, 0)`]
        ]);
        ctx.restore();

        const mG = ctx.createLinearGradient(-220, -96, 220, 0);
        mG.addColorStop(0, pal.lankaDark); mG.addColorStop(0.5, pal.farLand1); mG.addColorStop(1, pal.lankaDark);
        ctx.fillStyle = mG;
        ctx.beginPath();
        ctx.moveTo(-215, 0);
        ctx.bezierCurveTo(-180, -34, -148, -54, -116, -48);
        ctx.bezierCurveTo(-82, -42, -46, -84, -8, -80);
        ctx.bezierCurveTo(32, -76, 72, -54, 116, -56);
        ctx.bezierCurveTo(154, -58, 184, -26, 222, 0);
        ctx.closePath(); ctx.fill();

        // Crisp Regal Stepped Dravida Golden Gopurams (Subtle Contour Contrast Against Bright Sky!)
        const drawGopuram = (gx, baseY, bw, h, tiers) => {
          const g = ctx.createLinearGradient(gx - bw * 0.5, baseY - h, gx + bw * 0.5, baseY);
          g.addColorStop(0, pal.lankaDark); g.addColorStop(0.48, pal.lankaGold); g.addColorStop(1, pal.lankaDark);
          ctx.fillStyle = g; ctx.strokeStyle = 'rgba(65, 24, 20, 0.35)'; ctx.lineWidth = 1.0;
          for (let k = 0; k < tiers; k++) {
            const f = k / tiers;
            const tw = bw * (1 - f * 0.56);
            const th = h / tiers;
            const ty = baseY - (k + 1) * th;
            ctx.fillRect(gx - tw * 0.5, ty, tw, th + 1);
            ctx.strokeRect(gx - tw * 0.5, ty, tw, th + 1);
          }
          const topW = bw * 0.38;
          ctx.beginPath(); ctx.arc(gx, baseY - h, topW * 0.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
        };

        ctx.fillStyle = pal.lankaDark; ctx.fillRect(-132, -52, 264, 14);
        ctx.fillStyle = pal.lankaGold; ctx.globalAlpha = 0.78;
        ctx.fillRect(-132, -55, 264, 5);
        ctx.globalAlpha = 0.92;

        drawGopuram(-94, -52, 28, 44, 4);
        drawGopuram(-46, -62, 34, 62, 5);
        drawGopuram(-2,  -74, 46, 88, 6);
        drawGopuram(50,  -62, 34, 60, 5);
        drawGopuram(98,  -52, 26, 42, 4);

        ctx.fillStyle = pal.lankaWindow; ctx.globalAlpha = 0.80;
        for (const wx of [-108, -74, -32, -2, 28, 64, 96]) {
          ctx.beginPath(); ctx.arc(wx, -48, 1.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        const bm = ctx.createLinearGradient(0, -16, 0, 8);
        bm.addColorStop(0, `rgba(${pal.mistRgba}, 0)`);
        bm.addColorStop(1, `rgba(${pal.mistRgba}, 0.48)`);
        ctx.fillStyle = bm; ctx.fillRect(-235, -16, 470, 24);
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4: 7-TIER LIQUID OCEAN, HORIZONTAL SHIMMER & FROTHY REEF SPLASHES!
    // ------------------------------------------------------------------------
    _drawLayer4Painted7TierOcean(ctx, pal, t) {
      const hY = pal.horizonY;
      const seaH = (H + OY) - hY;
      const wind = Math.max(0.45, this.windStrength) * (pal.isAwakening ? 1.45 : 1.0);

      // 1. Deep Perspective Ocean Water Plane
      const seaG = ctx.createLinearGradient(0, hY, 0, H + OY);
      seaG.addColorStop(0.00, pal.seaStops[0]);
      seaG.addColorStop(0.18, pal.seaStops[1]);
      seaG.addColorStop(0.46, pal.seaStops[2]);
      seaG.addColorStop(0.78, pal.seaStops[3]);
      seaG.addColorStop(1.00, pal.seaStops[4]);
      ctx.fillStyle = seaG;
      ctx.fillRect(-OX, hY, BW, seaH);

      const gx = pal.celestialX;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, gx, hY + 85, 340, 130, [
        [0.00, `rgba(${pal.glitterCol}, ${0.42 * this.fxIntensity})`],
        [0.55, `rgba(${pal.glitterCol}, ${0.14 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glitterCol}, 0)`]
      ]);

      // Fine Perspective Glitter Path Near Horizon
      for (let i = 0; i < 36; i++) {
        const u = i / 35;
        const depth = Math.pow(u, 1.65);
        const wy = hY + 4 + depth * 115;
        const spread = 46 + depth * 210;
        const shift = Math.sin(t * (2.0 + (i % 4) * 0.4) + i * 1.9) * (9 + depth * 26);
        const segW = (22 + MathUtils.hash(i * 11) * 58) * (0.45 + depth * 0.85);
        const sh = 0.35 + 0.65 * Math.pow(Math.sin(t * 3.1 + i * 2.4) * 0.5 + 0.5, 2);
        ctx.fillStyle = `rgba(${pal.glitterCol}, ${sh * (0.62 - depth * 0.24) * this.fxIntensity})`;
        ctx.beginPath();
        ctx.ellipse(gx + (MathUtils.hash(i * 17) - 0.5) * spread + shift, wy, segW, 1.4 + depth * 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2. SEVEN SOLID OVERLAPPING 3D PAINTED OCEAN SWELLS (Rich Subsurface Liquid Feel!)
      const tierCount = pal.isAerial ? 8 : 7;
      const maxSpan = pal.isAerial ? 660 : 345;

      for (let tier = 0; tier < tierCount; tier++) {
        const u = (tier + 1) / tierCount;
        const baseY = hY + 34 + Math.pow(u, 1.52) * maxSpan;
        const amp = (4.5 + u * (pal.isAerial ? 26 : 15)) * (0.78 + wind * 0.30);
        const freq = 0.0080 - u * 0.0034;
        const phase = t * (1.55 + u * 1.9) * (tier % 2 === 0 ? 1 : -0.82) + tier * 2.7;

        const pts = [];
        for (let x = -OX; x <= W + OX; x += 28) {
          const w1 = Math.sin(x * freq + phase) * amp;
          const w2 = Math.sin(x * freq * 2.2 - phase * 1.25 + tier * 1.4) * (amp * 0.34);
          const w3 = Math.cos(x * freq * 0.55 + phase * 0.6) * (amp * 0.24);
          pts.push({ x, y: baseY + w1 + w2 + w3 });
        }

        const waveGrad = ctx.createLinearGradient(0, baseY - amp * 1.2, 0, baseY + amp * 2.2 + 95);
        waveGrad.addColorStop(0.00, pal.waveTop);
        waveGrad.addColorStop(0.26, pal.waveMid);
        waveGrad.addColorStop(0.84, pal.waveDeep);
        waveGrad.addColorStop(1.00, pal.waveDeep);
        ctx.fillStyle = waveGrad;

        ctx.beginPath();
        ctx.moveTo(-OX, baseY + 260);
        for (const pt of pts) ctx.lineTo(pt.x, pt.y);
        ctx.lineTo(W + OX, baseY + 260);
        ctx.closePath();
        ctx.fill();

        // Subtle Subsurface Liquid Water Streaks Along Wave Face (Adds Painterly Depth!)
        ctx.save();
        ctx.strokeStyle = pal.waveSub;
        ctx.globalAlpha = 0.22 + u * 0.14;
        ctx.lineWidth = 1.6 + u * 2.6;
        ctx.lineCap = 'round';
        for (let i = 4; i < pts.length - 5; i += 6) {
          const p0 = pts[i], p1 = pts[i + 3];
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y + 10 + u * 14);
          ctx.quadraticCurveTo((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5 + 8 + u * 12, p1.x, p1.y + 12 + u * 15);
          ctx.stroke();
        }
        ctx.restore();

        // FIXED: Strictly HORIZONTAL Shattered Sun/Moon Reflection Glints (ZERO Diagonal Snaking Tracks!)
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (let gIdx = 0; gIdx < 11; gIdx++) {
          const spreadX = (MathUtils.hash(tier * 29 + gIdx * 13) - 0.5) * (150 + u * 440);
          const rx = gx + spreadX + Math.sin(t * 2.4 + tier + gIdx) * (12 + u * 24);
          const ry = baseY + 6 + MathUtils.hash(tier * 17 + gIdx * 7) * (16 + u * 26);
          const distFac = MathUtils.clamp(1 - Math.abs(rx - gx) / (130 + u * 290), 0, 1);
          const rw = (22 + MathUtils.hash(tier * 7 + gIdx * 19) * 54) * (0.45 + u * 0.95);
          const sh = 0.35 + 0.65 * Math.pow(Math.sin(t * 3.2 + gIdx * 2.1 + tier) * 0.5 + 0.5, 2);
          if (distFac > 0.05) {
            ctx.fillStyle = `rgba(${pal.glitterCol}, ${distFac * sh * 0.52 * this.fxIntensity})`;
            ctx.beginPath(); ctx.ellipse(rx, ry, rw, 1.5 + u * 2.6, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();

        // FIXED: Soft Wispy Feathered Organic Breaking Seafoam on Wave Peaks (NO Isolated Eyebrow Dashes!)
        for (let i = 3; i < pts.length - 3; i++) {
          const pPrev = pts[i - 1], pCur = pts[i], pNext = pts[i + 1];
          if (pCur.y < pPrev.y && pCur.y <= pNext.y && pCur.y < baseY - amp * 0.30) {
            const fw = (44 + u * 96) * (0.72 + MathUtils.hash(tier * 31 + i) * 0.55);
            const fh = 4.0 + u * 9.0;
            this._drawEllipticalGlow(ctx, pCur.x, pCur.y + fh * 0.35, fw, fh, [
              [0.00, `rgba(${pal.foamRgba}, ${0.46 + u * 0.28})`],
              [0.45, `rgba(${pal.foamRgba}, ${0.22 + u * 0.14})`],
              [1.00, `rgba(${pal.foamRgba}, 0)`]
            ]);
          }
        }
      }

      // 3. Sculpted Outer Sea-Stacks with SOFT FROTHY BREAKING SURF (ZERO White Saucer Plate & ZERO Crown Spikes!)
      if (!pal.isAerial) {
        const stacks = [
          { x: 165,  y: 742, w: 98,  h: 62, s: 11 },
          { x: 1475, y: 726, w: 125, h: 74, s: 27 },
          { x: 1795, y: 762, w: 114, h: 66, s: 43 }
        ];
        for (let i = 0; i < stacks.length; i++) {
          const S = stacks[i];
          const crash = Math.pow(Math.sin(t * 1.9 + i * 2.3) * 0.5 + 0.5, 2.0);

          // Soft Backlit Spray Mist Rising Behind Sea-Stack First!
          this._drawEllipticalGlow(ctx, S.x, S.y - 6 * crash, S.w * (1.05 + crash * 0.35), 24 + crash * 36, [
            [0.00, `rgba(${pal.foamRgba}, ${0.45 * crash})`],
            [0.55, `rgba(${pal.mistRgba}, ${0.20 * crash})`],
            [1.00, `rgba(${pal.mistRgba}, 0)`]
          ]);

          // Sculpted Multi-Plane Basalt Sea-Stack Rock
          this._drawSculptedBasaltRock(ctx, S.x, S.y + 14, S.w, S.h, S.s, pal);

          // Soft Organic Frothy Sea-Foam Puffs Lapping Gently Around Waterline (NO Flat White Disc!)
          for (let f = -2; f <= 2; f++) {
            const fx = S.x + f * (S.w * 0.36) + Math.sin(t * 2.5 + f + i) * 6;
            const fy = S.y + 14 + Math.abs(f) * 2;
            const frx = (36 + (2 - Math.abs(f)) * 14) * (0.85 + crash * 0.30);
            const fry = (7 + crash * 6);
            this._drawEllipticalGlow(ctx, fx, fy, frx, fry, [
              [0.00, `rgba(${pal.foamRgba}, ${0.58 + crash * 0.25})`],
              [0.55, `rgba(${pal.foamRgba}, ${0.22 + crash * 0.14})`],
              [1.00, `rgba(${pal.foamRgba}, 0)`]
            ]);
          }

          // Delicate Scattered Spray Droplets Bursting Off Rock Sides on Wave Impact!
          if (crash > 0.25) {
            ctx.fillStyle = pal.foamCol;
            for (let d = 0; d < 8; d++) {
              const ang = -Math.PI * (0.15 + MathUtils.hash(i * 19 + d * 7) * 0.70);
              const dist = (S.w * 0.45 + MathUtils.hash(i * 11 + d * 13) * 58) * crash;
              const dx = S.x + Math.cos(ang) * dist;
              const dy = S.y + 6 + Math.sin(ang) * (dist * 0.75);
              ctx.globalAlpha = (1 - MathUtils.hash(d * 5) * 0.4) * crash * 0.72;
              ctx.beginPath(); ctx.arc(dx, dy, 1.5 + MathUtils.hash(d * 9) * 2.5, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): STRATIFIED BASALT SHORE & ORGANIC CREVICE POOLS!
    // ------------------------------------------------------------------------
    _drawSculptedBasaltRock(ctx, cx, cy, rx, ry, seed, pal) {
      ctx.save(); ctx.translate(cx, cy);
      const pts = [];
      const steps = 10;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const a = Math.PI + u * Math.PI;
        const j = 0.84 + MathUtils.hash(seed * 13 + i * 7) * 0.28;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }

      const traceRock = () => {
        ctx.beginPath();
        ctx.moveTo(-rx * 1.05, ry * 0.16);
        for (let i = 0; i < steps; i++) {
          const xc = (pts[i].x + pts[i + 1].x) * 0.5, yc = (pts[i].y + pts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
        }
        ctx.lineTo(rx * 1.05, ry * 0.16);
        ctx.quadraticCurveTo(0, ry * 0.34, -rx * 1.05, ry * 0.16);
        ctx.closePath();
      };

      traceRock();
      const baseG = ctx.createLinearGradient(-rx, -ry, rx, ry * 0.3);
      baseG.addColorStop(0.0, pal.rockDark);
      baseG.addColorStop(0.5, pal.rockMid);
      baseG.addColorStop(1.0, pal.rockDeep);
      ctx.fillStyle = baseG;
      ctx.fill();

      ctx.save();
      traceRock();
      ctx.clip();

      const litG = ctx.createLinearGradient(0, -ry, rx * 0.8, 0);
      litG.addColorStop(0.0, pal.rockLit); litG.addColorStop(0.6, pal.rockMid); litG.addColorStop(1.0, 'rgba(0,0,0,0)');
      ctx.fillStyle = litG;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.35, -ry * 1.1); ctx.lineTo(rx * 1.1, -ry * 1.1);
      ctx.lineTo(rx * 1.1, -ry * 0.1); ctx.quadraticCurveTo(rx * 0.1, -ry * 0.25, -rx * 0.35, -ry * 1.1);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = pal.rockDeep; ctx.globalAlpha = 0.62;
      ctx.beginPath();
      ctx.moveTo(-rx * 1.1, -ry); ctx.lineTo(-rx * 0.15, -ry * 0.65);
      ctx.lineTo(-rx * 0.42, ry * 0.35); ctx.lineTo(-rx * 1.1, ry * 0.35);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = pal.rockWet; ctx.globalAlpha = 0.78;
      ctx.fillRect(-rx * 1.2, ry * 0.02, rx * 2.4, ry * 0.4);

      ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.52; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 3; i <= 8; i++) {
        if (i === 3) ctx.moveTo(pts[i].x, pts[i].y + 1.5);
        else ctx.lineTo(pts[i].x, pts[i].y + 1.5);
      }
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    _drawNaturalCreviceTidePool(ctx, cx, cy, rx, ry, seed, pal) {
      ctx.save(); ctx.translate(cx, cy);
      const n = 12;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const j = 0.72 + MathUtils.hash(seed * 19 + i * 7) * 0.44;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }
      const tracePool = () => {
        ctx.beginPath();
        const last = pts[n - 1];
        ctx.moveTo((last.x + pts[0].x) * 0.5, (last.y + pts[0].y) * 0.5);
        for (let i = 0; i < n; i++) {
          const next = pts[(i + 1) % n];
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + next.x) * 0.5, (pts[i].y + next.y) * 0.5);
        }
        ctx.closePath();
      };

      // Soft Blended Wet Stone Margin Around Pool
      ctx.save(); ctx.scale(1.18, 1.28);
      tracePool();
      ctx.fillStyle = pal.rockWet; ctx.globalAlpha = 0.52; ctx.fill();
      ctx.restore();

      tracePool();
      const wg = ctx.createLinearGradient(0, -ry, 0, ry);
      wg.addColorStop(0.0, pal.poolDeep);
      wg.addColorStop(0.45, pal.poolMid);
      wg.addColorStop(0.85, pal.poolSky);
      wg.addColorStop(1.0, pal.poolDeep);
      ctx.fillStyle = wg; ctx.fill();

      ctx.save(); tracePool(); ctx.clip();
      ctx.strokeStyle = pal.rockDeep; ctx.globalAlpha = 0.72; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.ellipse(0, -ry * 0.22, rx * 1.1, ry * 0.95, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Natural Small Shore Stones Nestled Organically Along Pool Rim!
      this._drawSculptedBasaltRock(ctx, -rx * 0.88, ry * 0.25, 22, 10, seed + 41, pal);
      this._drawSculptedBasaltRock(ctx,  rx * 0.82, -ry * 0.15, 18, 8, seed + 59, pal);
      ctx.restore();
    }

    _bakeLayer5StratifiedBasaltShore(ctx, pal) {
      if (pal.isAerial) return;

      const wetG = ctx.createLinearGradient(0, 840, 0, H + OY);
      wetG.addColorStop(0.00, pal.rockMid);
      wetG.addColorStop(0.14, pal.rockDark);
      wetG.addColorStop(0.65, pal.rockDeep);
      wetG.addColorStop(1.00, '#070408');
      ctx.fillStyle = wetG;

      ctx.beginPath();
      ctx.moveTo(-OX, 865);
      ctx.bezierCurveTo(-100, 825, 110, 855, 340, 848);
      ctx.bezierCurveTo(610, 840, 860, 868, 1160, 860);
      ctx.bezierCurveTo(1460, 852, 1740, 830, 1980, 858);
      ctx.lineTo(W + OX, 860); ctx.lineTo(W + OX, H + OY); ctx.lineTo(-OX, H + OY);
      ctx.closePath(); ctx.fill();

      const drawTerraceSlab = (yTop, yBot, colTop, colBot, rimAlpha, seed) => {
        const g = ctx.createLinearGradient(0, yTop, 0, yBot);
        g.addColorStop(0, colTop); g.addColorStop(0.45, pal.rockMid); g.addColorStop(1, colBot);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-OX, yBot);
        for (let x = -OX; x <= W + OX; x += 85) {
          const j = Math.sin(x * 0.004 + seed) * 14 + (MathUtils.hash(seed + x * 0.1) - 0.5) * 12;
          ctx.lineTo(x, yTop + j);
        }
        ctx.lineTo(W + OX, yBot); ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = rimAlpha; ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = -OX; x <= W + OX; x += 85) {
          const j = Math.sin(x * 0.004 + seed) * 14 + (MathUtils.hash(seed + x * 0.1) - 0.5) * 12;
          if (x === -OX) ctx.moveTo(x, yTop + j); else ctx.lineTo(x, yTop + j);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      };

      drawTerraceSlab(886, 1020, pal.rockLit, pal.rockDark, 0.40, 3.2);
      drawTerraceSlab(962, 1180, pal.rockMid, pal.rockDeep, 0.22, 7.9);

      // Soft Layered Geological Shading & Subtle Moss Crevices
      ctx.fillStyle = pal.rockDeep; ctx.globalAlpha = 0.28;
      for (const S of [[320, 912, 220, 26], [880, 976, 310, 32], [1420, 922, 240, 28], [620, 1035, 360, 38]]) {
        ctx.beginPath(); ctx.ellipse(S[0], S[1], S[2], S[3], 0.05, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal.mossCol; ctx.globalAlpha = 0.34;
      for (const M of [[250, 905, 42, 9], [740, 902, 54, 11], [1510, 908, 48, 10]]) {
        ctx.beginPath(); ctx.ellipse(M[0], M[1], M[2], M[3], 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      this._drawSculptedBasaltRock(ctx, 160,  892, 152, 74, 17, pal);
      this._drawSculptedBasaltRock(ctx, 355,  880, 96,  44, 31, pal);
      this._drawSculptedBasaltRock(ctx, 1590, 882, 128, 56, 47, pal);
      this._drawSculptedBasaltRock(ctx, 1795, 898, 160, 82, 61, pal);

      if (this.showMeditationRock) {
        this._drawSculptedBasaltRock(ctx, 645, 894, 134, 46, 88, pal);
      }

      if (this.showTidePools) {
        this._drawNaturalCreviceTidePool(ctx, 395,  995, 112, 22, 5,  pal);
        this._drawNaturalCreviceTidePool(ctx, 1455, 988, 126, 24, 19, pal);
      }
    }

    _drawLayer5LiveShoreSurfBehind(ctx, pal, t) {
      const lap = Math.sin(t * 1.85) * 14;
      ctx.save();
      for (let layer = 0; layer < 2; layer++) {
        const yOff = 846 + lap * (0.65 - layer * 0.25) + layer * 10;
        const fG = ctx.createLinearGradient(0, yOff - 12, 0, yOff + 26);
        fG.addColorStop(0.0, pal.foamCol);
        fG.addColorStop(0.55, `rgba(${pal.mistRgba}, 0.35)`);
        fG.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = fG;
        ctx.globalAlpha = (0.72 - layer * 0.28) * (0.75 + Math.sin(t * 1.85) * 0.25);

        ctx.beginPath(); ctx.moveTo(-OX, yOff + 34);
        for (let x = -OX; x <= W + OX; x += 36) {
          const wy = yOff + Math.sin(x * 0.012 + t * 2.2 + layer) * 8 + Math.cos(x * 0.025 - t * 1.6) * 4;
          ctx.lineTo(x, wy);
        }
        ctx.lineTo(W + OX, yOff + 34); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    _drawLayer5LiveShoreOver(ctx, pal, t) {
      if (pal.isAerial) {
        for (let i = 0; i < 2; i++) {
          const baseY = 855 + i * 115, amp = 24 + i * 12, ph = t * (3.2 + i * 0.8) + i * 2.1;
          const wg = ctx.createLinearGradient(0, baseY - amp, 0, H + OY);
          wg.addColorStop(0.0, pal.waveTop); wg.addColorStop(0.32, pal.waveMid); wg.addColorStop(1.0, pal.waveDeep);
          ctx.fillStyle = wg;

          const pts = [];
          ctx.beginPath(); ctx.moveTo(-OX, H + OY);
          for (let x = -OX; x <= W + OX; x += 28) {
            const wy = baseY + Math.sin(x * 0.0042 + ph) * amp + Math.cos(x * 0.0085 - ph * 1.3) * (amp * 0.42);
            pts.push({ x, y: wy }); ctx.lineTo(x, wy);
          }
          ctx.lineTo(W + OX, H + OY); ctx.closePath(); ctx.fill();

          for (let k = 3; k < pts.length - 3; k++) {
            if (pts[k].y < pts[k - 1].y && pts[k].y <= pts[k + 1].y) {
              this._drawEllipticalGlow(ctx, pts[k].x, pts[k].y + 8, 95 + i * 35, 13 + i * 5, [
                [0.0, `rgba(${pal.foamRgba}, 0.72)`],
                [0.5, `rgba(${pal.foamRgba}, 0.25)`],
                [1.0, `rgba(${pal.foamRgba}, 0)`]
              ]);
            }
          }
        }
        return;
      }

      if (this.showTidePools) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (const P of [{ x: 395, y: 995, rx: 64 }, { x: 1455, y: 988, rx: 74 }]) {
          const sh = 0.45 + 0.55 * Math.sin(t * 2.6 + P.x * 0.01);
          ctx.fillStyle = `rgba(${pal.glitterCol}, ${0.42 * sh})`;
          ctx.beginPath(); ctx.ellipse(P.x + Math.sin(t * 1.8) * 6, P.y - 2, P.rx * 0.52, 2.4, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(P.x - 10 + Math.cos(t * 2.1) * 5, P.y + 6, P.rx * 0.32, 1.8, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: SEAMLESS SURF MIST & AWAKENING GOLDEN WIND
    // ------------------------------------------------------------------------
    _drawLayer6SeamlessSurfMist(ctx, pal, t) {
      ctx.save();
      const mistY = pal.isAerial ? 765 : 836;
      for (let i = 0; i < 5; i++) {
        const mx = ((i * 490 + t * (22 + i * 3) * Math.max(0.45, this.windStrength)) % (BW + 400)) - OX - 200;
        const my = mistY + Math.sin(t * 1.0 + i) * 14;
        this._drawEllipticalGlow(ctx, mx, my, 420, 88, [
          [0.00, `rgba(${pal.mistRgba}, ${0.22 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.08 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }

      if (pal.isAwakening) {
        ctx.globalCompositeOperation = 'screen';
        for (let w = 0; w < 6; w++) {
          const wy = 450 + w * 92;
          const prog = (t * (1.25 + w * 0.18) + w * 0.29) % 1.0;
          const x0 = W + 240 - prog * (W + 760);
          const len = 340 + (w % 3) * 140;
          const wg = ctx.createLinearGradient(x0, wy, x0 - len, wy - 24);
          wg.addColorStop(0, 'rgba(255, 240, 165, 0)');
          wg.addColorStop(0.5, `rgba(255, 224, 118, ${0.44 * this.fxIntensity})`);
          wg.addColorStop(1, 'rgba(255, 165, 42, 0)');
          ctx.strokeStyle = wg; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(x0, wy);
          ctx.quadraticCurveTo(x0 - len * 0.5, wy - 36 * Math.sin(t * 3 + w), x0 - len, wy - 12); ctx.stroke();
        }
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): JAGGED CLIFFS & LUSH TROPICAL PALMS!
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundCliffs(ctx, pal) {
      if (pal.isAerial) return;

      const drawCraggyCorner = (side) => {
        ctx.save();
        ctx.fillStyle = pal.rockDeep;
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(-OX, 1280); ctx.lineTo(-OX, 780);
          ctx.lineTo(-145, 815); ctx.lineTo(-75, 842); ctx.lineTo(-42, 895);
          ctx.lineTo(35, 922); ctx.lineTo(78, 976); ctx.lineTo(158, 1008);
          ctx.lineTo(222, 1055); ctx.lineTo(285, 1280);
        } else {
          ctx.moveTo(W + OX, 1280); ctx.lineTo(W + OX, 770);
          ctx.lineTo(W + 140, 808); ctx.lineTo(W + 68, 840); ctx.lineTo(W + 38, 892);
          ctx.lineTo(W - 42, 920); ctx.lineTo(W - 86, 974); ctx.lineTo(W - 168, 1008);
          ctx.lineTo(W - 230, 1054); ctx.lineTo(W - 290, 1280);
        }
        ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.48; ctx.lineWidth = 3.0;
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(-145, 815); ctx.lineTo(-75, 842); ctx.lineTo(-42, 895); ctx.lineTo(35, 922); ctx.lineTo(78, 976); ctx.lineTo(158, 1008);
        } else {
          ctx.moveTo(W + 140, 808); ctx.lineTo(W + 68, 840); ctx.lineTo(W + 38, 892); ctx.lineTo(W - 42, 920); ctx.lineTo(W - 86, 974); ctx.lineTo(W - 168, 1008);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawCraggyCorner(-1);
      drawCraggyCorner(1);
    }

    _drawLushPalmFrond(ctx, rootX, rootY, baseAng, len, droop, flipSide, isBack, pal, t, seed) {
      const wind = Math.max(0.35, this.windStrength) * (pal.isAwakening ? 1.4 : 1.0);
      const ang = baseAng + Math.sin(t * 2.2 + seed) * (0.035 + wind * 0.035);
      const ex = rootX + Math.cos(ang) * len;
      const ey = rootY + Math.sin(ang) * len + droop;
      const mx = (rootX + ex) * 0.5 + Math.cos(ang - 0.5 * flipSide) * 28;
      const my = (rootY + ey) * 0.5 - 46;

      const segs = 14;
      const spine = [];
      for (let i = 0; i <= segs; i++) {
        const u = i / segs, mu = 1 - u;
        const x = mu * mu * rootX + 2 * mu * u * mx + u * u * ex;
        const y = mu * mu * rootY + 2 * mu * u * my + u * u * ey;
        spine.push({ x, y, u });
      }

      ctx.save();
      ctx.fillStyle = isBack ? pal.palmMid : pal.palmDark;
      for (let i = 1; i < segs; i++) {
        const p0 = spine[i - 1], p1 = spine[i], p2 = spine[i + 1];
        const tx = p2.x - p0.x, ty = p2.y - p0.y, mag = Math.hypot(tx, ty) || 1;
        const ux = tx / mag, uy = ty / mag;
        const nx = -uy, ny = ux;

        const env = Math.sin(p1.u * Math.PI);
        const leafLen = (18 + env * 74) * (0.85 + MathUtils.hash(seed * 11 + i) * 0.30);
        const leafW = 9 + env * 12;

        for (const side of [-1, 1]) {
          const gravY = (side * ny > 0 ? 18 : 6) * p1.u;
          const tipX = p1.x + (nx * side * 0.72 + ux * 0.68) * leafLen;
          const tipY = p1.y + (ny * side * 0.72 + uy * 0.68) * leafLen + gravY;
          const midX = (p1.x + tipX) * 0.5 + ux * 8;
          const midY = (p1.y + tipY) * 0.5 - 5;

          ctx.beginPath();
          ctx.moveTo(p1.x - ux * leafW * 0.45, p1.y - uy * leafW * 0.45);
          ctx.quadraticCurveTo(midX + nx * side * 7, midY + ny * side * 7, tipX, tipY);
          ctx.quadraticCurveTo(midX - ux * 5, midY - uy * 5, p1.x + ux * leafW * 0.55, p1.y + uy * leafW * 0.55);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.strokeStyle = isBack ? pal.palmRim : pal.palmDark;
      ctx.globalAlpha = isBack ? 0.62 : 1.0;
      ctx.lineWidth = 4.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(rootX, rootY); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      ctx.restore();
    }

    _drawLushTropicalPalm(ctx, baseX, baseY, leanDir, height, leanSpan, pal, t) {
      ctx.save();
      const wind = Math.max(0.35, this.windStrength) * (pal.isAwakening ? 1.4 : 1.0);
      const sway = Math.sin(t * 1.7 + leanDir * 1.5) * (11 + wind * 13);
      const topX = baseX + leanDir * leanSpan + sway;
      const topY = baseY - height;
      const ctrl1X = baseX + leanDir * (leanSpan * 0.16);
      const ctrl1Y = baseY - height * 0.36;
      const ctrl2X = baseX + leanDir * (leanSpan * 0.54) + sway * 0.5;
      const ctrl2Y = baseY - height * 0.78;

      const segs = 16;
      const lp = [], rp = [];
      for (let i = 0; i <= segs; i++) {
        const u = i / segs, mu = 1 - u;
        const x = mu*mu*mu*baseX + 3*mu*mu*u*ctrl1X + 3*mu*u*u*ctrl2X + u*u*u*topX;
        const y = mu*mu*mu*baseY + 3*mu*mu*u*ctrl1Y + 3*mu*u*u*ctrl2Y + u*u*u*topY;
        const hw = MathUtils.lerp(42, 14, Math.pow(u, 0.78));
        lp.push({ x: x - hw, y }); rp.push({ x: x + hw, y });
      }

      const trG = ctx.createLinearGradient(baseX - 60, topY, topX + 60, baseY);
      trG.addColorStop(0.0, pal.palmDark); trG.addColorStop(0.55, pal.trunkMid); trG.addColorStop(1.0, pal.palmDark);
      ctx.fillStyle = trG; ctx.strokeStyle = '#070408'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i <= segs; i++) ctx.lineTo(lp[i].x, lp[i].y);
      for (let i = segs; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(10, 5, 8, 0.52)'; ctx.lineWidth = 2.2;
      for (let i = 1; i < segs; i++) {
        ctx.beginPath(); ctx.moveTo(lp[i].x + 2, lp[i].y);
        ctx.quadraticCurveTo((lp[i].x + rp[i].x) * 0.5, lp[i].y + 7, rp[i].x - 2, rp[i].y); ctx.stroke();
      }
      ctx.strokeStyle = pal.palmRim; ctx.globalAlpha = 0.62; ctx.lineWidth = 3.2;
      const rimSide = leanDir > 0 ? rp : lp;
      ctx.beginPath(); ctx.moveTo(rimSide[0].x, rimSide[0].y);
      for (let i = 1; i <= segs; i++) ctx.lineTo(rimSide[i].x, rimSide[i].y);
      ctx.stroke(); ctx.globalAlpha = 1;

      const backFronds = [
        { ang: -2.45, len: 280, droop: 70 }, { ang: -1.68, len: 268, droop: 44 },
        { ang: -0.78, len: 300, droop: 64 }, { ang:  0.18, len: 285, droop: 94 },
        { ang:  2.72, len: 260, droop: 88 }
      ];
      backFronds.forEach((F, idx) => {
        this._drawLushPalmFrond(ctx, topX, topY, F.ang, F.len, F.droop, leanDir, true, pal, t, idx * 7 + (leanDir > 0 ? 1 : 40));
      });

      ctx.fillStyle = '#2B160F'; ctx.strokeStyle = '#080406'; ctx.lineWidth = 1.4;
      for (const C of [[-16, 14], [14, 16], [0, 26], [-8, 28]]) {
        ctx.beginPath(); ctx.ellipse(topX + C[0], topY + C[1], 13, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      const frontFronds = [
        { ang: -2.85, len: 295, droop: 92 }, { ang: -2.02, len: 285, droop: 50 },
        { ang: -1.18, len: 278, droop: 40 }, { ang: -0.35, len: 310, droop: 80 },
        { ang:  0.55, len: 255, droop: 102 },{ ang:  2.30, len: 245, droop: 82 }
      ];
      frontFronds.forEach((F, idx) => {
        this._drawLushPalmFrond(ctx, topX, topY, F.ang, F.len, F.droop, leanDir, false, pal, t, idx * 11 + (leanDir > 0 ? 19 : 73));
      });
      ctx.restore();
    }

    _drawLayer7LushPalmsAndSpray(ctx, pal, t) {
      if (pal.isAerial) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 6; i++) {
          const prog = (t * (1.8 + (i % 3) * 0.5) + i * 0.27) % 1.0;
          const x0 = W + 240 - prog * (W + 780);
          const y0 = 760 + (i % 3) * 110;
          this._drawEllipticalGlow(ctx, x0, y0, 260, 24, [
            [0.0, `rgba(${pal.mistRgba}, ${0.28 * this.fxIntensity})`],
            [1.0, `rgba(${pal.mistRgba}, 0)`]
          ]);
        }
        ctx.restore();
        return;
      }

      if (this.showPalms) {
        // Right palm tucked cleanly right so Swarna Lanka sits 100% unobstructed!
        this._drawLushTropicalPalm(ctx, -110, 1080,  1, 920, 305, pal, t);
        this._drawLushTropicalPalm(ctx, W + 155, 1070, -1, 955, 255, pal, t + 1.8);
      }

      const wind = Math.max(0.4, this.windStrength);
      for (const cl of [
        { x: 35, y: 1088, dir: 1 }, { x: 138, y: 1094, dir: 1 },
        { x: W - 40, y: 1088, dir: -1 }, { x: W - 142, y: 1094, dir: -1 }
      ]) {
        for (let b = 0; b < 8; b++) {
          const sw = Math.sin(t * 3.1 + b * 0.75 + cl.x * 0.02) * (10 + wind * 12);
          const bx = cl.x + (b - 3.5) * 16, bh = 82 + (b % 3) * 34;
          const tx = bx + sw + cl.dir * (26 + b * 4), ty = cl.y - bh;
          ctx.fillStyle = b % 2 === 0 ? pal.palmDark : pal.palmMid;
          ctx.beginPath();
          ctx.moveTo(bx - 5, cl.y);
          ctx.quadraticCurveTo(bx + sw * 0.45 + cl.dir * 8, cl.y - bh * 0.55, tx, ty);
          ctx.quadraticCurveTo(bx + sw * 0.45 + cl.dir * 16 + 7, cl.y - bh * 0.5, bx + 6, cl.y);
          ctx.closePath(); ctx.fill();
          if (b % 3 === 0) {
            ctx.strokeStyle = pal.palmRim; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(bx + cl.dir * 4, cl.y); ctx.quadraticCurveTo(bx + sw * 0.45 + cl.dir * 12, cl.y - bh * 0.55, tx, ty); ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): SEAMLESS LIGHT WRAP, SEABIRDS, SURF SPRAY & VIGNETTE
    // ------------------------------------------------------------------------
    _drawLayer8AtmosphereBirdsAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.horizonY + 40, 1180, 680, [
        [0.00, `rgba(${pal.glowRgba}, ${0.13 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.04 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      if (this.showSeabirds && !pal.isNight) {
        ctx.save();
        for (let i = 0; i < 6; i++) {
          const bx = ((i * 360 + t * (40 + (i % 3) * 14)) % (W + 320)) - 160;
          const by = 135 + (i % 4) * 64 + Math.sin(t * 2.0 + i * 1.6) * 12;
          const flap = Math.sin(t * (5.0 + (i % 3) * 0.8) + i * 2.1) * 7;
          const sc = 0.72 + (i % 3) * 0.24;
          ctx.strokeStyle = pal.isAwakening ? 'rgba(65, 22, 16, 0.74)' : 'rgba(38, 16, 30, 0.74)';
          ctx.lineWidth = 2.4 * sc; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(bx - 16 * sc, by - flap * sc);
          ctx.quadraticCurveTo(bx - 6 * sc, by - 6 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 6 * sc, by - 6 * sc, bx + 16 * sc, by - flap * sc);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (this.showSprayAndSparks) {
        const wind = Math.max(0.45, this.windStrength);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';

        if (pal.isAwakening) {
          for (let i = 0; i < 42; i++) {
            const s = i + 17;
            const life = (t * (0.24 + MathUtils.hash(s * 3) * 0.30) + MathUtils.hash(s * 7)) % 1.0;
            const sx = MathUtils.hash(s * 13) * W - life * 170 * wind + Math.sin(t * 3 + i) * 30;
            const sy = H + 30 - life * (H + 80);
            const a = Math.sin(life * Math.PI) * 0.85 * fx;
            ctx.fillStyle = `rgba(255, 232, 138, ${a})`;
            ctx.beginPath(); ctx.arc(sx, sy, 1.6 + MathUtils.hash(s * 19) * 3.0, 0, Math.PI * 2); ctx.fill();
          }
        } else if (pal.isNight) {
          for (let i = 0; i < 18; i++) {
            const s = i + 29;
            const sideX = i % 2 === 0 ? (MathUtils.hash(s * 5) * 420) : (W - MathUtils.hash(s * 5) * 420);
            const sx = sideX + Math.sin(t * 1.2 + i * 2.1) * 42;
            const sy = 760 + MathUtils.hash(s * 11) * 260 + Math.cos(t * 1.5 + i) * 24;
            const glow = Math.pow(Math.sin(t * 2.6 + i * 1.9) * 0.5 + 0.5, 2) * 0.85 * fx;
            this._drawEllipticalGlow(ctx, sx, sy, 14, 14, [
              [0.0, `rgba(225, 255, 160, ${glow})`],
              [1.0, 'rgba(140, 220, 120, 0)']
            ]);
          }
        } else {
          for (let i = 0; i < 20; i++) {
            const s = i + 53;
            const life = (t * (0.35 + MathUtils.hash(s * 3) * 0.35) + MathUtils.hash(s * 7)) % 1.0;
            const sx = ((MathUtils.hash(s * 13) * (W + 240) - life * 360 * wind + W + 240) % (W + 240)) - 120;
            const sy = 640 + MathUtils.hash(s * 11) * 230 + Math.sin(t * 2.4 + i) * 14;
            const a = Math.sin(life * Math.PI) * 0.38 * fx;
            ctx.strokeStyle = `rgba(255, 236, 205, ${a})`; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 24 * wind, sy - 4); ctx.stroke();
          }
        }
        ctx.restore();
      }

      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, 0.46)`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetSamudra = SetSamudra;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Samudra = SetSamudra;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetSamudra;
  }
})(typeof window !== 'undefined' ? window : globalThis);