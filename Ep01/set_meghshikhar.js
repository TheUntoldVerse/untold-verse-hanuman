/**
 * ============================================================================
 * SET 3 (v1.0 STUDIO-GRADE): set_meghshikhar.js — MEGHSHIKHAR PEAK (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 1, 4, 5 & 6 Exact Script Fidelity:
 *   - Part 1: "कैसे एक शांत पर्वत की चोटी पर घटी एक अलौकिक घटना ने...
 *              तीनों लोकों के सबसे शक्तिशाली योद्धा के जन्म का मार्ग प्रशस्त किया?"
 *   - Part 4: "उस दिन वे विचरण करती हुई एक विशाल और ऊंचे पर्वत की चोटी पर जा पहुंचीं।
 *              वह पर्वत देखने में वर्षा ऋतु के घने, गहरे और शांत बादलों के समान प्रतीत
 *              हो रहा था। चारों ओर अद्भुत शांति व्याप्त थी। ऊपर अनंत नीला आकाश, नीचे
 *              फैली हुई घाटियां, और पर्वत शिखर के चारों ओर धीमी गति से बहती शीतल हवा।"
 *   - Part 5: "अचानक वहां बहती हवा का वेग बदल गया... स्वयं समस्त सृष्टि के प्राण —
 *              पवनदेव थे... आकाश से एक अत्यंत गंभीर, सौम्य और दिव्य वाणी गूंजी।"
 *   - Part 6: "पवनदेव ने उन्हें एक ऐसा दिव्य वरदान दिया... तीन महान धाराओं का संगम!"
 *
 * Architecture & Visual Discipline:
 *   - 8-Layer Split-Depth Multiplane Pipeline (drawBack L1–L6 / drawFront L7–L8)
 *   - 2640x1480 Overscan Static Layer Baking (OX=360, OY=200) -> Locked 60fps
 *   - 100% Deterministic MathUtils.hash() (ZERO Math.random)
 *   - GPU-Safe Native-Radius Elliptical Radial Glows (ZERO Dome Cutoffs)
 *   - Unique Asymmetrical Unified-Contour Monsoon Clouds (ZERO Stamps/Polka-Dots)
 *   - Tapered Painterly Wind-Brush Ribbons (ZERO Wireframe Strings/Hard Bars)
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
  // 2. THREE PAINTERLY MOUNTAIN CINEMA PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    serene_monsoon: {
      groundY: 932,
      horizonY: 545,
      charLighting: 'meghshikhar_mist',
      windBoost: 1.0,
      skyStops: ['#0B234D', '#184A87', '#3579B8', '#7BB4DE', '#CEE6F2'],
      celestialX: 1120, celestialY: 250, celestialR: 72,
      sunCore: '#FFFDF2', sunEdge: '#FFE7AD', glowRgba: '225, 244, 255',
      starAlpha: 0.28,
      cirrusCol: 'rgba(238, 249, 255, 0.28)',
      cloudRim: '#FFFFFF', cloudTop: '#E5F2FA', cloudMid: '#8FAAC7', cloudDeep: '#475F82',
      farPeakLit: '#8BAAC9', farPeakMid: '#5E7FA3', farPeakDark: '#3E5B7D',
      midPeakLit: '#5A7894', midPeakMid: '#37506B', midPeakDark: '#20334A',
      valleyFloor: '#244A4F', valleyRiver: '#B8E0F2', valleyRiverGlow: '215, 244, 255',
      valleyMistRgba: '214, 236, 248',
      cliffLit: '#4C607A', cliffMid: '#2D3E54', cliffDark: '#1A2538', cliffDeep: '#0E1522', cliffRim: '#B9DCFA',
      waterfallCol: 'rgba(226, 245, 255, 0.72)', waterfallMistRgba: '215, 240, 255',
      pineFar: '#1E3C42', pineMid: '#153036', pineDark: '#0C1E24', pineRim: '#7AB8C4',
      rockLit: '#586A80', rockMid: '#344254', rockDark: '#1D2736', rockDeep: '#101621', rockWet: '#172230', rockRim: '#B5D7F5',
      mossLit: '#457554', mossDark: '#1E4032',
      poolSky: '#98CBE8', poolMid: '#4C7BA3', poolDeep: '#1B2F47', poolGlintRgba: '235, 250, 255',
      grassDark: '#163628', grassMid: '#28593E', grassLit: '#5A9466',
      flowerPetal1: '#FFFDF5', flowerPetal2: '#FFD866', flowerCenter: '#F08824',
      barkDark: '#13161E', barkMid: '#262C36', barkRim: '#99C5E3',
      boughLeafDark: '#0D2124', boughLeafMid: '#1C3F3B', boughFlower: '#FFF9EB',
      windRibbonRgba: '220, 244, 255', windCoreRgba: '255, 255, 255',
      peakMistRgba: '216, 238, 252',
      particleRgba: '235, 248, 255', particleAltRgba: '255, 242, 198',
      birdCol: 'rgba(26, 44, 68, 0.72)',
      vignetteRgba: '12, 24, 44',
      isVayuWind: false,
      isVardaan: false
    },

    vayudev_wind: {
      groundY: 932,
      horizonY: 545,
      charLighting: 'celestial_cyan',
      windBoost: 1.75,
      skyStops: ['#05152E', '#0B2F59', '#13577F', '#2B93AD', '#94ECEF'],
      celestialX: 960, celestialY: 270, celestialR: 86,
      sunCore: '#F5FFFF', sunEdge: '#8CF4FF', glowRgba: '120, 238, 255',
      starAlpha: 0.56,
      cirrusCol: 'rgba(175, 248, 255, 0.30)',
      cloudRim: '#D8FFFF', cloudTop: '#8EDCE6', cloudMid: '#3C7794', cloudDeep: '#153452',
      farPeakLit: '#5BA3BC', farPeakMid: '#2F6585', farPeakDark: '#173A57',
      midPeakLit: '#3D7894', midPeakMid: '#1F4863', midPeakDark: '#0F273D',
      valleyFloor: '#143D4D', valleyRiver: '#9CF4FF', valleyRiverGlow: '145, 246, 255',
      valleyMistRgba: '150, 234, 248',
      cliffLit: '#396980', cliffMid: '#1E4057', cliffDark: '#102538', cliffDeep: '#081421', cliffRim: '#9DF7FF',
      waterfallCol: 'rgba(182, 248, 255, 0.78)', waterfallMistRgba: '155, 242, 255',
      pineFar: '#123A47', pineMid: '#0B2B38', pineDark: '#061A24', pineRim: '#75ECFF',
      rockLit: '#426B82', rockMid: '#213D52', rockDark: '#112233', rockDeep: '#09131F', rockWet: '#0E2436', rockRim: '#9CF7FF',
      mossLit: '#2C756A', mossDark: '#123D3C',
      poolSky: '#7CE8F5', poolMid: '#2B7A96', poolDeep: '#0E293D', poolGlintRgba: '190, 252, 255',
      grassDark: '#0C3033', grassMid: '#1B5754', grassLit: '#4EB0A2',
      flowerPetal1: '#E6FFFF', flowerPetal2: '#9EF5FF', flowerCenter: '#FFF4A8',
      barkDark: '#0A131C', barkMid: '#182A38', barkRim: '#8CF4FF',
      boughLeafDark: '#071E26', boughLeafMid: '#123D45', boughFlower: '#DBFFFF',
      windRibbonRgba: '132, 244, 255', windCoreRgba: '240, 255, 255',
      peakMistRgba: '148, 238, 252',
      particleRgba: '175, 250, 255', particleAltRgba: '240, 255, 255',
      birdCol: 'rgba(18, 52, 74, 0.65)',
      vignetteRgba: '6, 20, 38',
      isVayuWind: true,
      isVardaan: false
    },

    divine_vardaan: {
      groundY: 932,
      horizonY: 545,
      charLighting: 'golden_boon',
      windBoost: 1.22,
      skyStops: ['#121A48', '#393370', '#96565C', '#E69A47', '#FFF0B2'],
      celestialX: 960, celestialY: 255, celestialR: 96,
      sunCore: '#FFFFFF', sunEdge: '#FFD46E', glowRgba: '255, 224, 132',
      starAlpha: 0.44,
      cirrusCol: 'rgba(255, 228, 162, 0.30)',
      cloudRim: '#FFFBE0', cloudTop: '#FFDDA0', cloudMid: '#AE6D78', cloudDeep: '#422B54',
      farPeakLit: '#D49E7B', farPeakMid: '#7D5875', farPeakDark: '#3E2C52',
      midPeakLit: '#A67262', midPeakMid: '#543D59', midPeakDark: '#261D38',
      valleyFloor: '#2B3B45', valleyRiver: '#FFE59E', valleyRiverGlow: '255, 230, 148',
      valleyMistRgba: '255, 218, 162',
      cliffLit: '#825B58', cliffMid: '#45344A', cliffDark: '#231C30', cliffDeep: '#120E1C', cliffRim: '#FFE08A',
      waterfallCol: 'rgba(255, 238, 198, 0.76)', waterfallMistRgba: '255, 224, 165',
      pineFar: '#26383D', pineMid: '#1B2B30', pineDark: '#101A1F', pineRim: '#F2B866',
      rockLit: '#7A5E5A', rockMid: '#443642', rockDark: '#241D29', rockDeep: '#130F17', rockWet: '#241A24', rockRim: '#FFDA7D',
      mossLit: '#546E44', mossDark: '#273B28',
      poolSky: '#F5BC6C', poolMid: '#7D5566', poolDeep: '#261C30', poolGlintRgba: '255, 242, 185',
      grassDark: '#1C2E24', grassMid: '#365436', grassLit: '#859C54',
      flowerPetal1: '#FFF8DE', flowerPetal2: '#FFCA52', flowerCenter: '#F06A18',
      barkDark: '#171118', barkMid: '#302229', barkRim: '#F7C168',
      boughLeafDark: '#14211E', boughLeafMid: '#293D30', boughFlower: '#FFF5C4',
      windRibbonRgba: '255, 226, 138', windCoreRgba: '255, 252, 228',
      peakMistRgba: '255, 222, 168',
      particleRgba: '255, 236, 152', particleAltRgba: '255, 182, 196',
      birdCol: 'rgba(54, 28, 36, 0.72)',
      vignetteRgba: '22, 12, 28',
      isVayuWind: false,
      isVardaan: true
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetMeghshikhar (v1.0 Studio-Grade Cinema Edition)
  // --------------------------------------------------------------------------
  class SetMeghshikhar {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'serene_monsoon';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.85;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showValleyWaterfalls = options.showValleyWaterfalls !== undefined ? options.showValleyWaterfalls : true;
      this.showMountainTrees = options.showMountainTrees !== undefined ? options.showMountainTrees : true;
      this.showSummitFlora = options.showSummitFlora !== undefined ? options.showSummitFlora : true;
      this.showRainPoolAndStones = options.showRainPoolAndStones !== undefined ? options.showRainPoolAndStones : true;
      this.showWindRibbons = options.showWindRibbons !== undefined ? options.showWindRibbons : true;
      this.showBirdsAndMotes = options.showBirdsAndMotes !== undefined ? options.showBirdsAndMotes : true;

      this.layers = {
        l1: true, l2: true, l3: true, l4: true,
        l5: true, l6: true, l7: true, l8: true
      };

      this.time = 0;
      this._cacheKey = null;
      this._farCanvas = null;
      this._midCanvas = null;
      this._groundCanvas = null;
      this._foreCliffCanvas = null;
    }

    static get STUDIO_META() {
      return {
        label: '⛰️ Meghshikhar Peak',
        groundY: 932,
        modes: [
          { id: 'serene_monsoon', label: '☁️ Serene Monsoon Peak', groundY: 932, charLighting: 'meghshikhar_mist' },
          { id: 'vayudev_wind',   label: '🌬️ Vayudev Prana Wind', groundY: 932, charLighting: 'celestial_cyan' },
          { id: 'divine_vardaan', label: '✨ Divine Vardaan Glow', groundY: 932, charLighting: 'golden_boon' }
        ],
        toggles: [
          { key: 'showValleyWaterfalls',  label: 'Show Cliff Cascades & Valley River' },
          { key: 'showMountainTrees',     label: 'Show Fore Deodar & Blossom Boughs' },
          { key: 'showSummitFlora',       label: 'Show Swaying Summit Grass & Flowers' },
          { key: 'showRainPoolAndStones', label: 'Show Rain Crevice Pool & Peak Stones' },
          { key: 'showWindRibbons',       label: 'Show Flowing Breeze / Prana Streams' },
          { key: 'showBirdsAndMotes',     label: 'Show Valley Birds, Petals & Motes' }
        ],
        layerNames: [
          'L1 Infinite Sky', 'L2 Monsoon Clouds', 'L3 Deep Valleys',
          'L4 Megh Cliffs', 'L5 Summit Plateau', 'L6 Peak Mist',
          'L7 Fore Boughs', 'L8 Light & Motes'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.serene_monsoon).groundY;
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
      const key = `${this.mode}|${this.showValleyWaterfalls}|${this.showRainPoolAndStones}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._foreCliffCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.serene_monsoon;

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
      this._bakeLayer3FarValleysAndPeaks(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4MeghShyamMassifs(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5SummitPlateau(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._foreCliffCanvas);
      this._bakeLayer7ForegroundCrags(fore.ctx, pal);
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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.serene_monsoon;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1InfiniteSky(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2MonsoonClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.26);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveValleyCloudsAndShimmer(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.50);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveCascadesAndStreams(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveSummitDetails(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.82);
        this._drawLayer6PeakMistAndPrana(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.serene_monsoon;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCliffCanvas) ctx.drawImage(this._foreCliffCanvas, -OX, -OY);
        this._drawLayer7LiveBoughsAndFerns(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontLightMotesAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: INFINITE AZURE / PRANA / GOLDEN SKY DOME & CELESTIAL RADIANCE
    // ------------------------------------------------------------------------
    _drawLayer1InfiniteSky(ctx, pal, t) {
      const hY = pal.horizonY + 140;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.26, pal.skyStops[1]);
      sky.addColorStop(0.55, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      // High-altitude crisp stars near deep zenith
      for (let i = 0; i < 72; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 7) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 3) * 430;
        const r = 0.75 + MathUtils.hash(i * 11 + 5) * 1.65;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.2) + i * 2.3) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 460, 0, 1);
        ctx.fillStyle = `rgba(242, 250, 255, ${tw * fade * pal.starAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      // Soft Expansive Atmospheric Celestial Glow (GPU-Safe Elliptical Glow — ZERO Cone Pinch!)
      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.15) * 0.03;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 10.5 * pulse, rad * 6.0 * pulse, [
        [0.00, `rgba(${pal.glowRgba}, ${0.58 * this.fxIntensity})`],
        [0.28, `rgba(${pal.glowRgba}, ${0.26 * this.fxIntensity})`],
        [0.64, `rgba(${pal.glowRgba}, ${0.09 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);

      // Mode-Specific Subtle Atmospheric Upper Presence (Completely Soft Feathered!)
      if (pal.isVayuWind) {
        for (let r = 0; r < 3; r++) {
          const rx = (230 + r * 145) * (1 + Math.sin(t * 1.4 - r * 0.7) * 0.05);
          const ry = rx * 0.42;
          this._drawEllipticalGlow(ctx, cx, cy + 35, rx, ry, [
            [0.00, `rgba(140, 248, 255, ${(0.22 - r * 0.05) * this.fxIntensity})`],
            [0.55, `rgba(110, 232, 255, ${(0.08 - r * 0.02) * this.fxIntensity})`],
            [1.00, 'rgba(110, 232, 255, 0)']
          ]);
        }
      } else if (pal.isVardaan) {
        // Gentle expansive warm heavenly golden radiance descending softly from zenith
        this._drawEllipticalGlow(ctx, cx, cy + 160, 740 * pulse, 520 * pulse, [
          [0.00, `rgba(255, 242, 175, ${0.34 * this.fxIntensity})`],
          [0.45, `rgba(255, 198, 92, ${0.15 * this.fxIntensity})`],
          [1.00, 'rgba(255, 170, 50, 0)']
        ]);
      }
      ctx.restore();

      // Soft Sun / Celestial Core Disc
      ctx.save();
      const discG = ctx.createRadialGradient(cx - rad * 0.14, cy - rad * 0.14, rad * 0.05, cx, cy, rad);
      discG.addColorStop(0.00, pal.sunCore);
      discG.addColorStop(0.68, pal.sunEdge);
      discG.addColorStop(1.00, `rgba(${pal.glowRgba}, 0)`);
      ctx.fillStyle = discG;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 2: UNIQUE ASYMMETRICAL MONSOON CUMULUS CLOUDS & HIGH CIRRUS
    // ------------------------------------------------------------------------
    _drawPainterlyMonsoonCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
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
        const asym = 0.54 + 0.74 * MathUtils.hash(seed * 19 + i * 11);
        pts.push({ x, y: -env * height * asym });
      }

      const traceCloud = () => {
        ctx.beginPath();
        ctx.moveTo(-hw, 6);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (14 + MathUtils.hash(seed * 29 + i * 7) * 30) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift, p1.x, p1.y);
        }
        // Soft billowing 3-lobe cloud base (NO flat ruler cut & NO oval rings!)
        const b1 = 16 + MathUtils.hash(seed * 41) * 14;
        const b2 = 24 + MathUtils.hash(seed * 43) * 16;
        const b3 = 14 + MathUtils.hash(seed * 47) * 12;
        ctx.quadraticCurveTo(hw * 0.70, b1, hw * 0.34, b1 * 0.52);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.56);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 6);
        ctx.closePath();
      };

      // 1. Multi-stop Painterly Body Fill
      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.15, 0, 28);
      bg.addColorStop(0.00, pal.cloudTop);
      bg.addColorStop(0.45, pal.cloudMid);
      bg.addColorStop(0.86, pal.cloudDeep);
      bg.addColorStop(1.00, pal.cloudDeep);
      ctx.fillStyle = bg;
      ctx.fill();

      // 2. Clipped Horizontal Sculpted Cloud Shelves & Sunlit Top Crest (ZERO Polka-Dot Balls!)
      ctx.save();
      traceCloud();
      ctx.clip();

      // Warm/Bright upper crown glow shelf
      const topShelf = ctx.createLinearGradient(0, -height * 1.1, 0, -height * 0.15);
      topShelf.addColorStop(0.0, pal.cloudRim);
      topShelf.addColorStop(0.55, pal.cloudTop);
      topShelf.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = topShelf;
      ctx.fillRect(-hw - 10, -height * 1.2, width + 20, height * 1.1);

      // Gentle undulating internal monsoon cloud-belly shadow band
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = pal.cloudDeep;
      ctx.beginPath();
      ctx.moveTo(-hw, -height * 0.10);
      ctx.bezierCurveTo(-hw * 0.35, -height * 0.42, hw * 0.32, -height * 0.38, hw, -height * 0.08);
      ctx.lineTo(hw, 40); ctx.lineTo(-hw, 40); ctx.closePath(); ctx.fill();

      // Luminous top crest rim stroke clipped neatly along upper silhouette
      ctx.globalAlpha = 0.68;
      ctx.strokeStyle = pal.cloudRim;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y + 2);
      for (let i = 0; i < bumps; i++) {
        const p0 = pts[i], p1 = pts[i + 1];
        const mx = (p0.x + p1.x) * 0.5;
        const lift = (14 + MathUtils.hash(seed * 29 + i * 7) * 30) * Math.sin(((i + 0.5) / bumps) * Math.PI);
        ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift + 2, p1.x, p1.y + 2);
      }
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2MonsoonClouds(ctx, pal, t) {
      const spd = (8 + this.windStrength * 11) * pal.windBoost;

      // Sweeping High-Altitude Cirrus Feather Streaks
      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 9; i++) {
        const cx = ((i * 320 + t * spd * 0.24) % (BW + 460)) - OX - 230;
        const cy = 28 + (i % 4) * 44;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.48, cy - 11, cx + len, cy + 5);
        ctx.quadraticCurveTo(cx + len * 0.52, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // 6 Unique Asymmetrical Monsoon Cumulus Cloud Banks
      const clouds = [
        { x: 140,  y: 235, w: 660, h: 124, sp: 0.46, a: 0.84, s: 17 },
        { x: 780,  y: 160, w: 720, h: 112, sp: 0.34, a: 0.72, s: 31 },
        { x: 1520, y: 220, w: 680, h: 128, sp: 0.54, a: 0.86, s: 47 },
        { x: 2080, y: 295, w: 600, h: 108, sp: 0.62, a: 0.80, s: 61 },
        { x: 380,  y: 410, w: 760, h: 118, sp: 0.74, a: 0.78, s: 79 },
        { x: 1540, y: 420, w: 740, h: 115, sp: 0.68, a: 0.78, s: 93 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 860;
        const dx = ((C.x + t * spd * C.sp + 430) % wrapW) - 430 - OX * 0.45;
        this._drawPainterlyMonsoonCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      // Soft Horizon Atmospheric Wrap
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.horizonY - 25, 920, 210, [
        [0.00, `rgba(${pal.glowRgba}, ${0.26 * this.fxIntensity})`],
        [0.50, `rgba(${pal.glowRgba}, ${0.09 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): VAST SPREAD-OUT VALLEYS, PEAKS & VALLEY RIVER
    // ------------------------------------------------------------------------
    _drawNaturalMountainRange(ctx, baseY, peakAmp, litCol, midCol, darkCol, seed, litFromRight = true) {
      const pts = [];
      const step = 36;
      for (let x = -OX; x <= W + OX; x += step) {
        // Multi-octave organic alpine mountain profile (ZERO origami triangles!)
        const n1 = Math.sin(x * 0.0026 + seed) * peakAmp;
        const n2 = Math.sin(x * 0.0068 - seed * 1.7) * (peakAmp * 0.46);
        const n3 = Math.cos(x * 0.0155 + seed * 3.1) * (peakAmp * 0.20);
        const n4 = (MathUtils.hash(Math.floor((x + OX) / step) * 13 + seed * 7) - 0.5) * (peakAmp * 0.14);
        // Gentle central valley dip so vast valleys open up magnificently in center!
        const valleyDip = Math.exp(-Math.pow((x - W * 0.5) / 560, 2)) * (peakAmp * 0.58);
        pts.push({ x, y: baseY - Math.abs(n1 + n2) * 0.85 - n3 + n4 + valleyDip });
      }

      const traceRange = () => {
        ctx.beginPath();
        ctx.moveTo(-OX, H + OY);
        ctx.lineTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1], cur = pts[i];
          ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + cur.x) * 0.5, (prev.y + cur.y) * 0.5);
        }
        ctx.lineTo(W + OX, H + OY);
        ctx.closePath();
      };

      traceRange();
      const baseG = ctx.createLinearGradient(0, baseY - peakAmp * 1.5, 0, baseY + 260);
      baseG.addColorStop(0.00, midCol);
      baseG.addColorStop(0.58, darkCol);
      baseG.addColorStop(1.00, darkCol);
      ctx.fillStyle = baseG;
      ctx.fill();

      // Clipped Painterly Faceted Mountain Slopes (Sunlit Shoulders vs Shadow Gullies!)
      ctx.save();
      traceRange();
      ctx.clip();

      for (let i = 2; i < pts.length - 2; i++) {
        const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
        // Local peak crests cast natural sunlit & shadowed ridges descending down-slope
        if (p1.y < p0.y && p1.y <= p2.y) {
          const dir = litFromRight ? 1 : -1;
          const facetG = ctx.createLinearGradient(p1.x, p1.y, p1.x + dir * 180, p1.y + 230);
          facetG.addColorStop(0.0, litCol);
          facetG.addColorStop(0.55, midCol);
          facetG.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = facetG;
          ctx.globalAlpha = 0.56;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x + dir * 145, p1.y + 92);
          ctx.lineTo(p1.x + dir * 215, p1.y + 250);
          ctx.lineTo(p1.x - dir * 18, p1.y + 240);
          ctx.closePath(); ctx.fill();

          // Opposite shadow gully flank
          ctx.fillStyle = darkCol;
          ctx.globalAlpha = 0.34;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x - dir * 120, p1.y + 115);
          ctx.lineTo(p1.x - dir * 170, p1.y + 245);
          ctx.lineTo(p1.x - dir * 15, p1.y + 240);
          ctx.closePath(); ctx.fill();
        }
      }
      ctx.restore();
    }

    _bakeLayer3FarValleysAndPeaks(ctx, pal) {
      const hY = pal.horizonY;

      // 1. Far Misty Mountain Range (Tier 1 — High Aerial Perspective)
      this._drawNaturalMountainRange(ctx, hY + 35, 138, pal.farPeakLit, pal.farPeakMid, pal.farPeakDark, 1.8, true);

      // Soft Valley Mist Band Separating Tier 1 & Tier 2
      const mist1 = ctx.createLinearGradient(0, hY - 15, 0, hY + 145);
      mist1.addColorStop(0.0, `rgba(${pal.valleyMistRgba}, 0)`);
      mist1.addColorStop(0.5, `rgba(${pal.valleyMistRgba}, 0.42)`);
      mist1.addColorStop(1.0, `rgba(${pal.valleyMistRgba}, 0)`);
      ctx.fillStyle = mist1;
      ctx.fillRect(-OX, hY - 15, BW, 160);

      // 2. Lush Vast Spread-Out Valley Basin Floor ("नीचे फैली हुई घाटियां")
      const valG = ctx.createLinearGradient(0, hY + 45, 0, H);
      valG.addColorStop(0.00, pal.midPeakMid);
      valG.addColorStop(0.35, pal.valleyFloor);
      valG.addColorStop(1.00, pal.cliffDeep);
      ctx.fillStyle = valG;
      ctx.fillRect(-OX, hY + 65, BW, H - hY + OY);

      // 3. Mid-Far Monsoon-Cloud-Hued Valley Ranges Framing the Great Valley
      this._drawNaturalMountainRange(ctx, hY + 128, 128, pal.midPeakLit, pal.midPeakMid, pal.midPeakDark, 5.4, false);

      // 4. Winding Silver/Golden Valley River Far Below Through the Lush Basin!
      if (this.showValleyWaterfalls) {
        ctx.save();
        // Soft River Bank Mist Reflection
        ctx.strokeStyle = `rgba(${pal.valleyRiverGlow}, 0.28)`;
        ctx.lineWidth = 34; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(910, hY + 95);
        ctx.bezierCurveTo(1065, hY + 122, 740, hY + 166, 985, hY + 215);
        ctx.bezierCurveTo(1195, hY + 258, 860, hY + 315, 1080, hY + 385);
        ctx.stroke();

        // Crisp Luminous Perspective River Ribbon (Tapers Wider Closer to Viewer!)
        const rivG = ctx.createLinearGradient(910, hY + 95, 1080, hY + 385);
        rivG.addColorStop(0.00, `rgba(${pal.valleyRiverGlow}, 0.22)`);
        rivG.addColorStop(0.45, pal.valleyRiver);
        rivG.addColorStop(1.00, `rgba(${pal.valleyRiverGlow}, 0.55)`);
        ctx.strokeStyle = rivG;
        ctx.lineWidth = 10.5;
        ctx.beginPath();
        ctx.moveTo(910, hY + 95);
        ctx.bezierCurveTo(1065, hY + 122, 740, hY + 166, 985, hY + 215);
        ctx.bezierCurveTo(1195, hY + 258, 860, hY + 315, 1080, hY + 385);
        ctx.stroke();
        ctx.restore();
      }

      // Soft Emerald Valley Forest Texture Bands Along Lower Slopes
      ctx.save();
      ctx.fillStyle = pal.pineFar; ctx.globalAlpha = 0.42;
      for (let i = 0; i < 24; i++) {
        const fx = 280 + MathUtils.hash(i * 17 + 3) * 1360;
        const fy = hY + 145 + MathUtils.hash(i * 23 + 7) * 190;
        ctx.beginPath(); ctx.ellipse(fx, fy, 42 + MathUtils.hash(i * 7) * 58, 12 + MathUtils.hash(i * 11) * 10, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawLayer3LiveValleyCloudsAndShimmer(ctx, pal, t) {
      const spd = (5 + this.windStrength * 7) * pal.windBoost;
      const hY = pal.horizonY;

      // Live River Shimmer Glints
      if (this.showValleyWaterfalls) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        for (const pt of [[982, hY + 126, 26], [858, hY + 168, 36], [1038, hY + 225, 44], [992, hY + 295, 52]]) {
          const sh = 0.40 + 0.60 * Math.pow(Math.sin(t * 2.2 + pt[0] * 0.02) * 0.5 + 0.5, 2);
          ctx.fillStyle = `rgba(${pal.valleyRiverGlow}, ${sh * 0.55 * this.fxIntensity})`;
          ctx.beginPath(); ctx.ellipse(pt[0] + Math.sin(t * 1.4 + pt[1]) * 5, pt[1], pt[2], 2.5, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Soft Slow-Drifting Sea of Low Valley Clouds Below the Summit!
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 440 + t * spd * (0.45 + (i % 3) * 0.14)) % (BW + 560)) - OX - 280;
        const cy = hY + 205 + (i % 3) * 46 + Math.sin(t * 0.6 + i) * 8;
        this._drawEllipticalGlow(ctx, cx, cy, 380 + (i % 2) * 110, 68 + (i % 3) * 14, [
          [0.00, `rgba(${pal.valleyMistRgba}, ${0.34 * this.fxIntensity})`],
          [0.52, `rgba(${pal.valleyMistRgba}, ${0.14 * this.fxIntensity})`],
          [1.00, `rgba(${pal.valleyMistRgba}, 0)`]
        ]);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): MONUMENTAL MEGH-SHYAM CLIFFS, PINES & CASCADES!
    // ------------------------------------------------------------------------
    _drawSilhouettedMountainPine(ctx, x, y, h, col, rimCol, seed) {
      ctx.save();
      ctx.translate(x, y);
      const tiers = 5;
      ctx.fillStyle = col;
      // Trunk
      ctx.fillRect(-h * 0.04, -h * 0.26, h * 0.08, h * 0.28);
      // Graceful layered Himalayan Deodar needle boughs
      for (let k = 0; k < tiers; k++) {
        const u = k / (tiers - 1);
        const ty = -h * (0.24 + u * 0.74);
        const tw = h * (0.40 - u * 0.29) * (0.9 + MathUtils.hash(seed + k * 7) * 0.22);
        const th = h * (0.24 - u * 0.06);
        ctx.beginPath();
        ctx.moveTo(0, ty - th);
        ctx.quadraticCurveTo(tw * 0.55, ty - th * 0.15, tw, ty + 5);
        ctx.quadraticCurveTo(0, ty - 2, -tw, ty + 5);
        ctx.quadraticCurveTo(-tw * 0.55, ty - th * 0.15, 0, ty - th);
        ctx.closePath(); ctx.fill();
      }
      // Subtle atmospheric sunlit rim on one side of crown
      ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -h * 1.0); ctx.lineTo(h * 0.26, -h * 0.34); ctx.stroke();
      ctx.restore();
    }

    _drawSculptedFlankingMassif(ctx, side, pal) {
      // side = -1 (Left Massif), side = +1 (Right Massif)
      // Leaves wide open center vista (x = 530..1390) for heroic cast silhouette!
      ctx.save();
      const rawPts = side < 0
        ? [
            [-OX, 390], [-195, 342], [-65, 355], [45, 315], [148, 362],
            [248, 435], [335, 492], [418, 595], [492, 685], [585, 840], [640, 1080]
          ]
        : [
            [W + OX, 365], [W + 190, 312], [W + 60, 328], [W - 55, 292], [W - 165, 348],
            [W - 262, 424], [W - 348, 488], [W - 432, 588], [W - 510, 682], [W - 595, 845], [W - 650, 1080]
          ];

      const traceMassif = () => {
        ctx.beginPath();
        ctx.moveTo(side < 0 ? -OX : W + OX, H + OY);
        ctx.lineTo(rawPts[0][0], rawPts[0][1]);
        for (let i = 1; i < rawPts.length; i++) {
          const p0 = rawPts[i - 1], p1 = rawPts[i];
          ctx.quadraticCurveTo(p0[0], p0[1], (p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5);
        }
        ctx.lineTo(rawPts[rawPts.length - 1][0], H + OY);
        ctx.closePath();
      };

      traceMassif();
      const mG = ctx.createLinearGradient(0, 290, 0, 960);
      mG.addColorStop(0.00, pal.cliffMid);
      mG.addColorStop(0.52, pal.cliffDark);
      mG.addColorStop(1.00, pal.cliffDeep);
      ctx.fillStyle = mG;
      ctx.fill();

      // Clipped Geological Rock Planes, Mossy Ledges & Glowing Monsoon Rim Light!
      ctx.save();
      traceMassif();
      ctx.clip();

      // Sunlit Inner-Facing Cliff Facets (facing center sky!)
      const innerX = side < 0 ? 520 : W - 520;
      const outerX = side < 0 ? -120 : W + 120;
      const litG = ctx.createLinearGradient(innerX, 340, outerX, 740);
      litG.addColorStop(0.0, pal.cliffLit);
      litG.addColorStop(0.45, pal.cliffMid);
      litG.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = litG;
      ctx.beginPath();
      if (side < 0) {
        ctx.moveTo(45, 315); ctx.lineTo(585, 840); ctx.lineTo(310, 880); ctx.lineTo(95, 620); ctx.lineTo(-20, 440);
      } else {
        ctx.moveTo(W - 55, 292); ctx.lineTo(W - 595, 845); ctx.lineTo(W - 315, 880); ctx.lineTo(W - 105, 620); ctx.lineTo(W + 25, 430);
      }
      ctx.closePath(); ctx.fill();

      // Deep Stratified Vertical Cliff Cracks
      ctx.strokeStyle = pal.cliffDeep; ctx.globalAlpha = 0.52; ctx.lineWidth = 3.2;
      for (let c = 0; c < 6; c++) {
        const cx = side < 0 ? (-80 + c * 92) : (W + 80 - c * 92);
        const cy = 365 + c * 52;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.bezierCurveTo(cx - side * 24, cy + 95, cx + side * 18, cy + 195, cx - side * 12, cy + 310);
        ctx.stroke();
      }

      // Velvety Emerald Monsoon Moss Draping Upper Cliff Shoulders
      ctx.fillStyle = pal.mossDark; ctx.globalAlpha = 0.52;
      for (let m = 2; m < 7; m++) {
        const pt = rawPts[m];
        ctx.beginPath(); ctx.ellipse(pt[0] - side * 18, pt[1] + 24, 58, 22, side * 0.35, 0, Math.PI * 2); ctx.fill();
      }

      // Luminous Celestial Rim Light Kissing Inner Cliff Crest!
      ctx.strokeStyle = pal.cliffRim; ctx.globalAlpha = 0.56; ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(rawPts[3][0], rawPts[3][1] + 2);
      for (let i = 4; i <= 8; i++) ctx.lineTo(rawPts[i][0], rawPts[i][1] + 2);
      ctx.stroke();
      ctx.restore();

      // Mountain Deodar Pine Groves Perched on Massif Shoulders
      const pineSpots = side < 0
        ? [[22, 336, 78], [76, 344, 64], [198, 412, 72], [254, 452, 58], [326, 502, 66]]
        : [[W - 30, 314, 82], [W - 88, 326, 66], [W - 210, 402, 74], [W - 268, 444, 58], [W - 338, 498, 66]];
      pineSpots.forEach((P, idx) => {
        this._drawSilhouettedMountainPine(ctx, P[0], P[1], P[2], pal.pineMid, pal.pineRim, idx * 17 + (side < 0 ? 5 : 41));
      });

      ctx.restore();
    }

    _bakeLayer4MeghShyamMassifs(ctx, pal) {
      this._drawSculptedFlankingMassif(ctx, -1, pal);
      this._drawSculptedFlankingMassif(ctx,  1, pal);

      // Static Base Waterfall Channels Carved Into Flanking Cliffs
      if (this.showValleyWaterfalls) {
        const falls = [
          { x: 325, topY: 505, botY: 825, w: 18 },
          { x: W - 342, topY: 502, botY: 830, w: 22 }
        ];
        for (const F of falls) {
          const wfG = ctx.createLinearGradient(F.x, F.topY, F.x, F.botY);
          wfG.addColorStop(0.00, pal.waterfallCol);
          wfG.addColorStop(0.65, `rgba(${pal.waterfallMistRgba}, 0.45)`);
          wfG.addColorStop(1.00, `rgba(${pal.waterfallMistRgba}, 0)`);
          ctx.fillStyle = wfG;
          ctx.beginPath();
          ctx.moveTo(F.x - F.w * 0.4, F.topY);
          ctx.quadraticCurveTo(F.x + F.w * 0.3, (F.topY + F.botY) * 0.5, F.x + F.w * 0.9, F.botY);
          ctx.lineTo(F.x - F.w * 0.9, F.botY);
          ctx.quadraticCurveTo(F.x - F.w * 0.6, (F.topY + F.botY) * 0.5, F.x - F.w * 0.4, F.topY);
          ctx.closePath(); ctx.fill();
        }
      }
    }

    // Tapered Painterly Wind-Brush Stream Ribbon (Organic Variable Width — ZERO Uniform Wires!)
    _drawTaperedWindRibbon(ctx, x0, y0, cx1, cy1, cx2, cy2, x1, y1, maxHalfW, rgba, coreRgba, alpha) {
      const steps = 26;
      const leftPts = [], rightPts = [];
      let prevX = x0, prevY = y0;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps, mu = 1 - u;
        const x = mu*mu*mu*x0 + 3*mu*mu*u*cx1 + 3*mu*u*u*cx2 + u*u*u*x1;
        const y = mu*mu*mu*y0 + 3*mu*mu*u*cy1 + 3*mu*u*u*cy2 + u*u*u*y1;

        const uNext = Math.min(1, u + 0.02), muN = 1 - uNext;
        const nxP = muN*muN*muN*x0 + 3*muN*muN*uNext*cx1 + 3*muN*uNext*uNext*cx2 + uNext*uNext*uNext*x1;
        const nyP = muN*muN*muN*y0 + 3*muN*muN*uNext*cy1 + 3*muN*uNext*uNext*cy2 + uNext*uNext*uNext*y1;

        let tx = i < steps ? (nxP - x) : (x - prevX);
        let ty = i < steps ? (nyP - y) : (y - prevY);
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;

        // Smooth tapered brushstroke profile (needle tips at both ends, graceful belly in center!)
        const env = Math.pow(Math.sin(u * Math.PI), 1.35);
        const hw = maxHalfW * env;
        leftPts.push({ x: x + nx * hw, y: y + ny * hw });
        rightPts.push({ x: x - nx * hw, y: y - ny * hw });
        prevX = x; prevY = y;
      }

      const traceRibbon = () => {
        ctx.beginPath();
        ctx.moveTo(leftPts[0].x, leftPts[0].y);
        for (let i = 1; i <= steps; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
        for (let i = steps; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
        ctx.closePath();
      };

      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0.00, `rgba(${rgba}, 0)`);
      g.addColorStop(0.25, `rgba(${rgba}, ${alpha * 0.75})`);
      g.addColorStop(0.55, `rgba(${coreRgba}, ${alpha})`);
      g.addColorStop(0.82, `rgba(${rgba}, ${alpha * 0.65})`);
      g.addColorStop(1.00, `rgba(${rgba}, 0)`);

      ctx.fillStyle = g;
      traceRibbon();
      ctx.fill();
    }

    _drawLayer4LiveCascadesAndStreams(ctx, pal, t) {
      // 1. Live Glistening Waterfall Streaks & Rising Spray Plumes
      if (this.showValleyWaterfalls) {
        ctx.save();
        for (const F of [{ x: 325, topY: 505, botY: 825, s: 1 }, { x: W - 342, topY: 502, botY: 830, s: 2 }]) {
          // Animated downward glistening water drops
          ctx.fillStyle = `rgba(${pal.waterfallMistRgba}, ${0.65 * this.fxIntensity})`;
          for (let d = 0; d < 7; d++) {
            const p = (t * 0.62 + d / 7 + F.s * 0.2) % 1.0;
            const dy = MathUtils.lerp(F.topY + 12, F.botY - 14, p);
            const dx = F.x + Math.sin(p * 5 + d) * 3.5;
            ctx.beginPath(); ctx.ellipse(dx, dy, 2.2 + p * 2.5, 14 + p * 12, 0, 0, Math.PI * 2); ctx.fill();
          }
          // Soft billowing spray mist at cascade foot
          const puff = 1 + Math.sin(t * 2.4 + F.s) * 0.12;
          this._drawEllipticalGlow(ctx, F.x, F.botY - 10, 68 * puff, 36 * puff, [
            [0.00, `rgba(${pal.waterfallMistRgba}, ${0.46 * this.fxIntensity})`],
            [0.55, `rgba(${pal.waterfallMistRgba}, ${0.18 * this.fxIntensity})`],
            [1.00, `rgba(${pal.waterfallMistRgba}, 0)`]
          ]);
        }
        ctx.restore();
      }

      // 2. Graceful Flowing Mountain Breeze / Vayudev Prana / Threefold Vardaan Sky Streams!
      if (this.showWindRibbons) {
        const wind = Math.max(0.35, this.windStrength) * pal.windBoost;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        if (pal.isVardaan) {
          // Part 6 Script: Three Radiant Harmonic Streams Converging Above the Peak!
          const trio = [
            { y0: 210, y1: 580, col: '255, 224, 130', ph: 0.0 }, // Golden Boon
            { y0: 360, y1: 640, col: '255, 248, 224', ph: 1.3 }, // Anjana Purity
            { y0: 510, y1: 710, col: '170, 238, 255', ph: 2.6 }  // Vayu Prana
          ];
          for (let i = 0; i < trio.length; i++) {
            const R = trio[i];
            const drift = Math.sin(t * 1.15 + R.ph) * 44;
            const pulse = (0.24 + 0.14 * Math.sin(t * 1.8 + R.ph)) * this.fxIntensity;
            this._drawTaperedWindRibbon(
              ctx,
              220, R.y0 + drift * 0.5,
              640, R.y0 - 75 - drift,
              1240, R.y1 + 65 + drift,
              1700, R.y1 - 40 - drift * 0.5,
              16, R.col, pal.windCoreRgba, pulse
            );
          }
        } else {
          const count = pal.isVayuWind ? 5 : 3;
          for (let i = 0; i < count; i++) {
            const prog = (t * (0.14 + (i % 3) * 0.04) * wind + i * 0.23) % 1.0;
            const xStart = -240 + prog * (W + 480) - 420;
            const span = 560 + (i % 3) * 180;
            const baseY = 395 + i * 86 + Math.sin(t * 1.6 + i * 1.4) * 26;
            const waveA = 46 + (i % 2) * 32;
            const fade = Math.sin(prog * Math.PI);
            const alpha = fade * (pal.isVayuWind ? 0.44 : 0.20) * this.fxIntensity;

            this._drawTaperedWindRibbon(
              ctx,
              xStart, baseY,
              xStart + span * 0.34, baseY - waveA,
              xStart + span * 0.68, baseY + waveA * 0.85,
              xStart + span, baseY - waveA * 0.35,
              pal.isVayuWind ? 15 : 9.5,
              pal.windRibbonRgba, pal.windCoreRgba, alpha
            );
          }
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): MEGHSHIKHAR SUMMIT PLATEAU (EXACT groundY = 932)
    // ------------------------------------------------------------------------
    _drawSculptedSummitBoulder(ctx, cx, cy, rx, ry, seed, pal) {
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
        ctx.moveTo(-rx * 1.04, ry * 0.18);
        for (let i = 0; i < steps; i++) {
          const xc = (pts[i].x + pts[i + 1].x) * 0.5, yc = (pts[i].y + pts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
        }
        ctx.lineTo(rx * 1.04, ry * 0.18);
        ctx.quadraticCurveTo(0, ry * 0.34, -rx * 1.04, ry * 0.18);
        ctx.closePath();
      };

      // Grounded Contact Shadow
      ctx.fillStyle = 'rgba(6, 10, 18, 0.42)';
      ctx.beginPath(); ctx.ellipse(0, ry * 0.22, rx * 1.08, ry * 0.22, 0, 0, Math.PI * 2); ctx.fill();

      traceRock();
      const baseG = ctx.createLinearGradient(-rx, -ry, rx, ry * 0.35);
      baseG.addColorStop(0.0, pal.rockDark);
      baseG.addColorStop(0.48, pal.rockMid);
      baseG.addColorStop(1.0, pal.rockDeep);
      ctx.fillStyle = baseG;
      ctx.fill();

      ctx.save();
      traceRock();
      ctx.clip();

      const litG = ctx.createLinearGradient(0, -ry, rx * 0.85, 0);
      litG.addColorStop(0.0, pal.rockLit); litG.addColorStop(0.62, pal.rockMid); litG.addColorStop(1.0, 'rgba(0,0,0,0)');
      ctx.fillStyle = litG;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.40, -ry * 1.1); ctx.lineTo(rx * 1.1, -ry * 1.1);
      ctx.lineTo(rx * 1.1, -ry * 0.08); ctx.quadraticCurveTo(rx * 0.1, -ry * 0.24, -rx * 0.40, -ry * 1.1);
      ctx.closePath(); ctx.fill();

      // Velvety Moss Cap Patch
      ctx.fillStyle = pal.mossLit; ctx.globalAlpha = 0.46;
      ctx.beginPath(); ctx.ellipse(-rx * 0.18, -ry * 0.72, rx * 0.44, ry * 0.22, -0.15, 0, Math.PI * 2); ctx.fill();

      // Crisp Atmospheric Rim Light
      ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.56; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 2; i <= 8; i++) {
        if (i === 2) ctx.moveTo(pts[i].x, pts[i].y + 1.5);
        else ctx.lineTo(pts[i].x, pts[i].y + 1.5);
      }
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    _drawNaturalRainCrevicePool(ctx, cx, cy, rx, ry, seed, pal) {
      ctx.save(); ctx.translate(cx, cy);
      const n = 12;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const j = 0.72 + MathUtils.hash(seed * 19 + i * 7) * 0.42;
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

      // Wet Dark Slate Ring
      ctx.save(); ctx.scale(1.16, 1.26);
      tracePool();
      ctx.fillStyle = pal.rockWet; ctx.globalAlpha = 0.54; ctx.fill();
      ctx.restore();

      tracePool();
      const wg = ctx.createLinearGradient(0, -ry, 0, ry);
      wg.addColorStop(0.0, pal.poolDeep);
      wg.addColorStop(0.45, pal.poolMid);
      wg.addColorStop(0.86, pal.poolSky);
      wg.addColorStop(1.0, pal.poolDeep);
      ctx.fillStyle = wg; ctx.fill();

      ctx.save(); tracePool(); ctx.clip();
      ctx.strokeStyle = pal.rockDeep; ctx.globalAlpha = 0.72; ctx.lineWidth = 4.0;
      ctx.beginPath(); ctx.ellipse(0, -ry * 0.22, rx * 1.1, ry * 0.94, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Natural Small Mountain Pebbles Along Basin Rim
      this._drawSculptedSummitBoulder(ctx, -rx * 0.85, ry * 0.22, 20, 9, seed + 31, pal);
      this._drawSculptedSummitBoulder(ctx,  rx * 0.84, -ry * 0.14, 17, 8, seed + 47, pal);
      ctx.restore();
    }

    _bakeLayer5SummitPlateau(ctx, pal) {
      // 1. Towering Summit Cliff Silhouette Dropping Into the Valleys on Far Left & Right!
      const baseG = ctx.createLinearGradient(0, 865, 0, H + OY);
      baseG.addColorStop(0.00, pal.rockLit);
      baseG.addColorStop(0.16, pal.rockMid);
      baseG.addColorStop(0.58, pal.rockDark);
      baseG.addColorStop(1.00, pal.rockDeep);
      ctx.fillStyle = baseG;

      const tracePlateau = () => {
        ctx.beginPath();
        ctx.moveTo(-OX, H + OY);
        ctx.lineTo(-OX, 955);
        ctx.bezierCurveTo(-150, 912, 40, 875, 240, 878);
        ctx.bezierCurveTo(560, 874, 820, 886, 1080, 882);
        ctx.bezierCurveTo(1380, 878, 1660, 870, 1860, 898);
        ctx.bezierCurveTo(2020, 920, 2140, 950, W + OX, 970);
        ctx.lineTo(W + OX, H + OY);
        ctx.closePath();
      };
      tracePlateau();
      ctx.fill();

      // 2. Clipped Geological Slate Strata Terraces, Velvet Moss & Wet Rain Sheen!
      ctx.save();
      tracePlateau();
      ctx.clip();

      const drawStrataLedge = (yTop, yBot, topC, botC, rimA, seed) => {
        const g = ctx.createLinearGradient(0, yTop, 0, yBot);
        g.addColorStop(0, topC); g.addColorStop(0.42, pal.rockMid); g.addColorStop(1, botC);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-OX, yBot);
        for (let x = -OX; x <= W + OX; x += 82) {
          const j = Math.sin(x * 0.0038 + seed) * 11 + (MathUtils.hash(seed + x * 0.08) - 0.5) * 9;
          ctx.lineTo(x, yTop + j);
        }
        ctx.lineTo(W + OX, yBot); ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = rimA; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = -OX; x <= W + OX; x += 82) {
          const j = Math.sin(x * 0.0038 + seed) * 11 + (MathUtils.hash(seed + x * 0.08) - 0.5) * 9;
          if (x === -OX) ctx.moveTo(x, yTop + j); else ctx.lineTo(x, yTop + j);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      };

      // Broad Hero Standing Terrace Centered Cleanly Around groundY = 932!
      drawStrataLedge(894, 1025, pal.rockLit, pal.rockDark, 0.44, 2.4);
      drawStrataLedge(982, 1210, pal.rockMid, pal.rockDeep, 0.24, 6.8);

      // Soft Sunlit/Celestial Ground Spotlight on Center Stage Plateau (Subtly grounds Cast Slots!)
      this._drawEllipticalGlow(ctx, W * 0.5, 932, 540, 62, [
        [0.00, `rgba(${pal.glowRgba}, 0.16)`],
        [0.65, `rgba(${pal.glowRgba}, 0.05)`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);

      // Rich Velvety Emerald Monsoon Moss Carpets Along Summit Margins
      const mossPatches = [
        [240, 912, 145, 24], [520, 902, 118, 18], [1395, 906, 136, 20],
        [1680, 922, 152, 26], [340, 1004, 180, 26], [1565, 1008, 174, 28]
      ];
      for (const M of mossPatches) {
        const mg = ctx.createRadialGradient(M[0], M[1] - 4, 4, M[0], M[1], M[2]);
        mg.addColorStop(0.0, pal.mossLit);
        mg.addColorStop(0.65, pal.mossDark);
        mg.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = mg; ctx.globalAlpha = 0.68;
        ctx.beginPath(); ctx.ellipse(M[0], M[1], M[2], M[3], 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Subtle Geological Rock Cracks Across Summit Stone
      ctx.strokeStyle = pal.rockDeep; ctx.globalAlpha = 0.42; ctx.lineWidth = 2.0;
      for (const C of [[460, 945, 580, 956], [890, 968, 1050, 960], [1260, 938, 1385, 950]]) {
        ctx.beginPath(); ctx.moveTo(C[0], C[1]); ctx.quadraticCurveTo((C[0] + C[2]) * 0.5, C[1] + 9, C[2], C[3]); ctx.stroke();
      }
      ctx.restore();

      // 3. Rim-Lit Summit Edge Highlight Along Cliff Crest
      ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.58; ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(240, 879);
      ctx.bezierCurveTo(560, 875, 820, 887, 1080, 883);
      ctx.bezierCurveTo(1380, 879, 1660, 871, 1855, 898);
      ctx.stroke(); ctx.globalAlpha = 1;

      // 4. Optional Mossy Summit Landmark Stones & Natural Rainwater Crevice Basin
      if (this.showRainPoolAndStones) {
        // Left-Flank Weathered Mountain Shila Rock Cluster (Keeps Center Cast Stage Wide Open!)
        this._drawSculptedSummitBoulder(ctx, 215, 896, 128, 54, 13, pal);
        this._drawSculptedSummitBoulder(ctx, 345, 892, 74,  34, 29, pal);
        // Right-Flank Summit Rocks
        this._drawSculptedSummitBoulder(ctx, 1665, 896, 118, 48, 43, pal);
        this._drawSculptedSummitBoulder(ctx, 1800, 912, 132, 62, 61, pal);

        // Organic Sky-Reflecting Rainwater Basin on Right-Front Summit Ledge
        this._drawNaturalRainCrevicePool(ctx, 1445, 978, 118, 22, 17, pal);
      }
    }

    _drawLayer5LiveSummitDetails(ctx, pal, t) {
      const wind = Math.max(0.30, this.windStrength) * pal.windBoost;

      // 1. Live Rippling Sky Glints Inside Summit Rainwater Basin
      if (this.showRainPoolAndStones) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const sh = 0.42 + 0.58 * Math.sin(t * 2.5);
        ctx.fillStyle = `rgba(${pal.poolGlintRgba}, ${0.46 * sh * this.fxIntensity})`;
        ctx.beginPath(); ctx.ellipse(1445 + Math.sin(t * 1.9) * 7, 976, 48, 2.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(1432 + Math.cos(t * 2.3) * 6, 984, 30, 1.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // 2. Live Swaying High-Altitude Mountain Grass & Wildflowers Along Cliff Rim!
      if (this.showSummitFlora) {
        const tufts = [
          { x: 185, y: 924, c: 9, sc: 1.05 }, { x: 385, y: 904, c: 8, sc: 0.92 },
          { x: 540, y: 895, c: 7, sc: 0.84 }, { x: 1360, y: 896, c: 8, sc: 0.86 },
          { x: 1565, y: 912, c: 9, sc: 0.98 }, { x: 1735, y: 932, c: 9, sc: 1.06 },
          { x: 465, y: 998, c: 8, sc: 1.00 }, { x: 1320, y: 994, c: 7, sc: 0.95 }
        ];

        for (let ti = 0; ti < tufts.length; ti++) {
          const T = tufts[ti];
          for (let b = 0; b < T.c; b++) {
            const seed = ti * 31 + b * 7;
            const bx = T.x + (b - T.c * 0.5) * 11 * T.sc;
            const bh = (34 + MathUtils.hash(seed) * 32) * T.sc;
            const lean = (8 + wind * 19) + Math.sin(t * (2.6 + wind * 0.9) + seed * 0.4) * (5 + wind * 8);
            const tx = bx + lean, ty = T.y - bh * (1 - Math.min(0.28, wind * 0.07));

            ctx.fillStyle = b % 3 === 0 ? pal.grassLit : (b % 2 === 0 ? pal.grassMid : pal.grassDark);
            ctx.beginPath();
            ctx.moveTo(bx - 2.6, T.y);
            ctx.quadraticCurveTo(bx + lean * 0.4, T.y - bh * 0.56, tx, ty);
            ctx.quadraticCurveTo(bx + lean * 0.4 + 4.2, T.y - bh * 0.52, bx + 2.8, T.y);
            ctx.closePath(); ctx.fill();

            // Delicate Wild Mountain Flowers Nodding on Select Stems!
            if (b % 3 === 1) {
              ctx.save(); ctx.translate(tx, ty);
              ctx.fillStyle = (ti + b) % 2 === 0 ? pal.flowerPetal1 : pal.flowerPetal2;
              for (let p = 0; p < 5; p++) {
                const a = (p / 5) * Math.PI * 2 + Math.sin(t * 2 + seed) * 0.15;
                ctx.beginPath(); ctx.ellipse(Math.cos(a) * 3.8, Math.sin(a) * 3.8, 3.0, 2.0, a, 0, Math.PI * 2); ctx.fill();
              }
              ctx.fillStyle = pal.flowerCenter;
              ctx.beginPath(); ctx.arc(0, 0, 2.0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: COOL PEAK-WRAPPING MOUNTAIN MIST & VAYUDEV PRANA SWIRLS
    // ------------------------------------------------------------------------
    _drawLayer6PeakMistAndPrana(ctx, pal, t) {
      const wind = Math.max(0.40, this.windStrength) * pal.windBoost;
      ctx.save();

      // Cool Mountain Cloud-Mist Gliding Smoothly Behind Characters Along Cliff Edge
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * (20 + i * 3) * wind) % (BW + 440)) - OX - 220;
        const my = 862 + Math.sin(t * 0.95 + i * 1.4) * 14;
        this._drawEllipticalGlow(ctx, mx, my, 410, 76, [
          [0.00, `rgba(${pal.peakMistRgba}, ${0.28 * this.fxIntensity})`],
          [0.52, `rgba(${pal.peakMistRgba}, ${0.10 * this.fxIntensity})`],
          [1.00, `rgba(${pal.peakMistRgba}, 0)`]
        ]);
      }

      // Close Back-Stage Flowing Wind Currents Sweeping Behind Anjana & Vayudev!
      if (this.showWindRibbons) {
        ctx.globalCompositeOperation = 'screen';
        const ribbons = pal.isVayuWind ? 4 : 2;
        for (let r = 0; r < ribbons; r++) {
          const prog = (t * (0.20 + r * 0.05) * wind + r * 0.28) % 1.0;
          const x0 = -280 + prog * (W + 760) - 380;
          const y0 = 675 + r * 58 + Math.sin(t * 2.1 + r * 1.7) * 22;
          const span = 520 + r * 110;
          const fade = Math.sin(prog * Math.PI);
          const alpha = fade * (pal.isVayuWind ? 0.52 : (pal.isVardaan ? 0.36 : 0.22)) * this.fxIntensity;

          this._drawTaperedWindRibbon(
            ctx,
            x0, y0,
            x0 + span * 0.35, y0 - 42,
            x0 + span * 0.72, y0 + 34,
            x0 + span, y0 - 24,
            pal.isVayuWind ? 14 : 9,
            pal.windRibbonRgba, pal.windCoreRgba, alpha
          );
        }
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): FOREGROUND CRAGS, DEODAR BOUGHS & FERNS!
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundCrags(ctx, pal) {
      const drawCragCorner = (side) => {
        ctx.save();
        ctx.fillStyle = pal.rockDeep;
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(-OX, 1280); ctx.lineTo(-OX, 835);
          ctx.lineTo(-140, 862); ctx.lineTo(-68, 898); ctx.lineTo(-20, 945);
          ctx.lineTo(48, 968); ctx.lineTo(106, 1018); ctx.lineTo(185, 1046);
          ctx.lineTo(255, 1280);
        } else {
          ctx.moveTo(W + OX, 1280); ctx.lineTo(W + OX, 828);
          ctx.lineTo(W + 135, 858); ctx.lineTo(W + 64, 896); ctx.lineTo(W + 18, 944);
          ctx.lineTo(W - 52, 968); ctx.lineTo(W - 112, 1018); ctx.lineTo(W - 190, 1046);
          ctx.lineTo(W - 260, 1280);
        }
        ctx.closePath(); ctx.fill();

        // Rim Light Along Craggy Foreground Rock Edge
        ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.48; ctx.lineWidth = 3.0;
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(-140, 862); ctx.lineTo(-68, 898); ctx.lineTo(-20, 945);
          ctx.lineTo(48, 968); ctx.lineTo(106, 1018); ctx.lineTo(185, 1046);
        } else {
          ctx.moveTo(W + 135, 858); ctx.lineTo(W + 64, 896); ctx.lineTo(W + 18, 944);
          ctx.lineTo(W - 52, 968); ctx.lineTo(W - 112, 1018); ctx.lineTo(W - 190, 1046);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawCragCorner(-1);
      drawCragCorner(1);
    }

    _drawSwayingDeodarBlossomBough(ctx, rootX, rootY, dir, pal, t, seed) {
      const wind = Math.max(0.35, this.windStrength) * pal.windBoost;
      const sway = Math.sin(t * (1.85 + wind * 0.45) + seed) * (0.032 + wind * 0.030);

      ctx.save();
      ctx.translate(rootX, rootY);
      ctx.scale(dir, 1);
      ctx.rotate(sway);

      // Gnarled Himalayan Branch & Sub-Branches
      const brG = ctx.createLinearGradient(0, -30, 380, 190);
      brG.addColorStop(0.0, pal.barkDark); brG.addColorStop(0.65, pal.barkMid); brG.addColorStop(1.0, pal.barkDark);
      ctx.strokeStyle = brG; ctx.lineWidth = 14; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-45, -35); ctx.bezierCurveTo(95, 22, 220, 44, 385, 138); ctx.stroke();

      ctx.lineWidth = 8.0;
      ctx.beginPath(); ctx.moveTo(118, 28); ctx.quadraticCurveTo(195, 118, 258, 198); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(212, 54); ctx.quadraticCurveTo(302, 28, 392, 58); ctx.stroke();
      ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.moveTo(64, 8); ctx.quadraticCurveTo(124, 92, 148, 162); ctx.stroke();

      // Subtle Rim Highlight Along Top Edge of Branch
      ctx.strokeStyle = pal.barkRim; ctx.globalAlpha = 0.42; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-30, -36); ctx.bezierCurveTo(95, 17, 220, 39, 382, 133); ctx.stroke();
      ctx.globalAlpha = 1;

      // Lush Painterly Mountain Foliage & Delicate Wild Mountain Blossoms
      const clusters = [
        [75, 24, 1.05], [140, 148, 0.92], [176, 56, 1.12], [248, 188, 0.96],
        [278, 72, 1.08], [362, 56, 0.94], [372, 132, 1.02]
      ];
      clusters.forEach((C, idx) => {
        const [lx, ly, sc] = C;
        const leafFlutter = Math.sin(t * (2.6 + wind * 0.6) + idx * 1.3 + seed) * (0.06 + wind * 0.04);

        // Layered Dark & Mid Foliage Tuft
        for (let k = -2; k <= 2; k++) {
          ctx.save();
          ctx.translate(lx + k * 14 * sc, ly + Math.abs(k) * 5 * sc);
          ctx.rotate(k * 0.36 + leafFlutter);
          ctx.fillStyle = (k + idx) % 2 === 0 ? pal.boughLeafDark : pal.boughLeafMid;
          ctx.beginPath(); ctx.ellipse(18 * sc, 0, 26 * sc, 9.5 * sc, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        // Delicate Rim-Lit Mountain Blossoms
        ctx.save(); ctx.translate(lx + 6, ly + 4);
        ctx.fillStyle = pal.boughFlower;
        for (let p = 0; p < 5; p++) {
          const pa = (p / 5) * Math.PI * 2 + leafFlutter;
          ctx.beginPath(); ctx.ellipse(Math.cos(pa) * 7.2 * sc, Math.sin(pa) * 7.2 * sc, 5.2 * sc, 3.2 * sc, pa, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = pal.flowerCenter;
        ctx.beginPath(); ctx.arc(0, 0, 3.0 * sc, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      ctx.restore();
    }

    _drawLayer7LiveBoughsAndFerns(ctx, pal, t) {
      if (this.showMountainTrees) {
        this._drawSwayingDeodarBlossomBough(ctx, -35, 36,  1, pal, t, 1.2);
        this._drawSwayingDeodarBlossomBough(ctx, W + 35, 22, -1, pal, t + 1.5, 4.7);
      }

      // Wind-Swept Foreground Summit Grass & Mountain Ferns Framing Lower Corners
      const wind = Math.max(0.35, this.windStrength) * pal.windBoost;
      const clumps = [
        { x: 24, y: 1094, dir: 1 }, { x: 132, y: 1102, dir: 1 },
        { x: W - 26, y: 1094, dir: -1 }, { x: W - 138, y: 1102, dir: -1 }
      ];
      for (const cl of clumps) {
        for (let b = 0; b < 9; b++) {
          const sw = Math.sin(t * (2.8 + wind * 0.7) + b * 0.7 + cl.x * 0.02) * (10 + wind * 14);
          const bx = cl.x + (b - 4) * 16;
          const bh = 88 + (b % 3) * 38;
          const bend = sw + wind * 18 + cl.dir * (20 + b * 3);
          const tx = bx + bend, ty = cl.y - bh * (1 - Math.min(0.24, wind * 0.06));

          ctx.fillStyle = b % 2 === 0 ? pal.boughLeafDark : pal.boughLeafMid;
          ctx.beginPath();
          ctx.moveTo(bx - 5.5, cl.y);
          ctx.quadraticCurveTo(bx + bend * 0.45, cl.y - bh * 0.56, tx, ty);
          ctx.quadraticCurveTo(bx + bend * 0.45 + 9, cl.y - bh * 0.50, bx + 6.5, cl.y);
          ctx.closePath(); ctx.fill();

          if (b % 3 === 0) {
            ctx.strokeStyle = pal.rockRim; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(bx + 2, cl.y);
            ctx.quadraticCurveTo(bx + bend * 0.45 + 3, cl.y - bh * 0.54, tx, ty);
            ctx.stroke(); ctx.globalAlpha = 1;
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): ATMOSPHERIC WRAP, VALLEY BIRDS, MOTES & VIGNETTE!
    // ------------------------------------------------------------------------
    _drawLayer8FrontLightMotesAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.35, this.windStrength) * pal.windBoost;

      // 1. Ultra-Soft Expansive Atmospheric Light Wrap OVER Characters & Foreground (ZERO Hard Edges!)
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 180, 1220, 740, [
        [0.00, `rgba(${pal.glowRgba}, ${0.12 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.04 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      // 2. Distant Soaring High-Altitude Birds / Mountain Eagles
      if (this.showBirdsAndMotes && !pal.isVayuWind) {
        ctx.save();
        ctx.strokeStyle = pal.birdCol; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const bx = ((i * 370 + t * (34 + (i % 3) * 12)) % (W + 320)) - 160;
          const by = 185 + (i % 4) * 58 + Math.sin(t * 1.7 + i * 1.5) * 12;
          const flap = Math.sin(t * (4.4 + (i % 3) * 0.7) + i * 2.0) * 6;
          const sc = 0.68 + (i % 3) * 0.22;
          ctx.lineWidth = 2.2 * sc;
          ctx.beginPath();
          ctx.moveTo(bx - 15 * sc, by - flap * sc);
          ctx.quadraticCurveTo(bx - 6 * sc, by - 5 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 6 * sc, by - 5 * sc, bx + 15 * sc, by - flap * sc);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Mode-Aware Wind-Carried Mountain Motes, Petals & Prana/Vardaan Sparks!
      if (this.showBirdsAndMotes) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';

        if (pal.isVayuWind) {
          // Sweeping Luminous Cyan-White Prana Sparks & Gentle Foreground Breeze Wisps
          for (let i = 0; i < 40; i++) {
            const s = i + 19;
            const life = (t * (0.28 + MathUtils.hash(s * 3) * 0.34) * wind + MathUtils.hash(s * 7)) % 1.0;
            const sx = ((MathUtils.hash(s * 13) * (W + 320) + life * 520 * wind) % (W + 320)) - 160;
            const sy = 140 + MathUtils.hash(s * 11) * 860 + Math.sin(t * 3.0 + i * 1.3) * 34;
            const a = Math.sin(life * Math.PI) * 0.76 * fx;
            const r = 1.5 + MathUtils.hash(s * 17) * 2.8;
            ctx.fillStyle = i % 3 === 0 ? `rgba(${pal.particleAltRgba}, ${a})` : `rgba(${pal.particleRgba}, ${a})`;
            ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();

            if (i % 4 === 0) {
              ctx.strokeStyle = `rgba(${pal.particleRgba}, ${a * 0.52})`;
              ctx.lineWidth = 1.8; ctx.lineCap = 'round';
              ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 28 * wind, sy + 6); ctx.stroke();
            }
          }
        } else if (pal.isVardaan) {
          // Rising Golden Boon Sparks & Floating Blessing Petals!
          for (let i = 0; i < 42; i++) {
            const s = i + 31;
            const life = (t * (0.18 + MathUtils.hash(s * 3) * 0.24) + MathUtils.hash(s * 7)) % 1.0;
            const sx = MathUtils.hash(s * 13) * W + Math.sin(t * 1.9 + i) * 44;
            const sy = H + 30 - life * (H + 90);
            const a = Math.sin(life * Math.PI) * 0.84 * fx;
            ctx.fillStyle = `rgba(${pal.particleRgba}, ${a})`;
            ctx.beginPath(); ctx.arc(sx, sy, 1.7 + MathUtils.hash(s * 19) * 3.1, 0, Math.PI * 2); ctx.fill();
          }
          ctx.globalCompositeOperation = 'source-over';
          for (let i = 0; i < 20; i++) {
            const s = i + 67;
            const life = (t * (0.15 + MathUtils.hash(s * 5) * 0.15) + MathUtils.hash(s * 11)) % 1.0;
            const px = ((MathUtils.hash(s * 7) * (W + 260) + life * 240 * wind) % (W + 220)) - 110 + Math.sin(t * 2.1 + i) * 28;
            const py = -30 + life * (H + 70);
            const a = Math.sin(life * Math.PI) * 0.80 * fx;
            ctx.save(); ctx.translate(px, py); ctx.rotate(t * (1.4 + (i % 3) * 0.5) + i); ctx.globalAlpha = a;
            ctx.fillStyle = i % 2 === 0 ? '#FFE894' : '#FFFDF5';
            ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
        } else {
          // Serene Mountain Pollen, Cool Mist Sparkles & Floating White Wildflower Petals
          for (let i = 0; i < 26; i++) {
            const s = i + 53;
            const life = (t * (0.16 + MathUtils.hash(s * 3) * 0.18) * wind + MathUtils.hash(s * 7)) % 1.0;
            const sx = ((MathUtils.hash(s * 13) * (W + 260) + life * 320 * wind) % (W + 260)) - 130;
            const sy = 220 + MathUtils.hash(s * 11) * 760 + Math.sin(t * 1.8 + i) * 26;
            const a = Math.sin(life * Math.PI) * 0.55 * fx;
            ctx.fillStyle = i % 3 === 0 ? `rgba(${pal.particleAltRgba}, ${a})` : `rgba(${pal.particleRgba}, ${a})`;
            ctx.beginPath(); ctx.arc(sx, sy, 1.4 + MathUtils.hash(s * 17) * 2.2, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      }

      // 4. Balanced Theatrical Cinema Vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.45, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, 0.44)`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetMeghshikhar = SetMeghshikhar;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Meghshikhar = SetMeghshikhar;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetMeghshikhar;
  }
})(typeof window !== 'undefined' ? window : globalThis);