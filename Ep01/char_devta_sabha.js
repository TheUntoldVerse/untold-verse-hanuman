/**
 * ============================================================================
 * FILE 11 (v2 CINEMA OVERHAUL): char_devta_sabha.js — SWARGLOK SABHA & TRILOKA
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v2 Full Visual & Kinematic Overhaul:
 *   - Fixed 'admire_applaud': Replaced awkward 90-deg raised elbow with true
 *     rhythmic Swarglok Court Clapping/Applause (natural downward elbows,
 *     split-layer front left forearm, facing palms & golden sparkle pulses!)
 *   - Upgraded Stiff Plank Pallu & Gold Scarf to Full 16-Point Smooth Quadratic
 *     S-Wave Silk Physics with Woven Zari Hem & Swaying Golden Pearl Jhalar
 *     + Angelic Upper Neck-Arch Celestial Uttariya (Matching char_vayudev v2!)
 *   - Full Cinema-Grade Detailing for ALL 4 Triloka Forms:
 *       1. Swarglok Devta  (3-Tier Winged Ratna-Mukut, Sculpted Muscular Torso,
 *          Double Pearl-Gem Kantha, Winged Keyurs, Brocade Pleated Dhoti with
 *          Gold Diamonds, Ratna-Mekhala with Pearl Drops & Curved Hover Legs!)
 *       2. Swarglok Apsara (Full char_anjana v2.1 Quality: Layered Saree Pleats,
 *          Diamond Zari Border, Silk Buti Dots, Pearl-Loop Kamarbandh, Lush
 *          4-Tress Undulating Wavy Hair + Mogra Gajra, Pearl-Fringe Jhumkas,
 *          Mirrored Kamal-Nayan Lotus Eyes, Nose-Pin & Multi-Petal Lotus Tiara!)
 *       3. Akash-Chari Siddha (Jaw-Synced Strand-Shaded Glowing Silver Beard,
 *          Braided Crescent Jata-Joot, Two-Tier Rudraksha Mala & Vibhuti!)
 *       4. Akash-Danav (Curved Ridged Obsidian Horns, Winged Dark-Gold Shoulder
 *          Pauldrons, Armored Harness, Prominent Fangs & Blazing Amber Eyes!)
 *   - Complementary Color Variants in CharDevtaSabha (ZERO Clone Symmetry!)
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
  // 2. FOUR FULL-DETAIL TRILOKA PROFILES (+ COMPLEMENTARY SABHA VARIANT!)
  // --------------------------------------------------------------------------
  const CELESTIAL_PROFILES = {
    // 1. SWARGLOK DEVTA (Radiant Celestial Deity — Parts 3 & 7)
    devta: {
      id: 'devta', isFemale: false, isDanav: false, hasBeard: false,
      heightScale: 1.00, chestW: 64, waistW: 42,
      skinBase: '#EBBF94', skinWarm: '#FFEBD1', skinCelShadow: '#BA8358', skinDeepShadow: '#7D4D2E',
      outline: '#381B0D', lipUpper: '#9E5444', lipLower: '#C77864',
      hairDark: '#100C18', hairMid: '#241C36', hairHighlight: '#6E669E',
      dhotiLight: '#38C7C2', dhotiBase: '#14828A', dhotiShadow: '#0A4B57', dhotiDeep: '#042730',
      scarfLight: '#FFF6CC', scarfBase: '#F7C957', scarfShadow: '#B87A14',
      borderDeep: '#6B0C22', zariGold: '#FFE880',
      gemMain: '#00C4E8', gemLight: '#C2FAFF', gemDark: '#064866',
      gemAlt: '#E01B32', gemAltLight: '#FFB0B8', gemAltDark: '#5E0410',
      irisInner: '#C98A28', irisOuter: '#2B1508',
      cloudLight: 'rgba(255, 252, 244, 0.90)', cloudMid: 'rgba(232, 218, 245, 0.66)', cloudShadow: 'rgba(130, 118, 172, 0.40)',
      haloColor: '255, 236, 160', haloDefault: true
    },

    // 2. SWARGLOK APSARA (Heavenly Court Companion — Full char_anjana Quality!)
    apsara: {
      id: 'apsara', isFemale: true, isDanav: false, hasBeard: false,
      heightScale: 0.96, chestW: 39, waistW: 25,
      skinBase: '#F7CBB0', skinWarm: '#FFEEE2', skinCelShadow: '#D49A7C', skinDeepShadow: '#9E664C',
      outline: '#4D231A', cheekBlush: 'rgba(242, 108, 128, 0.26)',
      lipUpper: '#C23654', lipLower: '#EB647E',
      hairDark: '#0F0B18', hairMid: '#231A38', hairHighlight: '#7568A6',
      sareeLight: '#FFA6BA', sareeBase: '#E34E76', sareeShadow: '#A11E46', sareeDeep: '#610C28', silkUnderside: '#C4355E',
      blouseLight: '#3EC4BA', blouseBase: '#168582', blouseDark: '#094A4C',
      bangleMain: '#FFE694', bindiColor: '#D91A42',
      borderDeep: '#6B0B2C', borderAccent: '#DE285C', zariGold: '#FFF096',
      irisInner: '#63384F', irisOuter: '#1E0D1C',
      cloudLight: 'rgba(255, 248, 250, 0.90)', cloudMid: 'rgba(244, 210, 228, 0.66)', cloudShadow: 'rgba(150, 112, 158, 0.40)',
      haloColor: '255, 224, 185', haloDefault: true
    },

    // 3. AKASH-CHARI SIDDHA (Levitating Sky Mystic-Sage — Part 7!)
    siddha: {
      id: 'siddha', isFemale: false, isDanav: false, hasBeard: true,
      heightScale: 0.98, chestW: 60, waistW: 41,
      skinBase: '#EED4BA', skinWarm: '#FFF6EA', skinCelShadow: '#C2A086', skinDeepShadow: '#876852',
      outline: '#3B261A', lipUpper: '#9E6E5E', lipLower: '#BF8B78',
      hairDark: '#7D746A', hairMid: '#D4CCC0', hairHighlight: '#FFFFFF',
      dhotiLight: '#FFFDF5', dhotiBase: '#F2E2BD', dhotiShadow: '#C7AF81', dhotiDeep: '#877049',
      scarfLight: '#FFE68C', scarfBase: '#F2B238', scarfShadow: '#A6680C',
      borderDeep: '#8F3C0A', zariGold: '#FFE87A',
      gemMain: '#F5B82E', gemLight: '#FFFAD0', gemDark: '#7A4604',
      gemAlt: '#14B570', gemAltLight: '#B0FFD8', gemAltDark: '#064728',
      irisInner: '#68B8D9', irisOuter: '#143852',
      cloudLight: 'rgba(245, 252, 255, 0.92)', cloudMid: 'rgba(195, 232, 248, 0.70)', cloudShadow: 'rgba(110, 162, 198, 0.44)',
      haloColor: '220, 248, 255', haloDefault: true
    },

    // 4. AKASH-DANAV (Fierce Horned Cosmic Warrior-Demon — Part 7 Witness!)
    danav: {
      id: 'danav', isFemale: false, isDanav: true, hasBeard: false,
      heightScale: 1.03, chestW: 72, waistW: 47,
      skinBase: '#4B486B', skinWarm: '#7874A3', skinCelShadow: '#2E2B4A', skinDeepShadow: '#18152E',
      outline: '#0D0A1A', lipUpper: '#3B2847', lipLower: '#5C3E6B',
      hairDark: '#0D0914', hairMid: '#211630', hairHighlight: '#6E4A8C',
      dhotiLight: '#A6263C', dhotiBase: '#691226', dhotiShadow: '#3A0815', dhotiDeep: '#1C030A',
      scarfLight: '#85244F', scarfBase: '#4A1030', scarfShadow: '#210618',
      borderDeep: '#24050D', zariGold: '#D9A448',
      gemMain: '#E31B36', gemLight: '#FFA8B5', gemDark: '#590410',
      gemAlt: '#B034F0', gemAltLight: '#ECB8FF', gemAltDark: '#3A085C',
      irisInner: '#FFD24D', irisOuter: '#A81C08',
      cloudLight: 'rgba(122, 102, 152, 0.80)', cloudMid: 'rgba(58, 42, 86, 0.70)', cloudShadow: 'rgba(24, 14, 42, 0.62)',
      haloColor: '210, 82, 160', haloDefault: false
    }
  };

  // Optional Complementary Royal Silk Overrides (Eliminates Clone Look in Sabha Ensemble!)
  const SABHA_VARIANT_OVERRIDES = {
    devta_alt: {
      dhotiLight: '#6E7CE8', dhotiBase: '#3340A6', dhotiShadow: '#1A2266', dhotiDeep: '#0C103B',
      scarfLight: '#FFE0B8', scarfBase: '#EB8F38', scarfShadow: '#99480C',
      gemMain: '#E01B32', gemLight: '#FFB0B8', gemDark: '#5E0410',
      gemAlt: '#14B870', gemAltLight: '#B0FFD8', gemAltDark: '#064728'
    },
    apsara_alt: {
      sareeLight: '#C9B2FF', sareeBase: '#7D54C7', sareeShadow: '#4A2885', sareeDeep: '#281152', silkUnderside: '#623BA6',
      blouseLight: '#FF7D9A', blouseBase: '#C72C56', blouseDark: '#6E102B',
      borderDeep: '#5C0B2C', borderAccent: '#E83A76'
    }
  };

  const LIGHTING_MODES = {
    swarglok_divine: { rimColor: '#FFF3B5', rimAlpha: 0.92, hairRim: '#FFE68A' },
    surya_crimson:   { rimColor: '#FF9E5A', rimAlpha: 0.96, hairRim: '#FF8442' },
    golden_glory:    { rimColor: '#FFEA8C', rimAlpha: 0.92, hairRim: '#FFD866' },
    storm_tempest:   { rimColor: '#9CE8FF', rimAlpha: 0.88, hairRim: '#78D6FF' }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.88, width: 1.06, round: 0.24, teeth: 0.74, upperLift: 0.28 },
    E:    { open: 0.45, width: 1.18, round: 0.0,  teeth: 0.82, upperLift: 0.22 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66, upperLift: 0.14 },
    O:    { open: 0.72, width: 0.62, round: 0.95, teeth: 0.25, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.88, upperLift: 0.20 }
  };

  const EXPRESSIONS = {
    celestial_serene: { browL: -0.02, browR: -0.02, browRaise: 0.08,  eyeOpen: 0.84, smile: 0.34, shock: 0.0 },
    delighted_awe:    { browL: -0.06, browR: -0.06, browRaise: 0.18,  eyeOpen: 0.88, smile: 0.62, shock: 0.0 },
    stunned_shock:    { browL: -0.26, browR: -0.26, browRaise: 0.50,  eyeOpen: 1.10, smile: -0.22,shock: 1.0 },
    fierce_watch:     { browL: 0.64,  browR: 0.64,  browRaise: -0.16, eyeOpen: 0.88, smile: -0.18,shock: 0.0 },
    reverent_calm:    { browL: -0.02, browR: -0.02, browRaise: 0.06,  eyeOpen: 0.78, smile: 0.28, shock: 0.0 }
  };

  // --------------------------------------------------------------------------
  // 3. CLASS 1: CharCelestial (4-FORM TRILOKA CELESTIAL MASTERPIECE RIG)
  // --------------------------------------------------------------------------
  class CharCelestial {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.form = CELESTIAL_PROFILES[options.form] ? options.form : 'devta';
      this.colorVariant = options.colorVariant || null; // 'devta_alt' | 'apsara_alt' | null
      this.lightingMode = options.lightingMode || 'swarglok_divine';

      this.showClouds = options.showClouds !== undefined ? options.showClouds : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : CELESTIAL_PROFILES[this.form].haloDefault;
      this.showUttariya = options.showUttariya !== undefined ? options.showUttariya : true;
      this.showPetals = options.showPetals !== undefined ? options.showPetals : true;

      this.action = options.action || 'sabha_grace';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || (this.form === 'danav' ? 'fierce_watch' : 'celestial_serene');
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.70;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.42;
      this.breathRate = options.breathRate || 1.65;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '✨ Celestial Being (4 Forms)',
        standingHeight: 570,
        faceLocalY: -474,
        seatedFaceLocalY: -474,
        forms: [
          { id: 'devta', label: '🌟 Swarglok Devta' },
          { id: 'apsara', label: '🌸 Swarglok Apsara' },
          { id: 'siddha', label: '🕉️ Akash-Chari Siddha' },
          { id: 'danav', label: '😈 Akash-Danav' }
        ],
        actions: [
          'sabha_grace', 'admire_applaud', 'shower_petals',
          'sky_shock_stunned', 'bless_welcome', 'namaskar'
        ],
        expressions: [
          'celestial_serene', 'delighted_awe', 'stunned_shock',
          'fierce_watch', 'reverent_calm'
        ],
        lightings: ['swarglok_divine', 'surya_crimson', 'golden_glory', 'storm_tempest'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showClouds', label: 'Hover on Celestial Clouds (Off = Floor)' },
          { key: 'showHalo', label: 'Show Divine Swarglok Halo' },
          { key: 'showUttariya', label: 'Show Flowing Silk Uttariya / Pallu' },
          { key: 'showPetals', label: 'Show Pushpa-Vrishti Lotus Petals' }
        ]
      };
    }

    setForm(formId) {
      if (CELESTIAL_PROFILES[formId]) {
        this.form = formId;
        this.colorVariant = null;
        this.showHalo = CELESTIAL_PROFILES[formId].haloDefault;
        if (formId === 'danav' && this.expression === 'celestial_serene') this.expression = 'fierce_watch';
        else if (formId !== 'danav' && this.expression === 'fierce_watch') this.expression = 'celestial_serene';
      }
    }

    setAction(actionName, options = {}) {
      if (actionName !== this.action) {
        this.prevAction = this.action;
        this.action = actionName;
        this.actionBlend = options.instant ? 1.0 : 0.0;
        this._actionStartTime = this.time;
      } else if (options.restart) {
        this._actionStartTime = this.time;
      }
      if (options.progress !== undefined) this.actionProgress = options.progress;
      if (options.expression !== undefined) this.expression = options.expression;
      if (options.form !== undefined) this.setForm(options.form);

      if (!options.keepExpression && options.expression === undefined) {
        if (actionName === 'sky_shock_stunned') this.expression = 'stunned_shock';
        else if (actionName === 'admire_applaud' || actionName === 'shower_petals') this.expression = 'delighted_awe';
        else if (actionName === 'namaskar') this.expression = 'reverent_calm';
        else this.expression = this.form === 'danav' ? 'fierce_watch' : 'celestial_serene';
      }
    }

    setExpression(e) { if (EXPRESSIONS[e]) this.expression = e; }
    setViseme(v) { if (VISEMES[v]) this.viseme = v; }
    setLighting(l) { if (LIGHTING_MODES[l]) this.lightingMode = l; }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime;
      else this.time += dt;

      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.celestial_serene;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);

      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lsm = MathUtils.clamp(dt * 18.0, 0.05, 1.0);
      for (const k in this._curViseme) this._curViseme[k] = MathUtils.lerp(this._curViseme[k], tv[k], lsm);

      const elapsed = Math.max(0, this.time - this._actionStartTime);
      const target = this._computePose(this.action, this.time, elapsed);
      if (this.actionBlend < 1.0 && this.prevAction !== this.action) {
        const old = this._computePose(this.prevAction, this.time, elapsed);
        this._curPose = this._blendPoses(old, target, MathUtils.smoothstep(0, 1, this.actionBlend));
      } else {
        this._curPose = target;
      }
    }

    // ------------------------------------------------------------------------
    // 4. POSE STATE MACHINE (NATURAL DOWNWARD ELBOWS + REAL CLAPPING APPLAUSE!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipLift: 0,
        torsoTilt: 0.01,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,

        rUseFK: 1.0,
        rUpperArm: -0.15,
        rLowerArm: 0.08,
        rRelX: -70,
        rRelY: 0,
        rBendDir: -1,
        rHandPose: 'open_grace',

        lUseFK: 1.0,
        lUpperArm: 0.12,
        lLowerArm: 0.24,
        lRelX: 138,
        lRelY: -96,
        lBendDir: -1,
        lHandPose: 'open_grace',
        lForearmFront: false,

        rThigh: -0.18, rShin: -0.06,
        lThigh: 0.20,  lShin: 0.09,

        clapSpark: 0.0,
        petalBurst: 0.0,
        blessGlow: 0.0,
        namaskarFactor: 0.0,
        devotionalEyes: 0.0
      };
    }

    _blendPoses(a, b, t) {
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
      const breath = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 0.92);

      switch (actionName) {
        // 1. SWARGLOK SABHA GRACE (Soft Natural Classical Poise!)
        case 'sabha_grace': {
          p.torsoTilt = sway * 0.018;
          p.chestLift = 2.5 + breath * 1.8;
          p.headTilt = -sway * 0.02;

          p.rUseFK = 1.0; p.rUpperArm = -0.15 + sway * 0.025; p.rLowerArm = p.rUpperArm + 0.24;
          p.lUseFK = 1.0; p.lUpperArm = 0.10 - sway * 0.025;  p.lLowerArm = p.lUpperArm + 0.18;
          p.rHandPose = 'open_grace'; p.lHandPose = 'open_grace';
          break;
        }

        // 2. ADMIRE & APPLAUD (v2 FIXED: True Rhythmic Joyful Court Clapping — ZERO Chicken Wings!)
        case 'admire_applaud': {
          const beat = Math.sin(t * 5.8) * 0.5 + 0.5; // 0 = palms together, 1 = open beat!
          const tapGlow = Math.pow(1.0 - beat, 5.0);
          const swayJoy = Math.sin(t * 2.2);

          p.lForearmFront = true; // Left forearm passes cleanly IN FRONT of chest!
          p.torsoTilt = 0.03 + swayJoy * 0.016;
          p.chestLift = 2.5 + (1 - beat) * 1.5;
          p.headTilt = 0.02 + swayJoy * 0.028;
          p.clapSpark = tapGlow;

          const hx = 10 + swayJoy * 3;
          const hyRel = -76 + Math.cos(t * 2.2) * 3;

          // Right Arm: Natural downward elbow beside right ribs (rBendDir = -1)!
          p.rUseFK = 0.0;
          p.rRelX = hx - 4 - beat * 22;
          p.rRelY = hyRel + beat * 5;
          p.rBendDir = -1;
          p.rHandPose = 'clap_right';

          // Left Arm: Natural downward elbow beside left ribs (lBendDir = +1)!
          p.lUseFK = 0.0;
          p.lRelX = hx + 5 + beat * 22;
          p.lRelY = hyRel - beat * 4;
          p.lBendDir = 1;
          p.lHandPose = 'clap_left';
          break;
        }

        // 3. SHOWER PUSHPA-VRISHTI LOTUS PETALS (Graceful Low-Elbow Flower Toss!)
        case 'shower_petals': {
          const toss = Math.sin(t * 2.6);
          p.torsoTilt = -0.02 + toss * 0.02;
          p.headTilt = -0.04;
          p.petalBurst = 1.0;

          // Natural Low Elbows Curving Smoothly Upward-Outward Tossing Petals!
          p.rUseFK = 1.0;
          p.rUpperArm = -0.58 - toss * 0.12;
          p.rLowerArm = -1.78 - toss * 0.18;
          p.rHandPose = 'mudra_petal';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.62 + toss * 0.12;
          p.lLowerArm = 1.84 + toss * 0.18;
          p.lHandPose = 'mudra_petal';
          break;
        }

        // 4. SKY SHOCK STUNNED (Part 7 Climax — "देवता, दानव और सिद्ध सभी स्तब्ध रह गए!")
        case 'sky_shock_stunned': {
          p.hipX = Math.sin(t * 14) * 1.4;
          p.hipLift = -5 + Math.sin(t * 3.0) * 3.5;
          p.torsoTilt = -0.11;
          p.headTilt = -0.18;

          p.rUseFK = 1.0;
          p.rUpperArm = -0.68;
          p.rLowerArm = -2.18 + Math.sin(t * 6.0) * 0.04;
          p.rHandPose = 'open_grace';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.74;
          p.lLowerArm = 2.24 - Math.sin(t * 6.0) * 0.04;
          p.lHandPose = 'open_grace';
          break;
        }

        // 5. BLESS WELCOME (Serene Upright Abhaya Blessing Palm!)
        case 'bless_welcome': {
          p.torsoTilt = 0.02; p.headTilt = 0.03; p.blessGlow = 0.85;
          p.rUseFK = 1.0; p.rUpperArm = -0.16; p.rLowerArm = 0.08; p.rHandPose = 'open_grace';
          p.lUseFK = 0.0; p.lRelX = 138; p.lRelY = -102 + breath * 3.5; p.lBendDir = -1; p.lHandPose = 'bless_palm';
          break;
        }

        // 6. CHOREOGRAPHED REVERENT NAMASKAR (Split-Layer Front + Open Serene Eyes!)
        case 'namaskar': {
          let f = 0;
          if (this.autoCycleAction && this.actionProgress === 0) {
            const cyc = elapsed % 6.8;
            if (cyc < 0.9) f = 0;
            else if (cyc < 2.2) f = MathUtils.smoothstep(0.9, 2.2, cyc);
            else if (cyc < 5.3) f = 1.0;
            else if (cyc < 6.4) f = 1.0 - MathUtils.smoothstep(5.3, 6.4, cyc);
          } else {
            f = MathUtils.smoothstep(0.04, 0.86, this.actionProgress);
          }
          const bow = MathUtils.smoothstep(0.55, 1.0, f);
          p.namaskarFactor = f; p.devotionalEyes = bow * 0.16; p.lForearmFront = f > 0.08;
          p.torsoTilt = MathUtils.lerp(0.0, 0.08, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.13, bow);
          p.headNodY = bow * 2.8;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f); p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.15; p.rLowerArm = 0.08; p.lUpperArm = 0.12; p.lLowerArm = 0.24;

          const arcOut = Math.sin(f * Math.PI) * 18;
          const hx = 8 + bow * 3, hyRel = -78 + bow * 4;
          p.rRelX = MathUtils.lerp(-66, hx - 3, f) - arcOut * 0.55;
          p.rRelY = MathUtils.lerp(8, hyRel, f) + arcOut * 0.18;
          p.rBendDir = -1; p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_grace';

          p.lRelX = MathUtils.lerp(66, hx + 3, f) + arcOut * 0.55;
          p.lRelY = MathUtils.lerp(8, hyRel, f) + arcOut * 0.18;
          p.lBendDir = 1; p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_grace';
          break;
        }
      }
      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx) {
      const baseProf = CELESTIAL_PROFILES[this.form] || CELESTIAL_PROFILES.devta;
      const varOver = this.colorVariant ? (SABHA_VARIANT_OVERRIDES[this.colorVariant] || {}) : {};
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.swarglok_divine;
      const pal = { ...baseProf, ...varOver, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing * pal.heightScale, this.scale * pal.heightScale);

      const isFemale = pal.isFemale;
      const hover = this.showClouds ? Math.sin(t * 1.75) * 7.5 : 0;
      const baseHipY = isFemale ? (this.showClouds ? -264 : -242) : (this.showClouds ? -278 : -252);

      const torsoLen = isFemale ? 136 : 152;
      const hip = { x: p.hipX, y: baseHipY + p.hipLift + hover };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const chest = { x: hip.x + sinT * (torsoLen * 0.70), y: hip.y - cosT * (torsoLen * 0.70) - p.chestLift * 0.4 };
      const neckBase = { x: hip.x + sinT * torsoLen, y: hip.y - cosT * torsoLen - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };

      const shSpread = isFemale ? 35 : (pal.chestW - 8);
      const rShoulder = { x: neckBase.x - cosT * shSpread - sinT * 13, y: neckBase.y - sinT * shSpread + cosT * 13 };
      const lShoulder = { x: neckBase.x + cosT * (shSpread - 2) - sinT * 15, y: neckBase.y + sinT * (shSpread - 2) + cosT * 15 };

      const L1 = isFemale ? 75 : 86, L2 = isFemale ? 71 : 80;
      const scaleRel = isFemale ? 0.80 : 1.0;

      const resolveArm = (root, useFK, fku, fkl, relX, relY, bdir) => {
        const tx = hip.x + relX * scaleRel;
        const ty = hip.y + relY * scaleRel;
        const ik = MathUtils.solve2BoneIK(root, { x: tx, y: ty }, L1, L2, bdir);
        if (useFK <= 0.01) return ik;
        const m = { x: root.x + Math.sin(fku) * L1, y: root.y + Math.cos(fku) * L1 };
        const e = { x: m.x + Math.sin(fkl) * L2, y: m.y + Math.cos(fkl) * L2 };
        if (useFK >= 0.99) return { upperAng: fku, lowerAng: fkl, mid: m, end: e };
        const ua = MathUtils.lerp(ik.upperAng, fku, useFK), la = MathUtils.lerp(ik.lowerAng, fkl, useFK);
        const mm = { x: root.x + Math.sin(ua) * L1, y: root.y + Math.cos(ua) * L1 };
        return { upperAng: ua, lowerAng: la, mid: mm, end: { x: mm.x + Math.sin(la) * L2, y: mm.y + Math.cos(la) * L2 } };
      };

      const armL = resolveArm(lShoulder, p.lUseFK, p.lUpperArm, p.lLowerArm, p.lRelX, p.lRelY, p.lBendDir);
      const armR = resolveArm(rShoulder, p.rUseFK, p.rUpperArm, p.rLowerArm, p.rRelX, p.rRelY, p.rBendDir);

      // 1. SWARGLOK AURA & ROTATING CELESTIAL HALO
      if (this.auraIntensity > 0.03) this._drawCelestialAuraBack(ctx, chest, pal, t);
      if (this.showHalo) this._drawDivineHalo(ctx, { x: headPivot.x, y: headPivot.y - (isFemale ? 38 : 44) }, pal, t);

      // 2. LUMINOUS CLOUD PEDESTAL BACK OR GROUND SHADOW
      if (this.showClouds) this._drawCloudPedestalBack(ctx, hip.x, pal, t);
      else this._drawGroundShadow(ctx, hip.x, isFemale ? 0.94 : 1.04);

      // 3. SMOOTH 16-POINT S-WAVE SILK UTTARIYA / APSARA PALLU + LUSH LAYERED BACK HAIR!
      if (isFemale) this._drawApsaraWavyBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);
      else this._drawMaleBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      if (this.showUttariya) {
        if (isFemale) this._drawApsaraSmoothPallu(ctx, rShoulder, pal, t);
        else this._drawMaleGracefulUttariya(ctx, rShoulder, lShoulder, pal, t);
      }

      // 4. FAR/LEFT ARM (Upper only behind chest during Clapping / Namaskar!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.blessGlow);
      }

      // 5. FULL-DETAIL BODY (Apsara Goddess vs Male Devta/Siddha/Danav)
      if (isFemale) {
        const waistPt = { x: hip.x + sinT * 46, y: hip.y - cosT * 46 };
        this._drawApsaraFeetAndRichSaree(ctx, hip, waistPt, pal, this.showClouds, t);
        this._drawApsaraTorsoAndCholi(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);
        this._drawApsaraGoddessHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);
      } else {
        const legDrift = this.showClouds ? Math.sin(t * 1.75 - 0.5) * 0.045 : 0;
        const rTh = this.showClouds ? -0.10 + legDrift : p.rThigh;
        const rSh = this.showClouds ? -0.24 + legDrift : p.rShin;
        const lTh = this.showClouds ? 0.24 - legDrift : p.lThigh;
        const lSh = this.showClouds ? -0.18 - legDrift : p.lShin;

        const rHip = { x: hip.x - 26, y: hip.y + 8 }, lHip = { x: hip.x + 25, y: hip.y + 8 };
        const rK = { x: rHip.x + Math.sin(rTh) * 114, y: rHip.y + Math.cos(rTh) * 114 };
        const rA = { x: rK.x + Math.sin(rSh) * 112, y: rK.y + Math.cos(rSh) * 112 };
        const lK = { x: lHip.x + Math.sin(lTh) * 114, y: lHip.y + Math.cos(lTh) * 114 };
        const lA = { x: lK.x + Math.sin(lSh) * 112, y: lK.y + Math.cos(lSh) * 112 };

        this._drawMaleLegAndFoot(ctx, lHip, lK, lA, lTh, lSh, hip.x, pal, this.showClouds, true);
        this._drawMaleLegAndFoot(ctx, rHip, rK, rA, rTh, rSh, hip.x, pal, this.showClouds, false);
        this._drawMaleSculptedTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);
        this._drawMaleRichDhotiAndMekhala(ctx, hip, rK, lK, pal, t);
        this._drawMaleCelestialHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);
      }

      // 6. LEFT FOREARM IN FRONT (Applause Clapping & Namaskar!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true);
      }

      // 7. NEAR/RIGHT ARM
      const rh = p.namaskarFactor > 0.78 ? 'none' : p.rHandPose;
      this._drawSeamlessArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false, 0);

      // 8. SUBTLE GOLDEN APPLAUSE SHIMMER SPARKLE WHEN PALMS MEET!
      if (p.clapSpark > 0.12) {
        const cx = (armR.end.x + armL.end.x) * 0.5, cy = (armR.end.y + armL.end.y) * 0.5 - 12;
        this._drawClapShimmer(ctx, cx, cy, p.clapSpark);
      }

      // 9. UNIFIED JOINED NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        this._drawUnifiedNamaskar(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      // 10. FRONT LUMINOUS CLOUD WISPS & WIND RINGS
      if (this.showClouds) this._drawCloudPedestalFront(ctx, hip.x, pal, t);

      // 11. PUSHPA-VRISHTI FALLING LOTUS PETALS
      if (this.showPetals && p.petalBurst > 0.1) this._drawPushpaVrishtiPetals(ctx, chest, p.petalBurst, t);

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS ARM ENGINE + DANAV PAULDRONS + WINGED KEYURS + CLAP PALMS
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3, bulge = 1) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0);
      ctx.bezierCurveTo(-w1 * (bulge < 0 ? 1.10 : 0.96), len * 0.28, -w2 * (bulge < 0 ? 1.05 : 0.96), len * 0.68, -w3, len);
      ctx.lineTo(w3, len);
      ctx.bezierCurveTo(w2 * (bulge > 0 ? 1.06 : 0.96), len * 0.68, w1 * (bulge > 0 ? 1.10 : 0.96), len * 0.28, w0, 0);
      ctx.closePath(); ctx.restore();
    }

    _makeSkinGrad(ctx, bodyX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyX - span, refY - 20, bodyX + span, refY + 24);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow); g.addColorStop(0.50, pal.skinCelShadow); g.addColorStop(1, pal.skinBase);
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
      ctx.moveTo(-r, 4); ctx.quadraticCurveTo(-r * 1.04, len * 0.45, -r * 0.72, len);
      ctx.moveTo(r * 0.92, r * 0.95); ctx.quadraticCurveTo(r * 1.08, len * 0.5, r * 0.72, len);
      ctx.stroke(); ctx.restore();
    }

    _drawDanavPauldron(ctx, sh, ua, pal, isBack) {
      if (!pal.isDanav) return;
      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(-ua * 0.22);
      const sx = isBack ? 1 : -1;
      const g = ctx.createLinearGradient(-28, -24, 28, 22);
      g.addColorStop(0, '#1C1424'); g.addColorStop(0.45, '#B88C42'); g.addColorStop(1, '#140E1C');
      ctx.fillStyle = g; ctx.strokeStyle = '#0A0612'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx * 32, 10); ctx.bezierCurveTo(sx * 42, -16, sx * 10, -34, -sx * 20, -10);
      ctx.quadraticCurveTo(0, 14, sx * 32, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, sx * 8, -8, 4.4, 5.2, pal.gemMain, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      const shR = pal.isFemale ? 13 : (pal.isDanav ? 23 : 20), elR = pal.isFemale ? 9.8 : (pal.isDanav ? 16.5 : 14.5);
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = pal.isFemale ? 3.4 : 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR, shR * 1.04, elR * 1.16, elR + 0.3, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      if (pal.isFemale) this._drawApsaraSleeve(ctx, sh, el, ua, pal, isBack);
      else this._drawDanavPauldron(ctx, sh, ua, pal, isBack);
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      const elR = pal.isFemale ? 9.8 : (pal.isDanav ? 16.5 : 14.5), wrR = pal.isFemale ? 6.6 : (pal.isDanav ? 11 : 9.8);
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = pal.isFemale ? 3.4 : 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, elR, elR * 1.12, wrR * 1.32, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.2, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, elR * 1.14, wrR * 1.34, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      this._drawWristOrnament(ctx, el, wr, la, pal);
      if (pose && pose !== 'none') this._drawCelestialHand(ctx, wr, la, pose, pal, isBack, 0);
    }

    _drawSeamlessArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, blessGlow) {
      const shR = pal.isFemale ? (isBack ? 12.6 : 13.4) : (pal.isDanav ? 23 : 20.5);
      const elR = pal.isFemale ? 9.8 : (pal.isDanav ? 16.5 : 14.5);
      const wrR = pal.isFemale ? 6.6 : (pal.isDanav ? 11 : 9.8);

      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = pal.isFemale ? 3.4 : 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, elR * 1.12, wrR * 1.32, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.1, shR * 1.04, elR * 1.16, elR + 0.3, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, elR * 1.14, wrR * 1.34, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      // Clipped Forearm Contour Cel-Shading & Rim
      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, elR * 1.12, wrR * 1.32, wrR, 1); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.24 : 0.16;
      ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-6, -6);
      ctx.bezierCurveTo(-9, fLen * 0.4, -7, fLen * 0.72, -4, fLen + 6); ctx.lineTo(-22, fLen + 6); ctx.closePath(); ctx.fill();
      ctx.restore();

      if (pal.isFemale) {
        this._drawApsaraSleeve(ctx, sh, el, ua, pal, isBack);
      } else {
        this._drawDanavPauldron(ctx, sh, ua, pal, isBack);
        const kx = MathUtils.lerp(sh.x, el.x, 0.46), ky = MathUtils.lerp(sh.y, el.y, 0.46);
        ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
        this._drawWingedKeyur(ctx, 0, 0, shR * 2.1, pal); ctx.restore();
      }
      this._drawWristOrnament(ctx, el, wr, la, pal);
      if (pose && pose !== 'none') this._drawCelestialHand(ctx, wr, la, pose, pal, isBack, blessGlow);
    }

    _drawApsaraSleeve(ctx, sh, el, ua, pal, isBack) {
      const len = Math.hypot(el.x - sh.x, el.y - sh.y) * 0.44, r = isBack ? 14 : 15;
      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(-ua);
      const sg = ctx.createLinearGradient(-r, -r, r, len);
      sg.addColorStop(0, pal.blouseDark); sg.addColorStop(0.5, pal.blouseBase); sg.addColorStop(1, pal.blouseLight);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, r, Math.PI * 0.92, Math.PI * 2.08);
      ctx.lineTo(r * 0.85, len); ctx.quadraticCurveTo(0, len + 5, -r * 0.85, len); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.9;
      ctx.beginPath(); ctx.moveTo(-r * 0.82, len - 2); ctx.quadraticCurveTo(0, len + 3, r * 0.82, len - 2); ctx.stroke();
      this._drawGoldBand(ctx, 0, len + 8, r * 1.56, 5.2, pal.borderAccent, '#FFA8C0', '#5E041E', false);
      ctx.restore();
    }

    _drawWristOrnament(ctx, el, wr, la, pal) {
      const cx = MathUtils.lerp(el.x, wr.x, 0.85), cy = MathUtils.lerp(el.y, wr.y, 0.85);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      if (pal.isFemale) {
        for (const r of [{ y: -4.8, c: '#F8C94E' }, { y: -1.6, c: pal.sareeBase }, { y: 1.5, c: '#FFF4B8' }, { y: 4.6, c: pal.sareeBase }, { y: 7.5, c: '#F5BC38' }]) {
          ctx.fillStyle = r.c; ctx.strokeStyle = '#522904'; ctx.lineWidth = 0.75;
          ctx.beginPath(); ctx.roundRect(-8.2, r.y - 1.3, 16.4, 2.8, 1.3); ctx.fill(); ctx.stroke();
        }
      } else {
        this._drawGoldBand(ctx, 0, 0, pal.isDanav ? 26 : 23, 11, pal.gemMain, pal.gemLight, pal.gemDark, pal.isDanav);
      }
      ctx.restore();
    }

    _drawCelestialHand(ctx, wrist, handAng, pose, pal, isBack, blessGlow) {
      ctx.save(); ctx.translate(wrist.x, wrist.y);
      const sc = pal.isFemale ? 0.74 : 1.0;

      // Dedicated Graceful Clapping / Applause Palms!
      if (pose === 'clap_right' || pose === 'clap_left') {
        ctx.rotate(pose === 'clap_right' ? 0.34 : -0.34);
        ctx.scale(sc, sc);
        ctx.fillStyle = this._makeSkinGrad(ctx, 0, -14, 30, pal, isBack);
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
        const sx = pose === 'clap_right' ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(-sx * 8, 4);
        ctx.bezierCurveTo(-sx * 12, -8, -sx * 8, -26, -sx * 2, -40);
        ctx.quadraticCurveTo(sx * 3, -46, sx * 7, -38);
        ctx.bezierCurveTo(sx * 10, -24, sx * 10, -8, sx * 6, 4);
        ctx.quadraticCurveTo(-sx * 1, 9, -sx * 8, 4);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        return;
      }

      if (pose === 'bless_palm') {
        if (blessGlow > 0.05) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          const bg = ctx.createRadialGradient(0, -16, 4, 0, -16, 60 * blessGlow);
          bg.addColorStop(0, `rgba(255, 248, 195, ${0.84 * blessGlow})`); bg.addColorStop(1, 'rgba(255, 200, 75, 0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, -16, 60 * blessGlow, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        ctx.rotate(0.14); ctx.scale(sc, sc);
        ctx.fillStyle = this._makeSkinGrad(ctx, 0, -16, 30, pal, false); ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-8, 2); ctx.quadraticCurveTo(-12.5, -9, -10.5, -20); ctx.lineTo(-9.5, -36);
        ctx.quadraticCurveTo(-6.5, -40, -3.5, -35); ctx.lineTo(-2.0, -39); ctx.quadraticCurveTo(0.8, -42, 3, -35);
        ctx.lineTo(5.5, -37); ctx.quadraticCurveTo(8.2, -38, 8.8, -30); ctx.lineTo(10.5, -29);
        ctx.quadraticCurveTo(13.5, -25, 10.5, -10); ctx.quadraticCurveTo(16.5, -14, 15.5, -20);
        ctx.quadraticCurveTo(11.5, -22, 8.5, -12); ctx.lineTo(7.5, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFF5B8'; ctx.beginPath(); ctx.arc(0, -15, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return;
      }

      ctx.rotate(-handAng); ctx.scale(sc, sc);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 28, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
      if (pose === 'mudra_petal') {
        ctx.beginPath();
        ctx.moveTo(-7, -2); ctx.quadraticCurveTo(-14, 7, -15, 16); ctx.quadraticCurveTo(-10, 19, -5, 12);
        ctx.quadraticCurveTo(-6, 25, -2, 31); ctx.quadraticCurveTo(1, 31, 2, 21);
        ctx.quadraticCurveTo(5, 28, 8, 26); ctx.quadraticCurveTo(9, 19, 7, 11);
        ctx.quadraticCurveTo(13, 15, 14, 9); ctx.quadraticCurveTo(11, 3, 7, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-8, -2); ctx.lineTo(-11, 10);
        ctx.quadraticCurveTo(-19, 14, -16, 21); ctx.quadraticCurveTo(-10, 23, -6, 15);
        ctx.lineTo(-6, 32); ctx.quadraticCurveTo(-1.5, 35, 0.5, 27);
        ctx.lineTo(3, 33); ctx.quadraticCurveTo(7.5, 34, 8, 25);
        ctx.lineTo(11.5, 26); ctx.quadraticCurveTo(14.5, 22, 10, 9);
        ctx.lineTo(8, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawUnifiedNamaskar(ctx, cx, cy, tilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt * 0.42 + 0.04);
      const sc = pal.isFemale ? 0.78 : 1.0; ctx.scale(sc, sc);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
      ctx.fillStyle = this._makeSkinGrad(ctx, 5, -20, 36, pal, true);
      ctx.beginPath(); ctx.moveTo(-2, 8); ctx.quadraticCurveTo(10, 6, 14, -6);
      ctx.bezierCurveTo(16, -22, 13, -40, 6, -49); ctx.quadraticCurveTo(2, -51, 0, -42); ctx.lineTo(-4, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = this._makeSkinGrad(ctx, -5, -20, 36, pal, false);
      ctx.beginPath(); ctx.moveTo(-10, 6); ctx.bezierCurveTo(-15, -5, -11, -24, -4, -42);
      ctx.quadraticCurveTo(1, -51, 5, -48); ctx.bezierCurveTo(9, -34, 9, -14, 5, 5); ctx.quadraticCurveTo(-2, 12, -10, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. ENHANCED MALE CELESTIALS (DEVTA, SIDDHA, DANAV): FULL VEDIC DETAIL!
    // ------------------------------------------------------------------------
    _drawMaleLegAndFoot(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, bodyX, pal, isHover, isBack) {
      const kneeR = pal.isDanav ? 18.5 : 16.5, ankleR = pal.isDanav ? 11.4 : 10.2;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, pal.isDanav ? 31 : 27, pal.isDanav ? 32 : 28, 20, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, pal.isDanav ? 24 : 21.5, 14.5, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 90, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, (pal.isDanav ? 31 : 27) + 0.2, (pal.isDanav ? 32 : 28) + 0.2, 20.2, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, (pal.isDanav ? 24 : 21.5) + 0.2, 14.7, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      // Clipped Calf Contour Cel-Shading & Rim!
      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y, sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save(); this._buildSeg(ctx, kneePt, anklePt, kneeR, pal.isDanav ? 24 : 21.5, 14.5, ankleR, -1); ctx.clip();
      ctx.translate(kneePt.x, kneePt.y); ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-13, sLen * 0.28, -11, sLen * 0.62, -5, sLen + 6); ctx.lineTo(-30, sLen + 6); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.52; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(14, 10); ctx.quadraticCurveTo(16, sLen * 0.48, 9, sLen - 10); ctx.stroke();
      }
      ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89), ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, ankleR * 2.4, 10, pal.gemMain, pal.gemLight, pal.gemDark, pal.isDanav); ctx.restore();

      ctx.save(); ctx.translate(anklePt.x, anklePt.y);
      ctx.rotate(isHover ? (-shinAng + 0.52) : 0);
      ctx.fillStyle = this._makeSkinGrad(ctx, 10, 10, 42, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-9.5, -2); ctx.quadraticCurveTo(-13, 10, -7, 19.5);
      ctx.quadraticCurveTo(7, 24.5, 34, 24.5); ctx.quadraticCurveTo(38, 19, 27, 12);
      ctx.quadraticCurveTo(16, 4, 9.5, -2); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.globalAlpha = 0.52; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(27, 16); ctx.lineTo(31, 22); ctx.moveTo(22, 17); ctx.lineTo(25.5, 22.8); ctx.stroke();
      ctx.restore();
    }

    _drawMaleSculptedTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24;
      const waistW = pal.waistW, chestW = pal.chestW, neckW = pal.isDanav ? 23 : 19.5;

      const sg = ctx.createLinearGradient(-chestW, topY, chestW, 18);
      sg.addColorStop(0, pal.skinCelShadow); sg.addColorStop(0.32, pal.skinBase); sg.addColorStop(0.84, pal.skinWarm); sg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.05;
      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 14);
      ctx.bezierCurveTo(-waistW - 6, -38, -chestW - 6, -90, -chestW, topY + 18);
      ctx.bezierCurveTo(-48, topY - 3, -28, topY - 7, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(28, topY - 7, 48, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -88, waistW + 5, -38, waistW - 2, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.36;
      ctx.beginPath(); ctx.ellipse(1, headY + 5, 25, 12, 0, 0, Math.PI * 2); ctx.fill();

      // Shadow-Side Sculptural Cel-Shading
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.46;
      ctx.beginPath(); ctx.moveTo(-chestW - 10, topY - 10); ctx.lineTo(-22, topY - 10);
      ctx.bezierCurveTo(-40, topY + 34, -42, -74, -22, 16); ctx.lineTo(-chestW - 10, 16); ctx.closePath(); ctx.fill();

      // Sculpted Pectorals, Abs & Clavicles
      const pecY = topY + 58;
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.moveTo(-48, pecY - 8); ctx.quadraticCurveTo(-22, pecY + 12, -2, pecY + 2); ctx.quadraticCurveTo(-22, pecY + 4, -48, pecY - 8);
      ctx.moveTo(50, pecY - 8);  ctx.quadraticCurveTo(24, pecY + 12, 4, pecY + 2);   ctx.quadraticCurveTo(24, pecY + 4, 50, pecY - 8);
      ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.65; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-44, pecY - 4); ctx.quadraticCurveTo(-20, pecY + 11, -2, pecY + 1);
      ctx.moveTo(46, pecY - 4);  ctx.quadraticCurveTo(22, pecY + 11, 4, pecY + 1);
      ctx.moveTo(1, topY + 26);  ctx.lineTo(1, -14);
      ctx.moveTo(-21, -68); ctx.quadraticCurveTo(-22, -40, -17, -14);
      ctx.moveTo(23, -68);  ctx.quadraticCurveTo(24, -40, 19, -14);
      ctx.moveTo(-5, topY + 14); ctx.quadraticCurveTo(-22, topY + 10, -44, topY + 18);
      ctx.moveTo(6, topY + 14);  ctx.quadraticCurveTo(22, topY + 10, 42, topY + 18);
      ctx.stroke();

      // Danav Dark-Bronze Armored Cross-Harness
      if (pal.isDanav) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#2B1626'; ctx.lineWidth = 11;
        ctx.beginPath(); ctx.moveTo(-46, topY + 6); ctx.bezierCurveTo(-12, topY + 58, 18, -56, waistW + 2, 6); ctx.stroke();
        ctx.strokeStyle = '#C49642'; ctx.lineWidth = 1.9; ctx.stroke();
      } else if (pal.id === 'siddha') {
        ctx.strokeStyle = 'rgba(255, 252, 240, 0.72)'; ctx.lineWidth = 2.2;
        for (const dy of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(-36, topY + 56 + dy); ctx.quadraticCurveTo(0, topY + 62 + dy, 38, topY + 56 + dy); ctx.stroke(); }
      }

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.80; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(19, headY + 4); ctx.bezierCurveTo(30, topY - 4, 48, topY + 2, chestW - 3, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -88, waistW + 3, -38, waistW - 2, 6); ctx.stroke();
      ctx.restore();

      if (!pal.isDanav) {
        ctx.strokeStyle = '#FFFDF5'; ctx.lineWidth = 2.1;
        for (let s = 0; s < 3; s++) {
          const o = s * 1.8;
          ctx.beginPath(); ctx.moveTo(-26 + o, topY + 1); ctx.bezierCurveTo(-14 + o, topY + 46, 16 + o, -72, waistW - 5, 2 + o); ctx.stroke();
        }
      }

      // Double-Layered Royal Swarglok Necklaces!
      if (pal.id === 'siddha') {
        for (const rad of [31, 44]) {
          const cnt = rad === 31 ? 13 : 17;
          for (let i = 0; i < cnt; i++) {
            const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / (cnt - 1));
            ctx.fillStyle = '#6B3014'; ctx.strokeStyle = '#F5C445'; ctx.lineWidth = 0.95;
            ctx.beginPath(); ctx.arc(1 + Math.cos(a) * rad, topY + 10 + Math.sin(a) * (rad + 8), 4.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }
      } else {
        const g = ctx.createLinearGradient(-34, topY, 34, topY + 46);
        if (pal.isDanav) {
          g.addColorStop(0, '#241B29'); g.addColorStop(0.5, '#C99A4E'); g.addColorStop(1, '#1C1421');
        } else {
          g.addColorStop(0, '#784406'); g.addColorStop(0.32, '#F8C94E'); g.addColorStop(0.55, '#FFF8D4'); g.addColorStop(1, '#6E3E05');
        }
        // Long Pearl-Gem Celestial Mala
        for (let i = 0; i < 15; i++) {
          const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / 14);
          ctx.fillStyle = i % 3 === 1 ? pal.gemAlt : '#FFFDF8';
          ctx.strokeStyle = '#7A4606'; ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.arc(1 + Math.cos(a) * 38, topY + 14 + Math.sin(a) * 50, i % 3 === 1 ? 3.8 : 3.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.strokeStyle = g; ctx.lineWidth = 8.0; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(1, topY + 10, 30, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
        ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.15; ctx.stroke();
        this._drawJewel(ctx, 1, topY + 42, 5.6, 6.8, pal.gemMain, pal.gemLight, pal.gemDark);
      }
      ctx.restore();
    }

    _drawMaleRichDhotiAndMekhala(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.2) * 8 * this.windStrength * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 66, hip.y, hip.x + 66, hip.y + 130);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 4, hip.y - 5); ctx.lineTo(hip.x + 52, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 68, hip.y + 38, lK.x + 30, lK.y - 8, lK.x + 22, lK.y + 24);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 28, hip.x + 2, hip.y + 70); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 54, hip.y - 5); ctx.lineTo(hip.x + 12, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 56, rK.x + 18, rK.y + 22);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 30, rK.x - 26, rK.y + 14);
      ctx.bezierCurveTo(hip.x - 70, hip.y + 40, hip.x - 62, hip.y + 12, hip.x - 54, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      // Hip-Hugging Draped Collar + Fold Creases
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 54, hip.y - 3); ctx.lineTo(hip.x + 52, hip.y - 3);
      ctx.quadraticCurveTo(hip.x + 48, hip.y + 28, hip.x, hip.y + 40); ctx.quadraticCurveTo(hip.x - 50, hip.y + 28, hip.x - 54, hip.y - 3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep; ctx.globalAlpha = 0.44; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hip.x - 44, hip.y + 9); ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 44, hip.y + 9); ctx.stroke();
      ctx.globalAlpha = 1;

      // Pleated Brocade Kachha with Woven Gold Zari Diamonds!
      const kg = ctx.createLinearGradient(hip.x - 16, hip.y, hip.x + 20 + wave, hip.y + 162);
      kg.addColorStop(0, pal.dhotiLight); kg.addColorStop(0.55, pal.dhotiBase); kg.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = kg;
      ctx.beginPath(); ctx.moveTo(hip.x - 16, hip.y + 2); ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 78, hip.x + 16 + wave, hip.y + 158);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 170, hip.x - 15 + wave * 0.9, hip.y + 154);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.4, hip.y + 78, hip.x - 16, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.75; ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (const dy of [42, 80, 118]) {
        const dx = hip.x + wave * (dy / 158);
        ctx.beginPath(); ctx.moveTo(dx, hip.y + dy - 5); ctx.lineTo(dx + 5, hip.y + dy); ctx.lineTo(dx, hip.y + dy + 5); ctx.lineTo(dx - 5, hip.y + dy); ctx.closePath(); ctx.fill();
      }

      // Full Ornate Ratna-Mekhala Belt with Hanging Golden Pearl Droplets!
      this._drawRoyalMekhala(ctx, hip.x, hip.y - 4, 108, pal, t);
      ctx.restore();
    }

    // UPGRADED: Smooth Angelic Neck-Arch + 16-Point Quadratic S-Wave Silk + Pearl Jhalar!
    _drawMaleGracefulUttariya(ctx, rSh, lSh, pal, t) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.4, this.windStrength), 0.4, 2.0);
      const archLift = Math.sin(t * 2.2) * 7;

      // Angelic Upper Neck-Arch Behind Shoulders
      const archG = ctx.createLinearGradient(rSh.x - 36, rSh.y - 36, lSh.x + 36, lSh.y + 36);
      archG.addColorStop(0, pal.scarfShadow); archG.addColorStop(0.5, pal.scarfLight); archG.addColorStop(1, pal.scarfShadow);
      ctx.strokeStyle = archG; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rSh.x - 18, rSh.y + 16);
      ctx.bezierCurveTo(rSh.x - 40, rSh.y - 48 + archLift, lSh.x + 40, lSh.y - 48 - archLift, lSh.x + 18, lSh.y + 16);
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      const drawSmoothRibbon = (sx, sy, sideDir, phase) => {
        const steps = 16, spine = [], topPts = [], botPts = [];
        const reachX = sideDir * (138 + wind * 44);
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const px = sx + reachX * Math.pow(u, 0.94) + sideDir * Math.sin(u * Math.PI * 1.35) * 18;
          const py = sy + Math.sin(u * Math.PI * 0.90) * 102 + u * 66 + Math.sin(u * 4.8 - t * 2.9 + phase) * (9 + wind * 7) * Math.pow(u, 0.85);
          const hw = MathUtils.lerp(11, 22, u) * (0.82 + 0.18 * Math.cos(u * 4.6 - t * 1.7));
          spine.push({ x: px, y: py, hw });
        }
        for (let i = 0; i <= steps; i++) {
          const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(steps, i + 1)];
          const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
          const nx = -ty / mag, ny = tx / mag;
          topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
          botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
        }
        const g = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
        g.addColorStop(0, pal.scarfBase); g.addColorStop(0.50, pal.scarfLight); g.addColorStop(1, pal.scarfShadow);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
        for (let i = 1; i <= steps; i++) {
          ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
        }
        ctx.lineTo(topPts[steps].x, topPts[steps].y);
        ctx.quadraticCurveTo(spine[steps].x + sideDir * 8, spine[steps].y + 4, botPts[steps].x, botPts[steps].y);
        for (let i = steps - 1; i >= 0; i--) {
          ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
        }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.2; ctx.stroke();
        ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.75; ctx.stroke();

        // Woven Zari Hem & Pearl Jhalar
        ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const f = (k + 0.5) / 4;
          const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
          ctx.fillStyle = '#FFF5C2'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.arc(bx + sideDir * 5, by + 3, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      };

      drawSmoothRibbon(rSh.x - 16, rSh.y + 16, -1, 0.0);
      drawSmoothRibbon(lSh.x + 16, lSh.y + 16,  1, 1.8);
      ctx.restore();
    }

    _drawMaleBackHair(ctx, headPivot, ang, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(ang * 0.45);
      const dir = this.windDirection, wind = this.windStrength;
      for (const L of [{ ox: -15, w: 24, len: 68, ph: 0.0, c: pal.hairDark }, { ox: 0, w: 30, len: 76, ph: 0.9, c: pal.hairMid }, { ox: 15, w: 22, len: 64, ph: 1.7, c: pal.hairDark }]) {
        const s = Math.sin(t * 3.2 + L.ph) * (4 + wind * 5), p = dir * (8 + wind * 14);
        ctx.fillStyle = L.c;
        ctx.beginPath(); ctx.moveTo(L.ox - L.w * 0.5, -38);
        ctx.bezierCurveTo(L.ox - L.w * 0.5 + p * 0.3, -10, L.ox - L.w * 0.25 + p * 0.8 + s * 0.5, -38 + L.len * 0.8, L.ox + p + s, -38 + L.len);
        ctx.quadraticCurveTo(L.ox + L.w * 0.3 + p * 0.85 + s * 0.7, -34 + L.len, L.ox + L.w * 0.5, -38); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    _drawMaleCelestialHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);
      const vis = this._curViseme;

      // Ridged Curved Obsidian-Gold Danav Horns!
      if (pal.isDanav) {
        for (const sx of [-1, 1]) {
          const hg = ctx.createLinearGradient(sx * 24, -62, sx * 68, -128);
          hg.addColorStop(0, '#1B1126'); hg.addColorStop(0.52, '#59426B'); hg.addColorStop(1, '#D4BA98');
          ctx.fillStyle = hg; ctx.strokeStyle = '#0A0612'; ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(sx * 22, -62); ctx.bezierCurveTo(sx * 60, -74, sx * 78, -106, sx * 56, -132);
          ctx.bezierCurveTo(sx * 56, -106, sx * 40, -84, sx * 14, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = 'rgba(20, 10, 30, 0.55)'; ctx.lineWidth = 1.3;
          for (const f of [0.35, 0.60]) {
            const hx = sx * MathUtils.lerp(24, 58, f), hy = MathUtils.lerp(-70, -116, f);
            ctx.beginPath(); ctx.moveTo(hx - sx * 6, hy - 3); ctx.lineTo(hx + sx * 6, hy + 2); ctx.stroke();
          }
        }
      }

      // Ears & Ornate Swinging Makara-Kundals with Faceted Jewels!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 29, -32);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.65;
        ctx.beginPath();
        if (pal.isDanav) {
          ctx.moveTo(0, -10); ctx.quadraticCurveTo(side * 16, -22, side * 18, -14); ctx.quadraticCurveTo(side * 14, 2, side * 6, 12); ctx.closePath();
        } else {
          ctx.moveTo(0, -10); ctx.bezierCurveTo(side * 9, -13, side * 10, -2, side * 7, 8); ctx.quadraticCurveTo(side * 3, 13, -side * 1, 8); ctx.closePath();
        }
        ctx.fill(); ctx.stroke();

        const sw = -headAng * 0.5 + Math.sin(t * 3.4 + side) * 0.06;
        ctx.save(); ctx.translate(side * 3.5, 11); ctx.rotate(sw);
        ctx.strokeStyle = pal.isDanav ? '#B58438' : '#F8C94E'; ctx.lineWidth = 4.0;
        ctx.beginPath(); ctx.arc(0, 7, 7.0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.0; ctx.stroke();
        this._drawJewel(ctx, 0, 15.5, 2.8, 3.2, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
        ctx.restore(); ctx.restore();
      }

      // Chiseled Aristocratic Celestial Face
      const fg = ctx.createLinearGradient(-30, -58, 32, -8);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.32, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95;
      ctx.beginPath();
      ctx.moveTo(0, -72); ctx.bezierCurveTo(25, -72, 31, -54, 30, -34);
      ctx.bezierCurveTo(29, -18, 22, -3, 12, 4); ctx.quadraticCurveTo(1, 9, -10, 4);
      ctx.bezierCurveTo(-21, -3, -29, -18, -29, -34); ctx.bezierCurveTo(-30, -54, -24, -72, 0, -72);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(-14, -74); ctx.bezierCurveTo(-20, -40, -19, -12, -6, 12); ctx.lineTo(-34, 12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.82; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(27, -46); ctx.bezierCurveTo(30, -32, 28, -12, 12, 4); ctx.stroke();
      ctx.restore();

      // Siddha Jaw-Synced Strand-Shaded Glowing Silver-Gold Beard!
      const jawDrop = vis.open * 7.5;
      if (pal.hasBeard) {
        const sw = Math.sin(t * 2.4) * 2.5 * this.windStrength * this.windDirection;
        const bg = ctx.createLinearGradient(-28, -16, 28, 36 + jawDrop);
        bg.addColorStop(0, '#FFFFFF'); bg.addColorStop(0.55, '#E3DBC8'); bg.addColorStop(1, '#9E9482');
        ctx.fillStyle = bg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-29, -32); ctx.lineTo(-29, -10);
        ctx.bezierCurveTo(-26, 16 + jawDrop * 0.6, -14 + sw * 0.5, 30 + jawDrop, 1.5 + sw, 38 + jawDrop);
        ctx.bezierCurveTo(16 + sw * 0.5, 30 + jawDrop, 27, 16 + jawDrop * 0.6, 29, -10); ctx.lineTo(29, -32);
        ctx.lineTo(24, -30); ctx.bezierCurveTo(22, -6, 15, 9, 1.5, 10); ctx.bezierCurveTo(-13, 9, -22, -6, -24, -30);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#8F8474'; ctx.globalAlpha = 0.52; ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.moveTo(-12, 8); ctx.quadraticCurveTo(-8, 22, -2 + sw * 0.7, 34 + jawDrop);
        ctx.moveTo(12, 8); ctx.quadraticCurveTo(10, 22, 5 + sw * 0.7, 34 + jawDrop); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Sculpted Nose (Shadow Plane + Lit Bridge!)
      const nx = 1.5, ny = -24;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.42;
      ctx.beginPath(); ctx.moveTo(nx - 1.8, ny - 14); ctx.lineTo(nx - 5.4, ny + 0.5); ctx.quadraticCurveTo(nx - 1.5, ny + 3.6, nx + 1.4, ny + 1.4); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.skinWarm; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(nx + 0.4, ny - 13); ctx.lineTo(nx + 1.4, ny); ctx.stroke();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(nx - 5.8, ny + 0.4); ctx.quadraticCurveTo(nx - 2.6, ny + 3.5, nx + 0.8, ny + 2.3); ctx.quadraticCurveTo(nx + 4.4, ny + 3.3, nx + 6.2, ny + 0.2); ctx.stroke();

      // Sculpted Masculine Cupid's-Bow Lips + 8-Viseme Lip-Sync + Danav Fangs!
      const mx = 1.5, my = -9.8;
      const shockOpen = this._curExpr.shock * 0.72;
      const effOpen = Math.max(vis.open, shockOpen);
      const halfW = 11.8 * (shockOpen > 0.3 ? 0.78 : vis.width);
      const openH = 9.2 * effOpen;
      const cy = my - this._curExpr.smile * 2.8;

      if (openH > 0.7) {
        ctx.fillStyle = '#2B0D14';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.86, cy); ctx.quadraticCurveTo(mx, my - 0.5, mx + halfW * 0.86, cy);
        ctx.quadraticCurveTo(mx, my + 2.6 + openH, mx - halfW * 0.86, cy); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15 || shockOpen > 0.3) {
          ctx.fillStyle = '#FFFDF8'; ctx.fillRect(mx - halfW * 0.56, my - 0.5, halfW * 1.12, 3.4);
        }
      }
      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath(); ctx.moveTo(mx - halfW, cy); ctx.bezierCurveTo(mx - 4, my - 3.0, mx - 2, my - 3.4, mx, my - 2.2);
      ctx.bezierCurveTo(mx + 2, my - 3.4, mx + 4, my - 3.0, mx + halfW, cy); ctx.quadraticCurveTo(mx, my + 0.5, mx - halfW, cy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.moveTo(mx - halfW * 0.82, cy + 0.3); ctx.quadraticCurveTo(mx, my + 1.8 + openH, mx + halfW * 0.82, cy + 0.3);
      ctx.bezierCurveTo(mx + halfW * 0.45, my + 4.8 + openH, mx - halfW * 0.45, my + 4.8 + openH, mx - halfW * 0.82, cy + 0.3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(mx - halfW - 0.6, cy); ctx.quadraticCurveTo(mx, my + 0.3, mx + halfW + 0.6, cy); ctx.stroke();

      if (pal.isDanav) {
        ctx.fillStyle = '#FFF5E0'; ctx.strokeStyle = '#1E0E18'; ctx.lineWidth = 1.2;
        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(mx + sx * 8, my + 2); ctx.lineTo(mx + sx * 12.5, my - 6.5); ctx.lineTo(mx + sx * 14, my + 1.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }

      // 100% Mirrored Symmetric Eyes & Brows + Upper Lid Crease!
      let blink = 0;
      const bCyc = t % 4.7;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (bCyc > 4.54) blink = Math.sin(((bCyc - 4.54) / 0.16) * Math.PI);
      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - p.devotionalEyes), 0, 1.12);

      for (const E of [{ cx: -11.6, cy: -40.0, side: -1, b: this._curExpr.browL }, { cx: 14.2, cy: -40.0, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.2, eh = 4.6 * openF;
        if (openF > 0.14) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.4); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.26, ew * 0.50, -eh * 1.26, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.46, eh * 1.08, -ew * 0.40, eh * 1.08, -ew, 0.4); ctx.closePath();
          ctx.fillStyle = pal.isDanav ? '#FFE8B8' : '#FFFDF8'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5;
          const py = (this._curExpr.shock > 0.5 ? -1.4 : MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.3);
          const ig = ctx.createRadialGradient(px, py + 0.4, 0.6, px, py, 4.4);
          ig.addColorStop(0, pal.irisInner); ig.addColorStop(0.7, pal.irisOuter); ig.addColorStop(1, '#0A0812');
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#09070F'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.3 * E.side, py - 1.2, 1.3, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-ew - 0.3, 0.4); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.28, ew * 0.50, -eh * 1.28, ew + 0.6, -0.7); ctx.stroke();
          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.40; ctx.lineWidth = 0.95;
          ctx.beginPath(); ctx.moveTo(-ew * 0.65, -eh - 1.3); ctx.quadraticCurveTo(0, -eh - 3.1, ew * 0.72, -eh - 1.5); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(-ew, 0.2); ctx.quadraticCurveTo(0, 4.0, ew + 0.4, -0.3); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 3.4, dip = E.b * 4.2;
        ctx.fillStyle = pal.hasBeard ? '#EFEBE0' : pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-8.4, -8.4 + r + dip); ctx.lineTo(2.0, -11.4 + r); ctx.lineTo(11.4, -7.8 + r - dip * 0.35);
        ctx.lineTo(2.0, -7.8 + r); ctx.lineTo(-8.4, -4.8 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Sacred Tilak
      if (pal.id === 'devta') {
        ctx.strokeStyle = '#FFF9E8'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(-2.0, -57); ctx.quadraticCurveTo(-1.5, -48.5, 1.5, -47); ctx.quadraticCurveTo(4.5, -48.5, 5.0, -57); ctx.stroke();
      }
      ctx.fillStyle = pal.isDanav ? '#E01B32' : '#E62212';
      ctx.beginPath(); ctx.ellipse(1.5, -51.5, 2.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();

      // Sealed Hairline + Elaborate 3-Tier Winged Swarglok Ratna-Mukut / Siddha Jata / Danav Crown!
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath(); ctx.moveTo(-31, -32); ctx.bezierCurveTo(-35, -54, -24, -76, 0, -76);
      ctx.bezierCurveTo(25, -76, 36, -54, 32, -32); ctx.lineTo(27, -32); ctx.quadraticCurveTo(25, -55, 14, -60);
      ctx.quadraticCurveTo(1, -63, -13, -60); ctx.quadraticCurveTo(-24, -55, -26, -32); ctx.closePath(); ctx.fill();

      if (pal.id === 'siddha') {
        const jg = ctx.createRadialGradient(4, -92, 3, 0, -88, 22);
        jg.addColorStop(0, '#FFFFFF'); jg.addColorStop(0.55, '#D4CCC0'); jg.addColorStop(1, '#7D746A');
        ctx.fillStyle = jg; ctx.strokeStyle = '#3B261A'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, -86, 22, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, -104, 15, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#FFF5B8'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(10, -90, 9, Math.PI * 0.65, Math.PI * 1.85); ctx.stroke();
      } else if (pal.isDanav) {
        const dg = ctx.createLinearGradient(-34, -118, 34, -56);
        dg.addColorStop(0, '#1C1424'); dg.addColorStop(0.5, '#C49A4E'); dg.addColorStop(1, '#1A1221');
        ctx.fillStyle = dg; ctx.strokeStyle = '#0A0612'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-34, -56); ctx.quadraticCurveTo(0, -66, 34, -56); ctx.lineTo(30, -80);
        ctx.lineTo(14, -96); ctx.lineTo(0.5, -118); ctx.lineTo(-14, -96); ctx.lineTo(-30, -80); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, 0.5, -72, 5.4, 6.6, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx, -18, -70, 3.0, 3.6, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
        this._drawJewel(ctx,  19, -70, 3.0, 3.6, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
      } else {
        // Elaborate 3-Tier Winged Filigree Swarglok Ratna-Mukut!
        const cg = ctx.createLinearGradient(-36, -152, 36, -54);
        cg.addColorStop(0, '#6B3A05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5A3003');
        ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.55;

        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(sx * 25, -64); ctx.quadraticCurveTo(sx * 45, -76, sx * 42, -100);
          ctx.quadraticCurveTo(sx * 32, -88, sx * 22, -82); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(-34, -55); ctx.quadraticCurveTo(0, -65, 34, -55); ctx.lineTo(31, -74); ctx.quadraticCurveTo(0, -84, -31, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-26, -74); ctx.bezierCurveTo(-28, -98, -16, -116, -12, -120); ctx.lineTo(13, -120); ctx.bezierCurveTo(17, -116, 29, -98, 27, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-12, -120); ctx.quadraticCurveTo(0, -148, 0.5, -152); ctx.quadraticCurveTo(1, -148, 13, -120); ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(-23, -90); ctx.quadraticCurveTo(0, -98, 23, -90); ctx.moveTo(-17, -106); ctx.quadraticCurveTo(0, -112, 17, -106); ctx.stroke();

        this._drawJewel(ctx, 0.5, -68, 5.5, 6.8, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx, 0.5, -98, 4.4, 5.2, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
        this._drawJewel(ctx, -17, -67, 2.9, 3.3, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
        this._drawJewel(ctx,  18, -67, 2.9, 3.3, pal.gemAlt, pal.gemAltLight, pal.gemAltDark);
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(0.5, -153, 3.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. FULL CHAR_ANJANA-GRADE SWARGLOK APSARA (WAVY HAIR, PLEATED SAREE, JHUMKAS!)
    // ------------------------------------------------------------------------
    _drawApsaraWavyBackHair(ctx, headPivot, ang, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(ang * 0.40);
      const wind = MathUtils.clamp(Math.max(0.35, this.windStrength), 0.35, 2.2), dir = this.windDirection;

      const drawWavyTress = (ox, oy, topW, midW, len, phase, col, withRim) => {
        const steps = 12, leftEdge = [], rightEdge = [], pushTotal = dir * (15 + wind * 32);
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const sCurl = Math.sin(u * 5.6 - t * 2.6 + phase) * (6 + wind * 6) * Math.pow(u, 0.8);
          const cx = ox + pushTotal * Math.pow(u, 1.15) + sCurl, cy = oy + len * u;
          const halfW = u < 0.25
            ? MathUtils.lerp(topW * 0.5, midW * 0.5, MathUtils.smoothstep(0, 0.25, u))
            : MathUtils.lerp(midW * 0.5, 4.5, Math.pow(MathUtils.smoothstep(0.25, 1.0, u), 1.35)) * (1 + 0.14 * Math.sin(u * 10 + phase));
          leftEdge.push({ x: cx - halfW, y: cy }); rightEdge.push({ x: cx + halfW, y: cy });
        }
        const hg = ctx.createLinearGradient(ox, oy, ox + pushTotal, oy + len);
        hg.addColorStop(0, pal.hairDark); hg.addColorStop(0.42, col); hg.addColorStop(0.75, pal.hairMid); hg.addColorStop(1, pal.hairDark);
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
        for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(leftEdge[i - 1].x, leftEdge[i - 1].y, (leftEdge[i - 1].x + leftEdge[i].x) * 0.5, (leftEdge[i - 1].y + leftEdge[i].y) * 0.5);
        ctx.quadraticCurveTo((leftEdge[steps].x + rightEdge[steps].x) * 0.5 + dir * 7, leftEdge[steps].y + 11, rightEdge[steps].x, rightEdge[steps].y);
        for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(rightEdge[i + 1].x, rightEdge[i + 1].y, (rightEdge[i + 1].x + rightEdge[i].x) * 0.5, (rightEdge[i + 1].y + rightEdge[i].y) * 0.5);
        ctx.closePath(); ctx.fill();

        ctx.save(); ctx.clip();
        ctx.strokeStyle = pal.hairHighlight; ctx.globalAlpha = 0.34; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
        for (const idx of [4, 8]) {
          ctx.beginPath(); ctx.moveTo(leftEdge[idx].x, leftEdge[idx].y);
          ctx.quadraticCurveTo((leftEdge[idx].x + rightEdge[idx].x) * 0.5, leftEdge[idx].y + 5, rightEdge[idx].x, rightEdge[idx].y); ctx.stroke();
        }
        if (withRim) {
          ctx.strokeStyle = pal.hairRim; ctx.globalAlpha = pal.rimAlpha * 0.42; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(leftEdge[1].x, leftEdge[1].y);
          for (let i = 2; i <= steps; i++) ctx.lineTo(leftEdge[i].x, leftEdge[i].y); ctx.stroke();
        }
        ctx.restore();
      };

      drawWavyTress(-8, -48, 28, 42, 200, 0.0, pal.hairDark, true);
      drawWavyTress(6,  -46, 28, 38, 188, 1.3, pal.hairMid,  false);
      drawWavyTress(-2, -46, 30, 44, 232, 0.7, pal.hairDark, true);
      drawWavyTress(-12,-42, 22, 30, 170, 2.2, pal.hairMid,  false);

      // Fresh White Jasmine / Mogra Gajra Garland
      ctx.fillStyle = '#FFFDF5'; ctx.strokeStyle = '#C9BFA5'; ctx.lineWidth = 0.8;
      for (let g = -24; g <= 24; g += 7.8) { ctx.beginPath(); ctx.arc(g, -34 + Math.abs(g) * 0.26, 4.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }

    // UPGRADED: Smooth 16-Point Quadratic S-Wave Silk Pallu + Woven Zari Hem & Pearl Jhalar!
    _drawApsaraSmoothPallu(ctx, rSh, pal, t) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.40, this.windStrength), 0.40, 2.2), dir = this.windDirection;
      const sx = rSh.x - 2, sy = rSh.y - 2, steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (142 + wind * 58), dropY = 208;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = sx + reachX * u + dir * Math.sin(u * Math.PI) * 14;
        const py = sy + dropY * Math.pow(u, 1.08) + Math.sin(u * 4.4 - t * 3.0) * (11 + wind * 10) * Math.pow(u, 0.9);
        const hw = MathUtils.lerp(16, 29, u) * (0.84 + 0.16 * Math.cos(u * Math.PI * 2.1 - t * 1.8));
        spine.push({ x: px, y: py, hw });
      }
      for (let i = 0; i <= steps; i++) {
        const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(steps, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
        botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
      }
      const g = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
      g.addColorStop(0, pal.sareeShadow); g.addColorStop(0.30, pal.sareeBase); g.addColorStop(0.62, pal.sareeLight); g.addColorStop(0.84, pal.silkUnderside); g.addColorStop(1, pal.sareeBase);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y);
      ctx.quadraticCurveTo(spine[steps].x + dir * 8, spine[steps].y + 4, botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 5.4; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.85; ctx.stroke();

      ctx.strokeStyle = pal.sareeDeep; ctx.globalAlpha = 0.28; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < steps; i++) ctx.lineTo(spine[i].x, spine[i].y + Math.sin(i * 0.8) * 3);
      ctx.stroke(); ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const f = (k + 0.5) / 6;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        const px = bx + dir * 6, py = by + 4;
        ctx.strokeStyle = '#E5A82E'; ctx.lineWidth = 1.0; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = '#FFF3B5'; ctx.strokeStyle = '#7A4608'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawApsaraFeetAndRichSaree(ctx, hip, waistPt, pal, isHover, t) {
      const sway = Math.sin(t * 2.6) * 5 * this.windStrength * this.windDirection;
      const topY = waistPt.y + 4, hemY = hip.y + 216, ankY = hip.y + 220;

      // Hip-Anchored Attached Slender Ankles + Alta Bare Feet + Golden Payals!
      for (const F of [{ x: hip.x + 18, isBack: true }, { x: hip.x - 17, isBack: false }]) {
        ctx.save(); ctx.translate(F.x, ankY); ctx.rotate(isHover ? 0.34 : 0);
        ctx.fillStyle = this._makeSkinGrad(ctx, 6, 4, 28, pal, F.isBack);
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-7, -26); ctx.lineTo(-7, -2); ctx.quadraticCurveTo(-11, 11, -6, 18.5);
        ctx.quadraticCurveTo(6, 21, 24, 19); ctx.quadraticCurveTo(29, 15, 21, 10); ctx.quadraticCurveTo(12, 5, 7, -2);
        ctx.lineTo(7.5, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = 'rgba(205, 24, 52, 0.55)'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(-4, 17.5); ctx.quadraticCurveTo(10, 20, 23, 17.5); ctx.stroke();
        this._drawGoldBand(ctx, 0, 1.5, 18, 4.8, pal.borderAccent, '#FFA8C0', '#5E041E', false);
        ctx.restore();
      }

      // Rich Layered Pleated Swarglok Saree Skirt!
      ctx.save();
      const skG = ctx.createLinearGradient(hip.x - 66, topY, hip.x + 66, hemY);
      skG.addColorStop(0, pal.sareeDeep); skG.addColorStop(0.28, pal.sareeShadow); skG.addColorStop(0.68, pal.sareeBase); skG.addColorStop(1, pal.sareeLight);
      ctx.fillStyle = skG; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95;
      ctx.beginPath(); ctx.moveTo(waistPt.x - 27, topY); ctx.lineTo(waistPt.x + 28, topY);
      ctx.bezierCurveTo(hip.x + 54, hip.y - 6, hip.x + 64, hip.y + 88, hip.x + 68 + sway, hemY);
      ctx.bezierCurveTo(hip.x + 26 + sway, hemY + 10, hip.x - 24 + sway, hemY + 10, hip.x - 66 + sway, hemY);
      ctx.bezierCurveTo(hip.x - 64, hip.y + 88, hip.x - 56, hip.y - 6, waistPt.x - 27, topY);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      // Wide Ornate Crimson-Gold Zari Bottom Border + Woven Diamonds!
      const bH = 26;
      ctx.fillStyle = pal.borderDeep;
      ctx.beginPath(); ctx.moveTo(hip.x - 80 + sway, hemY - bH); ctx.quadraticCurveTo(hip.x + sway, hemY - bH + 10, hip.x + 80 + sway, hemY - bH);
      ctx.lineTo(hip.x + 80 + sway, hemY + 24); ctx.lineTo(hip.x - 80 + sway, hemY + 24); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.9;
      ctx.beginPath(); ctx.moveTo(hip.x - 76 + sway, hemY - bH + 3); ctx.quadraticCurveTo(hip.x + sway, hemY - bH + 13, hip.x + 76 + sway, hemY - bH + 3); ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(hip.x - 76 + sway, hemY - 6); ctx.quadraticCurveTo(hip.x + sway, hemY + 4, hip.x + 76 + sway, hemY - 6); ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (let d = -56; d <= 56; d += 16) {
        const dx = hip.x + d + sway, dy = hemY - 12 + (1 - Math.abs(d) / 70) * 4;
        ctx.beginPath(); ctx.moveTo(dx, dy - 4); ctx.lineTo(dx + 4, dy); ctx.lineTo(dx, dy + 4); ctx.lineTo(dx - 4, dy); ctx.closePath(); ctx.fill();
      }

      // Hip Drape Folds + Central Vertical Saree Pleats (Patli)!
      ctx.strokeStyle = pal.sareeDeep; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(waistPt.x - 24, topY + 12); ctx.quadraticCurveTo(hip.x + 4, hip.y - 10, hip.x + 46, hip.y - 4);
      ctx.moveTo(waistPt.x - 26, topY + 26); ctx.quadraticCurveTo(hip.x + 2, hip.y + 10, hip.x + 52, hip.y + 16);
      ctx.stroke();

      const pleatG = ctx.createLinearGradient(hip.x - 20, topY, hip.x + 26 + sway, hemY);
      pleatG.addColorStop(0, pal.sareeLight); pleatG.addColorStop(0.55, pal.sareeBase); pleatG.addColorStop(1, pal.sareeShadow);
      ctx.globalAlpha = 1; ctx.fillStyle = pleatG;
      ctx.beginPath(); ctx.moveTo(waistPt.x - 10, topY + 2); ctx.lineTo(waistPt.x + 14, topY + 2);
      ctx.bezierCurveTo(hip.x + 24, hip.y + 70, hip.x + 28 + sway * 0.7, hemY - 38, hip.x + 26 + sway, hemY + 6);
      ctx.lineTo(hip.x - 18 + sway, hemY + 6);
      ctx.bezierCurveTo(hip.x - 20 + sway * 0.6, hemY - 38, hip.x - 18, hip.y + 70, waistPt.x - 10, topY + 2); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.sareeDeep; ctx.globalAlpha = 0.40; ctx.lineWidth = 1.35;
      for (const pf of [-8, 0, 8]) {
        ctx.beginPath(); ctx.moveTo(waistPt.x + pf * 0.7, topY + 6);
        ctx.quadraticCurveTo(hip.x + pf * 1.4 + sway * 0.4, hip.y + 88, hip.x + pf * 1.6 + sway, hemY - 4); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(waistPt.x + 13, topY + 4); ctx.quadraticCurveTo(hip.x + 24 + sway * 0.4, hip.y + 88, hip.x + 25 + sway, hemY + 4); ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.4; ctx.stroke();

      // Golden Silk Buti Dots + Sun Rim Light
      ctx.fillStyle = pal.zariGold; ctx.globalAlpha = 0.65;
      for (const B of [{ x: -34, y: 40 }, { x: 34, y: 48 }, { x: -38, y: 102 }, { x: 38, y: 112 }, { x: -42, y: 160 }, { x: 42, y: 164 }]) {
        ctx.beginPath(); ctx.arc(hip.x + B.x + sway * (B.y / 210), hip.y + B.y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.60; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(waistPt.x + 27, topY + 6); ctx.bezierCurveTo(hip.x + 53, hip.y - 4, hip.x + 63, hip.y + 88, hip.x + 67 + sway, hemY - 4); ctx.stroke();
      ctx.restore();

      // Ornate Pearl-Loop Kamarbandh Waist Chain!
      this._drawGoldBand(ctx, waistPt.x, waistPt.y + 4, 62, 9.2, pal.borderAccent, '#FFA8C0', '#5E041E', false);
      ctx.strokeStyle = '#FAD058'; ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(waistPt.x - 27, waistPt.y + 8); ctx.quadraticCurveTo(waistPt.x - 13, waistPt.y + 20, waistPt.x, waistPt.y + 9);
      ctx.quadraticCurveTo(waistPt.x + 13, waistPt.y + 20, waistPt.x + 27, waistPt.y + 8); ctx.stroke();
      ctx.fillStyle = '#FFFDF5';
      for (const px of [waistPt.x - 13, waistPt.x, waistPt.x + 13]) {
        ctx.beginPath(); ctx.arc(px, px === waistPt.x ? waistPt.y + 12 : waistPt.y + 16, 2.0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawApsaraTorsoAndCholi(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24, waistY = -46, waistW = 25, chestW = 39, neckW = 11.8;

      const sg = ctx.createLinearGradient(-chestW, topY, chestW, waistY);
      sg.addColorStop(0, pal.skinCelShadow); sg.addColorStop(0.32, pal.skinBase); sg.addColorStop(0.84, pal.skinWarm); sg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85;
      ctx.beginPath(); ctx.moveTo(-waistW, waistY + 4); ctx.bezierCurveTo(-waistW - 3, -72, -chestW - 2, -104, -chestW, topY + 14);
      ctx.bezierCurveTo(-34, topY + 1, -17, topY - 2, -neckW, headY); ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(17, topY - 2, 32, topY + 1, chestW - 2, topY + 14);
      ctx.bezierCurveTo(chestW + 2, -104, waistW + 3, -72, waistW, waistY + 4); ctx.closePath(); ctx.fill(); ctx.stroke();

      const cg = ctx.createLinearGradient(-chestW, topY + 8, chestW, -66);
      cg.addColorStop(0, pal.blouseDark); cg.addColorStop(0.40, pal.blouseBase); cg.addColorStop(0.85, pal.blouseLight); cg.addColorStop(1, pal.blouseBase);
      ctx.fillStyle = cg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85;
      ctx.beginPath(); ctx.moveTo(-chestW, topY + 14); ctx.quadraticCurveTo(-29, topY + 4, -18, topY + 8);
      ctx.quadraticCurveTo(0, topY + 28, 18, topY + 8); ctx.quadraticCurveTo(28, topY + 4, chestW - 1, topY + 14);
      ctx.bezierCurveTo(chestW + 2, -98, waistW + 5, -74, waistW + 2, -68); ctx.quadraticCurveTo(0, -61, -waistW - 2, -68);
      ctx.bezierCurveTo(-waistW - 5, -74, -chestW - 2, -98, -chestW, topY + 14); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-18, topY + 8); ctx.quadraticCurveTo(0, topY + 28, 18, topY + 8);
      ctx.moveTo(-waistW - 2, -68); ctx.quadraticCurveTo(0, -61, waistW + 2, -68); ctx.stroke();

      // Diagonal Pleated Silk Pallu Across Bodice!
      const pg = ctx.createLinearGradient(-chestW, topY + 6, waistW + 4, waistY);
      pg.addColorStop(0, pal.sareeLight); pg.addColorStop(0.5, pal.sareeBase); pg.addColorStop(1, pal.sareeShadow);
      ctx.fillStyle = pg;
      ctx.beginPath(); ctx.moveTo(-chestW + 2, topY + 10); ctx.quadraticCurveTo(-24, topY + 4, -16, topY + 8);
      ctx.bezierCurveTo(-4, -98, 18, -74, waistW + 2, waistY + 2); ctx.lineTo(waistW - 14, waistY + 6);
      ctx.bezierCurveTo(-8, -68, -28, -88, -chestW + 2, topY + 34); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(-16, topY + 8); ctx.bezierCurveTo(-4, -98, 18, -74, waistW + 2, waistY + 2); ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      // Layered Gold Kantha Choker + Pearl Haar + Ruby Pendant!
      for (let i = 0; i < 13; i++) {
        const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / 12);
        ctx.fillStyle = '#FFFDF5'; ctx.strokeStyle = '#996A1E'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(1 + Math.cos(a) * 24, topY + 8 + Math.sin(a) * 32, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 5.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(1, topY + 4, 18, Math.PI * 0.16, Math.PI * 0.84); ctx.stroke();
      ctx.strokeStyle = '#522C03'; ctx.lineWidth = 0.95; ctx.stroke();
      this._drawJewel(ctx, 1, topY + 25, 3.6, 4.4, pal.borderAccent, '#FFA8C0', '#5E041E');
      ctx.restore();
    }

    _drawApsaraGoddessHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // Ornate Swinging Pearl-Fringed Golden Jhumkas!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 25, -28);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.45;
        ctx.beginPath(); ctx.moveTo(0, -8); ctx.bezierCurveTo(side * 8, -11, side * 9, -2, side * 6, 7); ctx.quadraticCurveTo(side * 2, 11, -side * 1, 7); ctx.closePath(); ctx.fill(); ctx.stroke();

        const sw = -headAng * 0.65 + Math.sin(t * 3.6 + side) * 0.08;
        ctx.save(); ctx.translate(side * 3.5, 9); ctx.rotate(sw);
        const jg = ctx.createLinearGradient(-6, 0, 6, 16);
        jg.addColorStop(0, '#FFF8D4'); jg.addColorStop(0.45, '#F8C94E'); jg.addColorStop(1, '#9E610B');
        ctx.fillStyle = jg; ctx.strokeStyle = '#522C03'; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.arc(0, 0, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-2.4, 3); ctx.quadraticCurveTo(-7.2, 10, -6.8, 14); ctx.lineTo(6.8, 14); ctx.quadraticCurveTo(7.2, 10, 2.4, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFDF5';
        for (const px of [-4.8, -1.6, 1.6, 4.8]) { ctx.beginPath(); ctx.arc(px, 16.2, 1.45, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore(); ctx.restore();
      }

      // Classical Sculpted Goddess Face + Shadow Plane + Rosy Blush + Rim Light
      const fg = ctx.createLinearGradient(-26, -54, 28, -8);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.28, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85;
      ctx.beginPath(); ctx.moveTo(0, -66); ctx.bezierCurveTo(22, -66, 27, -50, 26, -32);
      ctx.bezierCurveTo(25, -16, 17, -3, 8, 3); ctx.quadraticCurveTo(0.5, 7, -7, 3);
      ctx.bezierCurveTo(-16, -3, -24, -16, -25, -32); ctx.bezierCurveTo(-26, -50, -21, -66, 0, -66);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.moveTo(-30, -68); ctx.lineTo(-14, -68); ctx.bezierCurveTo(-20, -40, -18, -14, -6, 10); ctx.lineTo(-30, 10); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1; ctx.fillStyle = pal.cheekBlush;
      ctx.beginPath(); ctx.ellipse(-14, -22, 8.2, 4.8, 0.15, 0, Math.PI * 2); ctx.ellipse(16, -22, 8.2, 4.8, -0.15, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.72; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.moveTo(24, -44); ctx.bezierCurveTo(26, -28, 22, -10, 8, 3); ctx.stroke();
      ctx.restore();

      // Delicate Nose + Golden Nose-Pin (Nathni)
      const nx = 1.2, ny = -22;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.32;
      ctx.beginPath(); ctx.moveTo(nx - 1.2, ny - 13); ctx.lineTo(nx - 4.0, ny + 0.5); ctx.quadraticCurveTo(nx - 1, ny + 2.8, nx + 1.5, ny + 1); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(nx - 4.4, ny + 0.4); ctx.quadraticCurveTo(nx - 2.0, ny + 3.0, nx + 0.8, ny + 2.0); ctx.quadraticCurveTo(nx + 3.5, ny + 2.9, nx + 4.9, ny + 0.2); ctx.stroke();
      ctx.fillStyle = '#FFF8CC'; ctx.strokeStyle = '#9E610B'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.arc(nx - 4.2, ny - 0.8, 1.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Glossy Cupid's-Bow Feminine Lips
      const vis = this._curViseme, mx = 1.2, my = -9.2, halfW = 10.4 * vis.width;
      const effOpen = Math.max(vis.open, this._curExpr.shock * 0.65);
      const openH = 8.0 * effOpen, cy = my - this._curExpr.smile * 2.9;
      if (openH > 0.7) {
        ctx.fillStyle = '#47101C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.84, cy); ctx.quadraticCurveTo(mx, my, mx + halfW * 0.84, cy);
        ctx.quadraticCurveTo(mx, my + 2.4 + openH, mx - halfW * 0.84, cy); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath(); ctx.moveTo(mx - halfW, cy); ctx.bezierCurveTo(mx - 4, my - 3.6, mx - 2.5, my - 4.4, mx, my - 2.9);
      ctx.bezierCurveTo(mx + 2.5, my - 4.4, mx + 4, my - 3.6, mx + halfW, cy); ctx.quadraticCurveTo(mx, my + 0.3, mx - halfW, cy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.moveTo(mx - halfW * 0.86, cy + 0.3); ctx.quadraticCurveTo(mx, my + 1.8 + openH, mx + halfW * 0.86, cy + 0.3);
      ctx.bezierCurveTo(mx + halfW * 0.52, my + 5.6 + openH, mx - halfW * 0.52, my + 5.6 + openH, mx - halfW * 0.86, cy + 0.3); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255, 232, 238, 0.55)'; ctx.beginPath(); ctx.ellipse(mx + 0.5, my + 3.0 + openH, halfW * 0.32, 1.25, 0, 0, Math.PI * 2); ctx.fill();

      // Mirrored Kamal-Nayan Lotus Eyes with Lashes & Lid Crease!
      let blink = 0;
      const bCyc = t % 4.2;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (bCyc > 4.04) blink = Math.sin(((bCyc - 4.04) / 0.16) * Math.PI);
      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - p.devotionalEyes), 0, 1.08);

      for (const E of [{ cx: -10.8, cy: -36.5, side: -1, b: this._curExpr.browL }, { cx: 12.8, cy: -36.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 8.4, eh = 4.8 * openF;
        if (openF > 0.14) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.9); ctx.bezierCurveTo(-ew * 0.35, -eh * 1.32, ew * 0.48, -eh * 1.32, ew, -1.0);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.08, -ew * 0.38, eh * 1.08, -ew, 0.9); ctx.closePath();
          ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.4;
          const py = this._curExpr.shock > 0.5 ? -1.4 : (MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.5);
          const ig = ctx.createRadialGradient(px, py + 0.6, 0.7, px, py, 4.4);
          ig.addColorStop(0, pal.irisInner); ig.addColorStop(0.65, pal.irisOuter); ig.addColorStop(1, '#0F0606');
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0D0608'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.45 * E.side, py - 1.35, 1.35, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.72; ctx.beginPath(); ctx.arc(px - 1.35 * E.side, py + 1.3, 0.65, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          ctx.strokeStyle = '#14090C'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.9); ctx.bezierCurveTo(-ew * 0.35, -eh * 1.36, ew * 0.48, -eh * 1.34, ew, -1.0);
          ctx.quadraticCurveTo(ew + 2.0, -1.8, ew + 3.0, -2.6); ctx.stroke();
          ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(ew * 0.62, -eh * 0.85); ctx.lineTo(ew * 0.82 + 1.2, -eh * 1.15 - 1.0); ctx.stroke();
          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.36; ctx.lineWidth = 0.9;
          ctx.beginPath(); ctx.moveTo(-ew * 0.65, -eh - 1.3); ctx.quadraticCurveTo(0, -eh - 3.0, ew * 0.72, -eh - 1.5); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = '#180A0E'; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.quadraticCurveTo(0, 3.6, ew + 2.2, -0.5); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 3.0, dip = E.b * 3.5;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-7.2, -7.8 + r + dip); ctx.quadraticCurveTo(2.2, -12.0 + r, 10.6, -7.6 + r - dip * 0.35);
        ctx.quadraticCurveTo(2.0, -9.8 + r, -7.2, -5.9 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Teardrop Bindi + Parted Glossy Hair + Forehead Wisps + Pearl Maang-Tikka + Swarglok Lotus Crown!
      ctx.fillStyle = pal.bindiColor;
      ctx.beginPath(); ctx.moveTo(1.0, -49.2); ctx.quadraticCurveTo(3.4, -45.0, 1.0, -42.0); ctx.quadraticCurveTo(-1.4, -45.0, 1.0, -49.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFE47A'; ctx.beginPath(); ctx.arc(1.0, -50.6, 1.0, 0, Math.PI * 2); ctx.fill();

      const hG = ctx.createLinearGradient(-34, -74, 34, -30);
      hG.addColorStop(0, pal.hairDark); hG.addColorStop(0.5, pal.hairMid); hG.addColorStop(1, pal.hairDark);
      ctx.fillStyle = hG;
      ctx.beginPath(); ctx.moveTo(-29, -25); ctx.bezierCurveTo(-35, -52, -23, -76, 0, -76); ctx.bezierCurveTo(23, -76, 35, -52, 30, -25);
      ctx.quadraticCurveTo(25, -48, 13, -56); ctx.quadraticCurveTo(2, -62, 0.8, -64); ctx.quadraticCurveTo(-1, -62, -12, -56);
      ctx.quadraticCurveTo(-24, -48, -29, -25); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.hairHighlight; ctx.lineWidth = 3.0; ctx.lineCap = 'round'; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(-5, -52, 18, -Math.PI * 0.82, -Math.PI * 0.54); ctx.stroke();
      ctx.beginPath(); ctx.arc(5, -52, 18, -Math.PI * 0.46, -Math.PI * 0.18); ctx.stroke();
      ctx.globalAlpha = 1;

      // Pearl-Dotted Maang-Tikka & Multi-Petal Golden Apsara Lotus Crown!
      ctx.strokeStyle = '#FFF5D0'; ctx.lineWidth = 1.4; ctx.setLineDash([2.2, 2.2]);
      ctx.beginPath(); ctx.moveTo(1.0, -62); ctx.quadraticCurveTo(-15, -60, -27, -46); ctx.moveTo(1.0, -62); ctx.quadraticCurveTo(16, -60, 28, -46); ctx.stroke();
      ctx.setLineDash([]);

      const tg = ctx.createLinearGradient(-26, -108, 26, -58);
      tg.addColorStop(0, '#9E610B'); tg.addColorStop(0.32, '#FAD058'); tg.addColorStop(0.55, '#FFFAD8'); tg.addColorStop(1, '#7A4606');
      ctx.fillStyle = tg; ctx.strokeStyle = '#5C3204'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-26, -63); ctx.quadraticCurveTo(0.8, -73, 27, -63); ctx.lineTo(25, -70); ctx.quadraticCurveTo(0.8, -80, -24, -70); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx * 7, -72); ctx.quadraticCurveTo(sx * 16, -92, sx * 22, -74); ctx.quadraticCurveTo(sx * 14, -76, sx * 7, -72); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-9, -74); ctx.bezierCurveTo(-11, -92, -4, -104, 0.8, -110); ctx.bezierCurveTo(6, -104, 12, -92, 10, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, 0.8, -87, 3.6, 5.2, pal.borderAccent, '#FFA8C0', '#5E041E');
      this._drawJewel(ctx, 0.8, -55.5, 3.4, 3.4, pal.borderAccent, '#FFA8C0', '#5E041E');
      ctx.fillStyle = '#FFFDF5';
      for (const P of [[0.8, -110], [-14, -84], [15.5, -84]]) { ctx.beginPath(); ctx.arc(P[0], P[1], 2.0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. CLOUDS, APPLAUSE SHIMMER, PUSHPA-VRISHTI PETALS & JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawClapShimmer(ctx, cx, cy, intensity) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 44 * intensity);
      g.addColorStop(0, `rgba(255, 252, 215, ${0.85 * intensity})`);
      g.addColorStop(0.5, `rgba(255, 212, 95, ${0.42 * intensity})`);
      g.addColorStop(1, 'rgba(255, 180, 50, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 44 * intensity, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = `rgba(255, 245, 185, ${0.85 * intensity})`; ctx.lineWidth = 1.8;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14);
        ctx.lineTo(cx + Math.cos(a) * (24 + intensity * 14), cy + Math.sin(a) * (24 + intensity * 14)); ctx.stroke();
      }
      ctx.restore();
    }

    _drawPushpaVrishtiPetals(ctx, chest, intensity, t) {
      ctx.save();
      const colors = ['#FF8FB1', '#FFE07A', '#FF5C8A', '#FFF2B8', '#FFA8C2'];
      for (let i = 0; i < 20; i++) {
        const s = i + 3;
        const life = (t * (0.28 + MathUtils.hash(s * 3) * 0.25) + MathUtils.hash(s * 7)) % 1.0;
        const px = chest.x + (MathUtils.hash(s * 11) - 0.5) * 420 + Math.sin(t * 2.6 + i) * 32;
        const py = chest.y - 260 + life * 540;
        const a = Math.sin(life * Math.PI) * intensity * 0.92;
        ctx.save(); ctx.translate(px, py); ctx.rotate(t * (1.8 + (i % 3)) + i); ctx.globalAlpha = a;
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 4.0, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawCloudPedestalBack(ctx, cx, pal, t) {
      ctx.save();
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(cx, -12, 18, cx, -12, 185);
      glow.addColorStop(0, `rgba(${pal.haloColor}, 0.42)`); glow.addColorStop(1, `rgba(${pal.haloColor}, 0)`);
      ctx.fillStyle = glow; ctx.beginPath(); ctx.ellipse(cx, -12, 185, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      const drift = Math.sin(t * 1.4) * 9;
      for (const P of [
        { x: -98 + drift * 0.6, y: -10, rx: 58, ry: 22 }, { x: 96 - drift * 0.6, y: -12, rx: 56, ry: 22 },
        { x: -36 + drift * 0.4, y: -22, rx: 68, ry: 28 }, { x: 40 - drift * 0.4, y: -20, rx: 66, ry: 27 },
        { x: 0, y: -15, rx: 84, ry: 30 }
      ]) {
        const cg = ctx.createLinearGradient(cx + P.x, P.y - P.ry, cx + P.x, P.y + P.ry);
        cg.addColorStop(0, pal.cloudLight); cg.addColorStop(0.55, pal.cloudMid); cg.addColorStop(1, pal.cloudShadow);
        ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx + P.x, P.y, P.rx, P.ry, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawCloudPedestalFront(ctx, cx, pal, t) {
      ctx.save();
      const drift = Math.cos(t * 1.5) * 10;
      for (const P of [{ x: -64 + drift * 0.6, y: 2, rx: 54, ry: 15 }, { x: 62 - drift * 0.6, y: 0, rx: 52, ry: 15 }, { x: drift * 0.3, y: 5, rx: 72, ry: 18 }]) {
        const cg = ctx.createLinearGradient(cx + P.x, P.y - P.ry, cx + P.x, P.y + P.ry);
        cg.addColorStop(0, pal.cloudLight); cg.addColorStop(0.65, pal.cloudMid); cg.addColorStop(1, 'rgba(180, 180, 220, 0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx + P.x, P.y, P.rx, P.ry, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = 'screen';
      ctx.strokeStyle = `rgba(${pal.haloColor}, 0.50)`; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(cx, -18, 124 + Math.sin(t * 2.5) * 8, 18, 0, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.restore();
    }

    _drawDivineHalo(ctx, center, pal, t) {
      ctx.save(); ctx.translate(center.x, center.y); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(0, 0, 14, 0, 0, 92);
      g.addColorStop(0, `rgba(${pal.haloColor}, 0.78)`); g.addColorStop(0.52, `rgba(${pal.haloColor}, 0.32)`); g.addColorStop(1, `rgba(${pal.haloColor}, 0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 92, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(t * 0.25);
      ctx.strokeStyle = `rgba(${pal.haloColor}, 0.76)`; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 12; i++) {
        ctx.save(); ctx.rotate((i / 12) * Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(0, -62); ctx.quadraticCurveTo(5, -70, 0, -78); ctx.quadraticCurveTo(-5, -70, 0, -62); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawCelestialAuraBack(ctx, chest, pal, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.0) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 20, chest.x, chest.y - 20, 275 * pulse);
      g.addColorStop(0, `rgba(${pal.haloColor}, ${0.46 * this.auraIntensity})`);
      g.addColorStop(1, `rgba(${pal.haloColor}, 0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(chest.x, chest.y - 20, 275 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawGroundShadow(ctx, cx, sc) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, 0, 10, cx, 0, 120 * sc);
      grad.addColorStop(0, 'rgba(18, 10, 20, 0.36)'); grad.addColorStop(0.65, 'rgba(18, 10, 20, 0.14)'); grad.addColorStop(1, 'rgba(18, 10, 20, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(cx, 2, 120 * sc, 20 * sc, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.5, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }

    _drawGoldBand(ctx, cx, cy, w, h, gemCol, gemLight, gemDark, isDarkMetal = false) {
      ctx.save();
      const hw = w * 0.5, hh = h * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      if (isDarkMetal) {
        g.addColorStop(0, '#1E1626'); g.addColorStop(0.45, '#B88C42'); g.addColorStop(1, '#181020');
      } else {
        g.addColorStop(0, '#6B3A05'); g.addColorStop(0.28, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      }
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.5); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.4), Math.min(hh * 0.62, 3.4), gemCol, gemLight, gemDark);
      ctx.restore();
    }

    _drawWingedKeyur(ctx, cx, cy, width, pal) {
      this._drawGoldBand(ctx, cx, cy, width, 10.5, null, null, null, pal.isDanav);
      ctx.save();
      ctx.fillStyle = pal.isDanav ? '#B88C42' : '#F8C94E'; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.15;
      ctx.beginPath(); ctx.moveTo(cx, cy - 14); ctx.lineTo(cx + 9.5, cy - 2); ctx.lineTo(cx, cy + 5.5); ctx.lineTo(cx - 9.5, cy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, cy - 3, 3.2, 3.8, pal.gemMain, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawRoyalMekhala(ctx, cx, cy, width, pal, t) {
      this._drawGoldBand(ctx, cx, cy, width, 15, null, null, null, pal.isDanav);
      ctx.save();
      ctx.fillStyle = pal.zariGold;
      for (let i = 0; i < 9; i++) {
        ctx.beginPath(); ctx.arc(cx - width * 0.40 + (i / 8) * (width * 0.80), cy + 7.5, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal.isDanav ? '#B88C42' : '#F8C94E'; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, cy, 5.4, 5.4, pal.gemMain, pal.gemLight, pal.gemDark);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 4. CLASS 2: CharDevtaSabha (🏛️ PART 3 SWARGLOK SABHA — ZERO CLONE LOOK!)
  // --------------------------------------------------------------------------
  class CharDevtaSabha {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.action = options.action || 'admire_applaud';
      this.expression = options.expression || 'delighted_awe';
      this.lightingMode = options.lightingMode || 'swarglok_divine';
      this.showClouds = options.showClouds !== undefined ? options.showClouds : true;
      this.showPetals = options.showPetals !== undefined ? options.showPetals : true;
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.45;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;
      this.actionProgress = 0;

      // Wide Cinema Framing + Complementary Silk Color Variants (Non-Clone Swarglok Court!)
      this.members = [
        { char: new CharCelestial({ form: 'devta',  action: this.action, facing: 1 }),                              x: -335, y: -16, scale: 0.90, phase: 0.00 },
        { char: new CharCelestial({ form: 'devta',  colorVariant: 'devta_alt',  action: this.action, facing: -1 }), x: 335,  y: -16, scale: 0.90, phase: 0.45 },
        { char: new CharCelestial({ form: 'apsara', action: this.action, facing: 1 }),                              x: -135, y: 6,   scale: 0.96, phase: 0.22 },
        { char: new CharCelestial({ form: 'apsara', colorVariant: 'apsara_alt', action: this.action, facing: -1 }), x: 135,  y: 6,   scale: 0.96, phase: 0.68 }
      ];
    }

    static get STUDIO_META() {
      return {
        label: '🏛️ Swarglok Devta Sabha',
        standingHeight: 570,
        faceLocalY: -468,
        seatedFaceLocalY: -468,
        actions: ['admire_applaud', 'shower_petals', 'sabha_grace', 'bless_welcome', 'sky_shock_stunned', 'namaskar'],
        expressions: ['delighted_awe', 'celestial_serene', 'stunned_shock', 'reverent_calm'],
        lightings: ['swarglok_divine', 'golden_glory', 'surya_crimson'],
        visemes: ['rest', 'A', 'O'],
        toggles: [
          { key: 'showClouds', label: 'Hover on Swarglok Clouds' },
          { key: 'showPetals', label: 'Show Pushpa-Vrishti Petals' }
        ]
      };
    }

    setAction(a, o = {}) { this.action = a; this.members.forEach(m => m.char.setAction(a, o)); }
    setExpression(e) { this.expression = e; this.members.forEach(m => m.char.setExpression(e)); }
    setViseme(v) { this.members.forEach(m => m.char.setViseme(v)); }
    setLighting(l) { this.lightingMode = l; this.members.forEach(m => m.char.setLighting(l)); }

    update(dt = 1 / 60, absTime = null) {
      for (const m of this.members) {
        m.char.showClouds = this.showClouds;
        m.char.showPetals = this.showPetals;
        m.char.windStrength = this.windStrength;
        m.char.auraIntensity = this.auraIntensity;
        m.char.autoCycleAction = this.autoCycleAction;
        m.char.actionProgress = this.actionProgress;
        m.char.x = m.x; m.char.y = m.y; m.char.scale = m.scale;
        m.char.update(dt, absTime !== null ? absTime + m.phase : null);
      }
    }

    draw(ctx) {
      ctx.save(); ctx.translate(this.x, this.y); ctx.scale(this.scale * this.facing, this.scale);
      for (const m of this.members) m.char.draw(ctx);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 5. CLASS 3: CharTrilokaCrowd (🌌 PART 7 DEVTA + SIDDHA + DANAV SKY SHOCK!)
  // --------------------------------------------------------------------------
  class CharTrilokaCrowd {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.action = options.action || 'sky_shock_stunned';
      this.expression = options.expression || 'stunned_shock';
      this.lightingMode = options.lightingMode || 'surya_crimson';
      this.showClouds = options.showClouds !== undefined ? options.showClouds : true;
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.90;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.50;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;
      this.actionProgress = 0;

      this.trio = [
        { char: new CharCelestial({ form: 'siddha', action: this.action, expression: this.expression }), x: -270, y: -14, scale: 0.94, phase: 0.85 },
        { char: new CharCelestial({ form: 'danav',  action: this.action, expression: this.expression }), x: 270,  y: -8,  scale: 0.96, phase: 1.65 },
        { char: new CharCelestial({ form: 'devta',  action: this.action, expression: this.expression }), x: 0,    y: 8,   scale: 1.00, phase: 0.00 }
      ];
    }

    static get STUDIO_META() {
      return {
        label: '🌌 Devta • Siddha • Danav',
        standingHeight: 575,
        faceLocalY: -474,
        seatedFaceLocalY: -474,
        actions: ['sky_shock_stunned', 'sabha_grace', 'admire_applaud', 'shower_petals', 'bless_welcome', 'namaskar'],
        expressions: ['stunned_shock', 'delighted_awe', 'celestial_serene', 'fierce_watch'],
        lightings: ['surya_crimson', 'swarglok_divine', 'storm_tempest', 'golden_glory'],
        visemes: ['rest', 'A', 'O'],
        toggles: [
          { key: 'showClouds', label: 'Hover on Sky Clouds' }
        ]
      };
    }

    setAction(a, o = {}) { this.action = a; this.trio.forEach(m => m.char.setAction(a, o)); }
    setExpression(e) { this.expression = e; this.trio.forEach(m => m.char.setExpression(e)); }
    setViseme(v) { this.trio.forEach(m => m.char.setViseme(v)); }
    setLighting(l) { this.lightingMode = l; this.trio.forEach(m => m.char.setLighting(l)); }

    update(dt = 1 / 60, absTime = null) {
      for (const m of this.trio) {
        m.char.showClouds = this.showClouds;
        m.char.windStrength = this.windStrength;
        m.char.auraIntensity = this.auraIntensity;
        m.char.autoCycleAction = this.autoCycleAction;
        m.char.actionProgress = this.actionProgress;
        m.char.x = m.x; m.char.y = m.y; m.char.scale = m.scale;
        m.char.update(dt, absTime !== null ? absTime + m.phase : null);
      }
    }

    draw(ctx) {
      ctx.save(); ctx.translate(this.x, this.y); ctx.scale(this.scale * this.facing, this.scale);
      for (const m of this.trio) m.char.draw(ctx);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 6. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharCelestial = CharCelestial;
  global.CharDevtaSabha = CharDevtaSabha;
  global.CharTrilokaCrowd = CharTrilokaCrowd;

  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Celestial = CharCelestial;
  global.MythicStudio.Characters.DevtaSabha = CharDevtaSabha;
  global.MythicStudio.Characters.TrilokaCrowd = CharTrilokaCrowd;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CharCelestial, CharDevtaSabha, CharTrilokaCrowd };
  }
})(typeof window !== 'undefined' ? window : globalThis);