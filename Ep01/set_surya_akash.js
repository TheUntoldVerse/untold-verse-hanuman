/**
 * ============================================================================
 * SET 6 (v1.5 ENHANCED STUDIO EDITION): set_surya_akash.js — SURYA-AKASH
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 7 Climax & Cliffhanger Exact Script Fidelity:
 *   - "उस फल को पकड़ने के लिए, उसने धरती से आकाश की ओर एक ऐसी छलांग लगाई...
 *      जिसे देखकर देवता, दानव और सिद्ध सभी स्तब्ध रह गए!"
 *   - "आखिर आकाश में उस बालक का सामना राहु से कैसे हुआ?"
 *   - "क्यों देवराज इंद्र को एक छोटे शिशु पर अपना अमोघ वज्र चलाना पड़ा?"
 *   - "और क्यों अपने पुत्र को मूर्छित देख क्रोधित पवनदेव ने पूरी सृष्टि की
 *      सांसें ही रोक दीं?"
 *
 * v1.5 Surgical Polish Built Directly on Beloved v1.0 Composition:
 *   - Kept 100% of v1.0's Iconic Framing, Cloud Canyon & Rolling Cloud-Sea!
 *   - Eliminated Hard-Cut Bright Cloud Outlines -> Soft Feathered Sunlit Rim
 *     Glows, Velvety Clipped Internal Cloud-Roll Depth & Smooth Misty Bases!
 *   - Upgraded Upper-Left Distant Devta Vimanas from Saucer Shape to Authentic
 *     Distant Golden Vedic Temple-Chariot Silhouettes on Soft Cloud Cushions!
 *   - Upgraded Mode 3 Lightning to Tapering Recursive Fractal Vajra Bolts!
 *   - Refined Feathered Fiery Suryadev Limb, Blazing Diamond-Ring Rahu Eclipse,
 *     Soft Curved Updraft/Grahan Streams & Crisp Luminous Cosmic Embers!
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
  // 2. THREE EPIC COSMIC SKY CINEMA PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    dawn_crimson: {
      groundY: 680,
      charLighting: 'surya_crimson',
      windBoost: 1.25,
      isEclipse: false,
      isStorm: false,
      skyStops: ['#080A26', '#2D1442', '#8F2633', '#E66B2B', '#FFD170'],
      nebulaRgba: '255, 132, 74',
      starCount: 74,
      starCol: '255, 244, 212',
      celestialX: 1355, celestialY: 274, celestialR: 152,
      sunCore: '#FFF8D4', sunWarm: '#FFA83E', sunMid: '#FF5C1C', sunEdge: '#CC1914',
      coronaRgba: '255, 138, 52', glowRgba: '255, 162, 76',
      cirrusCol: 'rgba(255, 206, 142, 0.24)',
      cloudRim: '#FFEBB8', cloudRimRgb: '255, 235, 184', cloudTop: '#FFAE66', cloudMid: '#A6434D', cloudDeep: '#3E1A36',
      earthAtmoRgba: '255, 198, 118',
      earthLandLit: '#A66246', earthLandDark: '#3E2438', earthSea: '#182442', earthRiver: '#FFD68A',
      vimanaCol: '#FFE296', vimanaDark: '#7D4224', vimanaGlowRgba: '255, 226, 138',
      canyonRim: '#FFE099', canyonRimRgb: '255, 224, 153', canyonTop: '#F09052', canyonMid: '#8C3546', canyonDeep: '#30142C',
      seaRim: '#FFE6A8', seaRimRgb: '255, 230, 168', seaTop: '#ED9858', seaMid: '#7D3549', seaDeep: '#241126',
      ribbonRgba: '255, 214, 132', ribbonCoreRgba: '255, 250, 224',
      mistRgba: '255, 198, 138',
      foreRim: '#FFBA75', foreRimRgb: '255, 186, 117', foreDark: '#261124', foreDeep: '#100612',
      sparkRgba: '255, 228, 138', sparkAltRgba: '255, 142, 68', flashRgba: '255, 210, 140',
      vignetteRgba: '18, 6, 14'
    },

    rahu_eclipse: {
      groundY: 680,
      charLighting: 'surya_crimson',
      windBoost: 1.40,
      isEclipse: true,
      isStorm: false,
      skyStops: ['#040212', '#17062B', '#470D36', '#8C1E2B', '#CC542B'],
      nebulaRgba: '192, 34, 88',
      starCount: 150,
      starCol: '255, 228, 212',
      celestialX: 1265, celestialY: 292, celestialR: 146,
      sunCore: '#FFF8D8', sunWarm: '#FF9A36', sunMid: '#FF5018', sunEdge: '#B81018',
      coronaRgba: '255, 76, 36', glowRgba: '245, 92, 48',
      cirrusCol: 'rgba(242, 118, 92, 0.20)',
      cloudRim: '#FF9E68', cloudRimRgb: '255, 158, 104', cloudTop: '#B8424A', cloudMid: '#4E1838', cloudDeep: '#18061F',
      earthAtmoRgba: '238, 102, 66',
      earthLandLit: '#6E2B36', earthLandDark: '#210C24', earthSea: '#0B0A1F', earthRiver: '#E8744A',
      vimanaCol: '#FFBA7A', vimanaDark: '#591D26', vimanaGlowRgba: '255, 152, 92',
      canyonRim: '#FF8A54', canyonRimRgb: '255, 138, 84', canyonTop: '#A33442', canyonMid: '#451533', canyonDeep: '#15061C',
      seaRim: '#FF9A62', seaRimRgb: '255, 154, 98', seaTop: '#963242', seaMid: '#3C122E', seaDeep: '#120519',
      ribbonRgba: '198, 42, 74', ribbonCoreRgba: '255, 148, 92',
      mistRgba: '214, 72, 62',
      foreRim: '#E86E48', foreRimRgb: '232, 110, 72', foreDark: '#1A071E', foreDeep: '#09020E',
      sparkRgba: '255, 142, 72', sparkAltRgba: '220, 48, 86', flashRgba: '255, 110, 70',
      vignetteRgba: '12, 2, 16'
    },

    vajra_storm: {
      groundY: 680,
      charLighting: 'storm_tempest',
      windBoost: 1.90,
      isEclipse: false,
      isStorm: true,
      skyStops: ['#030614', '#0A1436', '#162959', '#25437A', '#4A73A8'],
      nebulaRgba: '78, 178, 255',
      starCount: 84,
      starCol: '212, 240, 255',
      celestialX: 960, celestialY: 252, celestialR: 132,
      sunCore: '#FFFFFF', sunWarm: '#C4F5FF', sunMid: '#8CE8FF', sunEdge: '#2E98F2',
      coronaRgba: '115, 224, 255', glowRgba: '118, 214, 255',
      cirrusCol: 'rgba(165, 224, 255, 0.22)',
      cloudRim: '#C7EEFF', cloudRimRgb: '199, 238, 255', cloudTop: '#6A92BD', cloudMid: '#2B426E', cloudDeep: '#0D1730',
      earthAtmoRgba: '132, 212, 255',
      earthLandLit: '#3D5C82', earthLandDark: '#13203B', earthSea: '#081226', earthRiver: '#9CE4FF',
      vimanaCol: '#C9F2FF', vimanaDark: '#26446E', vimanaGlowRgba: '148, 232, 255',
      canyonRim: '#B5EAFF', canyonRimRgb: '181, 234, 255', canyonTop: '#567CA8', canyonMid: '#22365E', canyonDeep: '#0B1329',
      seaRim: '#BEEFFF', seaRimRgb: '190, 239, 255', seaTop: '#4F77A3', seaMid: '#1C2E54', seaDeep: '#081024',
      ribbonRgba: '128, 234, 255', ribbonCoreRgba: '245, 255, 255',
      mistRgba: '142, 214, 248',
      foreRim: '#99E2FF', foreRimRgb: '153, 226, 255', foreDark: '#0D172E', foreDeep: '#040814',
      sparkRgba: '178, 246, 255', sparkAltRgba: '255, 234, 152', flashRgba: '198, 242, 255',
      vignetteRgba: '5, 10, 24'
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetSuryaAkash (v1.5 Enhanced Studio Edition)
  // --------------------------------------------------------------------------
  class SetSuryaAkash {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'dawn_crimson';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 1.05;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showEarthHorizon = options.showEarthHorizon !== undefined ? options.showEarthHorizon : true;
      this.showCosmicWitnesses = options.showCosmicWitnesses !== undefined ? options.showCosmicWitnesses : true;
      this.showSolarCorona = options.showSolarCorona !== undefined ? options.showSolarCorona : true;
      this.showCosmicFX = options.showCosmicFX !== undefined ? options.showCosmicFX : true;
      this.showForegroundRush = options.showForegroundRush !== undefined ? options.showForegroundRush : true;
      this.showSparksAndDebris = options.showSparksAndDebris !== undefined ? options.showSparksAndDebris : true;

      this.layers = {
        l1: true, l2: true, l3: true, l4: true,
        l5: true, l6: true, l7: true, l8: true
      };

      this.time = 0;
      this._cacheKey = null;
      this._farCanvas = null;
      this._midCanvas = null;
      this._cloudSeaCanvas = null;
      this._foreCanvas = null;
    }

    static get STUDIO_META() {
      return {
        label: '☀️ Surya-Akash',
        groundY: 680,
        modes: [
          { id: 'dawn_crimson', label: '☀️ Dawn Crimson Leap', groundY: 680, charLighting: 'surya_crimson' },
          { id: 'rahu_eclipse', label: '🌑 Rahu Surya-Grahan', groundY: 680, charLighting: 'surya_crimson' },
          { id: 'vajra_storm',  label: '⚡ Indra Vajra Storm', groundY: 680, charLighting: 'storm_tempest' }
        ],
        toggles: [
          { key: 'showEarthHorizon',    label: 'Show Curved Earth Horizon Below' },
          { key: 'showCosmicWitnesses', label: 'Show Distant Vedic Devta Vimanas' },
          { key: 'showSolarCorona',     label: 'Show Solar Corona / Eclipse / Vortex' },
          { key: 'showCosmicFX',        label: 'Show Updrafts, Grahan Mist & Vajra' },
          { key: 'showForegroundRush',  label: 'Show Fore High-Speed Cloud Wisps' },
          { key: 'showSparksAndDebris', label: 'Show Cosmic Embers, Ash & Storm FX' }
        ],
        layerNames: [
          'L1 Cosmic Sky/Sun', 'L2 Stratosphere Clouds', 'L3 Earth & Vimanas',
          'L4 Sky Canyon & FX', 'L5 Rolling Cloud Sea', 'L6 Aerial Mist',
          'L7 Fore Clouds/Rush', 'L8 Light & Sparks'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_crimson).groundY;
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
      const key = `${this.mode}|${this.showEarthHorizon}|${this.showCosmicWitnesses}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._cloudSeaCanvas && this._foreCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_crimson;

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
      this._bakeLayer3CurvedEarthAndVimanas(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4CloudCanyonWalls(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const sea = makeLayer(this._cloudSeaCanvas);
      this._bakeLayer5RollingCloudSea(sea.ctx, pal);
      this._cloudSeaCanvas = sea.canvas;

      const fore = makeLayer(this._foreCanvas);
      this._bakeLayer7ForegroundCloudCorners(fore.ctx, pal);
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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_crimson;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1CosmicSkyAndCelestial(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2StratosphericClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.24);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveOrbitalShimmer(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.50);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveCosmicPhenomena(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.92);
        if (this._cloudSeaCanvas) ctx.drawImage(this._cloudSeaCanvas, -OX, -OY);
        this._drawLayer5LiveCloudSeaVapor(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.80);
        this._drawLayer6AerialDepthMist(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.dawn_crimson;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCanvas) ctx.drawImage(this._foreCanvas, -OX, -OY);
        this._drawLayer7LiveForegroundRush(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontLightSparksAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // ENHANCED v1 PAINTERLY SKY CLOUD (SMOOTH SHADING — ZERO HARD-CUT OUTLINE!)
    // Keeps v1's clean iconic silhouette, eliminates harsh bright wire border,
    // adds smooth clipped volumetric light/shadow rolls & soft misty rim wrap!
    // ------------------------------------------------------------------------
    _drawPainterlySkyCloud(ctx, cx, cy, width, height, seed, cols, pal, alpha = 1.0, rimOnBottom = true) {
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
        const asym = 0.56 + 0.72 * MathUtils.hash(seed * 19 + i * 11);
        pts.push({ x, y: -env * height * asym });
      }

      // Compute directional light pull toward Suryadev / Eclipse / Storm Eye
      const lx = pal.celestialX - cx;
      const ly = pal.celestialY - (cy - height * 0.4);
      const lMag = Math.hypot(lx, ly) || 1;
      const litDx = lx / lMag;
      const litDy = ly / lMag;

      const traceCloud = (yPad = 0) => {
        ctx.beginPath();
        ctx.moveTo(-hw, 8 + yPad);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (16 + MathUtils.hash(seed * 29 + i * 7) * 34) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift, p1.x, p1.y);
        }
        const b1 = 18 + MathUtils.hash(seed * 41) * 16 + yPad;
        const b2 = 26 + MathUtils.hash(seed * 43) * 18 + yPad;
        const b3 = 18 + MathUtils.hash(seed * 47) * 14 + yPad;
        ctx.quadraticCurveTo(hw * 0.70, b1, hw * 0.34, b1 * 0.54);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.58);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 8 + yPad);
        ctx.closePath();
      };

      // 1. Soft Outer Atmospheric Edge Halo (Smooths Silhouette Seam Into Sky — ZERO Hard Cut!)
      ctx.save();
      ctx.globalAlpha = alpha * (rimOnBottom ? 0.24 : 0.30);
      this._drawEllipticalGlow(ctx, litDx * 18, -height * 0.36 + litDy * 12, hw * 0.96, height * 0.76, [
        [0.00, `rgba(${cols.rimRgb}, 0.42)`],
        [0.62, `rgba(${cols.rimRgb}, 0.12)`],
        [1.00, `rgba(${cols.rimRgb}, 0)`]
      ]);
      ctx.restore();

      // 2. Smooth 4-Stop Velvety Base Body Fill
      traceCloud(0);
      const bg = ctx.createLinearGradient(0, -height * 1.18, 0, 34);
      if (rimOnBottom) {
        bg.addColorStop(0.00, cols.deep);
        bg.addColorStop(0.40, cols.mid);
        bg.addColorStop(0.76, cols.top);
        bg.addColorStop(1.00, cols.rim);
      } else {
        bg.addColorStop(0.00, cols.rim);
        bg.addColorStop(0.24, cols.top);
        bg.addColorStop(0.62, cols.mid);
        bg.addColorStop(1.00, cols.deep);
      }
      ctx.fillStyle = bg;
      ctx.fill();

      // 3. STRICTLY CLIPPED INTERNAL PAINTERLY CLOUD SHADING (Soft Folds & Feathered Rim — NO Hard Wire Stroke!)
      ctx.save();
      traceCloud(0);
      ctx.clip();

      // Soft directional sunlit-side internal cloud radiance
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(
        ctx,
        litDx * (hw * 0.38),
        rimOnBottom ? (height * 0.02) : (-height * 0.62),
        hw * 0.78,
        height * 0.62,
        [
          [0.00, `rgba(${cols.rimRgb}, ${rimOnBottom ? 0.34 : 0.42})`],
          [0.52, `rgba(${cols.rimRgb}, ${rimOnBottom ? 0.14 : 0.18})`],
          [1.00, `rgba(${cols.rimRgb}, 0)`]
        ]
      );
      ctx.restore();

      // Broad Sculpted Inner Cloud-Roll Shadow Shelf (Gives Real 3D Depth Without Polka-Dots!)
      const shY = rimOnBottom ? -height * 0.44 : -height * 0.12;
      const rollG = ctx.createLinearGradient(0, shY - height * 0.35, 0, shY + height * 0.55);
      rollG.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
      rollG.addColorStop(0.45, cols.deep);
      rollG.addColorStop(1.0, cols.deep);
      ctx.fillStyle = rollG;
      ctx.globalAlpha = rimOnBottom ? 0.36 : 0.46;
      ctx.beginPath();
      ctx.moveTo(-hw - 12, shY + height * 0.55);
      ctx.lineTo(-hw - 12, shY + 12);
      ctx.bezierCurveTo(
        -hw * 0.45, shY - height * 0.24,
         hw * 0.15, shY + height * 0.08,
         hw + 12,   shY - height * 0.14
      );
      ctx.lineTo(hw + 12, shY + height * 0.55);
      ctx.closePath(); ctx.fill();

      // Ultra-Soft Feathered Luminous Rim Glow Along Crest (Multi-Pass Low Alpha -> ZERO Sharp Wire Edge!)
      ctx.globalAlpha = 1;
      const traceUpperCrest = (yShift) => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y + yShift);
        for (let i = 0; i < bumps; i++) {
          const p0 = pts[i], p1 = pts[i + 1];
          const mx = (p0.x + p1.x) * 0.5;
          const lift = (16 + MathUtils.hash(seed * 29 + i * 7) * 34) * Math.sin(((i + 0.5) / bumps) * Math.PI);
          ctx.quadraticCurveTo(mx, Math.min(p0.y, p1.y) - lift + yShift, p1.x, p1.y + yShift);
        }
      };

      const rimBaseA = rimOnBottom ? 0.12 : 0.34;
      ctx.lineCap = 'round';
      // Wide soft inner backlit bloom pass
      ctx.strokeStyle = `rgba(${cols.rimRgb}, ${rimBaseA * 0.45})`;
      ctx.lineWidth = 18;
      traceUpperCrest(4); ctx.stroke();
      // Mid velvety rim bloom pass
      ctx.strokeStyle = `rgba(${cols.rimRgb}, ${rimBaseA * 0.72})`;
      ctx.lineWidth = 8.5;
      traceUpperCrest(2); ctx.stroke();
      // Subtle soft crest gleam (Never a harsh 4px solid line!)
      ctx.strokeStyle = `rgba(${cols.rimRgb}, ${rimBaseA * 0.95})`;
      ctx.lineWidth = 2.6;
      traceUpperCrest(1); ctx.stroke();

      // Soft Misty Lower-Edge Blending Wash (Melts Bottom Edge Smoothly Into Sky!)
      const bFade = ctx.createLinearGradient(0, -4, 0, 34);
      bFade.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
      bFade.addColorStop(1.0, rimOnBottom ? `rgba(${cols.rimRgb}, 0.28)` : cols.deep);
      ctx.fillStyle = bFade;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(-hw - 10, -4, width + 20, 46);

      ctx.restore();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // SMOOTH CONTINUOUS TAPERED COSMIC STREAM (ZERO HARD KNIFE / ZERO DOTS!)
    // ------------------------------------------------------------------------
    _drawTaperedCosmicRibbon(ctx, x0, y0, cx1, cy1, cx2, cy2, x1, y1, maxHalfW, rgba, coreRgba, alpha) {
      const steps = 28;
      const leftPts = [], rightPts = [];
      let prevX = x0, prevY = y0;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps, mu = 1 - u;
        const x = mu*mu*mu*x0 + 3*mu*mu*u*cx1 + 3*mu*u*u*cx2 + u*u*u*x1;
        const y = mu*mu*mu*y0 + 3*mu*mu*u*cy1 + 3*mu*u*u*cy2 + u*u*u*y1;

        const uN = Math.min(1, u + 0.02), muN = 1 - uN;
        const nxP = muN*muN*muN*x0 + 3*muN*muN*uN*cx1 + 3*muN*uN*uN*cx2 + uN*uN*uN*x1;
        const nyP = muN*muN*muN*y0 + 3*muN*muN*uN*cy1 + 3*muN*uN*uN*cy2 + uN*uN*uN*y1;

        const tx = i < steps ? (nxP - x) : (x - prevX);
        const ty = i < steps ? (nyP - y) : (y - prevY);
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        const hw = maxHalfW * Math.pow(Math.sin(u * Math.PI), 1.55);

        leftPts.push({ x: x + nx * hw, y: y + ny * hw });
        rightPts.push({ x: x - nx * hw, y: y - ny * hw });
        prevX = x; prevY = y;
      }

      // Soft outer atmospheric sheath + silky core for velvety smoothness!
      for (const pass of [{ mult: 1.0, col: rgba, a: alpha * 0.45 }, { mult: 0.44, col: coreRgba, a: alpha * 0.85 }]) {
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0.00, `rgba(${pass.col}, 0)`);
        g.addColorStop(0.28, `rgba(${pass.col}, ${pass.a})`);
        g.addColorStop(0.72, `rgba(${pass.col}, ${pass.a})`);
        g.addColorStop(1.00, `rgba(${pass.col}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const mx = (leftPts[i].x + rightPts[i].x) * 0.5;
          const my = (leftPts[i].y + rightPts[i].y) * 0.5;
          const lx = MathUtils.lerp(mx, leftPts[i].x, pass.mult);
          const ly = MathUtils.lerp(my, leftPts[i].y, pass.mult);
          if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
        }
        for (let i = steps; i >= 0; i--) {
          const mx = (leftPts[i].x + rightPts[i].x) * 0.5;
          const my = (leftPts[i].y + rightPts[i].y) * 0.5;
          ctx.lineTo(MathUtils.lerp(mx, rightPts[i].x, pass.mult), MathUtils.lerp(my, rightPts[i].y, pass.mult));
        }
        ctx.closePath(); ctx.fill();
      }
    }

    // ------------------------------------------------------------------------
    // RECURSIVE FRACTAL BRANCHING VAJRA LIGHTNING ENGINE
    // ------------------------------------------------------------------------
    _buildFractalBolt(x1, y1, x2, y2, displace, depth, seed, out) {
      if (depth <= 0) { out.push({ x: x2, y: y2 }); return; }
      const mx = (x1 + x2) * 0.5 + (MathUtils.hash(seed * 17 + depth * 31) - 0.5) * displace;
      const my = (y1 + y2) * 0.5 + (MathUtils.hash(seed * 23 + depth * 19) - 0.5) * (displace * 0.35);
      this._buildFractalBolt(x1, y1, mx, my, displace * 0.56, depth - 1, seed * 1.7 + 3.1, out);
      this._buildFractalBolt(mx, my, x2, y2, displace * 0.56, depth - 1, seed * 2.3 + 7.4, out);
    }

    _strokeTaperedFractalBranch(ctx, pts, startW, endW, flash, glowRgb, coreCol) {
      const n = pts.length - 1;
      if (n < 1) return;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = 0; i < n; i++) {
        const u = i / n, w = MathUtils.lerp(startW, endW, u);
        const p0 = pts[i], p1 = pts[i + 1];
        ctx.strokeStyle = `rgba(${glowRgb}, ${0.32 * flash * (1 - u * 0.3)})`;
        ctx.lineWidth = w * 4.4;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();

        ctx.strokeStyle = `rgba(${glowRgb}, ${0.86 * flash})`;
        ctx.lineWidth = w * 1.8; ctx.stroke();

        ctx.strokeStyle = coreCol; ctx.globalAlpha = flash * (1 - u * 0.25);
        ctx.lineWidth = Math.max(0.8, w * 0.72); ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    _drawFractalVajraLightning(ctx, startX, startY, endX, endY, seed, flash, glowRgb = '128, 232, 255', coreCol = '#FFFFFF') {
      if (flash <= 0.04) return;
      const mainPts = [{ x: startX, y: startY }];
      this._buildFractalBolt(startX, startY, endX, endY, 175, 4, seed, mainPts);

      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      this._drawEllipticalGlow(ctx, startX, startY + 65, 290 * flash, 150 * flash, [
        [0.0, `rgba(${glowRgb}, ${0.52 * flash})`], [1.0, `rgba(${glowRgb}, 0)`]
      ]);
      this._strokeTaperedFractalBranch(ctx, mainPts, 4.6, 0.75, flash, glowRgb, coreCol);

      for (const idx of [3, 6, 9, 12]) {
        const bp = mainPts[idx];
        if (!bp) continue;
        const dir = (idx + Math.floor(seed)) % 2 === 0 ? 1 : -1;
        const lenX = dir * (95 + MathUtils.hash(seed * 7 + idx * 13) * 145);
        const lenY = 115 + MathUtils.hash(seed * 11 + idx * 5) * 130;
        const subPts = [{ x: bp.x, y: bp.y }];
        this._buildFractalBolt(bp.x, bp.y, bp.x + lenX, bp.y + lenY, 68, 3, seed + idx * 17, subPts);
        this._strokeTaperedFractalBranch(ctx, subPts, 2.2, 0.4, flash * 0.85, glowRgb, coreCol);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 1: COSMIC SKY DOME, NEBULAE, SURYADEV / ECLIPSE / VAJRA VORTEX!
    // ------------------------------------------------------------------------
    _drawSolarCoronaPlumes(ctx, cx, cy, rad, pal, t, intensity = 1.0) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const angles = pal.isEclipse
        ? [-2.65, -2.02, -0.78, -0.32, 0.38, 1.15, 2.28]
        : [-2.42, -1.55, -0.62, 0.25, 1.25, 2.35];
      angles.forEach((baseA, idx) => {
        const ang = baseA + Math.sin(t * 0.50 + idx * 1.6) * 0.06;
        const len = rad * (1.85 + MathUtils.hash(idx * 17 + 3) * 1.35) * (0.92 + 0.08 * Math.sin(t * 2.1 + idx * 1.7));
        const wid = rad * (0.36 + MathUtils.hash(idx * 11 + 5) * 0.24);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
        this._drawEllipticalGlow(ctx, len * 0.50, 0, len * 0.64, wid, [
          [0.00, `rgba(${pal.coronaRgba}, ${0.32 * intensity * this.fxIntensity})`],
          [0.52, `rgba(${pal.coronaRgba}, ${0.12 * intensity * this.fxIntensity})`],
          [1.00, `rgba(${pal.coronaRgba}, 0)`]
        ]);
        ctx.restore();
      });
      ctx.restore();
    }

    _drawLayer1CosmicSkyAndCelestial(ctx, pal, t) {
      const sky = ctx.createLinearGradient(0, -OY, 0, H + OY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.28, pal.skyStops[1]);
      sky.addColorStop(0.56, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 4; i++) {
        const nx = 260 + i * 480 + Math.sin(t * 0.16 + i) * 32;
        const ny = 115 + (i % 2) * 140;
        this._drawEllipticalGlow(ctx, nx, ny, 480, 185, [
          [0.0, `rgba(${pal.nebulaRgba}, ${(pal.isEclipse ? 0.24 : 0.14) * this.fxIntensity})`],
          [1.0, `rgba(${pal.nebulaRgba}, 0)`]
        ]);
      }

      for (let i = 0; i < pal.starCount; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 7) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 3) * 640;
        const r = 0.75 + MathUtils.hash(i * 7 + 5) * 1.65;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.2) + i * 2.7) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 680, 0, 1);
        ctx.fillStyle = `rgba(${pal.starCol}, ${tw * fade * (pal.isEclipse ? 0.92 : 0.58)})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.45) * 0.032;

      if (pal.isStorm) {
        if (this.showSolarCorona) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          this._drawEllipticalGlow(ctx, cx, cy, 860 * pulse, 460 * pulse, [
            [0.00, `rgba(${pal.glowRgba}, ${0.52 * this.fxIntensity})`],
            [0.38, `rgba(${pal.coronaRgba}, ${0.24 * this.fxIntensity})`],
            [1.00, `rgba(${pal.coronaRgba}, 0)`]
          ]);
          for (let r = 0; r < 3; r++) {
            const rx = (220 + r * 145) * (1 + Math.sin(t * 2.2 - r) * 0.06);
            this._drawEllipticalGlow(ctx, cx, cy, rx, rx * 0.44, [
              [0.00, 'rgba(180, 244, 255, 0)'],
              [0.62, `rgba(142, 234, 255, ${(0.20 - r * 0.05) * this.fxIntensity})`],
              [1.00, 'rgba(110, 200, 255, 0)']
            ]);
          }
          ctx.restore();
        }
        for (let b = 0; b < 2; b++) {
          const cyc = (t * 0.56 + b * 0.48) % 1.0;
          if (cyc < 0.16) {
            const flash = Math.sin((cyc / 0.16) * Math.PI);
            const tick = Math.floor(t * 2.5 + b * 11);
            const lx = 360 + MathUtils.hash(tick * 13 + b) * 1200;
            this._drawFractalVajraLightning(ctx, lx, -110, lx + (b === 0 ? 115 : -115), 620, tick + b * 31, flash);
          }
        }
      } else {
        if (this.showSolarCorona) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          this._drawEllipticalGlow(ctx, cx, cy, rad * 8.4 * pulse, rad * 5.2 * pulse, [
            [0.00, `rgba(${pal.glowRgba}, ${0.74 * this.fxIntensity})`],
            [0.24, `rgba(${pal.coronaRgba}, ${0.38 * this.fxIntensity})`],
            [0.60, `rgba(${pal.coronaRgba}, ${0.14 * this.fxIntensity})`],
            [1.00, `rgba(${pal.coronaRgba}, 0)`]
          ]);
          ctx.restore();
          this._drawSolarCoronaPlumes(ctx, cx, cy, rad, pal, t, pal.isEclipse ? 1.25 : 0.95);
        }

        // Velvety Feathered Fiery Suryadev Solar Orb
        ctx.save();
        const orbG = ctx.createRadialGradient(cx, cy, rad * 0.06, cx, cy, rad * 1.04);
        orbG.addColorStop(0.00, pal.sunCore);
        orbG.addColorStop(0.45, pal.sunWarm);
        orbG.addColorStop(0.78, pal.sunMid);
        orbG.addColorStop(0.94, pal.sunEdge);
        orbG.addColorStop(1.00, 'rgba(204, 25, 20, 0)');
        ctx.fillStyle = orbG;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 1.04, 0, Math.PI * 2); ctx.fill();

        ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, cx, cy, rad * 1.32, rad * 1.32, [
          [0.00, 'rgba(255, 232, 165, 0.34)'],
          [0.62, 'rgba(255, 118, 42, 0.24)'],
          [1.00, 'rgba(255, 80, 24, 0)']
        ]);
        ctx.restore();

        // MODE 2 HERO LANDMARK: RAHU'S SHADOW ORB & INCANDESCENT DIAMOND-RING ECLIPSE!
        if (pal.isEclipse) {
          const rx = cx - 34 + Math.sin(t * 0.6) * 4;
          const ry = cy + 16 + Math.cos(t * 0.5) * 3;
          const rr = rad * 0.96;

          const rahuG = ctx.createRadialGradient(rx - rr * 0.25, ry + rr * 0.25, rr * 0.1, rx, ry, rr);
          rahuG.addColorStop(0.00, '#070210');
          rahuG.addColorStop(0.75, '#12041E');
          rahuG.addColorStop(0.95, '#300A28');
          rahuG.addColorStop(1.00, '#681228');
          ctx.fillStyle = rahuG;
          ctx.beginPath(); ctx.arc(rx, ry, rr, 0, Math.PI * 2); ctx.fill();

          const fx = cx + rad * 0.78, fy = cy - rad * 0.54;
          const flPulse = 0.88 + 0.24 * Math.sin(t * 3.4);
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          this._drawEllipticalGlow(ctx, fx, fy, 126 * flPulse, 126 * flPulse, [
            [0.00, `rgba(255, 255, 242, ${0.96 * this.fxIntensity})`],
            [0.22, `rgba(255, 214, 120, ${0.68 * this.fxIntensity})`],
            [0.58, `rgba(255, 88, 36, ${0.30 * this.fxIntensity})`],
            [1.00, 'rgba(255, 40, 20, 0)']
          ]);
          ctx.translate(fx, fy); ctx.rotate(-0.20);
          this._drawEllipticalGlow(ctx, 0, 0, 290 * flPulse, 12, [
            [0.00, `rgba(255, 248, 214, ${0.76 * this.fxIntensity})`],
            [1.00, 'rgba(255, 160, 70, 0)']
          ]);
          ctx.restore();
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 2: HIGH-ALTITUDE STRATOSPHERIC CIRRUS & SMOOTH SKY CLOUDS!
    // ------------------------------------------------------------------------
    _drawLayer2StratosphericClouds(ctx, pal, t) {
      const spd = (9 + this.windStrength * 12) * pal.windBoost;
      const cols = { rim: pal.cloudRim, rimRgb: pal.cloudRimRgb, top: pal.cloudTop, mid: pal.cloudMid, deep: pal.cloudDeep };

      // Soft High-Stratosphere Cirrus Streaks
      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 9; i++) {
        const cx = ((i * 320 + t * spd * 0.28) % (BW + 460)) - OX - 230;
        const cy = 24 + (i % 4) * 46;
        const len = 360 + (i % 3) * 180;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Smoothly Shaded Drifting Stratosphere Clouds (Exact v1 Rhythm, Zero Hard Cut Edges!)
      const clouds = [
        { x: 160,  y: 235, w: 660, h: 118, sp: 0.44, a: 0.78, s: 17 },
        { x: 740,  y: 162, w: 640, h: 96,  sp: 0.34, a: 0.62, s: 31 },
        { x: 1840, y: 215, w: 660, h: 112, sp: 0.52, a: 0.76, s: 47 },
        { x: 240,  y: 485, w: 740, h: 114, sp: 0.72, a: 0.82, s: 61 },
        { x: 1020, y: 525, w: 700, h: 100, sp: 0.62, a: 0.72, s: 79 },
        { x: 1720, y: 495, w: 740, h: 112, sp: 0.68, a: 0.82, s: 93 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 880;
        const dx = ((C.x + t * spd * C.sp + 440) % wrapW) - 440 - OX * 0.45;
        this._drawPainterlySkyCloud(ctx, dx, C.y, C.w, C.h, C.s, cols, pal, C.a, true);
      }

      if (pal.isStorm) {
        const cyc = (t * 0.56) % 1.0;
        if (cyc < 0.14) {
          const fl = Math.sin((cyc / 0.14) * Math.PI);
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          this._drawEllipticalGlow(ctx, 420, 440, 420, 180, [
            [0.0, `rgba(170, 240, 255, ${0.42 * fl * this.fxIntensity})`],
            [1.0, 'rgba(110, 200, 255, 0)']
          ]);
          ctx.restore();
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): CURVED EARTH HORIZON & DISTANT VEDIC VIMANAS!
    // ------------------------------------------------------------------------
    _drawDistantHeavenlyVimana(ctx, cx, cy, sc, pal) {
      // Upgraded from v1's saucer shape -> Authentic Golden Vedic Pushpaka Temple-Chariot Silhouette!
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);

      this._drawEllipticalGlow(ctx, 0, -14, 78, 44, [
        [0.0, `rgba(${pal.vimanaGlowRgba}, 0.52)`],
        [1.0, `rgba(${pal.vimanaGlowRgba}, 0)`]
      ]);

      ctx.globalAlpha = 0.76;
      // Curved Swan/Lotus Deck
      const deckG = ctx.createLinearGradient(-48, 0, 48, 12);
      deckG.addColorStop(0.0, pal.vimanaDark); deckG.addColorStop(0.5, pal.vimanaCol); deckG.addColorStop(1.0, pal.vimanaDark);
      ctx.fillStyle = deckG;
      ctx.beginPath();
      ctx.moveTo(-52, -4); ctx.bezierCurveTo(-38, 12, 38, 12, 52, -4);
      ctx.quadraticCurveTo(36, 2, 28, 2); ctx.lineTo(-28, 2);
      ctx.quadraticCurveTo(-36, 2, -52, -4); ctx.closePath(); ctx.fill();

      // Delicate Pillared Pavilion & Stepped Nagara Shikhara Spire
      ctx.fillStyle = pal.vimanaCol;
      for (const px of [-22, -10, 10, 22]) ctx.fillRect(px - 1.5, -18, 3, 20);
      ctx.beginPath(); ctx.moveTo(-32, -18); ctx.lineTo(32, -18); ctx.lineTo(26, -24); ctx.lineTo(-26, -24); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-16, -24); ctx.bezierCurveTo(-14, -40, -5, -52, 0, -58);
      ctx.bezierCurveTo(5, -52, 14, -40, 16, -24); ctx.closePath(); ctx.fill();
      for (const sx of [-20, 20]) { ctx.beginPath(); ctx.arc(sx, -24, 6.2, Math.PI, Math.PI * 2); ctx.fill(); }
      // Tiny Kalash & Crimson Flag Pennant
      ctx.beginPath(); ctx.arc(0, -61, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.vimanaCol; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, -76); ctx.stroke();
      ctx.fillStyle = '#FF5238';
      ctx.beginPath(); ctx.moveTo(0, -76); ctx.lineTo(15, -71); ctx.lineTo(0, -67); ctx.closePath(); ctx.fill();

      // Soft Cloud-Cushion Vapor Cradling Chariot Base!
      this._drawEllipticalGlow(ctx, 0, 10, 62, 14, [
        [0.0, `rgba(${pal.vimanaGlowRgba}, 0.65)`],
        [1.0, `rgba(${pal.vimanaGlowRgba}, 0)`]
      ]);
      ctx.restore();
    }

    _bakeLayer3CurvedEarthAndVimanas(ctx, pal) {
      if (this.showEarthHorizon) {
        const R = 3550;
        const earthCy = 825 + R;

        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const limbG = ctx.createRadialGradient(W * 0.5, earthCy, R - 32, W * 0.5, earthCy, R + 165);
        limbG.addColorStop(0.00, `rgba(${pal.earthAtmoRgba}, 0)`);
        limbG.addColorStop(0.28, `rgba(${pal.earthAtmoRgba}, 0.66)`);
        limbG.addColorStop(0.60, `rgba(${pal.earthAtmoRgba}, 0.20)`);
        limbG.addColorStop(1.00, `rgba(${pal.earthAtmoRgba}, 0)`);
        ctx.fillStyle = limbG;
        ctx.beginPath(); ctx.arc(W * 0.5, earthCy, R + 165, Math.PI * 1.25, Math.PI * 1.75); ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.beginPath();
        ctx.arc(W * 0.5, earthCy, R, Math.PI * 1.25, Math.PI * 1.75);
        ctx.lineTo(W + OX, H + OY); ctx.lineTo(-OX, H + OY); ctx.closePath();
        const eG = ctx.createLinearGradient(0, 825, 0, H + OY);
        eG.addColorStop(0.00, pal.earthLandLit);
        eG.addColorStop(0.32, pal.earthLandDark);
        eG.addColorStop(1.00, pal.earthSea);
        ctx.fillStyle = eG; ctx.fill();

        ctx.clip();
        ctx.fillStyle = pal.earthLandDark; ctx.globalAlpha = 0.68;
        ctx.beginPath(); ctx.moveTo(-OX, H + OY);
        for (let x = -OX; x <= W + OX; x += 44) {
          const my = 860 + Math.pow((x - W * 0.5) / 1400, 2) * 140 + Math.sin(x * 0.008) * 16 + Math.cos(x * 0.022) * 8;
          ctx.lineTo(x, my);
        }
        ctx.lineTo(W + OX, H + OY); ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.earthRiver; ctx.globalAlpha = 0.52; ctx.lineWidth = 5.0; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(640, 868); ctx.bezierCurveTo(840, 898, 1020, 862, 1290, 912); ctx.stroke();
        ctx.restore();
      }

      if (this.showCosmicWitnesses) {
        this._drawDistantHeavenlyVimana(ctx, 315, 310, 0.90, pal);
        this._drawDistantHeavenlyVimana(ctx, 535, 244, 0.64, pal);
        this._drawDistantHeavenlyVimana(ctx, 195, 408, 0.70, pal);
      }
    }

    _drawLayer3LiveOrbitalShimmer(ctx, pal, t) {
      if (this.showCosmicWitnesses) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        const halos = [
          [315, 295, 22], [535, 234, 16], [195, 396, 18],
          [420, 270, 12], [625, 294, 11], [248, 352, 12]
        ];
        halos.forEach((H, idx) => {
          const tw = 0.55 + 0.45 * Math.sin(t * (2.0 + idx * 0.35) + idx * 1.9);
          this._drawEllipticalGlow(ctx, H[0], H[1] + Math.sin(t * 1.1 + idx) * 4, H[2] * tw, H[2] * tw, [
            [0.0, `rgba(${pal.vimanaGlowRgba}, ${0.55 * tw * this.fxIntensity})`],
            [1.0, `rgba(${pal.vimanaGlowRgba}, 0)`]
          ]);
        });
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): SMOOTH FLANKING CLOUD CANYON WALLS & COSMIC FX!
    // ------------------------------------------------------------------------
    _bakeLayer4CloudCanyonWalls(ctx, pal) {
      const cols = { rim: pal.canyonRim, rimRgb: pal.canyonRimRgb, top: pal.canyonTop, mid: pal.canyonMid, deep: pal.canyonDeep };

      const leftTowers = [
        { x: -75, y: 410, w: 680, h: 175, s: 103 },
        { x: 18,  y: 615, w: 740, h: 185, s: 119 },
        { x: 115, y: 790, w: 780, h: 165, s: 137 }
      ];
      const rightTowers = [
        { x: W + 85,  y: 435, w: 660, h: 170, s: 207 },
        { x: W - 12,  y: 635, w: 720, h: 180, s: 223 },
        { x: W - 110, y: 795, w: 780, h: 165, s: 241 }
      ];
      for (const C of [...leftTowers, ...rightTowers]) {
        this._drawPainterlySkyCloud(ctx, C.x, C.y, C.w, C.h, C.s, cols, pal, 0.94, false);
      }
    }

    _drawLayer4LiveCosmicPhenomena(ctx, pal, t) {
      if (!this.showCosmicFX) return;
      const wind = Math.max(0.45, this.windStrength) * pal.windBoost;

      ctx.save();
      if (pal.isEclipse) {
        for (let i = 0; i < 4; i++) {
          const prog = (t * (0.14 + i * 0.03) * wind + i * 0.27) % 1.0;
          const x0 = 180 + i * 165 + prog * 360;
          const y0 = 760 - prog * 360 - i * 48;
          const fade = Math.sin(prog * Math.PI);
          this._drawTaperedCosmicRibbon(
            ctx, x0 - 240, y0 + 135, x0 - 65, y0 - 45, x0 + 95, y0 + 35, x0 + 260, y0 - 115,
            24 - i * 3, '24, 6, 32', '56, 14, 46', fade * 0.56 * this.fxIntensity
          );
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          this._drawTaperedCosmicRibbon(
            ctx, x0 - 220, y0 + 122, x0 - 55, y0 - 52, x0 + 105, y0 + 26, x0 + 250, y0 - 120,
            10 - i * 1.4, pal.ribbonRgba, pal.ribbonCoreRgba, fade * 0.44 * this.fxIntensity
          );
          ctx.restore();
        }
      } else if (pal.isStorm) {
        ctx.globalCompositeOperation = 'screen';
        const shockLife = (t * 0.55) % 1.0;
        const sr = 120 + shockLife * 760;
        const sa = (1 - shockLife) * Math.sin(shockLife * Math.PI) * 0.45 * this.fxIntensity;
        this._drawEllipticalGlow(ctx, W * 0.5, 480, sr, sr * 0.46, [
          [0.00, 'rgba(135, 232, 255, 0)'],
          [0.72, `rgba(148, 238, 255, ${sa})`],
          [0.88, `rgba(255, 255, 255, ${sa * 1.2})`],
          [1.00, 'rgba(128, 224, 255, 0)']
        ]);

        for (let i = 0; i < 4; i++) {
          const prog = (t * (0.24 + i * 0.05) * wind + i * 0.26) % 1.0;
          const x0 = -240 + prog * (W + 640) - 320;
          const y0 = 330 + i * 112 + Math.sin(t * 2.4 + i) * 28;
          const fade = Math.sin(prog * Math.PI);
          this._drawTaperedCosmicRibbon(
            ctx, x0, y0, x0 + 220, y0 - 58, x0 + 460, y0 + 48, x0 + 680, y0 - 32,
            13, pal.ribbonRgba, pal.ribbonCoreRgba, fade * 0.44 * this.fxIntensity
          );
        }

        const cyc = (t * 0.72 + 0.25) % 1.0;
        if (cyc < 0.16) {
          const flash = Math.sin((cyc / 0.16) * Math.PI);
          const tick = Math.floor(t * 3.2);
          const lx = 540 + MathUtils.hash(tick * 19 + 7) * 840;
          this._drawFractalVajraLightning(ctx, lx, 35, lx + (tick % 2 === 0 ? 135 : -135), 735, tick * 7 + 13, flash, '132, 238, 255', '#FFFDF0');
        }
      } else {
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 5; i++) {
          const prog = (t * (0.18 + (i % 3) * 0.05) * wind + i * 0.21) % 1.0;
          const x0 = 260 + prog * 960 + (i - 2) * 145;
          const y0 = 860 - prog * 620 + (i % 2) * 55;
          const fade = Math.sin(prog * Math.PI);
          this._drawTaperedCosmicRibbon(
            ctx,
            x0 - 200, y0 + 145,
            x0 - 35,  y0 - 26,
            x0 + 95,  y0 + 18,
            x0 + 235, y0 - 165,
            12 - (i % 3) * 2.2,
            pal.ribbonRgba, pal.ribbonCoreRgba, fade * 0.34 * this.fxIntensity
          );
        }
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): SMOOTH ROLLING CLOUD SEA (WITH SUBTLE EARTH PEEK!)
    // ------------------------------------------------------------------------
    _bakeLayer5RollingCloudSea(ctx, pal) {
      const cols = { rim: pal.seaRim, rimRgb: pal.seaRimRgb, top: pal.seaTop, mid: pal.seaMid, deep: pal.seaDeep };

      // Slight graceful valley dip in center so curved Earth atmospheric rim peeks through!
      const backSea = [
        { x: 130,  y: 902, w: 720, h: 122, s: 311 },
        { x: 690,  y: 948, w: 720, h: 98,  s: 329 },
        { x: 1245, y: 944, w: 720, h: 100, s: 347 },
        { x: 1850, y: 900, w: 720, h: 124, s: 365 }
      ];
      for (const C of backSea) {
        this._drawPainterlySkyCloud(ctx, C.x, C.y, C.w, C.h, C.s, cols, pal, 0.88, false);
      }

      const frontSea = [
        { x: -60,  y: 992,  w: 820, h: 148, s: 401 },
        { x: 540,  y: 1025, w: 860, h: 134, s: 419 },
        { x: 1180, y: 1022, w: 880, h: 136, s: 437 },
        { x: 1840, y: 990,  w: 840, h: 150, s: 455 }
      ];
      for (const C of frontSea) {
        this._drawPainterlySkyCloud(ctx, C.x, C.y, C.w, C.h, C.s, cols, pal, 0.96, false);
      }

      const botG = ctx.createLinearGradient(0, 995, 0, H + OY);
      botG.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
      botG.addColorStop(0.45, pal.seaDeep);
      botG.addColorStop(1.0, pal.foreDeep);
      ctx.fillStyle = botG;
      ctx.fillRect(-OX, 995, BW, OY + 120);
    }

    _drawLayer5LiveCloudSeaVapor(ctx, pal, t) {
      const spd = (14 + this.windStrength * 16) * pal.windBoost;
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 450 - t * spd * (0.65 + (i % 3) * 0.16) + BW * 4) % (BW + 520)) - OX - 260;
        const my = 865 + (i % 3) * 26 + Math.sin(t * 1.1 + i) * 10;
        this._drawEllipticalGlow(ctx, mx, my, 360, 56, [
          [0.00, `rgba(${pal.mistRgba}, ${0.28 * this.fxIntensity})`],
          [0.55, `rgba(${pal.mistRgba}, ${0.10 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 6: AERIAL BACK-STAGE SEPARATION MIST BEHIND FLYING CHARACTERS!
    // ------------------------------------------------------------------------
    _drawLayer6AerialDepthMist(ctx, pal, t) {
      const spd = (16 + this.windStrength * 18) * pal.windBoost;
      ctx.save();
      for (let i = 0; i < 5; i++) {
        const mx = ((i * 520 + t * spd * (0.55 + (i % 2) * 0.18)) % (BW + 480)) - OX - 240;
        const my = 695 + Math.sin(t * 1.0 + i * 1.5) * 24;
        this._drawEllipticalGlow(ctx, mx, my, 420, 82, [
          [0.00, `rgba(${pal.mistRgba}, ${0.22 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.08 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): SMOOTH FOREGROUND CLOUD FRAMING & RUSH!
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundCloudCorners(ctx, pal) {
      const cols = { rim: pal.foreRim, rimRgb: pal.foreRimRgb, top: pal.seaMid, mid: pal.foreDark, deep: pal.foreDeep };

      this._drawPainterlySkyCloud(ctx, -40,    1065, 760, 195, 501, cols, pal, 0.96, false);
      this._drawPainterlySkyCloud(ctx, W + 40, 1065, 760, 195, 519, cols, pal, 0.96, false);

      this._drawPainterlySkyCloud(ctx, -110,    88, 620, 118, 537, cols, pal, 0.72, true);
      this._drawPainterlySkyCloud(ctx, W + 110, 88, 620, 118, 555, cols, pal, 0.72, true);
    }

    _drawLayer7LiveForegroundRush(ctx, pal, t) {
      if (!this.showForegroundRush) return;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 6; i++) {
        const prog = (t * (0.28 + (i % 3) * 0.08) * pal.windBoost + i * 0.19) % 1.0;
        const x0 = W + 320 - prog * (W + 960);
        const y0 = (i % 2 === 0 ? 115 : 885) + (i % 3) * 42;
        const fade = Math.sin(prog * Math.PI);
        this._drawEllipticalGlow(ctx, x0, y0, 290 + (i % 2) * 110, 24, [
          [0.00, `rgba(${pal.mistRgba}, ${0.26 * fade * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): ATMOSPHERIC WRAP, CRISP EMBERS & CINEMA VIGNETTE!
    // ------------------------------------------------------------------------
    _drawLayer8FrontLightSparksAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.45, this.windStrength) * pal.windBoost;

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 120, 1280, 760, [
        [0.00, `rgba(${pal.glowRgba}, ${0.14 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.05 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      // Crisp Delicate Glowing Cosmic Embers & Storm Sparks (ZERO Sewing-Pin Sticks!)
      if (this.showSparksAndDebris) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const count = pal.isStorm ? 46 : 38;
        for (let i = 0; i < count; i++) {
          const s = i + 29;
          const life = (t * (0.22 + MathUtils.hash(s * 3) * 0.28) * (pal.isStorm ? 1.25 : 1.0) + MathUtils.hash(s * 7)) % 1.0;
          let sx, sy;
          if (pal.isStorm) {
            sx = ((MathUtils.hash(s * 13) * (W + 320) - life * 560 * wind + W * 4) % (W + 320)) - 160;
            sy = ((MathUtils.hash(s * 11) * (H + 200) + life * 220 * wind) % (H + 200)) - 100;
          } else {
            sx = MathUtils.hash(s * 13) * W + life * 155 + Math.sin(t * 2.2 + i) * 34;
            sy = H + 40 - life * (H + 120);
          }

          const a = Math.sin(life * Math.PI) * 0.86 * fx;
          const baseR = 0.9 + Math.pow(MathUtils.hash(s * 17), 1.8) * 2.4;
          const colRgb = i % 3 === 0 ? pal.sparkAltRgba : pal.sparkRgba;

          this._drawEllipticalGlow(ctx, sx, sy, baseR * 3.0, baseR * 3.0, [
            [0.00, `rgba(255, 255, 245, ${a * 0.92})`],
            [0.36, `rgba(${colRgb}, ${a * 0.56})`],
            [1.00, `rgba(${colRgb}, 0)`]
          ]);
        }
        ctx.restore();
      }

      if (pal.isStorm) {
        const fCyc = (t * 0.56) % 1.0;
        if (fCyc < 0.09) {
          const fl = Math.sin((fCyc / 0.09) * Math.PI) * 0.16 * fx;
          ctx.fillStyle = `rgba(${pal.flashRgba}, ${fl})`;
          ctx.fillRect(0, 0, W, H);
        }
      }

      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, 0.50)`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.SetSuryaAkash = SetSuryaAkash;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.SuryaAkash = SetSuryaAkash;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetSuryaAkash;
  }
})(typeof window !== 'undefined' ? window : globalThis);