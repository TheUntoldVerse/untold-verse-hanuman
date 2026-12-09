/**
 * ============================================================================
 * FILE 7D: char_rahu_surya.js — COSMIC ASURA RAHU & UDAY-SURYA DEV (STUDIO RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 7 Exact Script Fidelity:
 *   - "तभी उसकी दृष्टि आकाश में उदित होते हुए लाल सूर्यदेव पर पड़ी। उस अबोध
 *      बालक को लगा कि आकाश में कोई अत्यंत सुंदर, पका हुआ लाल फल लटका हुआ है।"
 *   - "आखिर आकाश में उस बालक का सामना राहु से कैसे हुआ?"
 *
 * Exports 3 Full-Detail Studio Classes (ZERO Cartoon Shortcuts!):
 *   1. CharRahu      (🌑 Sculpted Puranic Asura Svarbhanu: Chiseled Obsidian
 *                     Face, Furrowed Wrath Brow, Curved Asura Crown Horns,
 *                     Broken Iron-Gold Mukut with Faceted Blood Gems, Spiked
 *                     Kundals, Articulated Fanged Tusk Jaw + 8-Viseme Sync,
 *                     Tarnished Severed Neck Collar & Swirling Eclipse Nebula!)
 *   2. CharSurya     (☀️ Blazing Dawn Crimson Sun: 36-Point Harmonic Solar
 *                     Plasma Corona, Rotating Volumetric God-Rays, Convective
 *                     Ripe-Fruit Crimson Sheen & Toggleable Lord Surya Dev
 *                     Celestial Manifestation with 7-Ray Solar Mukut & Lotuses!)
 *   3. CharRahuSurya (🌑☀️ Live Dynamic Eclipse Confrontation with Real-Time
 *                     Curved Eclipse Shadow Bite & Diamond-Ring Corona Flare!)
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & SHARED JEWEL HELPERS
  // --------------------------------------------------------------------------
  const MathUtils = {
    clamp(v, min, max) { return v < min ? min : v > max ? max : v; },
    lerp(a, b, t) { return a + (b - a) * t; },
    smoothstep(e0, e1, x) {
      const t = MathUtils.clamp((x - e0) / (e1 - e0 || 1), 0, 1);
      return t * t * (3 - 2 * t);
    },
    hash(n) {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0 },
    M:    { open: 0.04, width: 0.92 },
    A:    { open: 0.96, width: 1.12 },
    E:    { open: 0.52, width: 1.18 },
    I:    { open: 0.34, width: 1.14 },
    O:    { open: 0.78, width: 0.72 },
    U:    { open: 0.48, width: 0.62 },
    F:    { open: 0.22, width: 1.04 }
  };

  function drawFacetedJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC, strokeC = '#1C091F') {
    const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
    g.addColorStop(0, lightC); g.addColorStop(0.5, mainC); g.addColorStop(1, darkC);
    ctx.fillStyle = g; ctx.strokeStyle = strokeC; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.9, rx * 0.24), 0, Math.PI * 2); ctx.fill();
  }

  // ==========================================================================
  // 2. CLASS 1: COSMIC ASURA RAHU (SVARBHANU — SEVERED IMMORTAL DEMON KING!)
  // ==========================================================================
  const RAHU_EXPRS = {
    eclipse_wrath:  { browDip: 0.85, eyeOpen: 0.96, jawBase: 0.36, eyeFlare: 1.0 },
    devour_roar:    { browDip: 1.0,  eyeOpen: 1.05, jawBase: 0.95, eyeFlare: 1.2 },
    sinister_smirk: { browDip: 0.52, eyeOpen: 0.72, jawBase: 0.10, eyeFlare: 0.65 },
    shocked_recoil: { browDip: -0.25,eyeOpen: 1.15, jawBase: 0.62, eyeFlare: 0.85 }
  };

  class CharRahu {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.action = options.action || 'eclipse_lunge';
      this.expression = options.expression || 'eclipse_wrath';
      this.viseme = options.viseme || 'rest';
      this.lightingMode = options.lightingMode || 'surya_crimson';

      this.showNebula = options.showNebula !== undefined ? options.showNebula : true;
      this.showCrown = options.showCrown !== undefined ? options.showCrown : true;
      this.eyeLookX = options.eyeLookX || 0.25;
      this.eyeLookY = options.eyeLookY || 0;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.75;
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 1.0;

      this.time = 0;
      this._curExpr = { ...RAHU_EXPRS[this.expression] };
      this._curVis = { ...VISEMES[this.viseme] };
    }

    static get STUDIO_META() {
      return {
        label: '🌑 Asura Rahu',
        standingHeight: 520,
        faceLocalY: -315,
        seatedFaceLocalY: -315,
        actions: ['eclipse_lunge', 'roar_devour', 'menacing_hover', 'recoil_shock'],
        expressions: ['eclipse_wrath', 'devour_roar', 'sinister_smirk', 'shocked_recoil'],
        lightings: ['surya_crimson', 'storm_tempest', 'eclipse_void'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showNebula', label: 'Show Cosmic Eclipse Nebula & Vortex' },
          { key: 'showCrown', label: 'Show Shattered Asura-Mukut & Horns' }
        ]
      };
    }

    setAction(a, opts = {}) {
      this.action = a;
      if (!opts.keepExpression) {
        if (a === 'roar_devour') this.expression = 'devour_roar';
        else if (a === 'recoil_shock') this.expression = 'shocked_recoil';
        else if (a === 'menacing_hover') this.expression = 'sinister_smirk';
        else this.expression = 'eclipse_wrath';
      }
    }
    setExpression(e) { if (RAHU_EXPRS[e]) this.expression = e; }
    setViseme(v) { if (VISEMES[v]) this.viseme = v; }
    setLighting(l) { this.lightingMode = l; }

    update(dt = 1 / 60, absTime = null) {
      this.time = absTime !== null ? absTime : this.time + dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      const te = RAHU_EXPRS[this.expression] || RAHU_EXPRS.eclipse_wrath;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);
      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lsm = MathUtils.clamp(dt * 18, 0.05, 1.0);
      for (const k in this._curVis) this._curVis[k] = MathUtils.lerp(this._curVis[k], tv[k], lsm);
    }

    draw(ctx) {
      const t = this.time;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      let hoverY = Math.sin(t * 2.1) * 12;
      let lungeX = 0, headTilt = 0.06, chompWave = 0;

      if (this.action === 'eclipse_lunge') {
        const cyc = Math.sin(t * 2.6);
        lungeX = cyc * 24;
        headTilt = 0.12 + cyc * 0.05;
        chompWave = (Math.sin(t * 2.6 + 0.4) * 0.5 + 0.5) * 0.55;
      } else if (this.action === 'roar_devour') {
        hoverY += Math.sin(t * 22) * 2.2;
        headTilt = -0.14;
        chompWave = 0.85 + Math.sin(t * 14) * 0.12;
      } else if (this.action === 'recoil_shock') {
        lungeX = -22 + Math.sin(t * 16) * 2.5;
        headTilt = -0.22;
        chompWave = 0.35;
      } else {
        headTilt = 0.04 + Math.sin(t * 1.4) * 0.04;
      }

      const cx = lungeX;
      const cy = -295 + hoverY;
      const jawOpen = MathUtils.clamp(Math.max(this._curExpr.jawBase, chompWave, this._curVis.open), 0, 1.05);
      const isWarmRim = this.lightingMode === 'surya_crimson';
      const rimCol = isWarmRim ? '#FF6E38' : '#C966FF';

      // 1. COSMIC ECLIPSE NEBULA & BILLOWING DARK SHADOW CLOUDS (ZERO Flat Vertical Cutoff!)
      if (this.showNebula) {
        this._drawEclipseNebulaBack(ctx, cx, cy, t, rimCol);
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(headTilt);

      // 2. WILD WIND-WHIPPED COSMIC DARK ASURA HAIR & IMMORTAL SEVERED NECK VORTEX!
      this._drawAsuraCosmicHairAndNeckVortex(ctx, t, rimCol);

      // 3. CURVED OBSIDIAN-GOLD RAM/BULL ASURA HORNS & POINTED EARS + SPIKED BRONZE KUNDALS!
      if (this.showCrown) {
        this._drawCurvedAsuraHorns(ctx, rimCol);
      }
      this._drawAsuraEarsAndKundals(ctx, t);

      // 4. ARTICULATED ROARING LOWER JAW, DARK ECLIPSE MAW & CURVED IVORY ASURA TUSKS!
      this._drawArticulatedAsuraLowerJaw(ctx, jawOpen, t);

      // 5. SCULPTED CHISELED UPPER ASURA SKULL, CHEEKBONES, WRINKLED BROW & FLARED NOSE!
      this._drawSculptedUpperAsuraHead(ctx, jawOpen, rimCol, t);

      // 6. MIRRORED BLAZING CRIMSON-VIOLET PREDATOR EYES & FURROWED WRATH BROWS!
      this._drawBlazingAsuraEyes(ctx, t);

      // 7. SHATTERED ANCIENT IRON-GOLD ASURA-MUKUT WITH FACETED BLOOD-CRIMSON GEMS!
      if (this.showCrown) {
        this._drawShatteredAsuraMukut(ctx, rimCol);
      }

      ctx.restore();

      // 8. FOREGROUND ORBITING ECLIPSE RINGS & CRIMSON-VIOLET COSMIC EMBERS!
      if (this.showNebula) {
        this._drawForegroundEclipseEmbers(ctx, cx, cy, t, rimCol);
      }

      ctx.restore();
    }

    _drawEclipseNebulaBack(ctx, cx, cy, t, rimCol) {
      ctx.save();
      // Deep Void Eclipse Halo
      const voidG = ctx.createRadialGradient(cx, cy, 40, cx, cy, 295);
      voidG.addColorStop(0, 'rgba(38, 12, 62, 0.88)');
      voidG.addColorStop(0.50, 'rgba(98, 22, 118, 0.44)');
      voidG.addColorStop(0.80, 'rgba(42, 8, 56, 0.16)');
      voidG.addColorStop(1, 'rgba(10, 4, 20, 0)');
      ctx.fillStyle = voidG;
      ctx.beginPath(); ctx.arc(cx, cy, 295, 0, Math.PI * 2); ctx.fill();

      // Organic Billowing Shadow-Nebula Cloud Plumes Trailing Smoothly Backward (NO Straight Cuts!)
      const plumes = [
        { ox: -40, oy: -48, rx: 145, ry: 48, ph: 0.0, a: 0.72 },
        { ox: -85, oy: 12,  rx: 175, ry: 58, ph: 1.3, a: 0.68 },
        { ox: -55, oy: 78,  rx: 148, ry: 50, ph: 2.5, a: 0.75 },
        { ox: -135,oy: -15, rx: 140, ry: 42, ph: 3.4, a: 0.50 },
        { ox: 0,   oy: 125, rx: 95,  ry: 55, ph: 4.1, a: 0.65 }
      ];
      for (const P of plumes) {
        const dx = Math.sin(t * 1.8 + P.ph) * 16;
        const dy = Math.cos(t * 2.2 + P.ph) * 12;
        const px = cx + P.ox + dx, py = cy + P.oy + dy;
        const pg = ctx.createRadialGradient(px, py, 10, px, py, P.rx);
        pg.addColorStop(0, `rgba(24, 9, 42, ${P.a})`);
        pg.addColorStop(0.55, `rgba(74, 18, 96, ${P.a * 0.58})`);
        pg.addColorStop(1, 'rgba(16, 4, 28, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.ellipse(px, py, P.rx, P.ry, Math.sin(t + P.ph) * 0.14, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbiting Tilted Cursed Eclipse Ring behind Head
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.22 + Math.sin(t * 0.8) * 0.06);
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.42; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 185, 58, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawAsuraCosmicHairAndNeckVortex(ctx, t, rimCol) {
      ctx.save();

      // 1. Severed Immortal Neck & Tarnished Ancient Asura Collar Dissolving into Swirling Shadow Mist!
      const neckG = ctx.createLinearGradient(0, 56, 0, 185);
      neckG.addColorStop(0, '#1B122A');
      neckG.addColorStop(0.45, '#3E155C');
      neckG.addColorStop(0.82, 'rgba(72, 16, 98, 0.35)');
      neckG.addColorStop(1, 'rgba(18, 5, 32, 0)');
      ctx.fillStyle = neckG;
      ctx.beginPath();
      ctx.moveTo(-48, 52);
      ctx.bezierCurveTo(-56, 105, -26 + Math.sin(t * 3) * 14, 152, Math.sin(t * 2.5) * 18, 195);
      ctx.bezierCurveTo(32 + Math.sin(t * 3) * 14, 148, 56, 105, 48, 52);
      ctx.closePath(); ctx.fill();

      // Swirling Violet-Crimson Immortal Amrit-Energy Rings at Severed Neck Base!
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 3; i++) {
        const y = 96 + i * 24;
        const rx = 54 - i * 11 + Math.sin(t * 4.5 + i) * 6;
        ctx.strokeStyle = i === 0 ? 'rgba(255, 86, 128, 0.72)' : 'rgba(180, 72, 255, 0.55)';
        ctx.lineWidth = 2.6 - i * 0.5;
        ctx.beginPath(); ctx.ellipse(Math.sin(t * 3 + i) * 6, y, rx, rx * 0.24, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      // Heavy Tarnished Gunmetal-Bronze Asura Neck Torc Collar!
      const colG = ctx.createLinearGradient(-56, 62, 56, 86);
      colG.addColorStop(0, '#291E1C'); colG.addColorStop(0.35, '#8A6B3E'); colG.addColorStop(0.55, '#D4B67A'); colG.addColorStop(1, '#241816');
      ctx.fillStyle = colG; ctx.strokeStyle = '#140C10'; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-54, 58); ctx.quadraticCurveTo(0, 82, 54, 58);
      ctx.lineTo(50, 78); ctx.quadraticCurveTo(0, 102, -50, 78); ctx.closePath(); ctx.fill(); ctx.stroke();
      drawFacetedJewel(ctx, 0, 82, 7.2, 8.2, '#D91438', '#FFA3B8', '#520312');

      // 2. Wild Billowing Cosmic Dark-Flame Asura Hair Locks Streaming Behind Head!
      const locks = [
        { ox: -52, oy: -54, dx: -95, dy: -22, w: 34, ph: 0.0 },
        { ox: -56, oy: -22, dx: -118,dy: 14,  w: 38, ph: 1.1 },
        { ox: -48, oy: 12,  dx: -98, dy: 52,  w: 34, ph: 2.2 },
        { ox: 48,  oy: -48, dx: 68,  dy: -16, w: 26, ph: 0.7 },
        { ox: 52,  oy: -12, dx: 74,  dy: 28,  w: 28, ph: 1.9 }
      ];
      for (const L of locks) {
        const w1 = Math.sin(t * 3.8 + L.ph) * 14;
        const w2 = Math.cos(t * 4.2 + L.ph) * 18;
        const hg = ctx.createLinearGradient(L.ox, L.oy, L.ox + L.dx, L.oy + L.dy);
        hg.addColorStop(0, '#120A1E'); hg.addColorStop(0.55, '#281442'); hg.addColorStop(1, '#4C186E');
        ctx.fillStyle = hg; ctx.strokeStyle = '#090412'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(L.ox, L.oy - L.w * 0.5);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.55, L.oy + L.dy * 0.45 - L.w * 0.4 + w1, L.ox + L.dx, L.oy + L.dy + w2);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.5, L.oy + L.dy * 0.55 + L.w * 0.45 + w1 * 0.7, L.ox, L.oy + L.w * 0.5);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.35; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(L.ox, L.oy - L.w * 0.42);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.55, L.oy + L.dy * 0.45 - L.w * 0.35 + w1, L.ox + L.dx, L.oy + L.dy + w2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    _drawCurvedAsuraHorns(ctx, rimCol) {
      ctx.save();
      for (const sx of [-1, 1]) {
        const hg = ctx.createLinearGradient(sx * 45, -72, sx * 105, -162);
        hg.addColorStop(0, '#1B1126'); hg.addColorStop(0.45, '#4A3659'); hg.addColorStop(0.82, '#8F7356'); hg.addColorStop(1, '#D4BA98');
        ctx.fillStyle = hg; ctx.strokeStyle = '#0B0612'; ctx.lineWidth = 2.2;
        // Majestic Curved Ribbed Puranic Asura Crown Horns!
        ctx.beginPath();
        ctx.moveTo(sx * 42, -74);
        ctx.bezierCurveTo(sx * 96, -92, sx * 124, -138, sx * 92, -172);
        ctx.bezierCurveTo(sx * 94, -136, sx * 68, -106, sx * 26, -92);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Carved Horn Growth Ridges & Rim Glint
        ctx.strokeStyle = 'rgba(20, 10, 30, 0.55)'; ctx.lineWidth = 1.5;
        for (const f of [0.28, 0.48, 0.66]) {
          const hx = sx * MathUtils.lerp(42, 95, f), hy = MathUtils.lerp(-84, -148, f);
          ctx.beginPath(); ctx.moveTo(hx - sx * 10, hy - 5); ctx.quadraticCurveTo(hx, hy + 4, hx + sx * 10, hy + 2); ctx.stroke();
        }
        ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.55; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(sx * 52, -80); ctx.bezierCurveTo(sx * 96, -100, sx * 116, -138, sx * 92, -170); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    _drawAsuraEarsAndKundals(ctx, t) {
      ctx.save();
      for (const sx of [-1, 1]) {
        ctx.save(); ctx.translate(sx * 64, -16);
        // Pointed Fierce Asura Ear
        ctx.fillStyle = sx < 0 ? '#241936' : '#3C2D54'; ctx.strokeStyle = '#0C0714'; ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(0, -14); ctx.quadraticCurveTo(sx * 26, -34, sx * 30, -22);
        ctx.quadraticCurveTo(sx * 24, 4, sx * 10, 18); ctx.quadraticCurveTo(sx * 2, 22, -sx * 2, 12);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Heavy Tarnished Spiked Bronze Asura Kundal Ring
        ctx.save(); ctx.translate(sx * 8, 22); ctx.rotate(Math.sin(t * 3.2 + sx) * 0.08);
        ctx.strokeStyle = '#B88D44'; ctx.lineWidth = 5.2;
        ctx.beginPath(); ctx.arc(0, 10, 11, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#301E08'; ctx.lineWidth = 1.4; ctx.stroke();
        drawFacetedJewel(ctx, 0, 23, 3.8, 4.8, '#D91438', '#FFA3B8', '#520312');
        ctx.restore(); ctx.restore();
      }
      ctx.restore();
    }

    _drawArticulatedAsuraLowerJaw(ctx, jawOpen, t) {
      const drop = jawOpen * 32;
      ctx.save();

      // Glowing Cavernous Eclipse Maw Inside Roaring Mouth!
      const mawG = ctx.createRadialGradient(0, 34 + drop * 0.4, 6, 0, 34 + drop * 0.4, 54);
      mawG.addColorStop(0, '#9E145A'); mawG.addColorStop(0.55, '#29072E'); mawG.addColorStop(1, '#0A0210');
      ctx.fillStyle = mawG;
      ctx.beginPath();
      ctx.moveTo(-46, 16); ctx.lineTo(46, 16);
      ctx.quadraticCurveTo(44, 50 + drop, 0, 58 + drop);
      ctx.quadraticCurveTo(-44, 50 + drop, -46, 16); ctx.closePath(); ctx.fill();

      // Writhing Shadowy Tongue Inside Roaring Throat
      if (jawOpen > 0.25) {
        ctx.fillStyle = '#7A183B'; ctx.strokeStyle = '#2B0614'; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-22, 36 + drop * 0.7);
        ctx.quadraticCurveTo(0, 24 + drop * 0.5 + Math.sin(t * 10) * 4, 22, 36 + drop * 0.7);
        ctx.quadraticCurveTo(0, 50 + drop * 0.9, -22, 36 + drop * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Articulated Sculpted Heavy Asura Lower Jaw & Chin!
      ctx.save(); ctx.translate(0, drop);
      const jg = ctx.createLinearGradient(-48, 20, 48, 68);
      jg.addColorStop(0, '#1B132B'); jg.addColorStop(0.45, '#3A2C52'); jg.addColorStop(1, '#574475');
      ctx.fillStyle = jg; ctx.strokeStyle = '#0A0612'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-52, 14); ctx.bezierCurveTo(-50, 48, -32, 68, 0, 72);
      ctx.bezierCurveTo(32, 68, 50, 48, 52, 14);
      ctx.quadraticCurveTo(32, 34, 0, 36); ctx.quadraticCurveTo(-32, 34, -52, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Sculpted Lower Teeth Row + 2 HUGE CURVED IVORY ASURA TUSKS!
      ctx.fillStyle = '#F5E8D0'; ctx.strokeStyle = '#3B281A'; ctx.lineWidth = 1.4;
      for (const tx of [-20, -10, 0, 10, 20]) {
        ctx.beginPath(); ctx.moveTo(tx - 4.5, 36); ctx.lineTo(tx, 23); ctx.lineTo(tx + 4.5, 36); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Iconic Prominent Curved Asura Tusks Rising Fiercely Past Lip Corners!
      for (const sx of [-1, 1]) {
        const tg = ctx.createLinearGradient(sx * 32, 36, sx * 42, -8);
        tg.addColorStop(0, '#C9B08A'); tg.addColorStop(0.55, '#FFF5E0'); tg.addColorStop(1, '#FFFFFF');
        ctx.fillStyle = tg; ctx.strokeStyle = '#2B1B10'; ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(sx * 26, 36);
        ctx.bezierCurveTo(sx * 44, 24, sx * 48, 4, sx * 38, -14);
        ctx.bezierCurveTo(sx * 34, 4, sx * 30, 18, sx * 19, 34);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }

    _drawSculptedUpperAsuraHead(ctx, jawOpen, rimCol, t) {
      ctx.save();

      // Chiseled Obsidian-Indigo Upper Asura Face (Strong Cheekbones & Fierce Snarling Upper Lip!)
      const fg = ctx.createLinearGradient(-64, -84, 66, 26);
      fg.addColorStop(0, '#1A1229'); fg.addColorStop(0.32, '#34274A'); fg.addColorStop(0.78, '#544270'); fg.addColorStop(1, '#6C568C');
      ctx.fillStyle = fg; ctx.strokeStyle = '#0A0612'; ctx.lineWidth = 2.3;

      ctx.beginPath();
      ctx.moveTo(0, -96);
      ctx.bezierCurveTo(46, -96, 66, -68, 65, -24);
      // Prominent Angular Asura Cheekbone Wing
      ctx.bezierCurveTo(72, -4, 64, 18, 46, 24);
      // Snarling Raised Upper Lip Arch!
      ctx.quadraticCurveTo(22, 12, 0, 16);
      ctx.quadraticCurveTo(-22, 12, -46, 24);
      ctx.bezierCurveTo(-64, 18, -72, -4, -65, -24);
      ctx.bezierCurveTo(-66, -68, -46, -96, 0, -96);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Clipped Interior Sculpted Asura Muscle Planes & Wrinkles!
      ctx.save(); ctx.clip();
      ctx.fillStyle = '#140C21'; ctx.globalAlpha = 0.52;
      ctx.beginPath(); ctx.moveTo(-72, -98); ctx.lineTo(-28, -98); ctx.bezierCurveTo(-44, -46, -40, 2, -20, 32); ctx.lineTo(-72, 32); ctx.closePath(); ctx.fill();

      // Sculpted Snarling Cheek Folds & Furrowed Forehead Wrath Wrinkles!
      ctx.strokeStyle = '#0C0616'; ctx.globalAlpha = 0.65; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-18, -42); ctx.quadraticCurveTo(-38, -26, -42, 6);
      ctx.moveTo(18, -42);  ctx.quadraticCurveTo(38, -26, 42, 6);
      ctx.moveTo(-10, -56); ctx.lineTo(-5, -40);
      ctx.moveTo(10, -56);  ctx.lineTo(5, -40);
      ctx.moveTo(-22, -66); ctx.quadraticCurveTo(0, -58, 22, -66);
      ctx.stroke();

      // Eerie Rim-Light Highlight along Sun-Facing Right Cheekbone!
      ctx.strokeStyle = rimCol; ctx.globalAlpha = 0.78; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(54, -62); ctx.bezierCurveTo(68, -28, 66, 4, 46, 24); ctx.stroke();
      ctx.restore();

      // Upper Sculpted Fangs & Teeth Underneath Snarling Lip!
      ctx.fillStyle = '#FFF5E0'; ctx.strokeStyle = '#2B1B10'; ctx.lineWidth = 1.4;
      for (const tx of [-16, -6, 6, 16]) {
        ctx.beginPath(); ctx.moveTo(tx - 4.5, 16); ctx.lineTo(tx, 27); ctx.lineTo(tx + 4.5, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx * 24, 17); ctx.lineTo(sx * 31, 38); ctx.lineTo(sx * 36, 19); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Sculpted Broad Fierce Flared Asura Nose!
      ctx.fillStyle = '#261B38'; ctx.strokeStyle = '#0B0612'; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(0, -34); ctx.lineTo(14, -4); ctx.quadraticCurveTo(22, 4, 12, 8);
      ctx.quadraticCurveTo(0, 12, -12, 8); ctx.quadraticCurveTo(-22, 4, -14, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#090410';
      ctx.beginPath(); ctx.ellipse(-9, 3, 4.5, 2.4, -0.35, 0, Math.PI * 2); ctx.ellipse(9, 3, 4.5, 2.4, 0.35, 0, Math.PI * 2); ctx.fill();

      // Glowing Cursed Asura Eclipse Forehead Mark (Inverted Crescent & Glowing Crimson Crack!)
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = '#FF3868'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, -64, 10, 0.35, Math.PI - 0.35); ctx.stroke();
      ctx.fillStyle = '#FF5C8A'; ctx.beginPath(); ctx.ellipse(0, -56, 3.2, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    _drawBlazingAsuraEyes(ctx, t) {
      const dip = this._curExpr.browDip * 9;
      const open = this._curExpr.eyeOpen;
      const flare = this._curExpr.eyeFlare;

      for (const E of [{ cx: -27, cy: -28, side: -1 }, { cx: 27, cy: -28, side: 1 }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);

        // Deep Shadowed Predator Eye Socket
        ctx.fillStyle = '#0C0514'; ctx.globalAlpha = 0.72;
        ctx.beginPath(); ctx.ellipse(0, -1, 20, 12, -0.18, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        const ew = 16.5, eh = 8.4 * open;
        // Sinister Outer Fiery Crimson-Violet Eye Glow!
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const eg = ctx.createRadialGradient(0, 0, 2, 0, 0, 26 * flare);
        eg.addColorStop(0, 'rgba(255, 110, 140, 0.85)'); eg.addColorStop(0.5, 'rgba(210, 30, 165, 0.42)'); eg.addColorStop(1, 'rgba(120, 0, 255, 0)');
        ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(0, 0, 26 * flare, 0, Math.PI * 2); ctx.fill(); ctx.restore();

        // Sharp Slanted Predator Eye Shape
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-ew, 3.5);
        ctx.bezierCurveTo(-ew * 0.35, -eh * 1.15, ew * 0.55, -eh * 1.35, ew + 2, -4.5);
        ctx.bezierCurveTo(ew * 0.45, eh * 0.95, -ew * 0.45, eh * 0.95, -ew, 3.5);
        ctx.closePath();

        const scG = ctx.createRadialGradient(0, 0, 2, 0, 0, ew);
        scG.addColorStop(0, '#FFF6CC'); scG.addColorStop(0.55, '#FF6838'); scG.addColorStop(1, '#7A0B28');
        ctx.fillStyle = scG; ctx.fill(); ctx.clip();

        // Burning Fiery Gold-Crimson Iris & Sharp Predator Pupil!
        const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 4.0;
        const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 2.0;
        ctx.fillStyle = '#FFE45E'; ctx.beginPath(); ctx.arc(px, py, 6.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#180208'; ctx.beginPath(); ctx.ellipse(px, py, 2.2, 5.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 2.2 * E.side, py - 2.0, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#0A0410'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(-ew, 3.5); ctx.bezierCurveTo(-ew * 0.35, -eh * 1.18, ew * 0.55, -eh * 1.38, ew + 2.5, -4.8); ctx.stroke();

        // Thick Jagged Furrowed Asura Eyebrow Ridge!
        ctx.fillStyle = '#0F081A'; ctx.strokeStyle = '#06030A'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-17, -11 + dip); ctx.lineTo(2, -19 + dip * 0.2); ctx.lineTo(22, -16 - dip * 0.4);
        ctx.lineTo(18, -8 - dip * 0.3); ctx.lineTo(-16, -2 + dip); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    _drawShatteredAsuraMukut(ctx, rimCol) {
      // Ancient Tarnished Gunmetal-Gold Broken Asura Crown (Cracked by Sudarshana Chakra!)
      ctx.save();
      const cg = ctx.createLinearGradient(-62, -162, 62, -62);
      cg.addColorStop(0, '#241926'); cg.addColorStop(0.28, '#8C6B38'); cg.addColorStop(0.54, '#E0C078'); cg.addColorStop(0.82, '#6E5028'); cg.addColorStop(1, '#1E1420');
      ctx.fillStyle = cg; ctx.strokeStyle = '#0D0812'; ctx.lineWidth = 2.0;

      // Base Spiked Gunmetal Diadem
      ctx.beginPath();
      ctx.moveTo(-64, -64); ctx.quadraticCurveTo(0, -82, 64, -64);
      ctx.lineTo(58, -94); ctx.lineTo(36, -118); ctx.lineTo(24, -98);
      // Central Tall Jagged Cracked Asura Spire (Asymmetrically Chipped at Top!)
      ctx.lineTo(8, -158); ctx.lineTo(-6, -142); ctx.lineTo(-16, -152); ctx.lineTo(-26, -100);
      ctx.lineTo(-42, -122); ctx.lineTo(-58, -94); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Cracked Glowing Lightning-Fissure across Broken Crown!
      ctx.strokeStyle = rimCol; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-6, -142); ctx.lineTo(-2, -118); ctx.lineTo(-9, -98); ctx.stroke();

      // Individual Faceted Cursed Blood-Rubies & Amethyst Crown Jewels!
      drawFacetedJewel(ctx, 0, -86, 8.2, 10.5, '#D91438', '#FFA3B8', '#520312');
      drawFacetedJewel(ctx, -32, -82, 4.8, 5.8, '#9E28E8', '#EAB8FF', '#340659');
      drawFacetedJewel(ctx,  32, -82, 4.8, 5.8, '#9E28E8', '#EAB8FF', '#340659');
      ctx.restore();
    }

    _drawForegroundEclipseEmbers(ctx, cx, cy, t, rimCol) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) {
        const s = i + 5;
        const life = (t * (0.55 + MathUtils.hash(s * 3) * 0.65) + MathUtils.hash(s * 7)) % 1.0;
        const px = cx + (MathUtils.hash(s * 11) - 0.5) * 280 - life * 90;
        const py = cy + (MathUtils.hash(s * 17) - 0.5) * 240 - life * 50;
        const a = Math.sin(life * Math.PI) * 0.85;
        ctx.fillStyle = i % 2 === 0 ? `rgba(220, 95, 255, ${a})` : `rgba(255, 92, 68, ${a})`;
        ctx.beginPath(); ctx.arc(px, py, 1.6 + MathUtils.hash(s * 19) * 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  // ==========================================================================
  // 3. CLASS 2: RISING DAWN CRIMSON SURYA DEV (PART 7 "RIPE RED FRUIT" SUN!)
  // ==========================================================================
  class CharSurya {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.action = options.action || 'dawn_rise';
      this.lightingMode = options.lightingMode || 'surya_crimson';
      this.showSuryaDeity = options.showSuryaDeity !== undefined ? options.showSuryaDeity : true;
      this.showGodRays = options.showGodRays !== undefined ? options.showGodRays : true;
      this.eclipseAmount = options.eclipseAmount || 0.0; // 0..1 dynamic Rahu eclipse shadow!
      this.time = 0;
    }

    static get STUDIO_META() {
      return {
        label: '☀️ Uday-Surya Dev',
        standingHeight: 520,
        faceLocalY: -295,
        seatedFaceLocalY: -295,
        actions: ['dawn_rise', 'solar_blaze', 'eclipse_dimming'],
        expressions: ['radiant_serene'],
        lightings: ['surya_crimson', 'golden_glory'],
        visemes: ['rest'],
        toggles: [
          { key: 'showSuryaDeity', label: 'Show Lord Surya Dev Inside Solar Orb' },
          { key: 'showGodRays', label: 'Show Rotating Volumetric Dawn God-Rays' }
        ]
      };
    }

    setAction(a) { this.action = a; }
    setLighting(l) { this.lightingMode = l; }
    update(dt = 1 / 60, absTime = null) { this.time = absTime !== null ? absTime : this.time + dt; }

    draw(ctx) {
      const t = this.time;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale, this.scale);

      const cx = 0;
      const cy = -295 + Math.sin(t * 1.4) * 8;
      const baseR = this.action === 'solar_blaze' ? 148 : 138;
      const ecl = this.action === 'eclipse_dimming' ? (Math.sin(t * 1.5) * 0.35 + 0.45) : this.eclipseAmount;
      const pulse = 1 + Math.sin(t * 2.8) * 0.03;

      // 1. ROTATING VOLUMETRIC DAWN GOD-RAYS (DIVYA KIRAN!)
      if (this.showGodRays) {
        ctx.save(); ctx.translate(cx, cy); ctx.globalCompositeOperation = 'screen';
        ctx.rotate(t * 0.14);
        const rayCount = 12;
        for (let i = 0; i < rayCount; i++) {
          ctx.save(); ctx.rotate((i / rayCount) * Math.PI * 2);
          const len = baseR * (2.25 + (i % 2) * 0.55) * (1 - ecl * 0.25);
          const rg = ctx.createLinearGradient(0, -baseR * 0.8, 0, -len);
          rg.addColorStop(0, `rgba(255, 224, 132, ${0.42 * (1 - ecl * 0.4)})`);
          rg.addColorStop(0.55, `rgba(255, 115, 38, ${0.22 * (1 - ecl * 0.4)})`);
          rg.addColorStop(1, 'rgba(255, 50, 10, 0)');
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(-18, -baseR * 0.85); ctx.lineTo(-42, -len); ctx.lineTo(42, -len); ctx.lineTo(18, -baseR * 0.85); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      }

      // 2. DEEP ATMOSPHERIC CRIMSON-GOLD DAWN GLOW
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const halo = ctx.createRadialGradient(cx, cy, baseR * 0.6, cx, cy, baseR * 2.35 * pulse);
      halo.addColorStop(0, `rgba(255, 232, 145, ${0.82 * (1 - ecl * 0.35)})`);
      halo.addColorStop(0.42, `rgba(255, 92, 24, ${0.46 * (1 - ecl * 0.2)})`);
      halo.addColorStop(0.76, 'rgba(215, 22, 12, 0.16)');
      halo.addColorStop(1, 'rgba(180, 10, 5, 0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, baseR * 2.35 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 3. LIVING 36-POINT HARMONIC SOLAR PLASMA CORONA (ZERO Candy-Corn Triangles!)
      const drawPlasmaWave = (rad, amp, freq, spd, colInner, colOuter) => {
        ctx.save(); ctx.translate(cx, cy); ctx.globalCompositeOperation = 'screen';
        const pts = 40;
        const pg = ctx.createRadialGradient(0, 0, rad * 0.72, 0, 0, rad + amp * 1.4);
        pg.addColorStop(0, colInner); pg.addColorStop(0.75, colOuter); pg.addColorStop(1, 'rgba(255, 40, 10, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        for (let i = 0; i <= pts; i++) {
          const a = (i / pts) * Math.PI * 2;
          const r = rad + Math.sin(a * freq + t * spd) * amp + Math.cos(a * (freq - 3) - t * spd * 1.3) * (amp * 0.55);
          const x = Math.cos(a) * r, y = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.fill(); ctx.restore();
      };
      drawPlasmaWave(baseR * 1.12, 15, 9, 2.8, 'rgba(255, 110, 24, 0.65)', 'rgba(235, 38, 12, 0.25)');
      drawPlasmaWave(baseR * 1.05, 10, 12, -3.5, 'rgba(255, 215, 95, 0.80)', 'rgba(255, 120, 28, 0.35)');

      // 4. CORE LUSCIOUS RIPE CRIMSON-GOLD DAWN SOLAR ORB ("अत्यंत सुंदर, पका हुआ लाल फल!")
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, baseR * pulse, 0, Math.PI * 2);
      const orbG = ctx.createRadialGradient(cx - baseR * 0.22, cy - baseR * 0.24, baseR * 0.08, cx, cy, baseR * pulse);
      orbG.addColorStop(0, '#FFFBD1');
      orbG.addColorStop(0.28, '#FFC445');
      orbG.addColorStop(0.68, '#F24B16');
      orbG.addColorStop(0.92, '#BA180A');
      orbG.addColorStop(1, '#7D0906');
      ctx.fillStyle = orbG; ctx.fill();
      ctx.clip();

      // Subtle Animated Solar Surface Convection Swirls!
      ctx.strokeStyle = 'rgba(255, 232, 130, 0.24)'; ctx.lineWidth = 4.5;
      for (let i = 0; i < 4; i++) {
        const sy = cy - baseR * 0.6 + i * baseR * 0.42;
        ctx.beginPath();
        ctx.moveTo(cx - baseR, sy);
        ctx.bezierCurveTo(cx - baseR * 0.3, sy + Math.sin(t * 2 + i) * 24, cx + baseR * 0.3, sy - Math.cos(t * 2 + i) * 24, cx + baseR, sy);
        ctx.stroke();
      }

      // 5. SERENE CELESTIAL LORD SURYA DEV RADIATING INSIDE THE SOLAR DISC!
      if (this.showSuryaDeity) {
        this._drawSuryaDevManifestation(ctx, cx, cy + 16, baseR * 0.72, t);
      }

      // Lustrous Dawn Fruit Gloss Sheen
      ctx.fillStyle = 'rgba(255, 252, 220, 0.32)';
      ctx.beginPath(); ctx.ellipse(cx - baseR * 0.34, cy - baseR * 0.34, baseR * 0.28, baseR * 0.14, -0.68, 0, Math.PI * 2); ctx.fill();

      // 6. DYNAMIC REAL-TIME CURVED RAHU ECLIPSE SHADOW BITE (When Rahu Lunges!)
      if (ecl > 0.02) {
        const shadowX = cx - baseR * (1.85 - ecl * 1.15);
        const eg = ctx.createRadialGradient(shadowX, cy, baseR * 0.4, shadowX, cy, baseR * 1.05);
        eg.addColorStop(0, 'rgba(14, 4, 24, 0.94)');
        eg.addColorStop(0.84, 'rgba(38, 10, 56, 0.85)');
        eg.addColorStop(1, 'rgba(180, 35, 85, 0)');
        ctx.fillStyle = eg;
        ctx.beginPath(); ctx.arc(shadowX, cy, baseR * 1.05, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Crisp Glowing Solar Rim Ring + Diamond-Ring Eclipse Flare!
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = 'rgba(255, 242, 175, 0.78)'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(cx, cy, baseR * pulse, 0, Math.PI * 2); ctx.stroke();

      if (ecl > 0.2) {
        const fx = cx + baseR * 0.96, fy = cy - baseR * 0.22;
        const dg = ctx.createRadialGradient(fx, fy, 2, fx, fy, 74 * ecl);
        dg.addColorStop(0, 'rgba(255, 255, 245, 0.98)');
        dg.addColorStop(0.35, 'rgba(255, 215, 110, 0.65)');
        dg.addColorStop(1, 'rgba(255, 120, 30, 0)');
        ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(fx, fy, 74 * ecl, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      ctx.restore();
    }

    _drawSuryaDevManifestation(ctx, cx, cy, sc, t) {
      // Majestic Radiant Lord Surya Dev Bust (7-Ray Solar Mukut, Serene Face & Dual Solar Lotuses!)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = 0.56 + Math.sin(t * 2.2) * 0.08;

      const goldG = ctx.createLinearGradient(0, -sc, 0, sc * 0.9);
      goldG.addColorStop(0, '#FFFDF0'); goldG.addColorStop(0.45, '#FFE482'); goldG.addColorStop(1, '#F27D16');

      // Radiant Shoulders & Regal Torso Bust
      ctx.fillStyle = goldG; ctx.strokeStyle = '#B84204'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-sc * 0.68, sc * 0.85);
      ctx.bezierCurveTo(-sc * 0.64, sc * 0.16, -sc * 0.34, sc * 0.04, -sc * 0.14, -sc * 0.08);
      ctx.lineTo(sc * 0.14, -sc * 0.08);
      ctx.bezierCurveTo(sc * 0.34, sc * 0.04, sc * 0.64, sc * 0.16, sc * 0.68, sc * 0.85);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Golden Surya Kantha Necklace
      ctx.strokeStyle = '#FFF9D4'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(0, sc * 0.08, sc * 0.28, Math.PI * 0.16, Math.PI * 0.84); ctx.stroke();

      // Serene Divine Surya Dev Face
      ctx.fillStyle = '#FFF5C4'; ctx.strokeStyle = '#B84204'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -sc * 0.58); ctx.bezierCurveTo(sc * 0.24, -sc * 0.58, sc * 0.28, -sc * 0.36, sc * 0.24, -sc * 0.20);
      ctx.bezierCurveTo(sc * 0.20, -sc * 0.06, sc * 0.10, sc * 0.02, 0, sc * 0.04);
      ctx.bezierCurveTo(-sc * 0.10, sc * 0.02, -sc * 0.20, -sc * 0.06, -sc * 0.24, -sc * 0.20);
      ctx.bezierCurveTo(-sc * 0.28, -sc * 0.36, -sc * 0.24, -sc * 0.58, 0, -sc * 0.58);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Serene Compassionate Eyes, Smile & Solar Tilak
      ctx.strokeStyle = '#8F2A04'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-sc * 0.16, -sc * 0.28); ctx.quadraticCurveTo(-sc * 0.10, -sc * 0.32, -sc * 0.04, -sc * 0.28);
      ctx.moveTo(sc * 0.04, -sc * 0.28);  ctx.quadraticCurveTo(sc * 0.10, -sc * 0.32, sc * 0.16, -sc * 0.28);
      ctx.moveTo(-sc * 0.07, -sc * 0.10); ctx.quadraticCurveTo(0, -sc * 0.06, sc * 0.07, -sc * 0.10);
      ctx.stroke();
      ctx.fillStyle = '#E62212'; ctx.beginPath(); ctx.arc(0, -sc * 0.38, 2.8, 0, Math.PI * 2); ctx.fill();

      // Towering 7-Ray Golden Surya-Mukut Crown!
      ctx.fillStyle = '#FFF8CC'; ctx.strokeStyle = '#B84204'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-sc * 0.28, -sc * 0.48); ctx.quadraticCurveTo(0, -sc * 0.56, sc * 0.28, -sc * 0.48);
      ctx.lineTo(sc * 0.22, -sc * 0.78); ctx.lineTo(0, -sc * 1.06); ctx.lineTo(-sc * 0.22, -sc * 0.78);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Dual Blooming Golden Solar Lotuses Flanking Surya Dev's Shoulders!
      for (const sx of [-1, 1]) {
        const lx = sx * sc * 0.62, ly = sc * 0.18;
        ctx.fillStyle = '#FFF6C4'; ctx.strokeStyle = '#B84204'; ctx.lineWidth = 1.2;
        for (const a of [-0.55, 0, 0.55]) {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(a);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-7, -14, 0, -24); ctx.quadraticCurveTo(7, -14, 0, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  // ==========================================================================
  // 4. CLASS 3: COMBINED PART 7 SKY SHOWDOWN (RAHU vs SURYA WITH LIVE ECLIPSE!)
  // ==========================================================================
  class CharRahuSurya {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;
      this.action = options.action || 'eclipse_lunge';
      this.lightingMode = options.lightingMode || 'surya_crimson';
      this.showSuryaDeity = options.showSuryaDeity !== undefined ? options.showSuryaDeity : true;
      this.time = 0;

      this.rahu = new CharRahu({ x: -190, y: 0, scale: 0.92, action: 'eclipse_lunge' });
      this.surya = new CharSurya({ x: 185, y: 0, scale: 0.95, action: 'dawn_rise' });
    }

    static get STUDIO_META() {
      return {
        label: '🌑☀️ Rahu vs Surya',
        standingHeight: 520,
        faceLocalY: -295,
        seatedFaceLocalY: -295,
        actions: ['eclipse_lunge', 'roar_devour', 'menacing_hover'],
        expressions: ['eclipse_wrath', 'devour_roar'],
        lightings: ['surya_crimson', 'storm_tempest'],
        visemes: ['rest', 'A', 'O'],
        toggles: [{ key: 'showSuryaDeity', label: 'Show Lord Surya Dev Inside Sun' }]
      };
    }

    setAction(a) { this.action = a; this.rahu.setAction(a); }
    setExpression(e) { this.rahu.setExpression(e); }
    setViseme(v) { this.rahu.setViseme(v); }
    setLighting(l) { this.lightingMode = l; this.rahu.setLighting(l); this.surya.setLighting(l); }

    update(dt = 1 / 60, absTime = null) {
      this.time = absTime !== null ? absTime : this.time + dt;
      this.surya.showSuryaDeity = this.showSuryaDeity;

      // Dynamic Live Eclipse Shadow Bite synced to Rahu's Cosmic Lunge!
      const approach = this.action === 'eclipse_lunge'
        ? (Math.sin(this.time * 2.6) * 0.5 + 0.5)
        : (this.action === 'roar_devour' ? 0.65 : 0.25);

      this.rahu.x = -195 + approach * 52;
      this.surya.eclipseAmount = 0.12 + approach * 0.52;

      this.rahu.update(dt, this.time);
      this.surya.update(dt, this.time);
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);
      this.surya.draw(ctx);
      this.rahu.draw(ctx);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 5. GLOBAL STUDIO REGISTRATION (ALL 3 TABS AUTO-REGISTER!)
  // --------------------------------------------------------------------------
  global.CharRahu = CharRahu;
  global.CharSurya = CharSurya;
  global.CharRahuSurya = CharRahuSurya;

  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Rahu = CharRahu;
  global.MythicStudio.Characters.Surya = CharSurya;
  global.MythicStudio.Characters.RahuSurya = CharRahuSurya;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CharRahu, CharSurya, CharRahuSurya };
  }
})(typeof window !== 'undefined' ? window : globalThis);