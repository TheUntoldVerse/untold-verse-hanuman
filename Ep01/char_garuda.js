/**
 * ============================================================================
 * FILE 7A: char_garuda.js — PAKSHIRAJ GARUDA (DEDICATED STUDIO VECTOR RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 2 Exact Script Fidelity:
 *   "जिस प्रकार कश्यप और विनता के पुत्र पक्षीराज गरुड़ अपने असीम वेग से विशाल
 *    समुद्र के ऊपर से सर्पों को उठा ले जाते हैं..."
 *
 * Zero-Compromise Studio Detailing:
 *   - 3-Tier Dense Overlapping Eagle Plumage Wings (46+ Curved Broad Feathers,
 *     Rachis Quills, Scalloped Coverts & Golden Shoulder Mantle — ZERO Gaps!)
 *   - BOTH Seamless Muscular Arms + Sculpted 5-Fingered Hands + Keyur/Kankana
 *   - Sculpted Golden-Ivory Muscular Torso, Sacred Janeu, Layered Crimson-Gold
 *     Pleated Dhoti + Visible Mekhala Belt, 7-Feather Fanned Tail Plume &
 *     16-Point Billowing Crimson-Gold Silk Angavastram with Pearl Jhalar!
 *   - Feathered Eagle-Deity Head: Layered Cheek Crest Plumage, Makara-Kundals,
 *     Articulated Aquiline Golden Eagle Beak, Blazing Mirrored Raptor Eyes,
 *     Sacred Vaishnava Tilak & Multi-Tier Faceted Emerald-Ruby Ratna-Mukut!
 *   - Feathered Thighs -> Scaly Golden Raptor Legs -> 3-Layer Obsidian Eagle
 *     Talons Physically Gripping 2 Scaled Hooded Ocean Cobra Nagas!
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & LOCKED-BRANCH 2-BONE IK ENGINE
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
    },
    solve2BoneIK(root, target, len1, len2, bendDir = -1) {
      const dx = target.x - root.x, dy = target.y - root.y;
      const dist = MathUtils.clamp(Math.hypot(dx, dy), Math.abs(len1 - len2) + 3, len1 + len2 - 1);
      const baseAng = Math.atan2(dx, dy);
      const cosA = MathUtils.clamp((len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist), -1, 1);
      const upperAng = baseAng + (bendDir >= 0 ? 1 : -1) * Math.acos(cosA);
      const mid = { x: root.x + Math.sin(upperAng) * len1, y: root.y + Math.cos(upperAng) * len1 };
      const lowerAng = Math.atan2(target.x - mid.x, target.y - mid.y);
      const end = { x: mid.x + Math.sin(lowerAng) * len2, y: mid.y + Math.cos(lowerAng) * len2 };
      return { upperAng, lowerAng, mid, end };
    }
  };

  // --------------------------------------------------------------------------
  // 2. LIGHTING PALETTES (PART 2 OCEAN SUNSET, GOLDEN GLORY, TWILIGHT SHORE)
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    ocean_sunset: {
      skinBase: '#EBC27C',
      skinWarm: '#FFF2C7',
      skinCelShadow: '#BA833E',
      skinDeepShadow: '#7A4C18',
      outline: '#3D1D08',
      headLight: '#FFFFFF',
      headMid: '#FAF0D6',
      headShadow: '#CCA66E',
      beakLight: '#FFF7BA',
      beakMid: '#F5B526',
      beakDark: '#9E5805',
      wingDeep: '#590B08',
      wingCrimson: '#B81C14',
      wingVermilion: '#E84216',
      wingAmber: '#F79D22',
      wingGoldTip: '#FFF096',
      dhotiLight: '#EB3B26',
      dhotiBase: '#B01715',
      dhotiShadow: '#6E0A0C',
      dhotiDeep: '#420406',
      zariGold: '#FFE370',
      rimColor: '#FFE88A',
      rimAlpha: 0.90,
      nagaDark: '#06291A',
      nagaMid: '#127D4C',
      nagaLight: '#28BA72',
      nagaBelly: '#DFD49B'
    },
    golden_glory: {
      skinBase: '#F2CA80',
      skinWarm: '#FFF8D6',
      skinCelShadow: '#C28A3E',
      skinDeepShadow: '#805016',
      outline: '#401F07',
      headLight: '#FFFFFF',
      headMid: '#FFF6DE',
      headShadow: '#D4AE72',
      beakLight: '#FFFAD0',
      beakMid: '#FCC230',
      beakDark: '#A65F06',
      wingDeep: '#660E08',
      wingCrimson: '#C92214',
      wingVermilion: '#F54E16',
      wingAmber: '#FFA828',
      wingGoldTip: '#FFF6A8',
      dhotiLight: '#F54428',
      dhotiBase: '#BD1A16',
      dhotiShadow: '#780B0C',
      dhotiDeep: '#4A0506',
      zariGold: '#FFEB7A',
      rimColor: '#FFF4A8',
      rimAlpha: 0.95,
      nagaDark: '#072E1E',
      nagaMid: '#158A54',
      nagaLight: '#30CC7E',
      nagaBelly: '#E8DFAA'
    },
    twilight_shore: {
      skinBase: '#D4AC72',
      skinWarm: '#F0DAA8',
      skinCelShadow: '#9E6E3A',
      skinDeepShadow: '#633D18',
      outline: '#2B1408',
      headLight: '#F0F5FA',
      headMid: '#D8D4C8',
      headShadow: '#9E8C78',
      beakLight: '#F0E4A8',
      beakMid: '#D99E26',
      beakDark: '#7D4506',
      wingDeep: '#42080A',
      wingCrimson: '#941616',
      wingVermilion: '#C73818',
      wingAmber: '#DE8824',
      wingGoldTip: '#F2DE88',
      dhotiLight: '#D43526',
      dhotiBase: '#961416',
      dhotiShadow: '#59080B',
      dhotiDeep: '#330406',
      zariGold: '#EBCE68',
      rimColor: '#A6DCFF',
      rimAlpha: 0.78,
      nagaDark: '#041E17',
      nagaMid: '#0D6143',
      nagaLight: '#1E9968',
      nagaBelly: '#C2BD92'
    }
  };

  const EXPRESSIONS = {
    fierce_hunter: { browAng: 0.65, eyeOpen: 0.90, beakOpen: 0.0,  eyeGlow: 0.85 },
    war_roar:      { browAng: 0.85, eyeOpen: 1.0,  beakOpen: 0.92, eyeGlow: 1.0 },
    regal_calm:    { browAng: 0.22, eyeOpen: 0.86, beakOpen: 0.0,  eyeGlow: 0.35 },
    devotional:    { browAng: 0.0,  eyeOpen: 0.38, beakOpen: 0.0,  eyeGlow: 0.45 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharGaruda (Dedicated Studio Masterpiece)
  // --------------------------------------------------------------------------
  class CharGaruda {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showSerpents = options.showSerpents !== undefined ? options.showSerpents : true;
      this.showAngavastram = options.showAngavastram !== undefined ? options.showAngavastram : true;
      this.showSolarAura = options.showSolarAura !== undefined ? options.showSolarAura : true;

      this.action = options.action || 'ocean_dive_serpents';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.0;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'fierce_hunter';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 1.0;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.55;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '🦅 Pakshiraj Garuda',
        standingHeight: 545,
        faceLocalY: -435,
        seatedFaceLocalY: -435,
        actions: [
          'ocean_dive_serpents', 'majestic_soar', 'hover_glory',
          'wing_storm_gust', 'devotional_namaskar', 'war_cry_roar'
        ],
        expressions: ['fierce_hunter', 'war_roar', 'regal_calm', 'devotional'],
        lightings: ['ocean_sunset', 'golden_glory', 'twilight_shore'],
        visemes: ['rest', 'A', 'E', 'O'],
        toggles: [
          { key: 'showSerpents', label: 'Show Writhing Hooded Ocean Nagas' },
          { key: 'showAngavastram', label: 'Show Billowing Crimson Silk Scarf' },
          { key: 'showSolarAura', label: 'Show Golden Solar Speed Aura' }
        ]
      };
    }

    setAction(name, opts = {}) {
      if (name !== this.action) {
        this.prevAction = this.action;
        this.action = name;
        this.actionBlend = opts.instant ? 1.0 : 0.0;
        this._actionStartTime = this.time;
      }
      if (opts.progress !== undefined) this.actionProgress = opts.progress;
      if (opts.expression !== undefined) this.expression = opts.expression;
      if (!opts.keepExpression) {
        if (name === 'war_cry_roar') this.expression = 'war_roar';
        else if (name === 'devotional_namaskar') this.expression = 'devotional';
        else if (name === 'hover_glory') this.expression = 'regal_calm';
        else this.expression = 'fierce_hunter';
      }
    }
    setExpression(e) { if (EXPRESSIONS[e]) this.expression = e; }
    setViseme(v) { this.viseme = v; }
    setLighting(l) { if (LIGHTING_PRESETS[l]) this.lightingMode = l; }

    update(dt = 1 / 60, absTime = null) {
      if (absTime !== null) this.time = absTime; else this.time += dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.fierce_hunter;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);

      const elapsed = Math.max(0, this.time - this._actionStartTime);
      const target = this._computePose(this.action, this.time, elapsed);
      if (this.actionBlend < 1.0 && this.prevAction !== this.action) {
        const old = this._computePose(this.prevAction, this.time, elapsed);
        this._curPose = this._blend(old, target, MathUtils.smoothstep(0, 1, this.actionBlend));
      } else {
        this._curPose = target;
      }
    }

    // ------------------------------------------------------------------------
    // 4. POSE & AERODYNAMIC WING STATE MACHINE (6 CINEMATIC ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -248,
        torsoTilt: 0.14,
        headTilt: -0.10,
        headNodY: 0,

        // 2-Joint Articulated Wing Kinematics (Radians: 0 = straight horizontal out!)
        wingInnerAng: -0.35,
        wingOuterAng: -0.52,
        wingSpread: 1.0,
        tailSpread: 1.0,

        // BOTH Arms Fully Articulated (Pure FK or Locked-Branch IK!)
        rUseFK: 1.0,
        rUpperArm: -0.45,
        rLowerArm: -0.05,
        rTargetX: -80,
        rTargetY: -260,
        rBendDir: -1,
        rHandPose: 'fist',

        lUseFK: 1.0,
        lUpperArm: 0.34,
        lLowerArm: 0.62,
        lTargetX: 84,
        lTargetY: -260,
        lBendDir: 1,
        lHandPose: 'open_fierce',
        lForearmFront: false,

        // Raptor Legs & Talons
        rThigh: -0.22,
        rShin: -0.38,
        lThigh: 0.32,
        lShin: -0.24,

        speedLines: 0.0,
        gustWave: 0.0,
        namaskarFactor: 0.0,
        devotionalEyes: 0.0,
        beakRoarBoost: 0.0,
        serpentsActive: 1.0
      };
    }

    _blend(a, b, t) {
      const out = {};
      for (const k in a) {
        if (k === 'rBendDir' || k === 'lBendDir') out[k] = t < 0.5 ? a[k] : b[k];
        else if (typeof a[k] === 'number') out[k] = MathUtils.lerp(a[k], b[k], t);
        else out[k] = t < 0.5 ? a[k] : b[k];
      }
      return out;
    }

    _computePose(actionName, t, elapsed) {
      const p = this._basePose();

      switch (actionName) {
        // 1. OCEAN DIVE WITH WRITHING NAGAS (PART 2 EXACT SCRIPT MOMENT!)
        case 'ocean_dive_serpents': {
          const ph = t * 4.8;
          const flap = Math.sin(ph);
          const lag = Math.sin(ph - 0.58);

          p.hipY = -256 - flap * 16;
          p.torsoTilt = 0.28 + flap * 0.04;
          p.headTilt = -0.22;
          p.wingInnerAng = -0.22 + flap * 0.56;
          p.wingOuterAng = p.wingInnerAng - 0.14 + lag * 0.44;
          p.speedLines = 0.95;
          p.serpentsActive = 1.0;

          // Heroic Aerodynamic Diving Warrior Arms (Both Arms & Sculpted Hands Clearly Visible!)
          p.rUseFK = 1.0;
          p.rUpperArm = -0.68 - flap * 0.08;
          p.rLowerArm = -0.18;
          p.rHandPose = 'fist';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.42 + flap * 0.08;
          p.lLowerArm = 0.92;
          p.lHandPose = 'open_fierce';

          // Powerful Swept Raptor Talons Clutching Writhing Nagas!
          p.rThigh = -0.28; p.rShin = -0.45;
          p.lThigh = 0.34;  p.lShin = -0.28;
          break;
        }

        // 2. MAJESTIC HIGH-ALTITUDE SOAR
        case 'majestic_soar': {
          const ph = t * 3.0;
          const flap = Math.sin(ph);
          const lag = Math.sin(ph - 0.58);

          p.hipY = -268 - flap * 14;
          p.torsoTilt = 0.16;
          p.headTilt = -0.12;
          p.wingInnerAng = -0.18 + flap * 0.42;
          p.wingOuterAng = p.wingInnerAng - 0.08 + lag * 0.34;
          p.speedLines = 0.55;
          p.serpentsActive = 1.0;

          p.rUseFK = 1.0; p.rUpperArm = -0.45; p.rLowerArm = -0.12; p.rHandPose = 'open_fierce';
          p.lUseFK = 1.0; p.lUpperArm = 0.38;  p.lLowerArm = 0.65;  p.lHandPose = 'open_fierce';
          break;
        }

        // 3. HOVER GLORY (Regal Upright Wingspan Showcase!)
        case 'hover_glory': {
          const ph = t * 3.6;
          const flap = Math.sin(ph);
          const lag = Math.sin(ph - 0.55);

          p.hipY = -252 - flap * 12;
          p.torsoTilt = 0.02;
          p.headTilt = -0.02;
          p.wingInnerAng = -0.32 + flap * 0.48;
          p.wingOuterAng = p.wingInnerAng - 0.12 + lag * 0.38;
          p.serpentsActive = 1.0;

          p.rUseFK = 1.0; p.rUpperArm = -0.30; p.rLowerArm = -0.05; p.rHandPose = 'fist';
          p.lUseFK = 1.0; p.lUpperArm = 0.28;  p.lLowerArm = 0.12;  p.lHandPose = 'fist';
          p.rThigh = -0.20; p.rShin = -0.22;
          p.lThigh = 0.24;  p.lShin = -0.10;
          break;
        }

        // 4. WING STORM GUST (Explosive Downstroke Hurricane Wave!)
        case 'wing_storm_gust': {
          const prog = this.autoCycleAction && this.actionProgress === 0 ? (elapsed * 0.72) % 1.0 : this.actionProgress;
          p.serpentsActive = 0.0;
          if (prog < 0.45) {
            const q = MathUtils.smoothstep(0, 0.45, prog);
            p.hipY = -252 - q * 16; p.torsoTilt = -0.08 * q;
            p.wingInnerAng = MathUtils.lerp(-0.2, -1.05, q);
            p.wingOuterAng = MathUtils.lerp(-0.3, -1.25, q);
            p.rUpperArm = MathUtils.lerp(-0.3, -1.1, q); p.rLowerArm = p.rUpperArm + 0.5;
            p.lUpperArm = MathUtils.lerp(0.3, 1.1, q);   p.lLowerArm = p.lUpperArm - 0.5;
          } else {
            const q = MathUtils.smoothstep(0.45, 1.0, prog);
            const snap = MathUtils.smoothstep(0.0, 0.32, q);
            p.hipY = MathUtils.lerp(-268, -242, snap); p.torsoTilt = MathUtils.lerp(-0.08, 0.22, snap);
            p.wingInnerAng = MathUtils.lerp(-1.05, 0.48, snap);
            p.wingOuterAng = MathUtils.lerp(-1.25, 0.65, snap);
            p.rUpperArm = MathUtils.lerp(-1.1, -0.25, snap); p.rLowerArm = 0.25;
            p.lUpperArm = MathUtils.lerp(1.1, 0.45, snap);   p.lLowerArm = 0.75;
            p.gustWave = Math.sin(q * Math.PI);
          }
          p.rHandPose = 'open_fierce'; p.lHandPose = 'open_fierce';
          break;
        }

        // 5. DEVOTIONAL NAMASKAR (Iconic Vishnu-Vahana Garuda Bhakti Bow!)
        case 'devotional_namaskar': {
          let f = 0;
          if (this.autoCycleAction && this.actionProgress === 0) {
            const cyc = elapsed % 6.6;
            if (cyc < 0.8) f = 0;
            else if (cyc < 2.0) f = MathUtils.smoothstep(0.8, 2.0, cyc);
            else if (cyc < 5.2) f = 1.0;
            else if (cyc < 6.2) f = 1.0 - MathUtils.smoothstep(5.2, 6.2, cyc);
          } else {
            f = MathUtils.smoothstep(0.04, 0.86, this.actionProgress);
          }
          const bow = MathUtils.smoothstep(0.55, 1.0, f);
          const ph = t * 2.8, flap = Math.sin(ph);

          p.serpentsActive = 0.0;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.6;
          p.lForearmFront = f > 0.08;
          p.hipY = -252 - flap * 8;
          p.torsoTilt = MathUtils.lerp(0.02, 0.14, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.16, bow);
          p.wingInnerAng = -0.45 + flap * 0.28;
          p.wingOuterAng = p.wingInnerAng - 0.15 + Math.sin(ph - 0.5) * 0.22;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.26; p.rLowerArm = 0.0; p.lUpperArm = 0.24; p.lLowerArm = 0.16;

          const hx = 14 + bow * 4, hy = -318 - flap * 6;
          p.rTargetX = MathUtils.lerp(-78, hx - 3, f); p.rTargetY = MathUtils.lerp(-238, hy, f); p.rBendDir = -1;
          p.lTargetX = MathUtils.lerp(78, hx + 3, f);  p.lTargetY = MathUtils.lerp(-238, hy, f); p.lBendDir = 1;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_fierce';
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_fierce';
          break;
        }

        // 6. WAR CRY SKY ROAR (Beak Wide Open + Full Flared Solar Wings!)
        case 'war_cry_roar': {
          const ph = t * 5.6, flap = Math.sin(ph);
          p.hipY = -264 - flap * 10;
          p.torsoTilt = -0.10;
          p.headTilt = -0.18;
          p.beakRoarBoost = 1.0;
          p.wingInnerAng = -0.62 + flap * 0.32;
          p.wingOuterAng = -0.58 + Math.sin(ph - 0.4) * 0.28;
          p.speedLines = 0.75;
          p.serpentsActive = 1.0;

          p.rUseFK = 1.0; p.rUpperArm = -0.95; p.rLowerArm = -0.35; p.rHandPose = 'fist';
          p.lUseFK = 1.0; p.lUpperArm = 0.95;  p.lLowerArm = 0.45;  p.lHandPose = 'fist';
          break;
        }
      }
      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE (ZERO COMPROMISE DETAILING!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const pal = LIGHTING_PRESETS[this.lightingMode] || LIGHTING_PRESETS.ocean_sunset;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 148;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const chest = { x: hip.x + sinT * 102, y: hip.y - cosT * 102 };
      const neckBase = { x: hip.x + sinT * torsoLen, y: hip.y - cosT * torsoLen };
      const headPivot = { x: neckBase.x + sinT * 22, y: neckBase.y - cosT * 22 + p.headNodY };

      const rShoulder = { x: neckBase.x - cosT * 54 - sinT * 14, y: neckBase.y - sinT * 54 + cosT * 14 };
      const lShoulder = { x: neckBase.x + cosT * 52 - sinT * 16, y: neckBase.y + sinT * 52 + cosT * 16 };
      const wingRootR = { x: neckBase.x - cosT * 26 - sinT * 22, y: neckBase.y - sinT * 26 + cosT * 22 };
      const wingRootL = { x: neckBase.x + cosT * 26 - sinT * 22, y: neckBase.y + sinT * 26 + cosT * 22 };

      const L1 = 82, L2 = 76;
      const resolveArm = (root, useFK, fku, fkl, tx, ty, bdir) => {
        const ik = MathUtils.solve2BoneIK(root, { x: tx, y: ty }, L1, L2, bdir);
        if (useFK <= 0.01) return ik;
        const m = { x: root.x + Math.sin(fku) * L1, y: root.y + Math.cos(fku) * L1 };
        const e = { x: m.x + Math.sin(fkl) * L2, y: m.y + Math.cos(fkl) * L2 };
        if (useFK >= 0.99) return { upperAng: fku, lowerAng: fkl, mid: m, end: e };
        const ua = MathUtils.lerp(ik.upperAng, fku, useFK), la = MathUtils.lerp(ik.lowerAng, fkl, useFK);
        const mm = { x: root.x + Math.sin(ua) * L1, y: root.y + Math.cos(ua) * L1 };
        return { upperAng: ua, lowerAng: la, mid: mm, end: { x: mm.x + Math.sin(la) * L2, y: mm.y + Math.cos(la) * L2 } };
      };

      const armL = resolveArm(lShoulder, p.lUseFK, p.lUpperArm, p.lLowerArm, p.lTargetX, p.lTargetY, p.lBendDir);
      const armR = resolveArm(rShoulder, p.rUseFK, p.rUpperArm, p.rLowerArm, p.rTargetX, p.rTargetY, p.rBendDir);

      // 1. SOLAR DIVINE SPEED AURA & OCEAN STREAMLINES
      if (this.showSolarAura || this.auraIntensity > 0.04) {
        this._drawSolarAuraAndSpeedLines(ctx, chest, p.speedLines, p.gustWave, t);
      }

      // 2. DENSE 3-TIER OVERLAPPING EAGLE-DEITY WINGS (Far Wing & Near Wing — ZERO COMB GAPS!)
      this._drawDenseLayeredEagleWing(ctx, wingRootL.x, wingRootL.y, 1, p.wingInnerAng, p.wingOuterAng, pal, true);
      this._drawDenseLayeredEagleWing(ctx, wingRootR.x, wingRootR.y, -1, p.wingInnerAng + 0.05, p.wingOuterAng + 0.05, pal, false);

      // 3. 7-FEATHER FANNED CRIMSON-GOLD EAGLE TAIL PLUME
      this._drawFannedTailPlume(ctx, hip, p.torsoTilt, pal, t);

      // 4. 16-POINT BILLOWING CRIMSON-GOLD ROYAL ANGAVASTRAM SCARF
      if (this.showAngavastram) {
        this._drawBillowingScarf(ctx, rShoulder, pal, t, p.speedLines);
      }

      // 5. FAR/LEFT MUSCULAR ARM (Both Arms & Full Sculpted Hands Always Drawn!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessGarudaArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true);
      }

      // 6. FEATHERED THIGHS, SCALY GOLDEN RAPTOR LEGS & 3-LAYER TALON-GRIPPED OCEAN NAGAS!
      const rHip = { x: hip.x - 24, y: hip.y + 12 }, lHip = { x: hip.x + 24, y: hip.y + 12 };
      const rKnee = { x: rHip.x + Math.sin(p.rThigh) * 86, y: rHip.y + Math.cos(p.rThigh) * 86 };
      const rTalon = { x: rKnee.x + Math.sin(p.rShin) * 84, y: rKnee.y + Math.cos(p.rShin) * 84 };
      const lKnee = { x: lHip.x + Math.sin(p.lThigh) * 86, y: lHip.y + Math.cos(p.lThigh) * 86 };
      const lTalon = { x: lKnee.x + Math.sin(p.lShin) * 84, y: lKnee.y + Math.cos(p.lShin) * 84 };

      // Back claws & legs -> Hooded Ocean Nagas -> Foreground Curved Obsidian Talons wrapping OVER serpents!
      this._drawRaptorLegAndBackClaws(ctx, lHip, lKnee, lTalon, p.lThigh, p.lShin, pal, true);
      this._drawRaptorLegAndBackClaws(ctx, rHip, rKnee, rTalon, p.rThigh, p.rShin, pal, false);

      const showNagasNow = this.showSerpents && p.serpentsActive > 0.5;
      if (showNagasNow) {
        this._drawScaledHoodedOceanNaga(ctx, lTalon.x + 4, lTalon.y + 8, 1, pal, t);
        this._drawScaledHoodedOceanNaga(ctx, rTalon.x - 4, rTalon.y + 8, -1, pal, t + 1.5);
      }
      this._drawFrontWrappingTalons(ctx, lTalon.x, lTalon.y, pal, true);
      this._drawFrontWrappingTalons(ctx, rTalon.x, rTalon.y, pal, false);

      // 7. UNIFIED SCULPTED MUSCULAR GOLDEN-IVORY TORSO & NECK (BEFORE Dhoti/Mekhala!)
      this._drawGarudaTorso(ctx, hip, torsoLen, p.torsoTilt, pal, t);

      // 8. ROYAL CRIMSON-GOLD PLEATED WARRIOR DHOTI & EMERALD-RUBY MEKHALA ON TOP!
      this._drawGarudaDhotiAndMekhala(ctx, hip, rKnee, lKnee, pal, t, p.speedLines);

      // 9. MAJESTIC FEATHERED EAGLE-DEITY HEAD, AQUILINE BEAK, BLAZING EYES & RATNA-MUKUT!
      this._drawGarudaHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);

      // 10. LEFT FOREARM IN FRONT OF CHEST (Devotional Namaskar ONLY!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true);
      }

      // 11. NEAR/RIGHT MUSCULAR ARM + FULL SCULPTED HAND!
      const rh = p.namaskarFactor > 0.78 ? 'none' : p.rHandPose;
      this._drawSeamlessGarudaArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false);

      // 12. UNIFIED JOINED DEVOTIONAL GARUDA NAMASKAR PALMS!
      if (p.namaskarFactor > 0.78) {
        this._drawGarudaNamaskarPalms(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. DENSE 3-TIER OVERLAPPING EAGLE-DEITY WING ENGINE (ZERO COMB GAPS!)
    // ------------------------------------------------------------------------
    _drawDenseLayeredEagleWing(ctx, sx, sy, side, innerAng, outerAng, pal, isBack) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(side, 1);

      const L1 = 154, L2 = 192;
      const ex = Math.cos(innerAng) * L1, ey = Math.sin(innerAng) * L1;
      const tx = ex + Math.cos(outerAng) * L2, ty = ey + Math.sin(outerAng) * L2;

      // Helper: Draws ONE Lush Broad Curved Eagle Feather with Central Quill (Rachis) & Specular Edge!
      const drawPlumeFeather = (bx, by, len, ang, halfW, gradStops, strokeCol) => {
        const fx = bx + Math.cos(ang) * len;
        const fy = by + Math.sin(ang) * len;
        const nx = -Math.sin(ang), ny = Math.cos(ang);

        const fg = ctx.createLinearGradient(bx, by, fx, fy);
        fg.addColorStop(0, gradStops[0]);
        fg.addColorStop(0.55, gradStops[1]);
        fg.addColorStop(0.85, gradStops[2]);
        fg.addColorStop(1, gradStops[3]);

        ctx.fillStyle = fg;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.45;
        ctx.beginPath();
        ctx.moveTo(bx - nx * (halfW * 0.65), by - ny * (halfW * 0.65));
        // Broad full overlapping scalloped vane curves (ZERO skinny needle spikes!)
        ctx.bezierCurveTo(
          bx + Math.cos(ang) * len * 0.35 - nx * (halfW * 1.15), by + Math.sin(ang) * len * 0.35 - ny * (halfW * 1.15),
          bx + Math.cos(ang) * len * 0.78 - nx * (halfW * 0.95), by + Math.sin(ang) * len * 0.78 - ny * (halfW * 0.95),
          fx, fy
        );
        ctx.bezierCurveTo(
          bx + Math.cos(ang) * len * 0.78 + nx * (halfW * 0.92), by + Math.sin(ang) * len * 0.78 + ny * (halfW * 0.92),
          bx + Math.cos(ang) * len * 0.35 + nx * (halfW * 1.05), by + Math.sin(ang) * len * 0.35 + ny * (halfW * 1.05),
          bx + nx * (halfW * 0.65), by + ny * (halfW * 0.65)
        );
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Delicate Golden Central Feather Quill (Rachis)
        ctx.strokeStyle = 'rgba(255, 240, 175, 0.45)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(MathUtils.lerp(bx, fx, 0.86), MathUtils.lerp(by, fy, 0.86));
        ctx.stroke();
      };

      // LAYER 0: Solid Under-Wing Plumage Backing (Mathematically guarantees ZERO empty sky gaps!)
      const webG = ctx.createLinearGradient(0, 0, tx, ty + 140);
      webG.addColorStop(0, pal.wingDeep);
      webG.addColorStop(0.55, isBack ? pal.wingDeep : pal.wingCrimson);
      webG.addColorStop(1, pal.wingVermilion);
      ctx.fillStyle = webG;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(ex, ey - 4);
      ctx.lineTo(tx, ty);
      ctx.quadraticCurveTo(ex + 60, ey + 115, ex - 20, ey + 135);
      ctx.quadraticCurveTo(30, 125, -10, 75);
      ctx.closePath();
      ctx.fill();

      // LAYER 1: 12 Broad Overlapping Primary & Inner-Primary Flight Feathers!
      const pStops = isBack
        ? [pal.wingDeep, '#8F1610', pal.wingVermilion, pal.wingAmber]
        : [pal.wingDeep, pal.wingCrimson, pal.wingVermilion, pal.wingGoldTip];

      // Inner Wing Trailing Primaries (6 broad lush overlapping plumes)
      for (let i = 0; i < 6; i++) {
        const f = i / 5;
        const bx = MathUtils.lerp(18, ex, f), by = MathUtils.lerp(16, ey + 18, f);
        const ang = innerAng + MathUtils.lerp(1.75, 1.48, f);
        const len = MathUtils.lerp(126, 168, f);
        drawPlumeFeather(bx, by, len, ang, 23, pStops, '#420806');
      }
      // Outer Wing Sweeping Primary Pinions (8 broad overlapping eagle tip feathers!)
      for (let i = 0; i < 8; i++) {
        const f = i / 7;
        const bx = MathUtils.lerp(ex, tx, f), by = MathUtils.lerp(ey + 12, ty + 2, f);
        const ang = outerAng + MathUtils.lerp(1.42, 0.14, Math.pow(f, 0.88));
        const len = MathUtils.lerp(174, 152, Math.abs(f - 0.55) * 1.15);
        const hw = MathUtils.lerp(22, 16, f);
        drawPlumeFeather(bx, by, len, ang, hw, pStops, '#420806');
      }

      // LAYER 2: 11 Overlapping Mid-Wing Secondary Covert Feathers (Rich Crimson-Amber Layering!)
      const sStops = isBack
        ? ['#7A150E', '#B52B14', '#E08220', '#F5CC6E']
        : [pal.wingCrimson, pal.wingVermilion, pal.wingAmber, pal.wingGoldTip];

      for (let i = 0; i < 11; i++) {
        const f = i / 10;
        let bx, by, baseA;
        if (f < 0.5) {
          const u = f / 0.5;
          bx = MathUtils.lerp(8, ex, u); by = MathUtils.lerp(6, ey + 4, u);
          baseA = innerAng + MathUtils.lerp(1.65, 1.38, u);
        } else {
          const u = (f - 0.5) / 0.5;
          bx = MathUtils.lerp(ex, MathUtils.lerp(ex, tx, 0.84), u);
          by = MathUtils.lerp(ey + 4, MathUtils.lerp(ey, ty, 0.84), u);
          baseA = outerAng + MathUtils.lerp(1.32, 0.42, u);
        }
        const len = MathUtils.lerp(95, 118, Math.sin(f * Math.PI * 0.8 + 0.25));
        drawPlumeFeather(bx, by, len, baseA, 20, sStops, '#4A0C06');
      }

      // LAYER 3: Plush Upper Golden-Bronze Wing Mantle (8 Scalloped Leading-Edge Shoulder Feathers!)
      const mStops = isBack
        ? ['#9E5C10', '#C9841C', '#E8B84A', '#FFF0A8']
        : ['#B86B10', '#EB9E24', '#FCD258', '#FFFAD0'];

      for (let i = 0; i < 8; i++) {
        const f = i / 7;
        const bx = f < 0.55 ? MathUtils.lerp(-4, ex, f / 0.55) : MathUtils.lerp(ex, MathUtils.lerp(ex, tx, 0.55), (f - 0.55) / 0.45);
        const by = f < 0.55 ? MathUtils.lerp(-6, ey - 4, f / 0.55) : MathUtils.lerp(ey - 4, MathUtils.lerp(ey, ty, 0.55), (f - 0.55) / 0.45);
        const ang = (f < 0.55 ? innerAng : outerAng) + MathUtils.lerp(1.55, 0.72, f);
        drawPlumeFeather(bx, by, MathUtils.lerp(64, 52, f), ang, 17.5, mStops, '#592B06');
      }

      // Ornate Golden Sculpted Wing-Edge Rim Highlight (Soft organic plumage edge — NOT a stiff metal bar!)
      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * (isBack ? 0.45 : 0.82);
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(4, -10);
      ctx.quadraticCurveTo(ex * 0.55, ey * 0.55 - 12, ex, ey - 8);
      ctx.quadraticCurveTo((ex + tx) * 0.5, (ey + ty) * 0.5 - 8, tx, ty - 2);
      ctx.stroke();

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. SEAMLESS MUSCULAR GARUDA ARMS & FULL SCULPTED 5-FINGERED HANDS!
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0); ctx.bezierCurveTo(-w1, len * 0.30, -w2, len * 0.68, -w3, len);
      ctx.lineTo(w3, len); ctx.bezierCurveTo(w2, len * 0.68, w1, len * 0.30, w0, 0);
      ctx.closePath(); ctx.restore();
    }

    _makeSkinGrad(ctx, bodyX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyX - span, refY - 20, bodyX + span, refY + 24);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow); g.addColorStop(0.5, pal.skinCelShadow); g.addColorStop(1, pal.skinBase);
      } else {
        g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);
      }
      return g;
    }

    _strokeShoulderOuter(ctx, sh, el, r, isBack) {
      const dx = el.x - sh.x, dy = el.y - sh.y, len = Math.hypot(dx, dy) || 1;
      ctx.beginPath();
      if (!isBack) ctx.arc(sh.x, sh.y, r, Math.PI * 0.55, Math.PI * 1.56);
      else ctx.arc(sh.x, sh.y, r, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();

      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-21, 4); ctx.bezierCurveTo(-22, len * 0.3, -18, len * 0.68, -15, len);
      ctx.moveTo(19, 20); ctx.bezierCurveTo(23, len * 0.35, 19, len * 0.68, 15, len);
      ctx.stroke(); ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, 20.5, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, 15, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, 21, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, 20.8, 22.5, 18.5, 15.3); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 15.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, 15, 18, 14, 10); ctx.stroke(); ctx.restore();
      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, 15.2, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, 15.2, 18.2, 14.2, 10.2); ctx.fill(); ctx.restore();
      const cx = MathUtils.lerp(el.x, wr.x, 0.85), cy = MathUtils.lerp(el.y, wr.y, 0.85);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      this._drawGoldBand(ctx, 0, 0, 23, 10, '#14A85E', '#A8FFD4', '#064725'); ctx.restore();
      if (pose && pose !== 'none') this._drawGarudaHand(ctx, wr, la, pose, pal, isBack);
    }

    _drawSeamlessGarudaArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack) {
      const shR = isBack ? 20 : 21.5, elR = 15, wrR = 10;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 18, 14, wrR); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.2, 22.8, 18.5, elR + 0.4); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 18.2, 14.2, wrR + 0.2); ctx.fill(); ctx.restore();

      // Clipped Forearm Contour Cel Shading
      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, 18, 14, wrR); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-6, -6);
      ctx.bezierCurveTo(-10, fLen * 0.35, -8, fLen * 0.72, -5, fLen + 6); ctx.lineTo(-22, fLen + 6); ctx.closePath(); ctx.fill();
      ctx.restore();

      // Ornate Golden Keyur Armlet & Kankana Wristband!
      const kx = MathUtils.lerp(sh.x, el.x, 0.44), ky = MathUtils.lerp(sh.y, el.y, 0.44);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      this._drawGoldBand(ctx, 0, 0, 44, 11, '#D91818', '#FFA8A8', '#5E0404'); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.85), cy = MathUtils.lerp(el.y, wr.y, 0.85);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      this._drawGoldBand(ctx, 0, 0, 23, 10, '#14A85E', '#A8FFD4', '#064725'); ctx.restore();

      // FULL SCULPTED 5-FINGERED WARRIOR HAND!
      if (pose && pose !== 'none') this._drawGarudaHand(ctx, wr, la, pose, pal, isBack);
    }

    _drawGarudaHand(ctx, wrist, ang, pose, pal, isBack) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 30, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';

      if (pose === 'fist') {
        ctx.beginPath();
        ctx.moveTo(-10, -2); ctx.quadraticCurveTo(-14, 10, -11, 21);
        ctx.quadraticCurveTo(-1, 26, 11, 22); ctx.quadraticCurveTo(14, 10, 10, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 11); ctx.lineTo(-4, 22); ctx.moveTo(2, 11); ctx.lineTo(2, 23); ctx.moveTo(7, 10); ctx.lineTo(7, 21); ctx.stroke();
        ctx.fillStyle = pal.skinWarm;
        ctx.beginPath(); ctx.moveTo(-11, 4); ctx.quadraticCurveTo(2, 3, 7, 9); ctx.quadraticCurveTo(6, 14, -8, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        // Powerful Sculpted Open Eagle-Warrior Hand (5 Tapered Fingers!)
        ctx.beginPath();
        ctx.moveTo(-9, -2); ctx.lineTo(-12, 10);
        ctx.quadraticCurveTo(-19, 14, -16, 20); ctx.quadraticCurveTo(-10, 22, -7, 15);
        ctx.lineTo(-6, 31); ctx.quadraticCurveTo(-1.5, 34, 0.5, 27);
        ctx.lineTo(3, 33); ctx.quadraticCurveTo(7.5, 34, 8, 25);
        ctx.lineTo(12, 26); ctx.quadraticCurveTo(15, 22, 11, 9);
        ctx.lineTo(9, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawGarudaNamaskarPalms(ctx, cx, cy, tilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt * 0.4 + 0.04);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
      ctx.fillStyle = this._makeSkinGrad(ctx, 5, -20, 38, pal, true);
      ctx.beginPath(); ctx.moveTo(-2, 8); ctx.quadraticCurveTo(11, 6, 14, -6);
      ctx.bezierCurveTo(16, -22, 13, -40, 6, -49); ctx.quadraticCurveTo(2, -51, 0, -42); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = this._makeSkinGrad(ctx, -5, -20, 38, pal, false);
      ctx.beginPath(); ctx.moveTo(-10, 6); ctx.bezierCurveTo(-15, -5, -11, -24, -4, -42);
      ctx.quadraticCurveTo(1, -51, 5, -48); ctx.bezierCurveTo(9, -34, 9, -14, 5, 5); ctx.quadraticCurveTo(-2, 12, -10, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. SCULPTED TORSO, PLEATED CRIMSON DHOTI, TAIL PLUME & BILLOWING SCARF!
    // ------------------------------------------------------------------------
    _drawGarudaTorso(ctx, hip, torsoLen, tilt, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -torsoLen, headY = topY - 22, waistW = 42, chestW = 64, neckW = 20;

      const g = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = g; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 14);
      ctx.bezierCurveTo(-waistW - 6, -36, -chestW - 6, -90, -chestW, topY + 18);
      ctx.bezierCurveTo(-48, topY - 2, -28, topY - 6, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(28, topY - 6, 46, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -88, waistW + 5, -36, waistW - 2, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.36;
      ctx.beginPath(); ctx.ellipse(1, headY + 4, 24, 12, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(-chestW - 10, topY - 10); ctx.lineTo(-22, topY - 10);
      ctx.bezierCurveTo(-42, topY + 34, -44, -72, -24, 18); ctx.lineTo(-chestW - 10, 18); ctx.closePath(); ctx.fill();

      // Sculpted Pectorals, Abs & Clavicles
      const pecY = topY + 58;
      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.36; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-44, pecY - 4); ctx.quadraticCurveTo(-22, pecY + 11, -2, pecY + 1);
      ctx.moveTo(46, pecY - 4);  ctx.quadraticCurveTo(24, pecY + 11, 4, pecY + 1);
      ctx.moveTo(1, topY + 24);  ctx.lineTo(1, -14);
      ctx.moveTo(-20, -64); ctx.quadraticCurveTo(-21, -38, -16, -12);
      ctx.moveTo(22, -64);  ctx.quadraticCurveTo(23, -38, 18, -12);
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(19, headY + 4); ctx.bezierCurveTo(30, topY - 4, 48, topY + 2, chestW - 3, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -88, waistW + 3, -36, waistW - 2, 8); ctx.stroke();
      ctx.restore();

      // Sacred White Janeu
      ctx.strokeStyle = '#FFF9E8'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-26, topY + 1); ctx.bezierCurveTo(-14, topY + 44, 16, -68, waistW - 5, 2); ctx.stroke();

      // Ornate Vedic Emerald & Gold Garuda Kantha Haar + Second Mala!
      const goldG = ctx.createLinearGradient(-34, topY, 34, topY + 46);
      goldG.addColorStop(0, '#784406'); goldG.addColorStop(0.32, '#F8C94E'); goldG.addColorStop(0.55, '#FFF8D4'); goldG.addColorStop(1, '#6E3E05');
      ctx.strokeStyle = goldG; ctx.lineWidth = 7.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(1, topY + 10, 31, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
      ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.1; ctx.stroke();

      ctx.strokeStyle = goldG; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.arc(1, topY + 14, 45, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
      this._drawJewel(ctx, 1, topY + 42, 6.2, 7.6, '#14A85E', '#A8FFD4', '#064725');
      this._drawJewel(ctx, 1, topY + 59, 4.6, 4.6, '#D91818', '#FFA8A8', '#5E0404');
      ctx.restore();
    }

    _drawGarudaDhotiAndMekhala(ctx, hip, rK, lK, pal, t, speedLines) {
      ctx.save();
      const wave = Math.sin(t * (3.8 + speedLines * 4)) * (10 + speedLines * 10) * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 62, hip.y, hip.x + 62, hip.y + 92);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.35, pal.dhotiShadow); dg.addColorStop(0.75, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      // Far Thigh Wrap
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 4, hip.y - 4); ctx.lineTo(hip.x + 48, hip.y - 4);
      ctx.bezierCurveTo(hip.x + 64, hip.y + 32, lK.x + 26, lK.y - 8, lK.x + 18, lK.y + 8);
      ctx.quadraticCurveTo(lK.x - 6, lK.y + 14, hip.x + 2, hip.y + 52); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.dhotiDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      // Near Thigh Wrap
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 50, hip.y - 4); ctx.lineTo(hip.x + 12, hip.y - 4);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 48, rK.x + 16, rK.y + 8);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 16, rK.x - 24, rK.y + 2);
      ctx.bezierCurveTo(hip.x - 66, hip.y + 34, hip.x - 60, hip.y + 12, hip.x - 50, hip.y - 4); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.dhotiDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      // Flowing Central Pleated Kachha Streaming Dynamically Back in Flight!
      const drag = speedLines * -0.95;
      const tipX = hip.x + Math.sin(drag) * 116 + wave, tipY = hip.y + Math.cos(drag) * 116;
      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath(); ctx.moveTo(hip.x - 15, hip.y + 2); ctx.lineTo(hip.x + 16, hip.y + 2);
      ctx.quadraticCurveTo((hip.x + tipX) * 0.5 + 16, (hip.y + tipY) * 0.5, tipX + 14, tipY);
      ctx.quadraticCurveTo(tipX, tipY + 12, tipX - 14, tipY - 4);
      ctx.quadraticCurveTo((hip.x + tipX) * 0.5 - 16, (hip.y + tipY) * 0.5, hip.x - 15, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.dhotiDeep; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.6; ctx.stroke();

      // Ornate Golden Mekhala Belt ON TOP of Waist!
      this._drawGoldBand(ctx, hip.x, hip.y - 4, 98, 15, '#14A85E', '#A8FFD4', '#064725');
      ctx.restore();
    }

    _drawFannedTailPlume(ctx, hip, tilt, pal, t) {
      ctx.save();
      ctx.translate(hip.x - 12, hip.y + 28);
      ctx.rotate(tilt + 0.42 + Math.sin(t * 4.0) * 0.06);
      for (let i = -3; i <= 3; i++) {
        ctx.save(); ctx.rotate(i * 0.14);
        const len = 148 - Math.abs(i) * 12;
        const fg = ctx.createLinearGradient(0, 0, 0, len);
        fg.addColorStop(0, pal.wingDeep); fg.addColorStop(0.55, pal.wingCrimson);
        fg.addColorStop(0.84, pal.wingAmber); fg.addColorStop(1, pal.wingGoldTip);
        ctx.fillStyle = fg; ctx.strokeStyle = '#420806'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.bezierCurveTo(-20, len * 0.5, -16, len * 0.85, 0, len);
        ctx.bezierCurveTo(16, len * 0.85, 20, len * 0.5, 10, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 240, 175, 0.45)'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, len * 0.84); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawBillowingScarf(ctx, rSh, pal, t, speedLines) {
      ctx.save();
      const wind = Math.max(0.5, this.windStrength) + speedLines * 1.1;
      const dir = this.windDirection;
      const sx = rSh.x - 6, sy = rSh.y + 2;
      const steps = 14, spine = [], topPts = [], botPts = [];
      const reachX = dir * (155 + wind * 52), dropY = MathUtils.lerp(185, 58, speedLines);

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = sx + reachX * u;
        const py = sy + dropY * u + Math.sin(u * 4.8 - t * (3.6 + speedLines * 3.2)) * (12 + wind * 8) * u;
        const hw = MathUtils.lerp(14, 24, u) * (0.86 + 0.14 * Math.cos(u * 5.0 - t * 2));
        spine.push({ x: px, y: py, hw });
      }
      for (let i = 0; i <= steps; i++) {
        const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(steps, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
        botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
      }

      const sg = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
      sg.addColorStop(0, pal.dhotiShadow); sg.addColorStop(0.5, pal.dhotiLight); sg.addColorStop(1, pal.dhotiBase);
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y); ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.0; ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. FEATHERED EAGLE-DEITY HEAD, AQUILINE BEAK, BLAZING EYES & RATNA-MUKUT!
    // ------------------------------------------------------------------------
    _drawGarudaHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // 1. Lush Layered Sweeping Back Head-Crest Feathers (Crimson-Gold Regal Plumes!)
      for (let i = 0; i < 5; i++) {
        const oy = -58 + i * 10;
        const len = 54 - i * 4;
        const wave = Math.sin(t * 5.2 + i * 0.8) * 4;
        const cg = ctx.createLinearGradient(-16, oy, -16 - len, oy + 12);
        cg.addColorStop(0, pal.wingCrimson); cg.addColorStop(0.65, pal.wingVermilion); cg.addColorStop(1, pal.wingGoldTip);
        ctx.fillStyle = cg; ctx.strokeStyle = '#470906'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-18, oy - 6); ctx.quadraticCurveTo(-18 - len * 0.6, oy - 12 + wave, -18 - len, oy + 6 + wave);
        ctx.quadraticCurveTo(-18 - len * 0.5, oy + 10 + wave, -16, oy + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // 2. Sculpted Golden Makara-Kundals Hanging Beneath Feathered Cheekbone!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 28, -22);
        ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.arc(side * 2, 8, 7.2, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.0; ctx.stroke();
        ctx.fillStyle = '#14A85E'; ctx.beginPath(); ctx.arc(side * 2, 16.5, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // 3. Sculpted Noble Garuda Cranium & Feathered Cheekbone Silhouette!
      const hg = ctx.createLinearGradient(-30, -64, 34, -6);
      hg.addColorStop(0, pal.headShadow); hg.addColorStop(0.32, pal.headMid); hg.addColorStop(0.84, pal.headLight); hg.addColorStop(1, pal.headLight);
      ctx.fillStyle = hg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, -70); ctx.bezierCurveTo(26, -70, 32, -52, 31, -34);
      ctx.bezierCurveTo(32, -16, 22, -2, 10, 4); ctx.quadraticCurveTo(0, 8, -12, 4);
      // Feathered jawline cheek tufts sweeping cleanly into sculpted chin!
      ctx.lineTo(-28, -6); ctx.lineTo(-24, -14); ctx.lineTo(-34, -22); ctx.lineTo(-28, -32);
      ctx.bezierCurveTo(-31, -52, -25, -70, 0, -70); ctx.closePath(); ctx.fill(); ctx.stroke();

      // 4. ARTICULATED SCULPTED AQUILINE GOLDEN EAGLE BEAK (Opens in Roar / Speech!)
      const visOpen = this.viseme === 'A' ? 0.8 : (this.viseme === 'O' ? 0.6 : (this.viseme === 'E' ? 0.45 : 0));
      const beakOpen = MathUtils.clamp(Math.max(this._curExpr.beakOpen, p.beakRoarBoost, visOpen), 0, 1);

      const bg = ctx.createLinearGradient(4, -38, 48, -10);
      bg.addColorStop(0, pal.beakLight); bg.addColorStop(0.45, pal.beakMid); bg.addColorStop(1, pal.beakDark);

      // Open Mouth Interior & Eagle Tongue when Roaring!
      if (beakOpen > 0.1) {
        ctx.fillStyle = '#4A0D10';
        ctx.beginPath(); ctx.moveTo(6, -20); ctx.lineTo(38, -16); ctx.lineTo(30, -8 + beakOpen * 14); ctx.lineTo(6, -12 + beakOpen * 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#C9444B';
        ctx.beginPath(); ctx.ellipse(18, -12 + beakOpen * 7, 10, 3.2, 0.2, 0, Math.PI * 2); ctx.fill();
      }

      // Articulated Lower Mandible Beak
      ctx.save(); ctx.translate(6, -16); ctx.rotate(beakOpen * 0.42);
      ctx.fillStyle = pal.beakDark; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(22, -2, 30, 2); ctx.quadraticCurveTo(18, 10, -2, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Sculpted Upper Hooked Aquiline Raptor Beak (Majestic Curved Golden Bridge!)
      ctx.fillStyle = bg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(2, -36);
      ctx.bezierCurveTo(28, -42, 52, -30, 48, -8); // Sharp noble hooked golden eagle tip!
      ctx.quadraticCurveTo(38, -18, 28, -17);
      ctx.quadraticCurveTo(14, -15, 2, -18);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Specular Highlight along Upper Beak Bridge + Raptor Nostril Slit!
      ctx.strokeStyle = '#FFFCE0'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(10, -34); ctx.quadraticCurveTo(30, -35, 42, -24); ctx.stroke();
      ctx.fillStyle = pal.outline;
      ctx.beginPath(); ctx.ellipse(16, -28, 3.2, 1.4, -0.25, 0, Math.PI * 2); ctx.fill();

      // 5. BLAZING MIRRORED GOLDEN-AMBER PREDATOR EYES & FIERCE BROW RIDGE!
      let blink = 0;
      const cyc = t % 4.5;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (cyc > 4.34) blink = Math.sin(((cyc - 4.34) / 0.16) * Math.PI);
      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - Math.max(blink, p.devotionalEyes * 0.65)), 0, 1);

      for (const E of [{ cx: -10, cy: -42, side: -1 }, { cx: 17, cy: -42, side: 1 }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.0, eh = 4.6 * openF;
        if (openF > 0.1) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.8); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.25, ew * 0.5, -eh * 1.25, ew, -1.2);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.05, -ew * 0.4, eh * 1.05, -ew, 0.8); ctx.closePath();
          ctx.fillStyle = '#FFF5B8'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5 + 0.5;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.3;
          const ig = ctx.createRadialGradient(px, py, 0.8, px, py, 4.6);
          ig.addColorStop(0, '#FFFDE0'); ig.addColorStop(0.5, '#F5A618'); ig.addColorStop(1, '#8A2802');
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#120602'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.4 * E.side, py - 1.2, 1.3, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = '#240B03'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(-ew - 0.4, 0.8); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.28, ew * 0.5, -eh * 1.28, ew + 1.0, -1.4); ctx.stroke();
        } else {
          ctx.strokeStyle = '#240B03'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.quadraticCurveTo(0, 3.2, ew, 0); ctx.stroke();
        }
        // Fierce Sculpted Golden-Crimson Eagle Brow Crest!
        const dip = this._curExpr.browAng * 4.2;
        ctx.fillStyle = pal.wingCrimson; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-9, -7 + dip); ctx.lineTo(2, -11); ctx.lineTo(13, -10 - dip * 0.4);
        ctx.lineTo(12, -5 - dip * 0.3); ctx.lineTo(-9, -3.5 + dip); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Sacred Vaishnava Tilak on Forehead
      ctx.strokeStyle = '#FFF9E8'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(-1, -57); ctx.quadraticCurveTo(-0.5, -48, 2.5, -46.5); ctx.quadraticCurveTo(5.5, -48, 6, -57); ctx.stroke();
      ctx.fillStyle = '#D91818'; ctx.beginPath(); ctx.moveTo(2.5, -58); ctx.lineTo(4.5, -51); ctx.lineTo(2.5, -48); ctx.lineTo(0.5, -51); ctx.closePath(); ctx.fill();

      // 6. TOWERING MULTI-TIER CARVED GOLDEN VEDIC RATNA-MUKUT (Faceted Emerald & Rubies!)
      const cg = ctx.createLinearGradient(-32, -148, 32, -52);
      cg.addColorStop(0, '#6E3E05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5E3203');
      ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.6;

      // Sweeping Winged Crown Side Finials
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx * 24, -62); ctx.quadraticCurveTo(sx * 44, -74, sx * 42, -96); ctx.quadraticCurveTo(sx * 30, -86, sx * 22, -82); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-33, -54); ctx.quadraticCurveTo(0, -64, 33, -54); ctx.lineTo(30, -76); ctx.quadraticCurveTo(0, -86, -30, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-25, -76); ctx.bezierCurveTo(-27, -100, -16, -118, -11, -122); ctx.lineTo(12, -122); ctx.bezierCurveTo(17, -118, 28, -100, 26, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-11, -122); ctx.quadraticCurveTo(0, -150, 0.5, -152); ctx.quadraticCurveTo(1, -150, 12, -122); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Individual Faceted Crown Jewels (Separate beginPath each!)
      this._drawJewel(ctx, 1, -68, 5.6, 7.0, '#D91818', '#FFA8A8', '#5E0404');
      this._drawJewel(ctx, 1, -98, 4.4, 5.4, '#14A85E', '#A8FFD4', '#064725');
      this._drawJewel(ctx, -16, -67, 2.8, 3.2, '#14A85E', '#A8FFD4', '#064725');
      this._drawJewel(ctx,  18, -67, 2.8, 3.2, '#14A85E', '#A8FFD4', '#064725');
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. FEATHERED THIGHS, SCALY RAPTOR LEGS, 3-LAYER TALONS & HOODED NAGAS!
    // ------------------------------------------------------------------------
    _drawRaptorLegAndBackClaws(ctx, hipPt, kneePt, talonPt, thighAng, shinAng, pal, isBack) {
      // Feathered Muscular Upper Thigh -> Scalloped Plumage Cuff -> Scaly Golden Raptor Shin!
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 24, 26, 20, 16); ctx.stroke();
      this._buildSeg(ctx, kneePt, talonPt, 14, 12, 9.5, 8.5); ctx.stroke(); ctx.restore();

      // Feathered White-Gold Thigh Fill
      ctx.save(); ctx.fillStyle = isBack ? pal.headShadow : pal.headMid;
      this._buildSeg(ctx, hipPt, kneePt, 24.2, 26.2, 20.2, 16.2); ctx.fill(); ctx.restore();

      // Scaly Golden Raptor Lower Leg
      const sg = ctx.createLinearGradient(kneePt.x - 14, kneePt.y, talonPt.x + 14, talonPt.y);
      sg.addColorStop(0, isBack ? '#8F5008' : '#D98E1A'); sg.addColorStop(0.55, isBack ? '#BD7612' : '#FFE066'); sg.addColorStop(1, '#784004');
      ctx.save(); ctx.fillStyle = sg;
      this._buildSeg(ctx, kneePt, talonPt, 14.2, 12.2, 9.7, 8.7); ctx.fill(); ctx.restore();

      // Scalloped Thigh Feather Cuff over Knee + Golden Nupur Anklet!
      ctx.save(); ctx.translate(kneePt.x, kneePt.y); ctx.rotate(-thighAng);
      ctx.fillStyle = pal.wingVermilion; ctx.strokeStyle = '#4A0A06'; ctx.lineWidth = 1.4;
      for (const ox of [-10, 0, 10]) {
        ctx.beginPath(); ctx.moveTo(ox - 7, -8); ctx.quadraticCurveTo(ox, 12, ox + 7, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, talonPt.x, 0.84), ay = MathUtils.lerp(kneePt.y, talonPt.y, 0.84);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, 22, 9, '#D91818', '#FFA8A8', '#5E0404'); ctx.restore();

      // Back Hallux Claw (Behind Serpent Body!)
      ctx.save(); ctx.translate(talonPt.x, talonPt.y);
      ctx.fillStyle = '#2B1506'; ctx.strokeStyle = '#120802'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-24, 10, -14, 26); ctx.quadraticCurveTo(-12, 12, -2, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawFrontWrappingTalons(ctx, tx, ty, pal, isBack) {
      // Three Curved Golden-Scaled Eagle Toes with Razor Obsidian Claws Wrapping OVER Nagas!
      ctx.save(); ctx.translate(tx, ty);
      for (const toe of [{ ox: -8, dx: -14, dy: 26 }, { ox: 0, dx: 2, dy: 30 }, { ox: 8, dx: 18, dy: 25 }]) {
        // Golden Scaled Toe Segment
        ctx.strokeStyle = '#4A2404'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(toe.ox, 0); ctx.quadraticCurveTo(toe.ox + toe.dx * 0.7, toe.dy * 0.55, toe.ox + toe.dx * 0.45, toe.dy * 0.85); ctx.stroke();
        ctx.strokeStyle = isBack ? '#C98418' : '#FAD055'; ctx.lineWidth = 4.6; ctx.stroke();

        // Sharp Curved Obsidian Raptor Talon Tip!
        const cx = toe.ox + toe.dx * 0.45, cy = toe.dy * 0.85;
        ctx.fillStyle = '#1A0D06'; ctx.strokeStyle = '#080402'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(cx - 3, cy - 2); ctx.quadraticCurveTo(cx + toe.dx * 0.25, cy + 12, cx - 2, cy + 14);
        ctx.quadraticCurveTo(cx + 2, cy + 6, cx + 3, cy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawScaledHoodedOceanNaga(ctx, gx, gy, dir, pal, t) {
      // Intricately Scaled Writhing Hooded Cobra Ocean Serpent Clutched in Garuda's Talons!
      ctx.save();
      const segs = 18, pts = [];
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const sx = gx + dir * (u - 0.36) * 215;
        const sy = gy + Math.sin(u * 6.8 - t * 6.8 + dir) * (16 + u * 24) + u * 36;
        const r = u < 0.15 ? MathUtils.lerp(7, 11, u / 0.15) : MathUtils.lerp(11, 2.5, (u - 0.15) / 0.85);
        pts.push({ x: sx, y: sy, r });
      }

      // Build Tapered Smooth Organic Serpent Body Contour!
      const lp = [], rp = [];
      for (let i = 0; i <= segs; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(segs, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].r, y: pts[i].y + ny * pts[i].r });
        rp.push({ x: pts[i].x - nx * pts[i].r, y: pts[i].y - ny * pts[i].r });
      }

      const sg = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[segs].x, pts[segs].y);
      sg.addColorStop(0, pal.nagaDark); sg.addColorStop(0.38, pal.nagaMid); sg.addColorStop(0.75, pal.nagaLight); sg.addColorStop(1, pal.nagaDark);

      ctx.fillStyle = sg; ctx.strokeStyle = pal.nagaDark; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i <= segs; i++) ctx.lineTo(lp[i].x, lp[i].y);
      for (let i = segs; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Golden-Cream Segmented Ventral Belly Scales & Dorsal Diamond Markings!
      ctx.strokeStyle = pal.nagaBelly; ctx.globalAlpha = 0.72; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(rp[1].x, rp[1].y);
      for (let i = 2; i < segs - 1; i++) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.stroke();

      ctx.fillStyle = '#FFE47A'; ctx.globalAlpha = 0.55;
      for (let i = 2; i < segs - 2; i += 2) {
        ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, pts[i].r * 0.36, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // FLARED HOODED COBRA HEAD WITH GLOWING EYES, FANGS & FLICKERING FORKED TONGUE!
      const h = pts[0], n = pts[1];
      const ang = Math.atan2(h.y - n.y, h.x - n.x);
      ctx.save(); ctx.translate(h.x, h.y); ctx.rotate(ang);

      // Flared Cobra Hood with Golden Spectacle Markings!
      ctx.fillStyle = pal.nagaMid; ctx.strokeStyle = pal.nagaDark; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-14, 0); ctx.bezierCurveTo(-18, -22, 6, -24, 14, -8);
      ctx.lineTo(14, 8); ctx.bezierCurveTo(6, 24, -18, 22, -14, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#FFE47A'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-4, -10, 4, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(-4, 10, 4, 0, Math.PI * 2); ctx.stroke();

      // Sculpted Snarling Cobra Head, Fangs & Blazing Amber Eyes!
      ctx.fillStyle = pal.nagaLight; ctx.strokeStyle = pal.nagaDark; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.ellipse(8, 0, 14, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#FFE84D';
      ctx.beginPath(); ctx.arc(12, -4.2, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(12,  4.2, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#120602';
      ctx.beginPath(); ctx.arc(12.5, -4.2, 1.1, 0, Math.PI * 2); ctx.arc(12.5, 4.2, 1.1, 0, Math.PI * 2); ctx.fill();

      // Flickering Forked Crimson Tongue!
      const flick = Math.sin(t * 16 + dir) > 0 ? 1.0 : 0.45;
      ctx.strokeStyle = '#FF2828'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(22 + 15 * flick, 0);
      ctx.moveTo(22 + 15 * flick, 0); ctx.lineTo(22 + 21 * flick, -4.5);
      ctx.moveTo(22 + 15 * flick, 0); ctx.lineTo(22 + 21 * flick,  4.5); ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. SOLAR AURA, OCEAN SPEED LINES, WING GUST WAVE & GOLD JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawSolarAuraAndSpeedLines(ctx, chest, speedLines, gustWave, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 4.2) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 30, 24, chest.x, chest.y - 30, 340 * pulse);
      g.addColorStop(0, `rgba(255, 244, 175, ${0.50 * Math.max(0.45, this.auraIntensity)})`);
      g.addColorStop(0.48, `rgba(255, 148, 36, ${0.26 * Math.max(0.45, this.auraIntensity)})`);
      g.addColorStop(1, 'rgba(235, 80, 10, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(chest.x, chest.y - 30, 340 * pulse, 0, Math.PI * 2); ctx.fill();

      if (speedLines > 0.1) {
        for (let i = 0; i < 14; i++) {
          const ly = chest.y - 210 + i * 36;
          const prog = (t * (3.4 + (i % 4) * 0.55) + i * 0.31) % 1.0;
          const x0 = 400 - prog * 960;
          const len = 135 + (i % 3) * 75;
          const lg = ctx.createLinearGradient(x0, ly, x0 - len, ly + 18);
          lg.addColorStop(0, `rgba(255, 246, 200, ${0.58 * speedLines})`);
          lg.addColorStop(1, 'rgba(255, 195, 75, 0)');
          ctx.strokeStyle = lg; ctx.lineWidth = 1.8 + (i % 2); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(x0, ly); ctx.lineTo(x0 - len, ly + 18); ctx.stroke();
        }
      }

      if (gustWave > 0.05) {
        const r = 120 + (1 - gustWave) * 260;
        ctx.strokeStyle = `rgba(255, 242, 180, ${0.82 * gustWave})`; ctx.lineWidth = 5 * gustWave;
        ctx.beginPath(); ctx.arc(chest.x, chest.y, r, -0.8, 0.8); ctx.stroke();
        ctx.beginPath(); ctx.arc(chest.x, chest.y, r, Math.PI - 0.8, Math.PI + 0.8); ctx.stroke();
      }
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.5, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }

    _drawGoldBand(ctx, cx, cy, w, h, gemCol, gemLight, gemDark) {
      ctx.save();
      const hw = w * 0.5, hh = h * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#6B3A05'); g.addColorStop(0.28, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.5); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.4), Math.min(hh * 0.62, 3.4), gemCol, gemLight, gemDark);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 12. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharGaruda = CharGaruda;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Garuda = CharGaruda;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharGaruda;
  }
})(typeof window !== 'undefined' ? window : globalThis);