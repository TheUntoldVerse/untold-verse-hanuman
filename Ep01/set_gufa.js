/**
 * ============================================================================
 * SET 5 (v2.0 CINEMA OVERHAUL): set_gufa.js — PARVATIYA GUFA & CLIFF (8-LAYER)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 7 Exact Script Fidelity:
 *   - "एक शांत पर्वतीय गुफा में माता अंजना ने एक अत्यंत तेजस्वी, दिव्य बालक को
 *      जन्म दिया। महर्षि वाल्मीकि वर्णन करते हैं कि उस नवजात बालक की आभा पके
 *      हुए सुनहरे धान की बाली के समान चमक रही थी।"
 *   - "एक प्रातः माता अंजना वन में फल लाने के लिए गईं। पीछे गुफा में वह नन्हा
 *      बालक भूख से व्याकुल होकर रोने लगा। तभी उसकी दृष्टि आकाश में उदित होते हुए
 *      लाल सूर्यदेव पर पड़ी। उस अबोध बालक को लगा कि आकाश में कोई अत्यंत सुंदर,
 *      पका हुआ लाल फल लटका हुआ है... और उसने धरती से आकाश की ओर छलांग लगाई!"
 *
 * v2.0 Cinema Overhaul Fixes:
 *   - Completely Replaced Flat Swamp Valley, Lily-Pad Ovals & Pyramid Cones with
 *     Continuous Multi-Octave Alpine Ridges, Serrated Pine Treelines, Lush
 *     Interlocking V-Gorge Foothills & True Perspective Sunlit Canyon River!
 *   - Replaced Shiny Red Plastic-Ball Sun with Velvety Luminous Concentric
 *     Fiery Crimson-Gold Suryadev + Soft Solar Corona Haze!
 *   - Rebuilt Mode 1 Cavern: Eliminated Striped Tunnel Arcs, Party-Flag Black
 *     Triangles, Floating Wall Bowls & Pitch-Black Borders -> Rugged Faceted
 *     Firelit Granite Walls, Carved Glowing Diya Alcoves, Hero-Scale Cozy Silk
 *     Shishu-Shayya Cradle Bed, Stone-Ringed Dhuni Hearth & Leaf-Lined Basket!
 *   - Rebuilt Mode 2 Exterior Cliff: Eliminated Smooth Igloo Mound, Green Oval
 *     Stickers, Floating Top-Left Stick & Lens-Scratch Wind Lines -> Jagged
 *     Himalayan Cliff Massif with Deodar Pines, Grounded Wild-Fruit Tree Limb,
 *     Organic Fractured Launch Ledge & Tapered Painterly Updraft Ribbons!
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
  // 2. TWO PAINTERLY PARVATIYA GUFA CINEMA PALETTES (100% KEY-VERIFIED!)
  // --------------------------------------------------------------------------
  const MODE_PALETTES = {
    cave_interior: {
      groundY: 938,
      horizonY: 575,
      charLighting: 'cave_warmth',
      isExterior: false,
      skyStops: ['#1A1E4A', '#563360', '#BC5148', '#F28E44', '#FFE296'],
      celestialX: 985, celestialY: 382, celestialR: 86,
      sunCore: '#FFE8A3', sunMid: '#FF6B24', sunEdge: '#D92418', glowRgba: '255, 158, 78',
      starAlpha: 0.28,
      cirrusCol: 'rgba(255, 208, 154, 0.26)',
      cloudRim: '#FFEFCA', cloudTop: '#FFBD7C', cloudMid: '#B56066', cloudDeep: '#56304B',
      farPeakLit: '#D98E66', farPeakMid: '#854F61', farPeakDark: '#442C4C',
      midPeakLit: '#9E615A', midPeakMid: '#56374E', midPeakDark: '#2B1F38',
      valleyPine: '#1E3333', valleyFloor: '#243B3A', valleyRiver: '#FFD48C', valleyMistRgba: '255, 210, 158',
      caveOuterLit: '#96654A', caveOuterMid: '#613E30', caveOuterDark: '#36211D',
      caveInnerLit: '#543528', caveInnerMid: '#36211C', caveInnerDark: '#221412', caveDeep: '#130B0B', caveRim: '#FFC27C',
      floorLit: '#825A42', floorMid: '#52362A', floorDark: '#2C1B18', floorDeep: '#160D0D',
      floorSunRgba: '255, 200, 120',
      mossLit: '#4B7040', mossDark: '#203823',
      vineDark: '#132418', vineMid: '#264629', vineLit: '#5A8240',
      pineDark: '#10221C', pineMid: '#1C3B2B', pineRim: '#E09252',
      foliageDark: '#14291E', foliageMid: '#274F30', foliageLit: '#5E8A44',
      fruitCol: '#E62C1E', fruitLit: '#FFB43E',
      grassDark: '#19301E', grassMid: '#325930', grassLit: '#759948',
      flowerCol1: '#FFF5D1', flowerCol2: '#FFB838',
      mistRgba: '255, 208, 152', sparkRgba: '255, 224, 138',
      birdCol: 'rgba(66, 28, 30, 0.72)',
      vignetteRgba: '16, 8, 7'
    },

    cliff_launch_ledge: {
      groundY: 934,
      horizonY: 560,
      charLighting: 'surya_crimson',
      isExterior: true,
      skyStops: ['#12143B', '#541D48', '#B83333', '#F2742B', '#FFD174'],
      celestialX: 1295, celestialY: 298, celestialR: 112,
      sunCore: '#FFE499', sunMid: '#FF581A', sunEdge: '#CC1814', glowRgba: '255, 134, 58',
      starAlpha: 0.36,
      cirrusCol: 'rgba(255, 198, 134, 0.28)',
      cloudRim: '#FFE8B0', cloudTop: '#FFA864', cloudMid: '#AB454E', cloudDeep: '#481D3A',
      farPeakLit: '#DB7C4F', farPeakMid: '#803E50', farPeakDark: '#3A1E3A',
      midPeakLit: '#A65446', midPeakMid: '#52283E', midPeakDark: '#26142A',
      valleyPine: '#19292E', valleyFloor: '#1F3034', valleyRiver: '#FFC275', valleyMistRgba: '255, 194, 136',
      caveOuterLit: '#945B42', caveOuterMid: '#54322B', caveOuterDark: '#2B191A',
      caveInnerLit: '#4A2B24', caveInnerMid: '#2E1A19', caveInnerDark: '#1A0E10', caveDeep: '#0D0608', caveRim: '#FFB062',
      floorLit: '#915A40', floorMid: '#54342D', floorDark: '#28181B', floorDeep: '#12090C',
      floorSunRgba: '255, 166, 84',
      mossLit: '#50703B', mossDark: '#223820',
      vineDark: '#121E15', vineMid: '#243D23', vineLit: '#5A7A3A',
      pineDark: '#0D1C19', pineMid: '#183326', pineRim: '#F2984E',
      foliageDark: '#14241A', foliageMid: '#264528', foliageLit: '#61823C',
      fruitCol: '#E8261B', fruitLit: '#FFB43B',
      grassDark: '#18291B', grassMid: '#304D29', grassLit: '#829942',
      flowerCol1: '#FFF2C2', flowerCol2: '#FFA230',
      mistRgba: '255, 188, 130', sparkRgba: '255, 206, 112',
      birdCol: 'rgba(54, 18, 22, 0.76)',
      vignetteRgba: '18, 6, 10'
    }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN SET CLASS: SetGufa (v2.0 Studio-Locked Cinema Overhaul)
  // --------------------------------------------------------------------------
  class SetGufa {
    constructor(options = {}) {
      this.mode = MODE_PALETTES[options.mode] ? options.mode : 'cave_interior';
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.75;
      this.fxIntensity = options.fxIntensity !== undefined ? options.fxIntensity : 1.0;

      this.showCaveSanctuaryProps = options.showCaveSanctuaryProps !== undefined ? options.showCaveSanctuaryProps : true;
      this.showCaveVinesAndBoughs = options.showCaveVinesAndBoughs !== undefined ? options.showCaveVinesAndBoughs : true;
      this.showWallRelicsAndMoss = options.showWallRelicsAndMoss !== undefined ? options.showWallRelicsAndMoss : true;
      this.showMorningMistAndWind = options.showMorningMistAndWind !== undefined ? options.showMorningMistAndWind : true;
      this.showSunFruitAura = options.showSunFruitAura !== undefined ? options.showSunFruitAura : true;
      this.showMotesAndBirds = options.showMotesAndBirds !== undefined ? options.showMotesAndBirds : true;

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
        label: '🏔️ Parvatiya Gufa',
        groundY: 938,
        modes: [
          { id: 'cave_interior',      label: '🕯️ Divya Janm Gufa',    groundY: 938, charLighting: 'cave_warmth' },
          { id: 'cliff_launch_ledge', label: '🌅 Cliff Launch Ledge', groundY: 934, charLighting: 'surya_crimson' }
        ],
        toggles: [
          { key: 'showCaveSanctuaryProps', label: 'Show Cradle Bed, Basket & Lamps' },
          { key: 'showCaveVinesAndBoughs', label: 'Show Hanging Vines & Fruit Tree' },
          { key: 'showWallRelicsAndMoss',  label: 'Show Cave Paintings & Cliff Moss' },
          { key: 'showMorningMistAndWind', label: 'Show Dawn Gorge Mist & Updraft' },
          { key: 'showSunFruitAura',       label: 'Show Luminous Red Suryadev Halo' },
          { key: 'showMotesAndBirds',      label: 'Show Golden Motes, Sparks & Birds' }
        ],
        layerNames: [
          'L1 Dawn & Red Sun', 'L2 Morning Clouds', 'L3 Alpine Gorge',
          'L4 Cave / Cliffside', 'L5 Sanctuary / Ledge', 'L6 Dawn Mist',
          'L7 Fore Rock / Tree', 'L8 Glow & Motes'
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
      return (MODE_PALETTES[this.mode] || MODE_PALETTES.cave_interior).groundY;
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
      const key = `${this.mode}|${this.showCaveSanctuaryProps}|${this.showWallRelicsAndMoss}`;
      if (this._cacheKey === key && this._farCanvas && this._midCanvas && this._groundCanvas && this._foreCanvas) return;
      if (typeof document === 'undefined') return;

      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.cave_interior;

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
      this._bakeLayer3AlpineGorgeAndRiver(far.ctx, pal);
      this._farCanvas = far.canvas;

      const mid = makeLayer(this._midCanvas);
      this._bakeLayer4GraniteCavernOrCliff(mid.ctx, pal);
      this._midCanvas = mid.canvas;

      const grd = makeLayer(this._groundCanvas);
      this._bakeLayer5SanctuaryOrLaunchLedge(grd.ctx, pal);
      this._groundCanvas = grd.canvas;

      const fore = makeLayer(this._foreCanvas);
      this._bakeLayer7ForegroundFrame(fore.ctx, pal);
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
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.cave_interior;
      const t = this.time;

      if (this.layers.l1) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.05);
        this._drawLayer1DawnSkyAndRedSurya(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l2) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.14);
        this._drawLayer2DawnClouds(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l3) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.25);
        if (this._farCanvas) ctx.drawImage(this._farCanvas, -OX, -OY);
        this._drawLayer3LiveGorgeMistAndRiverShimmer(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l4) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.54);
        if (this._midCanvas) ctx.drawImage(this._midCanvas, -OX, -OY);
        this._drawLayer4LiveDetails(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l5) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.0);
        if (this._groundCanvas) ctx.drawImage(this._groundCanvas, -OX, -OY);
        this._drawLayer5LiveSanctuaryOrGrass(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l6) {
        ctx.save();
        this._applyParallax(ctx, cam, 0.84);
        this._drawLayer6MorningMistAndIncense(ctx, pal, t);
        ctx.restore();
      }
    }

    drawFront(ctx, cam = {}) {
      const pal = MODE_PALETTES[this.mode] || MODE_PALETTES.cave_interior;
      const t = this.time;

      if (this.layers.l7) {
        ctx.save();
        this._applyParallax(ctx, cam, 1.25);
        if (this._foreCanvas) ctx.drawImage(this._foreCanvas, -OX, -OY);
        this._drawLayer7LiveVinesAndTree(ctx, pal, t);
        ctx.restore();
      }

      if (this.layers.l8) {
        this._drawLayer8FrontGlowMotesAndVignette(ctx, pal, t);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 1: VELVETY DAWN SKY & LUMINOUS CONCENTRIC RED SURYADEV (ZERO MARBLE!)
    // ------------------------------------------------------------------------
    _drawLayer1DawnSkyAndRedSurya(ctx, pal, t) {
      const hY = pal.horizonY + 140;
      const sky = ctx.createLinearGradient(0, -OY, 0, hY);
      sky.addColorStop(0.00, pal.skyStops[0]);
      sky.addColorStop(0.28, pal.skyStops[1]);
      sky.addColorStop(0.56, pal.skyStops[2]);
      sky.addColorStop(0.82, pal.skyStops[3]);
      sky.addColorStop(1.00, pal.skyStops[4]);
      ctx.fillStyle = sky;
      ctx.fillRect(-OX, -OY, BW, BH);

      for (let i = 0; i < 58; i++) {
        const sx = -240 + MathUtils.hash(i * 13 + 7) * 2400;
        const sy = -150 + MathUtils.hash(i * 19 + 3) * 380;
        const r = 0.8 + MathUtils.hash(i * 7 + 5) * 1.45;
        const tw = 0.35 + 0.65 * Math.pow(Math.sin(t * (1.2 + MathUtils.hash(i * 5) * 2.1) + i * 2.5) * 0.5 + 0.5, 2);
        const fade = MathUtils.clamp(1 - (sy + 150) / 410, 0, 1);
        ctx.fillStyle = `rgba(255, 244, 215, ${tw * fade * pal.starAlpha})`;
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }

      // FIXED: Velvety Ethereal Concentric Fiery Red Suryadev (ZERO Shiny Plastic Marble Dot!)
      const cx = pal.celestialX, cy = pal.celestialY, rad = pal.celestialR;
      const pulse = 1 + Math.sin(t * 1.35) * 0.032;

      if (this.showSunFruitAura) {
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, cx, cy, rad * 10.2 * pulse, rad * 6.0 * pulse, [
          [0.00, `rgba(${pal.glowRgba}, ${0.74 * this.fxIntensity})`],
          [0.24, `rgba(${pal.glowRgba}, ${0.38 * this.fxIntensity})`],
          [0.58, `rgba(${pal.glowRgba}, ${0.14 * this.fxIntensity})`],
          [1.00, `rgba(${pal.glowRgba}, 0)`]
        ]);
        // Soft Glowing Fiery Crimson-Orange Solar Corona Bloom!
        this._drawEllipticalGlow(ctx, cx, cy, rad * 2.6 * pulse, rad * 2.6 * pulse, [
          [0.00, `rgba(255, 132, 48, ${0.62 * this.fxIntensity})`],
          [0.48, `rgba(235, 52, 24, ${0.30 * this.fxIntensity})`],
          [1.00, 'rgba(220, 32, 22, 0)']
        ]);
        ctx.restore();
      }

      // Concentric Luminous Fiery Solar Orb (Centered Warm Core -> Fiery Vermilion -> Glowing Crimson Rim!)
      ctx.save();
      const orbG = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
      orbG.addColorStop(0.00, pal.sunCore);
      orbG.addColorStop(0.42, pal.sunMid);
      orbG.addColorStop(0.84, pal.sunEdge);
      orbG.addColorStop(1.00, 'rgba(218, 38, 22, 0.88)');
      ctx.fillStyle = orbG;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();

      // Delicate Ethereal Dawn Atmospheric Bloom Over Disc Edge So It Melts Into Sky Light!
      ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, cx, cy, rad * 1.18, rad * 1.18, [
        [0.00, 'rgba(255, 228, 152, 0.34)'],
        [0.65, 'rgba(255, 118, 42, 0.22)'],
        [1.00, 'rgba(255, 80, 24, 0)']
      ]);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 2: LUSH BILLOWING DAWN CUMULUS CLOUDS (SOFT FEATHERED UNDERSIDES!)
    // ------------------------------------------------------------------------
    _drawPainterlyDawnCloud(ctx, cx, cy, width, height, seed, pal, alpha = 1.0) {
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
        const asym = 0.56 + 0.72 * MathUtils.hash(seed * 17 + i * 11);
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
        const b1 = 16 + MathUtils.hash(seed * 41) * 14;
        const b2 = 24 + MathUtils.hash(seed * 43) * 16;
        const b3 = 16 + MathUtils.hash(seed * 47) * 12;
        ctx.quadraticCurveTo(hw * 0.70, b1, hw * 0.34, b1 * 0.52);
        ctx.quadraticCurveTo(0, b2, -hw * 0.36, b3 * 0.56);
        ctx.quadraticCurveTo(-hw * 0.72, b3, -hw, 6);
        ctx.closePath();
      };

      traceCloud();
      const bg = ctx.createLinearGradient(0, -height * 1.15, 0, 28);
      bg.addColorStop(0.00, pal.cloudDeep);
      bg.addColorStop(0.45, pal.cloudMid);
      bg.addColorStop(0.80, pal.cloudTop);
      bg.addColorStop(1.00, pal.cloudRim);
      ctx.fillStyle = bg;
      ctx.fill();

      ctx.save();
      traceCloud();
      ctx.clip();
      const underG = ctx.createLinearGradient(0, -height * 0.38, 0, 30);
      underG.addColorStop(0.0, 'rgba(255, 224, 150, 0)');
      underG.addColorStop(0.6, pal.cloudTop);
      underG.addColorStop(1.0, pal.cloudRim);
      ctx.globalAlpha = 0.48;
      ctx.fillStyle = underG;
      ctx.fillRect(-hw - 10, -height * 0.40, width + 20, height * 0.45 + 40);
      ctx.restore();

      ctx.restore();
    }

    _drawLayer2DawnClouds(ctx, pal, t) {
      const spd = 7 + this.windStrength * 9;

      ctx.save();
      ctx.fillStyle = pal.cirrusCol;
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 340 + t * spd * 0.25) % (BW + 440)) - OX - 220;
        const cy = 44 + (i % 4) * 42;
        const len = 340 + (i % 3) * 165;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(cx + len * 0.5, cy - 10, cx + len, cy + 4);
        ctx.quadraticCurveTo(cx + len * 0.5, cy + 7, cx, cy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Framed cleanly so Suryadev shines proudly without awkward cloud bisection!
      const clouds = [
        { x: 240,  y: 230, w: 620, h: 108, sp: 0.46, a: 0.80, s: 13 },
        { x: 840,  y: 162, w: 640, h: 98,  sp: 0.34, a: 0.68, s: 29 },
        { x: 1680, y: 205, w: 640, h: 106, sp: 0.54, a: 0.80, s: 47 },
        { x: 460,  y: 452, w: 660, h: 90,  sp: 0.72, a: 0.74, s: 61 },
        { x: 1660, y: 446, w: 640, h: 88,  sp: 0.66, a: 0.74, s: 79 }
      ];
      for (const C of clouds) {
        const wrapW = BW + 840;
        const dx = ((C.x + t * spd * C.sp + 420) % wrapW) - 420 - OX * 0.45;
        this._drawPainterlyDawnCloud(ctx, dx, C.y, C.w, C.h, C.s, pal, C.a);
      }

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.horizonY - 25, 920, 220, [
        [0.00, `rgba(${pal.glowRgba}, ${0.28 * this.fxIntensity})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.10 * this.fxIntensity})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 3 (BAKED + LIVE): CONTINUOUS HIMALAYAN ALPINE GORGE, PINE TREELINES
    //                         & PERSPECTIVE SUNLIT RIVER (ZERO SWAMP / LILY PADS!)
    // ------------------------------------------------------------------------
    _drawContinuousAlpineRange(ctx, baseY, peakAmp, litCol, midCol, darkCol, seed, litFromRight = true) {
      const pts = [];
      const step = 34;
      for (let x = -OX; x <= W + OX; x += step) {
        const n1 = Math.sin(x * 0.0028 + seed) * peakAmp;
        const n2 = Math.sin(x * 0.0072 - seed * 1.6) * (peakAmp * 0.48);
        const n3 = Math.cos(x * 0.0165 + seed * 2.9) * (peakAmp * 0.22);
        const n4 = (MathUtils.hash(Math.floor((x + OX) / step) * 13 + seed * 7) - 0.5) * (peakAmp * 0.14);
        const gorgeDip = Math.exp(-Math.pow((x - W * 0.52) / 520, 2)) * (peakAmp * 0.62);
        pts.push({ x, y: baseY - Math.abs(n1 + n2) * 0.85 - n3 + n4 + gorgeDip });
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
      const baseG = ctx.createLinearGradient(0, baseY - peakAmp * 1.5, 0, baseY + 280);
      baseG.addColorStop(0.00, midCol);
      baseG.addColorStop(0.58, darkCol);
      baseG.addColorStop(1.00, darkCol);
      ctx.fillStyle = baseG;
      ctx.fill();

      ctx.save();
      traceRange();
      ctx.clip();
      for (let i = 2; i < pts.length - 2; i++) {
        const p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
        if (p1.y < p0.y && p1.y <= p2.y) {
          const dir = litFromRight ? 1 : -1;
          const fG = ctx.createLinearGradient(p1.x, p1.y, p1.x + dir * 190, p1.y + 250);
          fG.addColorStop(0.0, litCol); fG.addColorStop(0.55, midCol); fG.addColorStop(1.0, 'rgba(0,0,0,0)');
          ctx.fillStyle = fG; ctx.globalAlpha = 0.58;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x + dir * 155, p1.y + 100);
          ctx.lineTo(p1.x + dir * 230, p1.y + 320);
          ctx.lineTo(p1.x - dir * 18, p1.y + 310);
          ctx.closePath(); ctx.fill();

          ctx.fillStyle = darkCol; ctx.globalAlpha = 0.34;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p1.x - dir * 130, p1.y + 125);
          ctx.lineTo(p1.x - dir * 190, p1.y + 320);
          ctx.lineTo(p1.x - dir * 15, p1.y + 310);
          ctx.closePath(); ctx.fill();
        }
      }
      ctx.restore();
    }

    _drawForestedGorgeSlope(ctx, side, topY, botY, colTop, colBot, seed) {
      // Interlocking Organic Sloping Himalayan Foothill Ridge with Dense Serrated Pine Treeline!
      const pts = [];
      const xStart = side < 0 ? -OX : W + OX;
      const xEnd   = side < 0 ? 1160 : 760;
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = MathUtils.lerp(xStart, xEnd, u);
        // Smooth slope descending naturally toward the central valley river gorge!
        const slope = MathUtils.lerp(topY, botY, Math.pow(u, 1.35));
        const hill = Math.sin(u * 5.5 + seed) * 20;
        // Dense organic pine treeline serration (NOT floating circles!)
        const pineTip = (i % 2 === 0 ? -1 : 1) * (5 + MathUtils.hash(seed * 19 + i * 7) * 9);
        pts.push({ x, y: slope + hill + pineTip });
      }

      const g = ctx.createLinearGradient(0, topY - 25, 0, botY + 180);
      g.addColorStop(0.0, colTop); g.addColorStop(1.0, colBot);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(xStart, H + OY);
      for (const P of pts) ctx.lineTo(P.x, P.y);
      ctx.lineTo(xEnd, H + OY);
      ctx.closePath(); ctx.fill();
    }

    _bakeLayer3AlpineGorgeAndRiver(ctx, pal) {
      const hY = pal.horizonY;

      // 1. Continuous Far Misty Dawn Mountain Range (Tier 1)
      this._drawContinuousAlpineRange(ctx, hY + 22, 148, pal.farPeakLit, pal.farPeakMid, pal.farPeakDark, 2.1, true);

      // Soft Rose-Gold Aerial Haze Between Far & Mid Mountain Tiers
      const m1 = ctx.createLinearGradient(0, hY - 30, 0, hY + 135);
      m1.addColorStop(0.0, `rgba(${pal.valleyMistRgba}, 0)`);
      m1.addColorStop(0.5, `rgba(${pal.valleyMistRgba}, 0.44)`);
      m1.addColorStop(1.0, `rgba(${pal.valleyMistRgba}, 0)`);
      ctx.fillStyle = m1; ctx.fillRect(-OX, hY - 30, BW, 165);

      // 2. Continuous Mid-Far Mountain Range Carving Out the Deep Sunrise Valley Gorge (Tier 2)
      this._drawContinuousAlpineRange(ctx, hY + 102, 124, pal.midPeakLit, pal.midPeakMid, pal.midPeakDark, 5.7, false);

      // 3. Soft Atmospheric Valley Basin Floor Behind Interlocking Forest Slopes
      const bG = ctx.createLinearGradient(0, hY + 95, 0, H);
      bG.addColorStop(0.0, pal.midPeakDark);
      bG.addColorStop(0.35, pal.valleyFloor);
      bG.addColorStop(1.0, pal.caveDeep);
      ctx.fillStyle = bG;
      ctx.beginPath();
      ctx.moveTo(-OX, H + OY);
      for (let x = -OX; x <= W + OX; x += 64) {
        ctx.lineTo(x, hY + 124 + Math.sin(x * 0.004 + 1.2) * 18);
      }
      ctx.lineTo(W + OX, H + OY); ctx.closePath(); ctx.fill();

      // 4. TRUE PERSPECTIVE SUNLIT MOUNTAIN RIVER WINDING DOWN THE DEEP VALLEY GORGE!
      //    (Tapers smoothly from narrow far river to wide foreground canyon stream — ZERO worm stroke!)
      ctx.save();
      const riverPath = (offsetW) => {
        ctx.beginPath();
        ctx.moveTo(960 - 4 * offsetW, hY + 106);
        ctx.bezierCurveTo(1070 - 9 * offsetW, hY + 136, 785 - 16 * offsetW, hY + 178, 1020 - 26 * offsetW, hY + 232);
        ctx.bezierCurveTo(1165 - 36 * offsetW, hY + 275, 895 - 48 * offsetW, hY + 320, 1060 - 62 * offsetW, hY + 380);
        ctx.lineTo(1060 + 62 * offsetW, hY + 380);
        ctx.bezierCurveTo(895 + 48 * offsetW, hY + 320, 1165 + 36 * offsetW, hY + 275, 1020 + 26 * offsetW, hY + 232);
        ctx.bezierCurveTo(785 + 16 * offsetW, hY + 178, 1070 + 9 * offsetW, hY + 136, 960 + 4 * offsetW, hY + 106);
        ctx.closePath();
      };
      // Luminous misty riverbank glow
      ctx.fillStyle = `rgba(${pal.valleyMistRgba}, 0.25)`;
      riverPath(1.9); ctx.fill();
      // Shimmering dawn-gold water surface
      const rG = ctx.createLinearGradient(960, hY + 106, 1020, hY + 370);
      rG.addColorStop(0.00, `rgba(${pal.valleyMistRgba}, 0.28)`);
      rG.addColorStop(0.35, pal.valleyRiver);
      rG.addColorStop(0.85, `rgba(${pal.glowRgba}, 0.62)`);
      rG.addColorStop(1.00, `rgba(${pal.valleyMistRgba}, 0.12)`);
      ctx.fillStyle = rG;
      riverPath(1.0); ctx.fill();
      ctx.restore();

      // 5. Interlocking Sloping Himalayan Pine Foothill Ridges Framing the River Gorge!
      this._drawForestedGorgeSlope(ctx, -1, hY + 115, hY + 285, pal.midPeakMid, pal.valleyPine, 1.3);
      this._drawForestedGorgeSlope(ctx,  1, hY + 112, hY + 290, pal.midPeakMid, pal.valleyPine, 4.2);
      this._drawForestedGorgeSlope(ctx, -1, hY + 175, hY + 365, pal.valleyPine, pal.caveDeep,   7.1);
      this._drawForestedGorgeSlope(ctx,  1, hY + 178, hY + 370, pal.valleyPine, pal.caveDeep,   9.4);
    }

    _drawLayer3LiveGorgeMistAndRiverShimmer(ctx, pal, t) {
      const hY = pal.horizonY;
      // Live Dawn River Reflection Shimmer
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (const pt of [[982, hY + 138, 22], [875, hY + 180, 32], [1038, hY + 236, 42], [992, hY + 298, 48]]) {
        const sh = 0.40 + 0.60 * Math.pow(Math.sin(t * 2.1 + pt[0] * 0.02) * 0.5 + 0.5, 2);
        ctx.fillStyle = `rgba(255, 238, 175, ${sh * 0.52 * this.fxIntensity})`;
        ctx.beginPath(); ctx.ellipse(pt[0] + Math.sin(t * 1.4 + pt[1]) * 5, pt[1], pt[2], 2.4, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (!this.showMorningMistAndWind) return;
      const spd = 5 + this.windStrength * 7;
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * spd * (0.45 + (i % 3) * 0.14)) % (BW + 560)) - OX - 280;
        const my = hY + 215 + (i % 3) * 32 + Math.sin(t * 0.65 + i) * 8;
        this._drawEllipticalGlow(ctx, mx, my, 380 + (i % 2) * 95, 62, [
          [0.00, `rgba(${pal.valleyMistRgba}, ${0.34 * this.fxIntensity})`],
          [0.52, `rgba(${pal.valleyMistRgba}, ${0.13 * this.fxIntensity})`],
          [1.00, `rgba(${pal.valleyMistRgba}, 0)`]
        ]);
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 4 (BAKED + LIVE): RUGGED FACETED GRANITE CAVERN (MODE 1)
    //                         OR CRAGGY HIMALAYAN GUFA CLIFF MASSIF (MODE 2)!
    // ------------------------------------------------------------------------
    _drawSilhouettedDeodarPine(ctx, x, y, h, col, rimCol, seed) {
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = col;
      ctx.fillRect(-h * 0.04, -h * 0.24, h * 0.08, h * 0.28);
      const tiers = 5;
      for (let k = 0; k < tiers; k++) {
        const u = k / (tiers - 1);
        const ty = -h * (0.24 + u * 0.74);
        const tw = h * (0.42 - u * 0.30) * (0.9 + MathUtils.hash(seed + k * 7) * 0.22);
        const th = h * (0.24 - u * 0.06);
        ctx.beginPath();
        ctx.moveTo(0, ty - th);
        ctx.quadraticCurveTo(tw * 0.55, ty - th * 0.14, tw, ty + 5);
        ctx.quadraticCurveTo(0, ty - 2, -tw, ty + 5);
        ctx.quadraticCurveTo(-tw * 0.55, ty - th * 0.14, 0, ty - th);
        ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.36; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(h * 0.28, -h * 0.34); ctx.stroke();
      ctx.restore();
    }

    _traceCraggyCaveMouth(ctx, cx, topY, botY, halfW) {
      // Authentic Jagged Angular-Yet-Organic Natural Granite Cave Arch (ZERO Smooth Oval Tunnel!)
      const pts = [
        [cx - halfW * 1.06, botY],
        [cx - halfW * 1.04, botY - 120],
        [cx - halfW * 0.96, botY - 245],
        [cx - halfW * 1.00, topY + 255],
        [cx - halfW * 0.86, topY + 150],
        [cx - halfW * 0.72, topY + 86],
        [cx - halfW * 0.52, topY + 42],
        [cx - halfW * 0.34, topY + 58], // Natural fused rock ceiling overhang bulge!
        [cx - halfW * 0.14, topY + 12],
        [cx + halfW * 0.08, topY + 28],
        [cx + halfW * 0.28, topY + 8],
        [cx + halfW * 0.46, topY + 52], // Natural fused ceiling crag!
        [cx + halfW * 0.68, topY + 48],
        [cx + halfW * 0.84, topY + 135],
        [cx + halfW * 0.96, topY + 235],
        [cx + halfW * 0.94, botY - 260],
        [cx + halfW * 1.05, botY - 130],
        [cx + halfW * 1.02, botY]
      ];
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1], p1 = pts[i];
        ctx.quadraticCurveTo(p0[0], p0[1], (p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5);
      }
      ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
      ctx.closePath();
    }

    _drawRockFacetPolygon(ctx, pts, col, alpha = 1.0) {
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col;
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }

    _drawCarvedDiyaAlcove(ctx, cx, cy, pal) {
      // Recessed Warm Glowing Carved Stone Niche in Cave Wall (NO Floating Grey Bowl!)
      ctx.save(); ctx.translate(cx, cy);
      // Warm carved granite surround rim
      ctx.fillStyle = pal.caveOuterMid; ctx.strokeStyle = pal.caveDeep; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, -18, 42, Math.PI, Math.PI * 2); ctx.lineTo(42, 24); ctx.lineTo(-42, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Deep arched interior shadow lit warmly by diya flame
      const nG = ctx.createRadialGradient(0, 6, 4, 0, -4, 44);
      nG.addColorStop(0.0, '#FFAE4C'); nG.addColorStop(0.45, '#7A3418'); nG.addColorStop(1.0, '#1A0B09');
      ctx.fillStyle = nG;
      ctx.beginPath(); ctx.arc(0, -16, 33, Math.PI, Math.PI * 2); ctx.lineTo(33, 18); ctx.lineTo(-33, 18); ctx.closePath(); ctx.fill();
      // Carved rock sill ledge
      ctx.fillStyle = pal.caveOuterLit; ctx.strokeStyle = pal.caveDeep; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-48, 16, 96, 14, 4); ctx.fill(); ctx.stroke();
      // Sculpted Brass/Clay Akhand Diya Resting Solidly Inside Alcove!
      ctx.fillStyle = '#D97B2B'; ctx.strokeStyle = '#3B1408'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-20, 6); ctx.quadraticCurveTo(0, 20, 20, 6); ctx.lineTo(14, 16); ctx.lineTo(-14, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _bakeLayer4GraniteCavernOrCliff(ctx, pal) {
      if (!pal.isExterior) {
        // ====================================================================
        // MODE 1: RUGGED FACETED HIMALAYAN GRANITE CAVERN (ZERO STRIPED TUNNEL!)
        // ====================================================================
        const archCx = 970, archTop = 148, archBot = 870, archHW = 540;

        // 1. Sunlit Outer Granite Threshold Lip (Visible Receding Rock Thickness!)
        ctx.save();
        ctx.fillStyle = pal.caveOuterLit;
        ctx.beginPath();
        ctx.rect(-OX, -OY, BW, BH);
        this._traceCraggyCaveMouth(ctx, archCx + 8, archTop + 26, archBot, archHW - 34);
        ctx.fill('evenodd');

        // 2. Main Sculpted Inner Granite Cavern Wall Mass
        const wallG = ctx.createRadialGradient(archCx, 540, 360, archCx, 540, 1280);
        wallG.addColorStop(0.00, pal.caveOuterMid);
        wallG.addColorStop(0.45, pal.caveInnerLit);
        wallG.addColorStop(0.82, pal.caveInnerMid);
        wallG.addColorStop(1.00, pal.caveInnerDark);
        ctx.fillStyle = wallG;
        ctx.beginPath();
        ctx.rect(-OX, -OY, BW, BH);
        this._traceCraggyCaveMouth(ctx, archCx, archTop, archBot, archHW);
        ctx.fill('evenodd');

        // Clip inside cave wall to paint authentic sculpted angular rock facets & warm bounce light!
        ctx.save();
        ctx.beginPath();
        ctx.rect(-OX, -OY, BW, BH);
        this._traceCraggyCaveMouth(ctx, archCx, archTop, archBot, archHW);
        ctx.clip('evenodd');

        // Organic Sculpted Granite Rock Facets Across Left, Right & Ceiling Walls (ZERO Tunnel Rings!)
        const facets = [
          // Left wall sculpted rock slabs
          [[110, 180], [420, 220], [390, 420], [120, 390], pal.caveOuterDark, 0.52],
          [[390, 420], [490, 470], [460, 690], [260, 650], pal.caveOuterLit, 0.28],
          [[90,  460], [310, 500], [280, 760], [70,  740], pal.caveInnerDark, 0.44],
          // Right wall sculpted rock slabs
          [[1520, 210], [1830, 175], [1810, 405], [1540, 430], pal.caveOuterDark, 0.52],
          [[1450, 465], [1565, 420], [1690, 650], [1485, 700], pal.caveOuterLit, 0.28],
          [[1635, 500], [1860, 460], [1875, 745], [1650, 765], pal.caveInnerDark, 0.44],
          // Vaulted craggy ceiling rock facets
          [[440, 40],  [780, 12],  [740, 175], [465, 225], pal.caveOuterDark, 0.48],
          [[780, 12],  [1160, 20], [1120, 170], [740, 175], pal.caveOuterLit, 0.22],
          [[1160, 20], [1510, 48], [1475, 230], [1120, 170], pal.caveOuterDark, 0.48]
        ];
        for (const F of facets) this._drawRockFacetPolygon(ctx, F.slice(0, 4), F[4], F[5]);

        // Natural Irregular Rock Cracks & Fissures Radiating Organically
        ctx.strokeStyle = pal.caveDeep; ctx.globalAlpha = 0.48; ctx.lineWidth = 2.8;
        for (const cr of [
          [[180, 340], [310, 395], [445, 370]], [[160, 620], [290, 665], [435, 640]],
          [[1750, 330], [1610, 385], [1485, 365]], [[1770, 610], [1630, 658], [1495, 635]],
          [[680, 45], [750, 120], [805, 162]], [[1260, 40], [1190, 118], [1135, 165]]
        ]) {
          ctx.beginPath(); ctx.moveTo(cr[0][0], cr[0][1]);
          ctx.quadraticCurveTo(cr[1][0], cr[1][1], cr[2][0], cr[2][1]); ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Warm Firelight & Dawn Bounce Glow Across Sculpted Inner Walls
        this._drawEllipticalGlow(ctx, 310, 690, 340, 290, [
          [0.0, 'rgba(255, 172, 74, 0.36)'], [0.55, 'rgba(215, 108, 38, 0.14)'], [1.0, 'rgba(215, 108, 38, 0)']
        ]);
        this._drawEllipticalGlow(ctx, 1625, 690, 340, 290, [
          [0.0, 'rgba(255, 172, 74, 0.36)'], [0.55, 'rgba(215, 108, 38, 0.14)'], [1.0, 'rgba(215, 108, 38, 0)']
        ]);

        // Warm Golden Sunrise Rim Light Kissing the Craggy Cave Mouth!
        ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.70; ctx.lineWidth = 6.0;
        ctx.beginPath(); this._traceCraggyCaveMouth(ctx, archCx, archTop + 2, archBot, archHW + 2); ctx.stroke();

        // Soft Weathered Ancient Ochre Devotional Cave Art & Damp Moss Patches!
        if (this.showWallRelicsAndMoss) {
          // Soft ancient vermilion-ochre Swastik & Sun brushwork faded into stone grain!
          ctx.save(); ctx.translate(310, 515); ctx.globalAlpha = 0.26;
          ctx.strokeStyle = '#E87E3C'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.moveTo(0, -22); ctx.lineTo(0, 22);
          ctx.moveTo(0, -22); ctx.lineTo(18, -22); ctx.moveTo(22, 0); ctx.lineTo(22, 18);
          ctx.moveTo(0, 22); ctx.lineTo(-18, 22); ctx.moveTo(-22, 0); ctx.lineTo(-22, -18); ctx.stroke();
          ctx.fillStyle = '#E87E3C';
          for (const d of [[-11, -11], [11, -11], [11, 11], [-11, 11]]) {
            ctx.beginPath(); ctx.arc(d[0], d[1], 3.2, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();

          // Soft weathered painted sacred Lotus on right granite wall
          ctx.save(); ctx.translate(1618, 515); ctx.globalAlpha = 0.26;
          ctx.fillStyle = '#E88842';
          for (const a of [-0.75, -0.38, 0, 0.38, 0.75]) {
            ctx.save(); ctx.rotate(a);
            ctx.beginPath(); ctx.moveTo(0, 14); ctx.quadraticCurveTo(9, -12, 0, -32); ctx.quadraticCurveTo(-9, -12, 0, 14); ctx.closePath(); ctx.fill();
            ctx.restore();
          }
          ctx.restore();

          // Velvety Damp Moss Cushions Along Lower Cave Mouth Stone
          ctx.fillStyle = pal.mossDark; ctx.globalAlpha = 0.48;
          for (const M of [[415, 760, 56, 22], [452, 640, 36, 18], [1515, 750, 58, 22], [1482, 632, 38, 18]]) {
            ctx.beginPath(); ctx.ellipse(M[0], M[1], M[2], M[3], 0.25, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();

        // 3. Recessed Warm Glowing Carved Stone Diya Alcoves (Left & Right Cave Walls!)
        if (this.showCaveSanctuaryProps) {
          this._drawCarvedDiyaAlcove(ctx, 310,  672, pal);
          this._drawCarvedDiyaAlcove(ctx, 1618, 672, pal);
        }

        // 4. Natural Rocky Wild Shrubs Growing Organically Outside Cave Threshold
        for (const sh of [[440, 845, 58, 26], [1495, 842, 62, 28]]) {
          ctx.fillStyle = pal.foliageDark;
          ctx.beginPath(); ctx.moveTo(sh[0] - sh[2], sh[1] + 24);
          ctx.quadraticCurveTo(sh[0] - sh[2] * 0.5, sh[1] - sh[3], sh[0], sh[1] - sh[3] * 0.85);
          ctx.quadraticCurveTo(sh[0] + sh[2] * 0.6, sh[1] - sh[3] * 1.05, sh[0] + sh[2], sh[1] + 24);
          ctx.closePath(); ctx.fill();
        }
        ctx.restore();

      } else {
        // ====================================================================
        // MODE 2: JAGGED CRAGGY HIMALAYAN CLIFF MASSIF + GUFA MOUTH (ZERO IGLOO!)
        // ====================================================================
        const cliffPts = [
          [-OX, 120], [-210, 145], [-95, 198], [20, 182], [118, 255], [186, 272],
          [268, 355], [338, 386], [395, 472], [442, 535], [472, 635], [518, 725], [555, 895]
        ];
        const traceCliff = () => {
          ctx.beginPath();
          ctx.moveTo(-OX, H + OY);
          ctx.lineTo(cliffPts[0][0], cliffPts[0][1]);
          for (let i = 1; i < cliffPts.length; i++) {
            const p0 = cliffPts[i - 1], p1 = cliffPts[i];
            ctx.quadraticCurveTo(p0[0], p0[1], (p0[0] + p1[0]) * 0.5, (p0[1] + p1[1]) * 0.5);
          }
          ctx.lineTo(575, H + OY);
          ctx.closePath();
        };

        traceCliff();
        const clG = ctx.createLinearGradient(-150, 140, 520, 880);
        clG.addColorStop(0.0, pal.caveOuterMid);
        clG.addColorStop(0.5, pal.caveOuterDark);
        clG.addColorStop(1.0, pal.caveDeep);
        ctx.fillStyle = clG; ctx.fill();

        // Clipped Angular Craggy Cliff Faces, Sunlit Eastern Buttresses & Deep Shadow Fissures!
        ctx.save(); traceCliff(); ctx.clip();
        const litG = ctx.createLinearGradient(520, 380, 140, 620);
        litG.addColorStop(0.0, pal.caveOuterLit); litG.addColorStop(0.55, pal.caveOuterMid); litG.addColorStop(1.0, 'rgba(0,0,0,0)');
        ctx.fillStyle = litG;
        this._drawRockFacetPolygon(ctx, [[118, 255], [560, 880], [290, 900], [160, 540], [45, 360]], litG, 0.92);

        // Deep jagged vertical cliff fractures
        ctx.strokeStyle = pal.caveDeep; ctx.globalAlpha = 0.58; ctx.lineWidth = 3.6;
        for (const F of [
          [[20, 190], [-10, 410], [35, 650]], [[185, 285], [140, 495], [190, 610]],
          [[335, 395], [305, 575], [375, 815]]
        ]) {
          ctx.beginPath(); ctx.moveTo(F[0][0], F[0][1]);
          ctx.quadraticCurveTo(F[1][0], F[1][1], F[2][0], F[2][1]); ctx.stroke();
        }
        // Bright Sunrise Rim Edge Along Jagged Cliff Profile!
        ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.70; ctx.lineWidth = 4.0;
        ctx.beginPath(); ctx.moveTo(cliffPts[3][0], cliffPts[3][1]);
        for (let i = 4; i < cliffPts.length; i++) ctx.lineTo(cliffPts[i][0], cliffPts[i][1]);
        ctx.stroke();
        ctx.restore();

        // Silhouetted Himalayan Deodar Pines Growing Organically FROM the Stepped Cliff Ledges!
        const cliffPines = [
          [22, 205, 118, 11], [105, 268, 96, 23], [248, 362, 108, 37],
          [325, 405, 86, 49], [412, 522, 92, 61]
        ];
        for (const P of cliffPines) {
          this._drawSilhouettedDeodarPine(ctx, P[0], P[1], P[2], pal.pineMid, pal.pineRim, P[3]);
        }

        // Craggy Recessed Exterior Opening of Mata Anjana's Parvatiya Gufa Nestled Under Rock Overhang!
        ctx.save();
        ctx.fillStyle = '#090406';
        ctx.beginPath();
        ctx.moveTo(85, 872);
        ctx.lineTo(78, 725); ctx.lineTo(112, 622); ctx.lineTo(188, 586);
        ctx.lineTo(272, 618); ctx.lineTo(324, 712); ctx.lineTo(342, 872);
        ctx.closePath(); ctx.fill();

        // Rugged Sunlit Outer Rock Overhang Arch Above Cave Mouth
        ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.64; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.moveTo(175, 588); ctx.lineTo(272, 618); ctx.lineTo(324, 712); ctx.lineTo(340, 864); ctx.stroke();

        // Warm Cozy Diya Firelight Glow Peeking Out From Inside Mata Anjana's Gufa!
        this._drawEllipticalGlow(ctx, 212, 804, 138, 98, [
          [0.00, 'rgba(255, 172, 68, 0.58)'],
          [0.52, 'rgba(225, 92, 24, 0.24)'],
          [1.00, 'rgba(225, 92, 24, 0)']
        ]);
        ctx.restore();

        // Far-Right Craggy Flanking Cliff Massif Shoulder (Organic Faceted Rock — ZERO Shark Fin!)
        const rPts = [[W + OX, 385], [W + 145, 412], [W + 25, 472], [W - 92, 558], [W - 185, 678], [W - 275, 845], [W - 320, H + OY]];
        ctx.save();
        ctx.fillStyle = pal.caveOuterDark;
        ctx.beginPath(); ctx.moveTo(W + OX, H + OY);
        for (const P of rPts) ctx.lineTo(P[0], P[1]);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.45; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(W + 25, 472); ctx.lineTo(W - 92, 558); ctx.lineTo(W - 185, 678); ctx.lineTo(W - 265, 835); ctx.stroke();
        this._drawSilhouettedDeodarPine(ctx, W - 52, 542, 95, pal.pineDark, pal.pineRim, 73);
        this._drawSilhouettedDeodarPine(ctx, W - 135, 635, 82, pal.pineDark, pal.pineRim, 89);
        ctx.restore();
      }
    }

    _drawHangingCaveVine(ctx, rx, ry, len, pal, t, seed) {
      const wind = Math.max(0.25, this.windStrength);
      const sw = Math.sin(t * (1.8 + wind * 0.6) + seed) * (10 + wind * 14);
      ctx.save();
      ctx.strokeStyle = pal.vineDark; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + sw * 0.5, ry + len * 0.52, rx + sw, ry + len);
      ctx.stroke();

      const leaves = Math.floor(len / 26);
      for (let i = 1; i <= leaves; i++) {
        const u = i / leaves, mu = 1 - u;
        const lx = mu * mu * rx + 2 * mu * u * (rx + sw * 0.5) + u * u * (rx + sw);
        const ly = mu * mu * ry + 2 * mu * u * (ry + len * 0.52) + u * u * (ry + len);
        const side = i % 2 === 0 ? 1 : -1;
        ctx.fillStyle = i % 3 === 0 ? pal.vineLit : pal.vineMid;
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(side * 0.65 + sw * 0.01);
        ctx.beginPath(); ctx.ellipse(side * 8, 0, 10, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // Soft Tapered Painterly Updraft Ribbon (ZERO Lens-Scratch Thin White Lines!)
    _drawTaperedWindRibbon(ctx, x0, y0, cx1, cy1, cx2, cy2, x1, y1, maxHalfW, rgba, alpha) {
      const steps = 24;
      const leftPts = [], rightPts = [];
      let prevX = x0, prevY = y0;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps, mu = 1 - u;
        const x = mu*mu*mu*x0 + 3*mu*mu*u*cx1 + 3*mu*u*u*cx2 + u*u*u*x1;
        const y = mu*mu*mu*y0 + 3*mu*mu*u*cy1 + 3*mu*u*u*cy2 + u*u*u*y1;
        const uN = Math.min(1, u + 0.02), muN = 1 - uN;
        const nxP = muN*muN*muN*x0 + 3*muN*muN*uN*cx1 + 3*muN*uN*uN*cx2 + uN*uN*uN*x1;
        const nyP = muN*muN*muN*y0 + 3*muN*muN*uN*cy1 + 3*muN*uN*uN*cy2 + uN*uN*uN*y1;
        const tx = i < steps ? (nxP - x) : (x - prevX), ty = i < steps ? (nyP - y) : (y - prevY);
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        const hw = maxHalfW * Math.pow(Math.sin(u * Math.PI), 1.4);
        leftPts.push({ x: x + nx * hw, y: y + ny * hw });
        rightPts.push({ x: x - nx * hw, y: y - ny * hw });
        prevX = x; prevY = y;
      }
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0.0, `rgba(${rgba}, 0)`);
      g.addColorStop(0.5, `rgba(${rgba}, ${alpha})`);
      g.addColorStop(1.0, `rgba(${rgba}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
      for (let i = steps; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
      ctx.closePath(); ctx.fill();
    }

    _drawLayer4LiveDetails(ctx, pal, t) {
      if (!pal.isExterior) {
        if (this.showCaveVinesAndBoughs) {
          const vines = [
            [625, 228, 145, 1.1], [742, 184, 178, 2.4], [835, 168, 118, 3.7],
            [1155, 172, 168, 4.5], [1278, 206, 148, 5.8], [1372, 258, 132, 6.9]
          ];
          for (const V of vines) this._drawHangingCaveVine(ctx, V[0], V[1], V[2], pal, t, V[3]);
        }
        if (this.showCaveSanctuaryProps) {
          // Living Akhand Diya Flames Nestled Inside Both Carved Stone Alcoves!
          this._drawFlickeringSacredFlame(ctx, 310,  676, 0.78, t + 0.4);
          this._drawFlickeringSacredFlame(ctx, 1618, 676, 0.78, t + 1.8);
        }
      } else {
        if (this.showCaveVinesAndBoughs) {
          this._drawHangingCaveVine(ctx, 138, 616, 92, pal, t, 1.4);
          this._drawHangingCaveVine(ctx, 212, 602, 112, pal, t, 2.9);
          this._drawHangingCaveVine(ctx, 276, 628, 86, pal, t, 4.2);
        }
        const fl = 0.85 + Math.sin(t * 12) * 0.15;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, 212, 822, 82 * fl, 52 * fl, [
          [0.0, `rgba(255, 196, 88, ${0.46 * this.fxIntensity})`],
          [1.0, 'rgba(255, 110, 30, 0)']
        ]);

        // Soft Painterly Tapered Dawn Updraft Ribbons Curving Upward Toward Red Suryadev!
        if (this.showMorningMistAndWind) {
          const wind = Math.max(0.4, this.windStrength);
          for (let i = 0; i < 3; i++) {
            const prog = (t * (0.16 + i * 0.04) * wind + i * 0.34) % 1.0;
            const x0 = 560 + prog * 480 + i * 115;
            const y0 = 840 - prog * 420;
            const a = Math.sin(prog * Math.PI) * 0.24 * this.fxIntensity;
            this._drawTaperedWindRibbon(
              ctx,
              x0 - 150, y0 + 100,
              x0 - 30,  y0 - 15,
              x0 + 80,  y0 - 45,
              x0 + 195, y0 - 135,
              11 - i * 1.8, '255, 224, 152', a
            );
          }
        }
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 5 (BAKED + LIVE): HERO SANCTUARY PROPS (MODE 1) OR LAUNCH LEDGE (MODE 2)
    // ------------------------------------------------------------------------
    _drawSculptedCaveRock(ctx, cx, cy, rx, ry, seed, pal) {
      ctx.save(); ctx.translate(cx, cy);
      const pts = [];
      const steps = 10;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps, a = Math.PI + u * Math.PI;
        const j = 0.84 + MathUtils.hash(seed * 13 + i * 7) * 0.28;
        pts.push({ x: Math.cos(a) * rx * j, y: Math.sin(a) * ry * j });
      }
      const traceRock = () => {
        ctx.beginPath(); ctx.moveTo(-rx * 1.04, ry * 0.16);
        for (let i = 0; i < steps; i++) {
          const xc = (pts[i].x + pts[i + 1].x) * 0.5, yc = (pts[i].y + pts[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
        }
        ctx.lineTo(rx * 1.04, ry * 0.16);
        ctx.quadraticCurveTo(0, ry * 0.32, -rx * 1.04, ry * 0.16);
        ctx.closePath();
      };

      ctx.fillStyle = 'rgba(10, 4, 4, 0.48)';
      ctx.beginPath(); ctx.ellipse(0, ry * 0.22, rx * 1.08, ry * 0.22, 0, 0, Math.PI * 2); ctx.fill();

      traceRock();
      const baseG = ctx.createLinearGradient(-rx, -ry, rx, ry * 0.35);
      baseG.addColorStop(0.0, pal.floorDark); baseG.addColorStop(0.48, pal.floorMid); baseG.addColorStop(1.0, pal.floorDeep);
      ctx.fillStyle = baseG; ctx.fill();

      ctx.save(); traceRock(); ctx.clip();
      const litG = ctx.createLinearGradient(0, -ry, rx * 0.85, 0);
      litG.addColorStop(0.0, pal.floorLit); litG.addColorStop(0.6, pal.floorMid); litG.addColorStop(1.0, 'rgba(0,0,0,0)');
      ctx.fillStyle = litG;
      ctx.beginPath(); ctx.moveTo(-rx * 0.35, -ry * 1.1); ctx.lineTo(rx * 1.1, -ry * 1.1);
      ctx.lineTo(rx * 1.1, -ry * 0.1); ctx.quadraticCurveTo(rx * 0.1, -ry * 0.24, -rx * 0.35, -ry * 1.1);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.56; ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 2; i <= 8; i++) {
        if (i === 2) ctx.moveTo(pts[i].x, pts[i].y + 1.5); else ctx.lineTo(pts[i].x, pts[i].y + 1.5);
      }
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawHeroShishuShayyaCradle(ctx, cx, cy) {
      // UPGRADED Hero-Scale Cozy Woven Kusha-Grass & Crimson-Gold Silk Resting Bed (ZERO Fried-Egg Look!)
      ctx.save(); ctx.translate(cx, cy);

      // Soft Ambient Floor Shadow
      ctx.fillStyle = 'rgba(12, 5, 4, 0.54)';
      ctx.beginPath(); ctx.ellipse(0, 14, 152, 26, 0, 0, Math.PI * 2); ctx.fill();

      // Low Carved Natural Timber / Bamboo Raised Bed Frame
      const woodG = ctx.createLinearGradient(-136, -6, 136, 16);
      woodG.addColorStop(0.0, '#3D2010'); woodG.addColorStop(0.5, '#7A4624'); woodG.addColorStop(1.0, '#32180A');
      ctx.fillStyle = woodG; ctx.strokeStyle = '#1E0D06'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(-134, -4, 268, 18, 6); ctx.fill(); ctx.stroke();

      // Thick Woven Golden Kusha-Grass Pallet Cushion
      const matG = ctx.createLinearGradient(-130, -24, 130, 0);
      matG.addColorStop(0.0, '#8A5E26'); matG.addColorStop(0.5, '#DBA856'); matG.addColorStop(1.0, '#784E1E');
      ctx.fillStyle = matG; ctx.strokeStyle = '#3D230B'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-130, -22, 260, 20, 8); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(72, 42, 14, 0.35)'; ctx.lineWidth = 1.3;
      for (let x = -112; x <= 112; x += 22) {
        ctx.beginPath(); ctx.moveTo(x, -20); ctx.lineTo(x + 8, -4); ctx.stroke();
      }

      // Lush Draped Crimson-Saffron Silk Quilt with Golden Zari Border Falling Gracefully Over Bed Edge!
      const quiltG = ctx.createLinearGradient(-118, -32, 118, 14);
      quiltG.addColorStop(0.0, '#8C1622'); quiltG.addColorStop(0.42, '#D93B24');
      quiltG.addColorStop(0.76, '#F29A2E'); quiltG.addColorStop(1.0, '#78141E');
      ctx.fillStyle = quiltG; ctx.strokeStyle = '#470D0C'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-114, -22);
      ctx.bezierCurveTo(-90, -34, 88, -34, 114, -22);
      ctx.lineTo(122, 6);
      ctx.quadraticCurveTo(60, 14, 0, 8);
      ctx.quadraticCurveTo(-60, 14, -120, 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Golden Zari Embroidered Hem Along Quilt Trim
      ctx.strokeStyle = '#FFE488'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-116, 1); ctx.quadraticCurveTo(-60, 9, 0, 3); ctx.quadraticCurveTo(60, 9, 118, 1); ctx.stroke();

      // Plush Sculpted Cylindrical Saffron-Gold Bolster Pillow + Corner Tassels!
      const pilG = ctx.createLinearGradient(-102, -52, -52, -16);
      pilG.addColorStop(0.0, '#FFE07A'); pilG.addColorStop(0.48, '#E65C22'); pilG.addColorStop(1.0, '#781814');
      ctx.fillStyle = pilG; ctx.strokeStyle = '#3D0C0A'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-108, -48, 66, 30, 14); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#FFE488'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(-92, -46); ctx.lineTo(-92, -20); ctx.moveTo(-58, -46); ctx.lineTo(-58, -20); ctx.stroke();

      // Fresh Yellow & Orange Marigold Blossoms Resting Around Cradle Edge
      for (const [fx, fy, c] of [[104, 16, '#FFB824'], [128, 10, '#FF7A14'], [-124, 16, '#FFD64D'], [62, 20, '#FFF4C8'], [-44, 22, '#FFB824']]) {
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(fx, fy, 4.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawHeroFruitBasketAndKalash(ctx, cx, cy, pal) {
      ctx.save(); ctx.translate(cx, cy);

      ctx.fillStyle = 'rgba(12, 5, 4, 0.52)';
      ctx.beginPath(); ctx.ellipse(-20, 8, 68, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(72, 8, 36, 10, 0, 0, Math.PI * 2); ctx.fill();

      // Fresh Green Banana & Mango Leaves Lining Rim of Woven Basket!
      ctx.fillStyle = pal.foliageMid; ctx.strokeStyle = '#0D2618'; ctx.lineWidth = 1.3;
      for (const ang of [-0.9, -0.45, 0.45, 0.9]) {
        ctx.save(); ctx.translate(-20, -40); ctx.rotate(ang);
        ctx.beginPath(); ctx.ellipse(0, -18, 12, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Generous Woven Bamboo Fruit Basket
      const bskG = ctx.createLinearGradient(-72, -42, 32, 8);
      bskG.addColorStop(0.0, '#5E3818'); bskG.addColorStop(0.45, '#C48E48'); bskG.addColorStop(1.0, '#4F2C12');
      ctx.fillStyle = bskG; ctx.strokeStyle = '#2B1608'; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-72, -40); ctx.bezierCurveTo(-66, -4, -46, 8, -20, 8);
      ctx.bezierCurveTo(8, 8, 28, -4, 34, -40); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(54, 26, 8, 0.48)'; ctx.lineWidth = 1.4;
      for (let bx = -58; bx <= 20; bx += 16) {
        ctx.beginPath(); ctx.moveTo(bx, -38); ctx.lineTo(bx + 5, 4); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-64, -20); ctx.quadraticCurveTo(-19, -12, 26, -20); ctx.stroke();

      // Ripe Golden Mangoes & Red Pomegranates Heaped in Basket!
      const fruits = [
        [-48, -46, 15, pal.fruitCol], [-20, -54, 16, '#FFA424'], [8, -46, 15, pal.fruitCol],
        [-34, -40, 14, '#FFD63B'], [-4, -40, 14, '#FF681E']
      ];
      for (const F of fruits) {
        ctx.fillStyle = F[3]; ctx.strokeStyle = '#4A1808'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(F[0], F[1], F[2], 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255, 250, 210, 0.52)';
        ctx.beginPath(); ctx.arc(F[0] - 4, F[1] - 4, 3.8, 0, Math.PI * 2); ctx.fill();
      }

      // Sculpted Terracotta Water Pot (Matka) on Braided Grass Ring!
      const potG = ctx.createLinearGradient(44, -68, 100, 8);
      potG.addColorStop(0.0, '#6B2412'); potG.addColorStop(0.42, '#CF5F30'); potG.addColorStop(1.0, '#4A160B');
      ctx.fillStyle = potG; ctx.strokeStyle = '#2B0C06'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(56, -64); ctx.bezierCurveTo(36, -50, 36, -10, 56, 4);
      ctx.lineTo(88, 4); ctx.bezierCurveTo(108, -10, 108, -50, 88, -64);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(72, -64, 18, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Decorative White/Gold Clay Pot Neck Collar
      ctx.strokeStyle = '#FFE4A8'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(54, -48); ctx.quadraticCurveTo(72, -42, 90, -48); ctx.stroke();
      ctx.restore();
    }

    _drawStoneRingedDhuniHearth(ctx, cx, cy) {
      // Natural Mountain River-Stone Ringed Sacred Fire Pit (Cozy & Grounded!)
      ctx.save(); ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(10, 4, 4, 0.56)';
      ctx.beginPath(); ctx.ellipse(0, 8, 72, 16, 0, 0, Math.PI * 2); ctx.fill();

      // Recessed Ash & Glowing Coal Bed
      ctx.fillStyle = '#240A05';
      ctx.beginPath(); ctx.ellipse(0, -4, 54, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#542410'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-30, -2); ctx.lineTo(28, -12); ctx.moveTo(30, -2); ctx.lineTo(-28, -12); ctx.stroke();
      ctx.fillStyle = '#FF6218'; ctx.beginPath(); ctx.ellipse(0, -5, 34, 7.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE27A'; ctx.beginPath(); ctx.ellipse(0, -6, 20, 4.5, 0, 0, Math.PI * 2); ctx.fill();

      // Ring of Smooth Firelit Mountain River Stones Surrounding the Hearth!
      const stones = [[-52, 0, 18, 11], [-28, 7, 20, 12], [0, 9, 22, 12], [28, 7, 20, 12], [52, 0, 18, 11]];
      for (const S of stones) {
        const sg = ctx.createRadialGradient(S[0], S[1] - 6, 2, S[0], S[1], S[2]);
        sg.addColorStop(0.0, '#9E6B4B'); sg.addColorStop(0.6, '#4D3024'); sg.addColorStop(1.0, '#1C100E');
        ctx.fillStyle = sg; ctx.strokeStyle = '#120808'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(S[0], S[1], S[2], S[3], 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _bakeLayer5SanctuaryOrLaunchLedge(ctx, pal) {
      if (!pal.isExterior) {
        // ====================================================================
        // MODE 1: TEXTURED BEDROCK SANCTUARY FLOOR & HERO PROPS (groundY = 938)
        // ====================================================================
        const flG = ctx.createLinearGradient(0, 845, 0, H + OY);
        flG.addColorStop(0.00, pal.floorLit);
        flG.addColorStop(0.24, pal.floorMid);
        flG.addColorStop(0.68, pal.floorDark);
        flG.addColorStop(1.00, pal.floorDeep);
        ctx.fillStyle = flG;

        ctx.beginPath();
        ctx.moveTo(-OX, 872);
        ctx.bezierCurveTo(260, 846, 680, 856, 975, 852);
        ctx.bezierCurveTo(1320, 850, 1680, 844, W + OX, 874);
        ctx.lineTo(W + OX, H + OY); ctx.lineTo(-OX, H + OY);
        ctx.closePath(); ctx.fill();

        // Warm Sunlit Morning Floor Spill Pooling Organically From Cave Mouth!
        this._drawEllipticalGlow(ctx, 975, 934, 560, 124, [
          [0.00, `rgba(${pal.floorSunRgba}, 0.36)`],
          [0.52, `rgba(${pal.floorSunRgba}, 0.14)`],
          [1.00, `rgba(${pal.floorSunRgba}, 0)`]
        ]);

        // Sculpted Natural Granite Bedrock Slabs & Subtle Worn Flagstone Seam Shading
        ctx.fillStyle = pal.floorDeep; ctx.globalAlpha = 0.24;
        for (const S of [[340, 918, 210, 22], [960, 978, 310, 28], [1480, 922, 230, 24], [640, 1038, 340, 32]]) {
          ctx.beginPath(); ctx.ellipse(S[0], S[1], S[2], S[3], 0.04, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = pal.floorDeep; ctx.globalAlpha = 0.38; ctx.lineWidth = 2.2;
        for (const C of [[280, 902, 540, 918], [720, 966, 1140, 956], [1280, 914, 1595, 928], [490, 1024, 860, 1012]]) {
          ctx.beginPath(); ctx.moveTo(C[0], C[1]); ctx.quadraticCurveTo((C[0] + C[2]) * 0.5, C[1] + 10, C[2], C[3]); ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Flanking Sculpted Inner Cave Floor Boulders
        this._drawSculptedCaveRock(ctx, 195,  908, 128, 52, 13, pal);
        this._drawSculptedCaveRock(ctx, 1735, 906, 134, 54, 29, pal);

        // Hero-Scale Grounded Sanctuary Props (Cleanly Leaving Center 780..1180 Wide Open!)
        if (this.showCaveSanctuaryProps) {
          this._drawHeroShishuShayyaCradle(ctx, 560, 932);
          this._drawHeroFruitBasketAndKalash(ctx, 1445, 932, pal);
          this._drawStoneRingedDhuniHearth(ctx, 325, 934);
        }
      } else {
        // ====================================================================
        // MODE 2: RUGGED FRACTURED GRANITE CLIFF LAUNCH LEDGE (groundY = 934)
        // ====================================================================
        const traceLedge = () => {
          ctx.beginPath();
          ctx.moveTo(-OX, H + OY);
          ctx.lineTo(-OX, 872);
          ctx.bezierCurveTo(140, 864, 480, 878, 860, 882);
          ctx.bezierCurveTo(1180, 886, 1440, 876, 1615, 898);
          ctx.bezierCurveTo(1715, 914, 1790, 956, 1865, 1030);
          ctx.lineTo(1940, H + OY);
          ctx.closePath();
        };

        const baseG = ctx.createLinearGradient(0, 865, 0, H + OY);
        baseG.addColorStop(0.00, pal.floorLit);
        baseG.addColorStop(0.18, pal.floorMid);
        baseG.addColorStop(0.62, pal.floorDark);
        baseG.addColorStop(1.00, pal.floorDeep);
        ctx.fillStyle = baseG;
        traceLedge(); ctx.fill();

        ctx.save(); traceLedge(); ctx.clip();
        const drawLedgeStrata = (yTop, yBot, topC, botC, rimA, seed) => {
          const g = ctx.createLinearGradient(0, yTop, 0, yBot);
          g.addColorStop(0, topC); g.addColorStop(0.45, pal.floorMid); g.addColorStop(1, botC);
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(-OX, yBot);
          for (let x = -OX; x <= W + OX; x += 82) {
            const j = Math.sin(x * 0.004 + seed) * 11 + (MathUtils.hash(seed + x * 0.08) - 0.5) * 9;
            ctx.lineTo(x, yTop + j);
          }
          ctx.lineTo(W + OX, yBot); ctx.closePath(); ctx.fill();

          ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = rimA; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let x = -OX; x <= W + OX; x += 82) {
            const j = Math.sin(x * 0.004 + seed) * 11 + (MathUtils.hash(seed + x * 0.08) - 0.5) * 9;
            if (x === -OX) ctx.moveTo(x, yTop + j); else ctx.lineTo(x, yTop + j);
          }
          ctx.stroke(); ctx.globalAlpha = 1;
        };
        drawLedgeStrata(896, 1028, pal.floorLit, pal.floorDark, 0.46, 2.2);
        drawLedgeStrata(984, 1210, pal.floorMid, pal.floorDeep, 0.24, 6.5);

        // Warm Sunrise Spotlight Grazing Launch Rock Surface
        this._drawEllipticalGlow(ctx, 1020, 934, 540, 66, [
          [0.00, `rgba(${pal.floorSunRgba}, 0.26)`],
          [0.65, `rgba(${pal.floorSunRgba}, 0.08)`],
          [1.00, `rgba(${pal.floorSunRgba}, 0)`]
        ]);

        // Irregular Natural Moss Strips Hugging Rock Crevices (ZERO Blurry Green Puddle Circles!)
        if (this.showWallRelicsAndMoss) {
          ctx.fillStyle = pal.mossDark; ctx.globalAlpha = 0.56;
          for (const M of [[250, 906, 118, 12], [535, 898, 92, 10], [1390, 902, 104, 11]]) {
            ctx.beginPath();
            ctx.moveTo(M[0] - M[2], M[1]);
            ctx.bezierCurveTo(M[0] - M[2] * 0.4, M[1] - M[3], M[0] + M[2] * 0.3, M[1] - M[3] * 0.7, M[0] + M[2], M[1] + 2);
            ctx.quadraticCurveTo(M[0], M[1] + M[3] * 1.1, M[0] - M[2], M[1]);
            ctx.closePath(); ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
        ctx.restore();

        ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.72; ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(480, 879); ctx.bezierCurveTo(960, 885, 1380, 876, 1615, 898);
        ctx.bezierCurveTo(1715, 914, 1785, 954, 1850, 1018);
        ctx.stroke(); ctx.globalAlpha = 1;

        this._drawSculptedCaveRock(ctx, 185, 894, 134, 56, 19, pal);
        this._drawSculptedCaveRock(ctx, 368, 892, 84,  36, 37, pal);
        this._drawSculptedCaveRock(ctx, 1525, 904, 96,  38, 53, pal);
      }
    }

    _drawLayer5LiveSanctuaryOrGrass(ctx, pal, t) {
      if (!pal.isExterior) {
        if (!this.showCaveSanctuaryProps) return;
        const pulse = 1 + Math.sin(t * 11) * 0.06;
        ctx.save(); ctx.globalCompositeOperation = 'screen';
        this._drawEllipticalGlow(ctx, 325, 932, 265 * pulse, 68 * pulse, [
          [0.00, `rgba(255, 188, 74, ${0.46 * this.fxIntensity})`],
          [0.55, `rgba(255, 114, 24, ${0.20 * this.fxIntensity})`],
          [1.00, 'rgba(255, 80, 0, 0)']
        ]);
        ctx.restore();

        this._drawFlickeringSacredFlame(ctx, 310, 926, 0.88, t + 0.5);
        this._drawFlickeringSacredFlame(ctx, 340, 926, 0.84, t + 1.9);
        this._drawFlickeringSacredFlame(ctx, 325, 926, 1.34, t);

        ctx.save();
        for (let s = 0; s < 4; s++) {
          const life = (t * 0.30 + s * 0.25) % 1.0;
          const sx = 325 + Math.sin(life * 5 + s * 2) * (12 + life * 22) + this.windStrength * life * 22;
          const sy = 888 - life * 175;
          const r = 14 + life * 34;
          const a = Math.sin(life * Math.PI) * 0.16 * this.fxIntensity;
          this._drawEllipticalGlow(ctx, sx, sy, r, r * 0.72, [
            [0.0, `rgba(255, 236, 206, ${a})`],
            [1.0, 'rgba(255, 224, 188, 0)']
          ]);
        }
        ctx.restore();
      } else {
        // Lush Natural Variable-Density Mountain Cliff Grass & Wildflowers Along Crevices!
        const wind = Math.max(0.35, this.windStrength);
        const tufts = [
          { x: 252, y: 916, c: 12, sc: 1.12 }, { x: 472, y: 902, c: 10, sc: 0.94 },
          { x: 1385, y: 904, c: 11, sc: 0.98 }, { x: 1590, y: 922, c: 10, sc: 1.02 },
          { x: 350, y: 996, c: 9, sc: 0.95 },   { x: 1470, y: 992, c: 9, sc: 0.95 }
        ];
        for (let ti = 0; ti < tufts.length; ti++) {
          const T = tufts[ti];
          for (let b = 0; b < T.c; b++) {
            const seed = ti * 29 + b * 7;
            const bx = T.x + (b - T.c * 0.5) * 9.5 * T.sc;
            const bh = (24 + MathUtils.hash(seed) * 38) * T.sc;
            const lean = (8 + wind * 18) + Math.sin(t * (2.8 + wind * 0.9) + seed * 0.4) * (5 + wind * 8);
            const tx = bx + lean, ty = T.y - bh * 0.92;
            ctx.fillStyle = b % 3 === 0 ? pal.grassLit : (b % 2 === 0 ? pal.grassMid : pal.grassDark);
            ctx.beginPath();
            ctx.moveTo(bx - 2.6, T.y);
            ctx.quadraticCurveTo(bx + lean * 0.4, T.y - bh * 0.55, tx, ty);
            ctx.quadraticCurveTo(bx + lean * 0.4 + 4.2, T.y - bh * 0.52, bx + 2.8, T.y);
            ctx.closePath(); ctx.fill();

            if (b % 4 === 1) {
              ctx.fillStyle = (ti + b) % 2 === 0 ? pal.flowerCol1 : pal.flowerCol2;
              ctx.beginPath(); ctx.arc(tx, ty, 3.6, 0, Math.PI * 2); ctx.fill();
            }
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 6: MORNING MOUNTAIN MIST DRIFTING BEHIND STAGE CHARACTERS
    // ------------------------------------------------------------------------
    _drawLayer6MorningMistAndIncense(ctx, pal, t) {
      if (!this.showMorningMistAndWind) return;
      const wind = Math.max(0.35, this.windStrength);
      ctx.save();
      const mistY = pal.isExterior ? 856 : 836;
      for (let i = 0; i < 6; i++) {
        const mx = ((i * 440 + t * (16 + i * 3) * wind) % (BW + 420)) - OX - 210;
        const my = mistY + Math.sin(t * 0.9 + i * 1.4) * 12;
        this._drawEllipticalGlow(ctx, mx, my, 380, 68, [
          [0.00, `rgba(${pal.mistRgba}, ${0.24 * this.fxIntensity})`],
          [0.52, `rgba(${pal.mistRgba}, ${0.09 * this.fxIntensity})`],
          [1.00, `rgba(${pal.mistRgba}, 0)`]
        ]);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // LAYER 7 (BAKED + LIVE — 1.25x): WARM-FIRELIT FOREGROUND CAVERN EDGES (MODE 1)
    //                                 OR GROUNDED WILD-FRUIT TREE & CRAGS (MODE 2)
    // ------------------------------------------------------------------------
    _bakeLayer7ForegroundFrame(ctx, pal) {
      if (!pal.isExterior) {
        // FIXED Mode 1: Sleek Warm-Lit Sculpted Granite Framing ONLY Extreme Outer Edges (ZERO Dead Pitch-Black Wall!)
        ctx.save();
        const traceForeOpening = () => {
          ctx.moveTo(76, 1280);
          ctx.lineTo(66, 860); ctx.lineTo(94, 520); ctx.lineTo(132, 230);
          ctx.lineTo(255, 85); ctx.lineTo(540, 26); ctx.lineTo(960, 14);
          ctx.lineTo(1380, 26); ctx.lineTo(1665, 85); ctx.lineTo(1788, 230);
          ctx.lineTo(1826, 520); ctx.lineTo(1854, 860); ctx.lineTo(1844, 1280);
          ctx.closePath();
        };

        const fgG = ctx.createRadialGradient(W * 0.5, 540, 620, W * 0.5, 540, 1280);
        fgG.addColorStop(0.0, pal.caveInnerMid);
        fgG.addColorStop(0.65, pal.caveInnerDark);
        fgG.addColorStop(1.0, pal.caveDeep);
        ctx.fillStyle = fgG;
        ctx.beginPath();
        ctx.rect(-OX, -OY, BW, BH);
        traceForeOpening();
        ctx.fill('evenodd');

        // Warm Firelight Rim Catching Rugged Inner Rock Border
        ctx.strokeStyle = pal.caveOuterMid; ctx.globalAlpha = 0.62; ctx.lineWidth = 4.6;
        ctx.beginPath(); traceForeOpening(); ctx.stroke();
        ctx.restore();
      } else {
        // Mode 2: Dramatic Rim-Lit Foreground Cliff Corner Crags
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.fillStyle = pal.floorDeep;
          ctx.beginPath();
          if (side < 0) {
            ctx.moveTo(-OX, 1280); ctx.lineTo(-OX, 780);
            ctx.lineTo(-140, 825); ctx.lineTo(-65, 882); ctx.lineTo(-8, 946);
            ctx.lineTo(66, 974); ctx.lineTo(134, 1024); ctx.lineTo(212, 1054); ctx.lineTo(280, 1280);
          } else {
            ctx.moveTo(W + OX, 1280); ctx.lineTo(W + OX, 845);
            ctx.lineTo(W + 130, 885); ctx.lineTo(W + 52, 926); ctx.lineTo(W - 8, 976);
            ctx.lineTo(W - 76, 1008); ctx.lineTo(W - 148, 1048); ctx.lineTo(W - 220, 1280);
          }
          ctx.closePath(); ctx.fill();

          ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.54; ctx.lineWidth = 3.2;
          ctx.beginPath();
          if (side < 0) {
            ctx.moveTo(-140, 825); ctx.lineTo(-65, 882); ctx.lineTo(-8, 946);
            ctx.lineTo(66, 974); ctx.lineTo(134, 1024); ctx.lineTo(212, 1054);
          } else {
            ctx.moveTo(W + 130, 885); ctx.lineTo(W + 52, 926); ctx.lineTo(W - 8, 976);
            ctx.lineTo(W - 76, 1008); ctx.lineTo(W - 148, 1048);
          }
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    _drawGroundedCliffFruitTree(ctx, pal, t) {
      // FIXED Mode 2: Stout Gnarled Dark Wild-Fruit Tree Emerging Naturally From Left Cliff Edge (ZERO Floating Sky Stick!)
      const wind = Math.max(0.35, this.windStrength);
      const sway = Math.sin(t * 1.85) * (0.025 + wind * 0.022);

      ctx.save();
      // Stout Gnarled Trunk Grounded Into Extreme Left Foreground Cliff Wall!
      const trG = ctx.createLinearGradient(-120, 620, 85, 220);
      trG.addColorStop(0.0, '#120A0A'); trG.addColorStop(0.75, '#261714'); trG.addColorStop(1.0, '#3D241C');
      ctx.fillStyle = trG;
      ctx.beginPath();
      ctx.moveTo(-160, 860); ctx.bezierCurveTo(-115, 580, -85, 320, -25, 115);
      ctx.lineTo(22, 138); ctx.bezierCurveTo(-24, 340, -32, 600, -48, 860);
      ctx.closePath(); ctx.fill();

      // Sunlit Rim Along Eastern Side of Trunk
      ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.45; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(20, 140); ctx.bezierCurveTo(-24, 340, -32, 600, -48, 840); ctx.stroke();
      ctx.globalAlpha = 1;

      // Sweeping Organic Upper Canopy Boughs Swaying Gracefully Over Upper-Left Frame!
      ctx.translate(-8, 128);
      ctx.rotate(sway);

      ctx.strokeStyle = '#1E110E'; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-10, 0); ctx.bezierCurveTo(85, -35, 210, -28, 348, 22); ctx.stroke();
      ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.moveTo(95, -26); ctx.quadraticCurveTo(185, 42, 242, 92); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(195, -24); ctx.quadraticCurveTo(285, -62, 378, -46); ctx.stroke();

      // Rich Layered Painterly Leafy Canopy Clusters & Dawn-Rim-Lit Ripe Red Mountain Fruits!
      const clusters = [
        [45, -28, 68, 38], [138, -32, 76, 44], [242, -30, 74, 42],
        [338, -40, 62, 34], [218, 52, 66, 36], [336, 18, 60, 34]
      ];
      clusters.forEach((C, idx) => {
        const [lx, ly, rx, ry] = C;
        ctx.fillStyle = idx % 2 === 0 ? pal.foliageDark : pal.foliageMid;
        for (let k = -2; k <= 2; k++) {
          ctx.save(); ctx.translate(lx + k * 14, ly + Math.abs(k) * 5);
          ctx.rotate(k * 0.34 + Math.sin(t * 2.4 + idx) * 0.05);
          ctx.beginPath(); ctx.ellipse(12, 0, rx * 0.42, ry * 0.38, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
        // Subtle Sunrise Golden Leaf Rim Highlights
        ctx.fillStyle = pal.foliageLit; ctx.globalAlpha = 0.42;
        ctx.beginPath(); ctx.ellipse(lx + 16, ly + 4, rx * 0.28, ry * 0.22, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        // Glowing Ripe Red Wild Mountain Fruits Hanging Beneath Canopy!
        if (idx % 2 === 1) {
          ctx.save(); ctx.translate(lx + 10, ly + 36);
          ctx.strokeStyle = '#2B160C'; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 0); ctx.stroke();
          const fg = ctx.createRadialGradient(-3, 5, 2, 0, 9, 13);
          fg.addColorStop(0.0, pal.fruitLit); fg.addColorStop(0.55, pal.fruitCol); fg.addColorStop(1.0, '#780D0B');
          ctx.fillStyle = fg; ctx.strokeStyle = '#3B0806'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.ellipse(0, 9, 11.5, 13.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      });
      ctx.restore();
    }

    _drawLayer7LiveVinesAndTree(ctx, pal, t) {
      if (!pal.isExterior) {
        if (this.showCaveVinesAndBoughs) {
          this._drawHangingCaveVine(ctx, 215, 108, 175, pal, t, 1.5);
          this._drawHangingCaveVine(ctx, 355, 48,  132, pal, t, 3.1);
          this._drawHangingCaveVine(ctx, 1565, 50, 138, pal, t, 4.8);
          this._drawHangingCaveVine(ctx, 1705, 114, 182, pal, t, 6.2);
        }
      } else {
        if (this.showCaveVinesAndBoughs) {
          this._drawGroundedCliffFruitTree(ctx, pal, t);
        }
        const wind = Math.max(0.35, this.windStrength);
        for (const cl of [{ x: 32, y: 1094, dir: 1 }, { x: 142, y: 1102, dir: 1 }, { x: W - 36, y: 1096, dir: -1 }]) {
          for (let b = 0; b < 8; b++) {
            const sw = Math.sin(t * (2.8 + wind * 0.7) + b * 0.7 + cl.x * 0.02) * (10 + wind * 14);
            const bx = cl.x + (b - 3.5) * 16, bh = 86 + (b % 3) * 34;
            const bend = sw + wind * 16 + cl.dir * (20 + b * 3);
            const tx = bx + bend, ty = cl.y - bh * 0.9;
            ctx.fillStyle = b % 2 === 0 ? pal.foliageDark : pal.foliageMid;
            ctx.beginPath();
            ctx.moveTo(bx - 5, cl.y); ctx.quadraticCurveTo(bx + bend * 0.45, cl.y - bh * 0.55, tx, ty);
            ctx.quadraticCurveTo(bx + bend * 0.45 + 8, cl.y - bh * 0.50, bx + 6, cl.y);
            ctx.closePath(); ctx.fill();
            if (b % 3 === 0) {
              ctx.strokeStyle = pal.caveRim; ctx.globalAlpha = 0.38; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(bx + 2, cl.y); ctx.quadraticCurveTo(bx + bend * 0.45 + 3, cl.y - bh * 0.54, tx, ty); ctx.stroke();
              ctx.globalAlpha = 1;
            }
          }
        }
      }
    }

    // ------------------------------------------------------------------------
    // LAYER 8 (drawFront): DAWN SUN-BLOOM, SOARING BIRDS, MOTES & VIGNETTE!
    // ------------------------------------------------------------------------
    _drawLayer8FrontGlowMotesAndVignette(ctx, pal, t) {
      const fx = this.fxIntensity;
      const wind = Math.max(0.35, this.windStrength);

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      this._drawEllipticalGlow(ctx, pal.celestialX, pal.celestialY + 130, 1180, 690, [
        [0.00, `rgba(${pal.glowRgba}, ${0.14 * fx})`],
        [0.52, `rgba(${pal.glowRgba}, ${0.05 * fx})`],
        [1.00, `rgba(${pal.glowRgba}, 0)`]
      ]);
      ctx.restore();

      if (this.showMotesAndBirds) {
        ctx.save();
        ctx.strokeStyle = pal.birdCol; ctx.lineCap = 'round';
        const birdCount = pal.isExterior ? 6 : 3;
        for (let i = 0; i < birdCount; i++) {
          const bx = pal.isExterior
            ? (((i * 380 + t * (38 + (i % 3) * 14)) % (W + 320)) - 160)
            : (650 + ((i * 220 + t * (28 + i * 8)) % 680));
          const by = pal.isExterior
            ? (165 + (i % 4) * 52 + Math.sin(t * 2.0 + i * 1.4) * 12)
            : (295 + i * 48 + Math.sin(t * 1.8 + i) * 9);
          const flap = Math.sin(t * (4.8 + (i % 3) * 0.7) + i * 2.0) * 6;
          const sc = pal.isExterior ? (0.72 + (i % 3) * 0.22) : 0.62;
          ctx.lineWidth = 2.2 * sc;
          ctx.beginPath();
          ctx.moveTo(bx - 15 * sc, by - flap * sc);
          ctx.quadraticCurveTo(bx - 6 * sc, by - 5 * sc, bx, by);
          ctx.quadraticCurveTo(bx + 6 * sc, by - 5 * sc, bx + 15 * sc, by - flap * sc);
          ctx.stroke();
        }
        ctx.restore();

        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const moteCount = pal.isExterior ? 36 : 34;
        for (let i = 0; i < moteCount; i++) {
          const s = i + 23;
          const life = (t * (0.16 + MathUtils.hash(s * 3) * 0.22) + MathUtils.hash(s * 7)) % 1.0;
          const sx = MathUtils.hash(s * 13) * W + Math.sin(t * 1.6 + i * 1.3) * (32 * wind);
          const sy = pal.isExterior ? (H + 30 - life * (H + 80)) : (220 + MathUtils.hash(s * 11) * 780 - life * 120);
          const a = Math.sin(life * Math.PI) * (pal.isExterior ? 0.78 : 0.64) * fx;
          const r = 1.4 + MathUtils.hash(s * 17) * 2.6;
          ctx.fillStyle = `rgba(${pal.sparkRgba}, ${a})`;
          ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.44, W * 0.5, H * 0.5, W * 0.72);
      vig.addColorStop(0, `rgba(${pal.vignetteRgba}, 0)`);
      vig.addColorStop(1, `rgba(${pal.vignetteRgba}, ${pal.isExterior ? 0.44 : 0.54})`);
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
  global.SetGufa = SetGufa;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Sets = global.MythicStudio.Sets || {};
  global.MythicStudio.Sets.Gufa = SetGufa;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = SetGufa;
  }
})(typeof window !== 'undefined' ? window : globalThis);