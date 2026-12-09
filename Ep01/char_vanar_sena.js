/**
 * ============================================================================
 * FILE 9: char_vanar_sena.js — YUVRAJ ANGAD & VANAR SENA (PART 2 & 7 RIGS)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 2 & Part 7 Exact Script Fidelity:
 *   - "माता सीता की खोज में निकली वानर सेना सौ योजन लंबे, गर्जना करते महासागर
 *      के सामने खड़ी थी। हर ओर निराशा थी। बड़े-बड़े पराक्रमी वानर अपनी-अपनी
 *      सीमाएं बता चुके थे..."
 *   - "समुद्र तट पर बैठी वानर सेना के बीच, जाम्बवान ने जब यह दिव्य जन्मकथा
 *      सुनाई..."
 *
 * Exports 3 Full-Detail Studio Classes (ZERO Compromises!):
 *   1. CharAngad        (👑 Yuvraj Angad — Crown Prince of Kishkindha: Royal
 *                        Burgundy-Gold Brocade Dhoti, 2-Tier Yuvraj Mukut,
 *                        Winged Golden "Angada" Armlets, 16-Point Billowing
 *                        Saffron-Gold Uttariya & Golden War-Parigha!)
 *   2. CharVanarWarrior (🐒 Modular Vanar Sena Warriors with 3 Distinct Forms:
 *                        'neel' Senapati Neel, 'nala' Shilpi Nala, and
 *                        'sainik' Kishkindha Foot Soldier — Unique Weapons,
 *                        Headgear, Fur Palettes, Jewelry & Proportions!)
 *   3. CharVanarSena    (🐒⚔️ Pre-Composed 4-Warrior Ocean Shore Ensemble with
 *                        Depth Layering & Deterministic Phase-Staggered Motion!)
 *
 * Built with ALL 12 Locked Studio Rules (Zero Regressions):
 *   - Locked-Branch Deterministic 2-Bone IK + Pure Pendulum FK Walk/Cheer
 *   - 2-Pass Seamless Continuous Limb Skinning + Outer-Only Shoulders
 *   - Grounded Standing Legs & Authentic Cross-Legged Coastal Shore Sitting
 *     ('sit_dejected' & 'sit_listening' — Auto-Matches Studio Seated Camera!)
 *   - Split-Layer Front Namaskar + 3-Layer Physically Gripped Weapons
 *   - 100% Mirrored Symmetric Eyes + 8-Viseme Lip-Sync + Separate Jewel Paths
 *   - 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export Ready)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & LOCKED-BRANCH 2-BONE IK ENGINE
  // --------------------------------------------------------------------------
  const MathUtils = {
    clamp(v, min, max) {
      return v < min ? min : v > max ? max : v;
    },
    lerp(a, b, t) {
      return a + (b - a) * t;
    },
    smoothstep(edge0, edge1, x) {
      const t = MathUtils.clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
      return t * t * (3 - 2 * t);
    },
    hash(n) {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    },
    solve2BoneIK(root, target, len1, len2, bendDir = -1) {
      const dx = target.x - root.x;
      const dy = target.y - root.y;
      const minD = Math.abs(len1 - len2) + 3;
      const maxD = len1 + len2 - 1;
      const dist = MathUtils.clamp(Math.hypot(dx, dy), minD, maxD);

      const baseAng = Math.atan2(dx, dy);
      const cosA = MathUtils.clamp(
        (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist),
        -1,
        1
      );
      const dir = bendDir >= 0 ? 1 : -1;
      const upperAng = baseAng + dir * Math.acos(cosA);

      const mid = {
        x: root.x + Math.sin(upperAng) * len1,
        y: root.y + Math.cos(upperAng) * len1
      };
      const lowerAng = Math.atan2(target.x - mid.x, target.y - mid.y);
      const end = {
        x: mid.x + Math.sin(lowerAng) * len2,
        y: mid.y + Math.cos(lowerAng) * len2
      };

      return { upperAng, lowerAng, mid, end };
    }
  };

  // --------------------------------------------------------------------------
  // 2. FOUR DISTINCT VANAR SENA PROFILES (ZERO CLONE FEEL!)
  // --------------------------------------------------------------------------
  const WARRIOR_PROFILES = {
    // 1. YUVRAJ ANGAD — Crown Prince of Kishkindha (Vali-Putra)
    angad: {
      id: 'angad',
      isPrince: true,
      heightScale: 1.00,
      chestW: 69,
      waistW: 44,
      skinBase: '#D4884E',
      skinWarm: '#F0B27A',
      skinCelShadow: '#A35728',
      skinDeepShadow: '#6B3212',
      outline: '#361608',
      muzzleBase: '#F5C48E',
      lipUpper: '#874228',
      lipLower: '#B36242',
      irisInner: '#D98E24',
      irisOuter: '#421A05',
      hairDark: '#120D14',
      hairMid: '#261C29',
      hairHighlight: '#66506B',
      dhotiLight: '#C73462',    // Distinct Royal Burgundy-Plum Silk Brocade!
      dhotiBase: '#8F1B42',
      dhotiShadow: '#5C0D29',
      dhotiDeep: '#360516',
      sashLight: '#FFD25A',     // Billowing Royal Saffron-Gold Uttariya!
      sashBase: '#EB921C',
      sashDark: '#994E08',
      borderDeep: '#4A081E',
      zariGold: '#FFE47A',
      gemMain: '#E01B32', gemLight: '#FFB0B8', gemDark: '#630410',
      headgear: 'yuvraj_crown',
      weaponType: 'royal_parigha',
      hasSashDefault: true,
      hasJaneu: true,
      tailGoldRing: true
    },

    // 2. SENAPATI NEEL — Fierce Commander of Vanar Army (Agni-Putra)
    neel: {
      id: 'neel',
      isPrince: false,
      heightScale: 0.99,
      chestW: 72,
      waistW: 48,
      skinBase: '#9E6342',
      skinWarm: '#C48660',
      skinCelShadow: '#6E3E24',
      skinDeepShadow: '#452210',
      outline: '#261006',
      muzzleBase: '#CCA07E',
      lipUpper: '#6E3622',
      lipLower: '#965238',
      irisInner: '#E8841E',
      irisOuter: '#4A1804',
      hairDark: '#100C10',
      hairMid: '#241B22',
      hairHighlight: '#594652',
      dhotiLight: '#DB5B35',    // Fiery Crimson-Ochre Commander Wrap!
      dhotiBase: '#A6351A',
      dhotiShadow: '#6B1C0B',
      dhotiDeep: '#3D0C04',
      sashLight: '#E88438',
      sashBase: '#B04A14',
      sashDark: '#662406',
      borderDeep: '#450C06',
      zariGold: '#F2C555',
      gemMain: '#D92618', gemLight: '#FFA89E', gemDark: '#5C0804',
      headgear: 'commander_band',
      weaponType: 'iron_mudgar',
      hasSashDefault: false,
      hasJaneu: false,
      tailGoldRing: false
    },

    // 3. SHILPI NALA — Agile Architect & Warrior (Vishwakarma-Putra)
    nala: {
      id: 'nala',
      isPrince: false,
      heightScale: 0.95,
      chestW: 63,
      waistW: 42,
      skinBase: '#C98E54',
      skinWarm: '#E8B67E',
      skinCelShadow: '#945F2E',
      skinDeepShadow: '#5E3816',
      outline: '#331A09',
      muzzleBase: '#EDD0A4',
      lipUpper: '#80452A',
      lipLower: '#A86442',
      irisInner: '#B87222',
      irisOuter: '#381B06',
      hairDark: '#140F12',
      hairMid: '#2B2024',
      hairHighlight: '#6B5550',
      dhotiLight: '#5BA355',    // Forest-Olive & Gold Warrior Dhoti!
      dhotiBase: '#387035',
      dhotiShadow: '#1F471E',
      dhotiDeep: '#0F290E',
      sashLight: '#F2B844',
      sashBase: '#C97C18',
      sashDark: '#784208',
      borderDeep: '#143312',
      zariGold: '#F5D062',
      gemMain: '#12A862', gemLight: '#A8FFD4', gemDark: '#064725',
      headgear: 'warrior_jata',
      weaponType: 'timber_staff',
      hasSashDefault: false,
      hasJaneu: true,
      tailGoldRing: false
    },

    // 4. VANAR SAINIK — Kishkindha Foot Warrior
    sainik: {
      id: 'sainik',
      isPrince: false,
      heightScale: 0.92,
      chestW: 65,
      waistW: 44,
      skinBase: '#B57348',
      skinWarm: '#D9996C',
      skinCelShadow: '#804926',
      skinDeepShadow: '#4F2811',
      outline: '#2B1306',
      muzzleBase: '#E2B68E',
      lipUpper: '#753D26',
      lipLower: '#9E5B3E',
      irisInner: '#9C581E',
      irisOuter: '#2E1405',
      hairDark: '#120D10',
      hairMid: '#261C1E',
      hairHighlight: '#5E4B48',
      dhotiLight: '#EB7838',    // Terracotta-Saffron Kishkindha Soldier Wrap!
      dhotiBase: '#BF4E18',
      dhotiShadow: '#7D2C09',
      dhotiDeep: '#471504',
      sashLight: '#F29438',
      sashBase: '#C75814',
      sashDark: '#732A06',
      borderDeep: '#521406',
      zariGold: '#EDBE4E',
      gemMain: '#CC1E1E', gemLight: '#FFA0A0', gemDark: '#540606',
      headgear: 'cloth_band',
      weaponType: 'forest_club',
      hasSashDefault: false,
      hasJaneu: false,
      tailGoldRing: false
    }
  };

  // Scene Lighting Rim & Atmosphere Modifiers
  const LIGHTING_MODES = {
    ocean_sunset:     { rimColor: '#FFD682', rimAlpha: 0.86, hairRim: '#FFBA66' },
    twilight_shore:   { rimColor: '#9CD6FF', rimAlpha: 0.76, hairRim: '#8CCBFF' },
    golden_glory:     { rimColor: '#FFEB94', rimAlpha: 0.92, hairRim: '#FFD970' },
    divine_awakening: { rimColor: '#FFF5B0', rimAlpha: 0.96, hairRim: '#FFE680' }
  };

  // Sculpted Masculine 8-Viseme Lip-Sync Targets
  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.90, width: 1.06, round: 0.24, teeth: 0.76, upperLift: 0.28 },
    E:    { open: 0.46, width: 1.18, round: 0.0,  teeth: 0.84, upperLift: 0.22 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66, upperLift: 0.14 },
    O:    { open: 0.72, width: 0.62, round: 0.95, teeth: 0.25, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.90, upperLift: 0.20 }
  };

  // Part 2 & Part 7 Emotional Arc Expressions
  const EXPRESSIONS = {
    dejected_worry: { browL: -0.38, browR: -0.38, browRaise: 0.22,  eyeOpen: 0.68, smile: -0.34, roar: 0.0 },
    earnest_speak:  { browL: -0.14, browR: -0.14, browRaise: 0.18,  eyeOpen: 0.84, smile: -0.10, roar: 0.0 },
    awe_listening:  { browL: -0.06, browR: -0.06, browRaise: 0.30,  eyeOpen: 0.94, smile: 0.18,  roar: 0.0 },
    triumphant_joy: { browL: 0.18,  browR: 0.18,  browRaise: 0.22,  eyeOpen: 0.92, smile: 0.68,  roar: 0.72 },
    warrior_fierce: { browL: 0.64,  browR: 0.64,  browRaise: -0.18, eyeOpen: 0.86, smile: -0.18, roar: 0.0 },
    calm_dignity:   { browL: 0.06,  browR: 0.06,  browRaise: 0.04,  eyeOpen: 0.82, smile: 0.16,  roar: 0.0 },
    reverent_bow:   { browL: -0.02, browR: -0.02, browRaise: 0.06,  eyeOpen: 0.78, smile: 0.26,  roar: 0.0 }
  };

  // --------------------------------------------------------------------------
  // 3. CORE ENGINE CLASS: VanarSenaRig (Shared by Angad & Modular Warriors)
  // --------------------------------------------------------------------------
  class VanarSenaRig {
    constructor(profileKey, options = {}) {
      this.form = WARRIOR_PROFILES[profileKey] ? profileKey : 'angad';
      const prof = WARRIOR_PROFILES[this.form];

      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showWeapon = options.showWeapon !== undefined ? options.showWeapon : true;
      this.showSash = options.showSash !== undefined ? options.showSash : prof.hasSashDefault;
      this.showHeadgear = options.showHeadgear !== undefined ? options.showHeadgear : true;

      this.action = options.action || 'despair_ocean';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'dejected_worry';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.72;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.breathRate = options.breathRate || 1.65;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    setForm(formId) {
      if (WARRIOR_PROFILES[formId]) {
        this.form = formId;
        this.showSash = WARRIOR_PROFILES[formId].hasSashDefault;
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
      if (options.blendSpeed !== undefined) this.actionBlendSpeed = options.blendSpeed;
      if (options.progress !== undefined) this.actionProgress = options.progress;
      if (options.expression !== undefined) this.expression = options.expression;
      if (options.auraIntensity !== undefined) this.auraIntensity = options.auraIntensity;

      if (!options.keepExpression && options.expression === undefined) {
        if (actionName === 'despair_ocean' || actionName === 'sit_dejected') this.expression = 'dejected_worry';
        else if (actionName === 'explain_limit') this.expression = 'earnest_speak';
        else if (actionName === 'sit_listening') this.expression = 'awe_listening';
        else if (actionName === 'cheer_hanuman') this.expression = 'triumphant_joy';
        else if (actionName === 'namaskar') this.expression = 'reverent_bow';
        else if (actionName === 'heroic_stance') this.expression = 'warrior_fierce';
        else this.expression = 'calm_dignity';
      }
    }

    setExpression(exprName) {
      if (EXPRESSIONS[exprName]) this.expression = exprName;
    }

    setViseme(visemeName) {
      if (VISEMES[visemeName]) this.viseme = visemeName;
    }

    setLighting(modeName) {
      if (LIGHTING_MODES[modeName]) this.lightingMode = modeName;
    }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime;
      else this.time += dt;

      const smooth = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.dejected_worry;
      for (const k in this._curExpr) {
        this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], smooth);
      }

      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lipSmooth = MathUtils.clamp(dt * 18.0, 0.05, 1.0);
      for (const k in this._curViseme) {
        this._curViseme[k] = MathUtils.lerp(this._curViseme[k], tv[k], lipSmooth);
      }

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
    // 4. POSE & ACTION STATE MACHINE (8 PART 2 & PART 7 SHORE ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -252,
        torsoTilt: 0.02,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,
        seatedFactor: 0.0,

        rUseFK: 0.0,
        rUpperArm: -0.20,
        rLowerArm: -0.02,
        rTargetX: -92,
        rTargetY: -236,
        rBendDir: -1,
        rHandPose: 'grip_weapon',

        lUseFK: 1.0,
        lUpperArm: 0.20,
        lLowerArm: 0.14,
        lTargetX: 158,
        lTargetY: -326,
        lBendDir: -1,
        lHandPose: 'open_warrior',
        lForearmFront: false,

        rThigh: -0.20,
        rShin: -0.06,
        rFoot: 0.04,

        lThigh: 0.22,
        lShin: 0.10,
        lFoot: 0.05,

        weaponVisible: true,
        weaponWorldAng: -0.05,

        tailBaseAngle: -0.92,
        tailCurl: 0.52,
        tailEnergy: 0.32,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0,
        cheerRoarBoost: 0.0,

        shadowScale: 1.04,
        shadowAlpha: 0.40
      };
    }

    _blendPoses(a, b, t) {
      const out = {};
      for (const k in a) {
        if (k === 'rBendDir' || k === 'lBendDir') {
          out[k] = t < 0.5 ? a[k] : b[k];
        } else if (typeof a[k] === 'number') {
          out[k] = MathUtils.lerp(a[k], b[k], t);
        } else {
          out[k] = t < 0.5 ? a[k] : b[k];
        }
      }
      return out;
    }

    _computePose(actionName, t, elapsed) {
      const p = this._basePose();
      const breath = Math.sin(t * this.breathRate);
      const sigh = Math.sin(t * 1.05);

      switch (actionName) {
        // 1. DESPAIR AT 100-YOJAN OCEAN (PART 2 — "हर ओर निराशा थी...")
        case 'despair_ocean': {
          p.hipY = -250 + sigh * 2.2;
          p.torsoTilt = 0.09 + sigh * 0.014;
          p.chestLift = -2 + sigh * 1.8;
          p.headTilt = 0.14 + Math.sin(t * 0.85) * 0.02;
          p.headNodY = 2.5;

          if (this.showWeapon) {
            p.rUseFK = 0.0;
            p.rTargetX = -92 + sigh * 1.4;
            p.rTargetY = -236;
            p.rBendDir = -1;
            p.rHandPose = 'grip_weapon';
            p.weaponWorldAng = -0.05;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.14;
            p.rLowerArm = 0.12;
            p.rHandPose = 'open_warrior';
          }

          // Heavy Helpless Hanging Left Arm
          p.lUseFK = 1.0;
          p.lUpperArm = 0.24 + sigh * 0.025;
          p.lLowerArm = p.lUpperArm + 0.34;
          p.lHandPose = 'open_warrior';

          p.tailBaseAngle = -1.35;
          p.tailCurl = 0.72;
          p.tailEnergy = 0.14;
          break;
        }

        // 2. EXPLAIN LIMIT (PART 2 — "बड़े-बड़े पराक्रमी वानर अपनी-अपनी सीमाएं बता चुके थे")
        case 'explain_limit': {
          const gest = Math.sin(t * 2.4);
          const gest2 = Math.cos(t * 1.8);

          p.hipY = -252 + breath * 1.8;
          p.torsoTilt = 0.06 + gest * 0.018;
          p.chestLift = 2 + breath * 2.0;
          p.headTilt = 0.04 + gest2 * 0.03;

          if (this.showWeapon) {
            p.rUseFK = 0.0;
            p.rTargetX = -92;
            p.rTargetY = -236;
            p.rBendDir = -1;
            p.rHandPose = 'grip_weapon';
            p.weaponWorldAng = -0.05;
          } else {
            p.rUseFK = 0.0;
            p.rTargetX = -114 - gest * 10;
            p.rTargetY = -298 + gest2 * 10;
            p.rBendDir = -1;
            p.rHandPose = 'open_warrior';
          }

          // Expressive Open Explaining Gesture Toward 100-Yojan Ocean
          p.lUseFK = 0.0;
          p.lTargetX = 166 + gest * 14;
          p.lTargetY = -318 + gest2 * 14;
          p.lBendDir = -1;
          p.lHandPose = 'open_warrior';

          p.tailBaseAngle = -1.08;
          p.tailEnergy = 0.38;
          break;
        }

        // 3. SIT DEJECTED ON COASTAL ROCK (PART 2 — Studio Auto-Seated Camera!)
        case 'sit_dejected': {
          p.weaponVisible = false;
          p.seatedFactor = 1.0;
          p.hipY = -74 + sigh * 1.4;
          p.torsoTilt = 0.11 + sigh * 0.012;
          p.headTilt = 0.16 + Math.sin(t * 0.75) * 0.018;
          p.headNodY = 3.5;

          p.rUseFK = 0.0;
          p.rTargetX = -80;
          p.rTargetY = -56;
          p.rBendDir = -1;
          p.rHandPose = 'resting_knee';

          p.lUseFK = 0.0;
          p.lTargetX = 80;
          p.lTargetY = -58;
          p.lBendDir = 1;
          p.lHandPose = 'resting_knee';

          p.tailBaseAngle = -1.78;
          p.tailCurl = 1.06;
          p.tailEnergy = 0.10;
          p.shadowScale = 1.36;
          p.shadowAlpha = 0.44;
          break;
        }

        // 4. SIT LISTENING ATTENTIVELY TO JAMBAVAN (PART 2 & PART 7!)
        case 'sit_listening': {
          const nod = Math.sin(t * 1.3);
          p.weaponVisible = false;
          p.seatedFactor = 1.0;
          p.hipY = -76 + breath * 1.8;
          p.torsoTilt = 0.02 + breath * 0.012;
          p.chestLift = 3 + breath * 2.2;
          p.headTilt = -0.08 + nod * 0.024;
          p.headNodY = -1.5;

          p.rUseFK = 0.0;
          p.rTargetX = -78;
          p.rTargetY = -62;
          p.rBendDir = -1;
          p.rHandPose = 'open_warrior';

          p.lUseFK = 0.0;
          p.lTargetX = 82;
          p.lTargetY = -60;
          p.lBendDir = 1;
          p.lHandPose = 'resting_knee';

          p.tailBaseAngle = -1.52;
          p.tailCurl = 0.80;
          p.tailEnergy = 0.38;
          p.shadowScale = 1.36;
          p.shadowAlpha = 0.44;
          break;
        }

        // 5. CHEER HANUMAN (PART 7 CLIMAX — "जय श्री राम! जय बजरंगबली!")
        case 'cheer_hanuman': {
          const pump = Math.sin(t * 5.6);
          const hop = Math.abs(Math.cos(t * 5.6)) * 9;

          p.hipY = -248 - hop;
          p.torsoTilt = -0.06 + pump * 0.02;
          p.chestLift = 6 + hop * 0.3;
          p.headTilt = -0.10;
          p.cheerRoarBoost = 0.72;

          // Pure FK Enthusiastic Skyward Fist & Weapon Cheer (100% Inside 1080p Frame!)
          p.rUseFK = 1.0;
          p.rUpperArm = -1.16 - pump * 0.16;
          p.rLowerArm = -2.14 - pump * 0.14;
          p.rHandPose = this.showWeapon ? 'grip_weapon' : 'fist';
          p.weaponWorldAng = 0.44 + pump * 0.10;

          p.lUseFK = 1.0;
          p.lUpperArm = 1.22 + pump * 0.16;
          p.lLowerArm = 2.26 + pump * 0.14;
          p.lHandPose = 'fist';

          p.rThigh = -0.28; p.rShin = -0.12;
          p.lThigh = 0.30;  p.lShin = 0.08;
          p.tailBaseAngle = -0.50;
          p.tailCurl = 0.38;
          p.tailEnergy = 1.35;
          p.shadowScale = 1.02 - hop * 0.008;
          break;
        }

        // 6. HEROIC STANCE (Proud Kishkindha Warrior Idle!)
        case 'heroic_stance': {
          const sway = Math.sin(t * 0.85);
          p.hipY = -252 + breath * 2.0;
          p.torsoTilt = -0.02 + sway * 0.012;
          p.chestLift = 4 + breath * 2.6;
          p.headTilt = -0.02 + Math.sin(t * 1.0) * 0.014;

          if (this.showWeapon) {
            p.rUseFK = 0.0;
            p.rTargetX = -92 + sway * 1.4;
            p.rTargetY = -236 - breath * 1.2;
            p.rBendDir = -1;
            p.rHandPose = 'grip_weapon';
            p.weaponWorldAng = -0.05 + sway * 0.008;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.22;
            p.rLowerArm = -0.04;
            p.rHandPose = 'fist';
          }

          p.lUseFK = 1.0;
          p.lUpperArm = 0.22 + breath * 0.015;
          p.lLowerArm = p.lUpperArm - 0.10;
          p.lHandPose = 'fist';
          p.tailBaseAngle = -0.82;
          p.tailEnergy = 0.45;
          break;
        }

        // 7. WALK WARRIOR (Pure Pendulum FK March — Zero Floor Clip!)
        case 'walk_warrior': {
          const cyc = t * 4.8;
          const s = Math.sin(cyc);
          const c = Math.cos(cyc);
          const bob = Math.abs(c) * 8;

          p.hipY = -246 - bob;
          p.torsoTilt = 0.06 + s * 0.022;
          p.chestLift = 3 + Math.abs(s) * 1.6;
          p.headTilt = -0.02 - s * 0.014;

          p.rThigh = s * 0.42 - 0.04;
          p.rShin  = p.rThigh - Math.max(0.05, -c * 0.50 + 0.10);
          p.rFoot  = p.rShin * 0.45;

          p.lThigh = -s * 0.42 + 0.04;
          p.lShin  = p.lThigh - Math.max(0.05, c * 0.50 + 0.10);
          p.lFoot  = p.lShin * 0.45;

          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.38 + 0.05;
          p.lLowerArm = p.lUpperArm + 0.24 + Math.max(0, s) * 0.18;
          p.lHandPose = 'fist';

          if (this.showWeapon) {
            // Carried Heroically Forward-Diagonal at Hip Height (Zero Floor Clip!)
            p.rUseFK = 1.0;
            p.rUpperArm = -0.34 - s * 0.14;
            p.rLowerArm = 0.58 - s * 0.14;
            p.rHandPose = 'grip_weapon';
            p.weaponWorldAng = -1.32 - s * 0.10;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -s * 0.38 - 0.05;
            p.rLowerArm = p.rUpperArm + 0.24 + Math.max(0, -s) * 0.18;
            p.rHandPose = 'fist';
          }

          p.tailBaseAngle = -0.94 + s * 0.14;
          p.tailEnergy = 0.65;
          break;
        }

        // 8. CHOREOGRAPHED REVERENT NAMASKAR (Split-Layer Front + Open Eyes!)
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
          p.weaponVisible = false;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.16;
          p.lForearmFront = f > 0.08;

          p.hipY = -252 + breath * 1.6;
          p.torsoTilt = MathUtils.lerp(0.0, 0.08, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.13, bow);
          p.headNodY = bow * 3.0;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.20; p.rLowerArm = 0.0;
          p.lUpperArm = 0.18;  p.lLowerArm = 0.28;

          const arcOut = Math.sin(f * Math.PI) * 20;
          const hx = 10 + bow * 3, hy = -328 + bow * 5;

          p.rTargetX = MathUtils.lerp(-82, hx - 3, f) - arcOut * 0.55;
          p.rTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.rBendDir = -1;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'open_warrior');

          p.lTargetX = MathUtils.lerp(82, hx + 3, f) + arcOut * 0.55;
          p.lTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.lBendDir = 1;
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'open_warrior');
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx) {
      const prof = WARRIOR_PROFILES[this.form] || WARRIOR_PROFILES.angad;
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.ocean_sunset;
      const pal = { ...prof, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing * pal.heightScale, this.scale * pal.heightScale);

      const torsoLen = 152;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const neckBase = {
        x: hip.x + sinT * (torsoLen + 4),
        y: hip.y - cosT * (torsoLen + 4) - p.chestLift
      };
      const headPivot = {
        x: neckBase.x + sinT * 24,
        y: neckBase.y - cosT * 24 + p.headNodY
      };
      const rShoulder = {
        x: neckBase.x - cosT * (pal.chestW - 10) - sinT * 16,
        y: neckBase.y - sinT * (pal.chestW - 10) + cosT * 16
      };
      const lShoulder = {
        x: neckBase.x + cosT * (pal.chestW - 12) - sinT * 18,
        y: neckBase.y + sinT * (pal.chestW - 12) + cosT * 18
      };

      const L1 = 88, L2 = 80;
      const resolveArm = (root, useFK, fku, fkl, tx, ty, bdir) => {
        const ik = MathUtils.solve2BoneIK(root, { x: tx, y: ty }, L1, L2, bdir);
        if (useFK <= 0.01) return ik;
        const m = { x: root.x + Math.sin(fku) * L1, y: root.y + Math.cos(fku) * L1 };
        const e = { x: m.x + Math.sin(fkl) * L2, y: m.y + Math.cos(fkl) * L2 };
        if (useFK >= 0.99) return { upperAng: fku, lowerAng: fkl, mid: m, end: e };
        const ua = MathUtils.lerp(ik.upperAng, fku, useFK);
        const la = MathUtils.lerp(ik.lowerAng, fkl, useFK);
        const mm = { x: root.x + Math.sin(ua) * L1, y: root.y + Math.cos(ua) * L1 };
        return { upperAng: ua, lowerAng: la, mid: mm, end: { x: mm.x + Math.sin(la) * L2, y: mm.y + Math.cos(la) * L2 } };
      };

      const armL = resolveArm(lShoulder, p.lUseFK, p.lUpperArm, p.lLowerArm, p.lTargetX, p.lTargetY, p.lBendDir);
      const armR = resolveArm(rShoulder, p.rUseFK, p.rUpperArm, p.rLowerArm, p.rTargetX, p.rTargetY, p.rBendDir);
      const weaponActive = this.showWeapon && p.weaponVisible;

      // 1. OPTIONAL GOLDEN BATTLE AURA
      if (this.auraIntensity > 0.03) {
        this._drawWarriorAura(ctx, { x: hip.x, y: hip.y - 105 }, t);
      }

      // 2. GROUND CONTACT SHADOW
      this._drawGroundShadow(ctx, p);

      // 3. 16-POINT BILLOWING SAFFRON-GOLD ROYAL SASH (Yuvraj Angad / Toggled!)
      if (this.showSash) {
        this._drawBillowingSash(ctx, rShoulder, pal, t);
      }

      // 4. EXPRESSIVE PREHENSILE VANAR TAIL
      this._drawVanarTail(ctx, hip, p, pal, t);

      // 5. FAR/LEFT ARM (Upper Only behind torso during Namaskar!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.namaskarFactor);
      }

      // 6. WIND-SWEPT WARRIOR BACK HAIR
      this._drawBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      // 7. STANDING SEAMLESS LEGS (OR Cross-Legged Seated Drawn After Torso!)
      const rHip = { x: hip.x - 29, y: hip.y + 8 }, lHip = { x: hip.x + 28, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 115, y: rHip.y + Math.cos(p.rThigh) * 115 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 113, y: rK.y + Math.cos(p.rShin) * 113 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 115, y: lHip.y + Math.cos(p.lThigh) * 115 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 113, y: lK.y + Math.cos(p.lShin) * 113 };
      if (p.seatedFactor <= 0.5) {
        this._drawSeamlessLegAndFoot(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, true);
        this._drawSeamlessLegAndFoot(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, false);
      }

      // 8. UNIFIED MUSCULAR VANAR TORSO, NECK & RANK-SPECIFIC ORNAMENTS!
      this._drawWarriorTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 9. LAYERED DHOTI & WAISTBAND ON TOP (Standing OR Cross-Legged Shore Sit!)
      if (p.seatedFactor > 0.5) {
        this._drawSeatedLowerBodyAndDhoti(ctx, hip, pal, t);
      } else {
        this._drawStandingDhotiAndBelt(ctx, hip, rK, lK, pal, t);
      }

      // 10. FRONT SASH SHOULDER DRAPE (When Sash Active!)
      if (this.showSash) {
        this._drawSashShoulderDrape(ctx, rShoulder, { x: hip.x, y: hip.y - 110 }, pal);
      }

      // 11. EXPRESSIVE SCULPTED VANAR HEAD & DISTINCT RANK HEADGEAR!
      this._drawVanarHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);

      // 12. LEFT FOREARM IN FRONT OF CHEST (Namaskar ONLY!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true, p.namaskarFactor);
      }

      // 13. NEAR/RIGHT ARM
      const rh = p.namaskarFactor > 0.78 ? 'none' : (weaponActive ? 'grip_weapon_back' : p.rHandPose);
      this._drawSeamlessArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false, p.namaskarFactor);

      // 14. 3-LAYER PHYSICALLY GRIPPED RANK-SPECIFIC WEAPON + FOREGROUND FINGERS!
      if (weaponActive) {
        this._drawWarriorWeapon(ctx, armR.end, p.weaponWorldAng, pal, t);
        this._drawWeaponFingersOverlay(ctx, armR.end, p.weaponWorldAng, pal);
      }

      // 15. UNIFIED JOINED REVERENT NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        this._drawUnifiedNamaskarPalms(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS MUSCULAR ARMS, ICONIC "ANGADA" ARMLETS & 5-FINGERED HANDS
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3, bulge = 1) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0);
      ctx.bezierCurveTo(-w1 * (bulge < 0 ? 1.12 : 0.95), len * 0.28, -w2 * (bulge < 0 ? 1.06 : 0.96), len * 0.68, -w3, len);
      ctx.lineTo(w3, len);
      ctx.bezierCurveTo(w2 * (bulge > 0 ? 1.08 : 0.96), len * 0.68, w1 * (bulge > 0 ? 1.13 : 0.95), len * 0.28, w0, 0);
      ctx.closePath(); ctx.restore();
    }

    _makeSkinGrad(ctx, bodyX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyX - span, refY - 22, bodyX + span, refY + 26);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow); g.addColorStop(0.50, pal.skinCelShadow); g.addColorStop(1, pal.skinBase);
      } else {
        g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);
      }
      return g;
    }

    _strokeShoulderOuterOnly(ctx, sh, el, r, isBack) {
      const dx = el.x - sh.x, dy = el.y - sh.y, len = Math.hypot(dx, dy) || 1;
      ctx.beginPath();
      if (!isBack) ctx.arc(sh.x, sh.y, r, Math.PI * 0.55, Math.PI * 1.56);
      else ctx.arc(sh.x, sh.y, r, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();

      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-22.5, 4); ctx.bezierCurveTo(-23.5, len * 0.28, -19.5, len * 0.68, -16, len);
      ctx.moveTo(21.0, 21); ctx.bezierCurveTo(26.0, len * 0.36, 21.5, len * 0.68, 16, len);
      ctx.stroke(); ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      const shR = 21.5, elR = 16;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 100, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR, 24.5, 20.0, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      this._drawRankArmlet(ctx, sh, el, ua, pal);
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack, namaskarFactor = 0) {
      const elR = 16, wrR = 10.6;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, elR, 19.5, 14.8, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 100, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.2, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 19.7, 15.0, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      this._drawRankWristband(ctx, el, wr, la, pal);
      if (pose && pose !== 'none') this._drawWarriorHand(ctx, wr, la, pose, pal, isBack, namaskarFactor);
    }

    _drawSeamlessArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, namaskarFactor = 0) {
      const shR = isBack ? 21 : 23, elR = 16, wrR = 10.6;

      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 19.5, 14.8, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 100, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.2, 24.8, 20.2, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 19.7, 15.0, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      // Clipped Forearm Cel Shading & Rim
      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, 19.5, 14.8, wrR, 1); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-24, -6); ctx.lineTo(-7, -6);
      ctx.bezierCurveTo(-11, fLen * 0.35, -9, fLen * 0.72, -5, fLen + 6); ctx.lineTo(-24, fLen + 6); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.52; ctx.lineWidth = 2.1;
        ctx.beginPath(); ctx.moveTo(14, 10); ctx.quadraticCurveTo(16, fLen * 0.44, 9, fLen - 10); ctx.stroke();
      }
      ctx.restore();

      // Subtle Natural Delto-Pectoral Groove on Front Shoulder
      if (!isBack) {
        ctx.save(); ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.30; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sh.x + 15, sh.y - 11); ctx.quadraticCurveTo(sh.x + 22, sh.y + 4, sh.x + 17, sh.y + 20); ctx.stroke();
        ctx.restore();
      }

      this._drawRankArmlet(ctx, sh, el, ua, pal);
      this._drawRankWristband(ctx, el, wr, la, pal);

      if (pose && pose !== 'none') this._drawWarriorHand(ctx, wr, la, pose, pal, isBack, namaskarFactor);
    }

    _drawRankArmlet(ctx, sh, el, ua, pal) {
      const kx = MathUtils.lerp(sh.x, el.x, 0.44), ky = MathUtils.lerp(sh.y, el.y, 0.44);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      if (pal.isPrince) {
        // YUVRAJ ANGAD'S SIGNATURE WINGED GOLDEN "ANGADA" ARMLET!
        this._drawMetalBand(ctx, 0, 0, 46, 12, true, pal.gemMain, pal.gemLight, pal.gemDark);
        const g = ctx.createLinearGradient(-14, -18, 14, 6);
        g.addColorStop(0, '#FFF8D4'); g.addColorStop(0.5, '#F8C94E'); g.addColorStop(1, '#8C5208');
        ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(0, -19); ctx.lineTo(13, -3); ctx.lineTo(0, 7); ctx.lineTo(-13, -3);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, 0, -4, 4.0, 4.8, pal.gemMain, pal.gemLight, pal.gemDark);
      } else if (pal.id === 'neel') {
        this._drawMetalBand(ctx, 0, 0, 47, 11.5, false, pal.gemMain, pal.gemLight, pal.gemDark);
      } else {
        this._drawMetalBand(ctx, 0, 0, 43, 8.5, pal.id === 'nala', null);
      }
      ctx.restore();
    }

    _drawRankWristband(ctx, el, wr, la, pal) {
      const cx = MathUtils.lerp(el.x, wr.x, 0.85), cy = MathUtils.lerp(el.y, wr.y, 0.85);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      if (pal.isPrince) {
        this._drawMetalBand(ctx, 0, 0, 25, 11.5, true, pal.gemMain, pal.gemLight, pal.gemDark);
      } else if (pal.id === 'neel') {
        this._drawMetalBand(ctx, 0, 0, 26, 13, false, pal.gemMain, pal.gemLight, pal.gemDark);
      } else {
        this._drawMetalBand(ctx, 0, 0, 24, 9.5, pal.id === 'nala', null);
      }
      ctx.restore();
    }

    _drawWarriorHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-handAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 32, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';

      if (pose === 'grip_weapon_back') {
        ctx.beginPath(); ctx.roundRect(-12.5, -12, 25, 24, 7.5); ctx.fill(); ctx.stroke();
      } else if (pose === 'namaskar_prep') {
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath(); ctx.moveTo(-9.5, -2); ctx.bezierCurveTo(-13, 10, -9, 25, -1, 35);
        ctx.quadraticCurveTo(6, 37, 9, 25); ctx.bezierCurveTo(12, 13, 11, 2, 9.5, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (pose === 'resting_knee') {
        ctx.beginPath(); ctx.moveTo(-10, -2); ctx.bezierCurveTo(-14, 12, -9, 26, 2, 28);
        ctx.bezierCurveTo(14, 26, 16, 13, 10, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-3, 14); ctx.lineTo(-4, 25); ctx.moveTo(3, 13); ctx.lineTo(2, 25); ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath(); ctx.moveTo(-10.5, -2); ctx.quadraticCurveTo(-14.5, 10, -11.5, 21);
        ctx.quadraticCurveTo(-1, 27, 11.5, 22); ctx.quadraticCurveTo(14.5, 11, 10.5, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 11); ctx.lineTo(-4, 23); ctx.moveTo(2, 11); ctx.lineTo(2, 24); ctx.moveTo(7, 10); ctx.lineTo(7, 22); ctx.stroke();
        ctx.fillStyle = isBack ? pal.skinBase : pal.skinWarm;
        ctx.beginPath(); ctx.moveTo(-11, 4); ctx.quadraticCurveTo(2, 3, 7.5, 9); ctx.quadraticCurveTo(6.5, 14.5, -7.5, 13.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-9.5, -2); ctx.lineTo(-12.5, 10);
        ctx.quadraticCurveTo(-20, 14, -17, 21); ctx.quadraticCurveTo(-11, 23, -7.5, 16);
        ctx.lineTo(-6.5, 32); ctx.quadraticCurveTo(-2, 35, 0, 27.5);
        ctx.lineTo(3, 33.5); ctx.quadraticCurveTo(7.8, 34.5, 8.5, 25.5);
        ctx.lineTo(12.5, 26.5); ctx.quadraticCurveTo(15.5, 22, 11.5, 9.5);
        ctx.lineTo(9.5, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawWeaponFingersOverlay(ctx, wrist, ang, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 0, 26, pal, false);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-11, -10.5 + i * 5.8, 22, 5.8, 2.8); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-7.5, -15.5, 18.5, 8.2, 3.8); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawUnifiedNamaskarPalms(ctx, cx, cy, torsoTilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(torsoTilt * 0.45 + 0.04);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';

      ctx.fillStyle = this._makeSkinGrad(ctx, 5, -20, 38, pal, true);
      ctx.beginPath(); ctx.moveTo(-2, 8); ctx.quadraticCurveTo(11, 6, 15, -6);
      ctx.bezierCurveTo(17, -22, 14, -40, 7, -50); ctx.quadraticCurveTo(2, -52, 0, -43); ctx.lineTo(-4, 5);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = this._makeSkinGrad(ctx, -5, -20, 38, pal, false);
      ctx.beginPath(); ctx.moveTo(-11, 6); ctx.bezierCurveTo(-16, -5, -12, -24, -4, -42);
      ctx.quadraticCurveTo(1, -52, 6, -49); ctx.bezierCurveTo(10, -34, 10, -14, 6, 5);
      ctx.quadraticCurveTo(-2, 12, -11, 6); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.moveTo(-9, 3); ctx.quadraticCurveTo(-16, -9, -11, -24);
      ctx.quadraticCurveTo(-6, -27, -3, -15); ctx.quadraticCurveTo(-3, -1, -9, 3);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. SEAMLESS STANDING LEGS, FEET & AUTHENTIC COASTAL SHORE SEATED DHOTI!
    // ------------------------------------------------------------------------
    _drawSeamlessLegAndFoot(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, isBack) {
      const kneeR = 18, ankleR = 11;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 31, 32, 22.5, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, 23, 15.5, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, 31.2, 32.2, 22.7, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, 23.2, 15.7, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y, sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save(); this._buildSeg(ctx, kneePt, anklePt, kneeR, 23, 15.5, ankleR, -1); ctx.clip();
      ctx.translate(kneePt.x, kneePt.y); ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.28 : 0.20;
      ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(-8, -8);
      ctx.bezierCurveTo(-14, sLen * 0.26, -12, sLen * 0.58, -5, sLen + 8); ctx.lineTo(-34, sLen + 8); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.54; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(15, 10); ctx.quadraticCurveTo(17, sLen * 0.48, 9, sLen - 10); ctx.stroke();
      }
      ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89), ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawMetalBand(ctx, 0, 0, 26, 10, pal.isPrince || pal.id === 'nala', pal.isPrince ? pal.gemMain : null, pal.gemLight, pal.gemDark);
      ctx.restore();

      ctx.save(); ctx.translate(anklePt.x, anklePt.y); ctx.rotate(-footAng * 0.32);
      ctx.fillStyle = this._makeSkinGrad(ctx, 11, 10, 42, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-10.5, -3); ctx.bezierCurveTo(-14.5, 7, -16.5, 16, -9.5, 22);
      ctx.quadraticCurveTo(4, 20.5, 17.5, 22.5); ctx.quadraticCurveTo(31, 23.5, 40.5, 20.5);
      ctx.quadraticCurveTo(44.5, 16.5, 36.5, 12.5); ctx.bezierCurveTo(25, 8, 16.5, 3.5, 10.5, -3);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.globalAlpha = 0.60; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(32, 14.5); ctx.lineTo(34.5, 20.8); ctx.moveTo(27, 15.8); ctx.lineTo(29.0, 21.5); ctx.stroke();
      ctx.restore();
    }

    _drawStandingDhotiAndBelt(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.4) * 8 * Math.max(0.35, this.windStrength) * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 68, hip.y, hip.x + 68, hip.y + 115);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 6, hip.y - 5); ctx.lineTo(hip.x + 54, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 70, hip.y + 34, lK.x + 32, lK.y - 16, lK.x + 22, lK.y + 10);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 18, hip.x + 2, hip.y + 60); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.65; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 56, hip.y - 5); ctx.lineTo(hip.x + 14, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 14, hip.y + 52, rK.x + 18, rK.y + 12);
      ctx.quadraticCurveTo(rK.x - 12, rK.y + 22, rK.x - 28, rK.y + 4);
      ctx.bezierCurveTo(hip.x - 72, hip.y + 38, hip.x - 66, hip.y + 12, hip.x - 56, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.65; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 56, hip.y - 3); ctx.lineTo(hip.x + 54, hip.y - 3);
      ctx.quadraticCurveTo(hip.x + 51, hip.y + 28, hip.x, hip.y + 40);
      ctx.quadraticCurveTo(hip.x - 53, hip.y + 28, hip.x - 56, hip.y - 3); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.dhotiDeep; ctx.globalAlpha = 0.44; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hip.x - 46, hip.y + 9); ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 46, hip.y + 9); ctx.stroke();
      ctx.globalAlpha = 1;

      const kg = ctx.createLinearGradient(hip.x - 16, hip.y, hip.x + 20 + wave, hip.y + 144);
      kg.addColorStop(0, pal.dhotiLight); kg.addColorStop(0.55, pal.dhotiBase); kg.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = kg;
      ctx.beginPath(); ctx.moveTo(hip.x - 16, hip.y + 2); ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 72, hip.x + 16 + wave, hip.y + 142);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 154, hip.x - 15 + wave * 0.9, hip.y + 138);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.4, hip.y + 72, hip.x - 16, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.65; ctx.stroke();

      if (pal.isPrince) {
        ctx.fillStyle = pal.zariGold;
        for (const dy of [40, 76, 112]) {
          const dx = hip.x + wave * (dy / 142);
          ctx.beginPath(); ctx.moveTo(dx, hip.y + dy - 4.8); ctx.lineTo(dx + 4.8, hip.y + dy); ctx.lineTo(dx, hip.y + dy + 4.8); ctx.lineTo(dx - 4.8, hip.y + dy); ctx.closePath(); ctx.fill();
        }
      }

      this._drawWaistBelt(ctx, hip.x, hip.y - 4, 110, pal, t);
      ctx.restore();
    }

    _drawSeatedLowerBodyAndDhoti(ctx, hip, pal, t) {
      ctx.save();
      const windFlutter = Math.sin(t * 3.0) * 4 * this.windStrength;
      const dg = ctx.createLinearGradient(hip.x - 116, hip.y, hip.x + 116, hip.y + 68);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.35, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x + 8, hip.y - 6);
      ctx.bezierCurveTo(hip.x + 82, hip.y - 2, hip.x + 128, hip.y + 22, hip.x + 114, hip.y + 54);
      ctx.bezierCurveTo(hip.x + 88, hip.y + 74, hip.x + 18, hip.y + 72, hip.x - 14, hip.y + 58); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 50, hip.y - 8);
      ctx.bezierCurveTo(hip.x - 110, hip.y + 2, hip.x - 132, hip.y + 30, hip.x - 114, hip.y + 60);
      ctx.bezierCurveTo(hip.x - 88, hip.y + 78, hip.x - 8, hip.y + 78, hip.x + 46, hip.y + 68);
      ctx.quadraticCurveTo(hip.x + 50, hip.y + 42, hip.x + 18, hip.y + 16); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.65; ctx.stroke();

      // Crossed Bare Shin & Ankle Resting Grounded on Shore Rock
      ctx.fillStyle = this._makeSkinGrad(ctx, hip.x, hip.y + 52, 88, pal, false);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(hip.x - 90, hip.y + 50); ctx.quadraticCurveTo(hip.x - 26, hip.y + 36, hip.x + 36, hip.y + 44);
      ctx.quadraticCurveTo(hip.x + 64, hip.y + 48, hip.x + 66, hip.y + 62);
      ctx.quadraticCurveTo(hip.x + 42, hip.y + 74, hip.x - 18, hip.y + 74);
      ctx.quadraticCurveTo(hip.x - 78, hip.y + 74, hip.x - 90, hip.y + 50); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.save(); ctx.translate(hip.x + 30, hip.y + 55); ctx.rotate(1.42);
      this._drawMetalBand(ctx, 0, 0, 24, 9.5, pal.isPrince || pal.id === 'nala', null); ctx.restore();

      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath(); ctx.moveTo(hip.x - 17, hip.y + 2); ctx.lineTo(hip.x + 18, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 24 + windFlutter, hip.y + 46, hip.x + 13 + windFlutter, hip.y + 72);
      ctx.lineTo(hip.x - 19 + windFlutter * 0.7, hip.y + 70);
      ctx.quadraticCurveTo(hip.x - 23, hip.y + 40, hip.x - 17, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.6; ctx.stroke();

      this._drawWaistBelt(ctx, hip.x, hip.y - 4, 108, pal, t);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. UNIFIED MUSCULAR TORSO, RANK ORNAMENTS & 16-POINT BILLOWING SASH
    // ------------------------------------------------------------------------
    _drawWarriorTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24;
      const waistW = pal.waistW, chestW = pal.chestW, neckW = 22.5;

      const sg = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      sg.addColorStop(0, pal.skinCelShadow); sg.addColorStop(0.32, pal.skinBase); sg.addColorStop(0.84, pal.skinWarm); sg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 16);
      ctx.bezierCurveTo(-waistW - 7, -36, -chestW - 8, -86, -chestW, topY + 18);
      ctx.bezierCurveTo(-52, topY - 4, -32, topY - 9, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(32, topY - 9, 52, topY - 2, chestW - 4, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -84, waistW + 5, -34, waistW - 2, 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.ellipse(2, headY + 6, 28, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.moveTo(-chestW - 12, topY - 10); ctx.lineTo(-24, topY - 10);
      ctx.bezierCurveTo(-45, topY + 34, -48, -74, -26, 18); ctx.lineTo(-chestW - 12, 18); ctx.closePath(); ctx.fill();

      const pecY = topY + 62;
      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-46, pecY - 5); ctx.quadraticCurveTo(-22, pecY + 12, -3, pecY + 1);
      ctx.moveTo(48, pecY - 5);  ctx.quadraticCurveTo(24, pecY + 12, 5, pecY + 1);
      ctx.moveTo(1, topY + 26);  ctx.lineTo(1, -12);
      ctx.moveTo(-23, -72); ctx.quadraticCurveTo(-25, -44, -19, -14);
      ctx.moveTo(25, -72);  ctx.quadraticCurveTo(27, -44, 21, -14);
      ctx.stroke();

      // Commander Neel's Rugged Bronze-Studded Leather Cross-Strap!
      if (pal.id === 'neel') {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = '#4A210D'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(-42, topY + 4); ctx.bezierCurveTo(-12, topY + 58, 18, -56, waistW + 2, 6); ctx.stroke();
        ctx.strokeStyle = '#C9963B'; ctx.lineWidth = 1.8; ctx.stroke();
      }

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.76; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(21, headY + 4); ctx.bezierCurveTo(34, topY - 5, 52, topY + 2, chestW - 4, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -82, waistW + 3, -34, waistW - 3, 6); ctx.stroke();
      ctx.restore();

      // Sacred Janeu (Angad & Nala)
      if (pal.hasJaneu) {
        ctx.save(); ctx.strokeStyle = '#FFF9E8'; ctx.lineWidth = 2.1;
        for (let s = 0; s < 2; s++) {
          const o = s * 2.2;
          ctx.beginPath(); ctx.moveTo(-28 + o, topY); ctx.bezierCurveTo(-16 + o, topY + 44, 16 + o, -74, waistW - 6, 2 + o); ctx.stroke();
        }
        ctx.restore();
      }

      // Rank-Specific Neck Ornaments!
      if (pal.isPrince) {
        // Yuvraj Angad's Royal Golden Kantha + Pearl & Ruby Prince Haar!
        const goldG = ctx.createLinearGradient(-34, topY, 34, topY + 46);
        goldG.addColorStop(0, '#784406'); goldG.addColorStop(0.30, '#F8C94E'); goldG.addColorStop(0.55, '#FFF8D4'); goldG.addColorStop(1, '#6E3E05');
        ctx.strokeStyle = goldG; ctx.lineWidth = 7.8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(1, topY + 10, 33, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
        ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.2; ctx.stroke();
        this._drawJewel(ctx, 1, topY + 44, 5.5, 6.8, pal.gemMain, pal.gemLight, pal.gemDark);

        for (let i = 0; i < 13; i++) {
          const a = MathUtils.lerp(Math.PI * 0.16, Math.PI * 0.84, i / 12);
          ctx.fillStyle = '#FFFDF5'; ctx.strokeStyle = '#8C5C14'; ctx.lineWidth = 0.85;
          ctx.beginPath(); ctx.arc(1 + Math.cos(a) * 44, topY + 16 + Math.sin(a) * 52, 3.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      } else {
        // Warrior Rudraksha Mala (Neel / Nala / Sainik)
        const beads = 13;
        for (let i = 0; i < beads; i++) {
          const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / (beads - 1));
          const bx = 1 + Math.cos(a) * 38, by = topY + 12 + Math.sin(a) * 44;
          ctx.fillStyle = '#6E3214'; ctx.strokeStyle = pal.id === 'nala' ? '#F5C445' : '#C9963B'; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.arc(bx, by, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        if (pal.id === 'nala') {
          this._drawJewel(ctx, 1, topY + 58, 4.6, 5.4, pal.gemMain, pal.gemLight, pal.gemDark);
        }
      }
      ctx.restore();
    }

    _drawBillowingSash(ctx, rSh, pal, t) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.35, this.windStrength), 0.35, 2.2);
      const dir = this.windDirection;
      const sx = rSh.x - 6, sy = rSh.y - 2;
      const steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (158 + wind * 62), dropY = 232;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.6) * 28 * dir;
        const rippleY = Math.sin(u * 5.0 - t * 3.1) * (12 + wind * 11) * Math.pow(u, 0.85);
        const px = sx + reachX * Math.pow(u, 0.92) + sCurveX;
        const py = sy + dropY * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 26 + rippleY;
        const hw = MathUtils.lerp(16, 28, u) * (0.80 + 0.20 * Math.cos(u * 4.8 - t * 1.8));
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
      g.addColorStop(0, pal.sashDark); g.addColorStop(0.36, pal.sashBase); g.addColorStop(0.72, pal.sashLight); g.addColorStop(1, pal.sashDark);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y); ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();

      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
      for (let k = 0; k < 5; k++) {
        const f = (k + 0.5) / 5;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        ctx.fillStyle = '#FFF3B8'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(bx + dir * 5, by + 4, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawSashShoulderDrape(ctx, rSh, chest, pal) {
      ctx.save();
      const g = ctx.createLinearGradient(rSh.x - 14, rSh.y - 12, rSh.x + 26, chest.y + 34);
      g.addColorStop(0, pal.sashLight); g.addColorStop(0.55, pal.sashBase); g.addColorStop(1, pal.sashDark);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rSh.x - 16, rSh.y - 4); ctx.quadraticCurveTo(rSh.x + 4, rSh.y - 18, rSh.x + 22, rSh.y - 4);
      ctx.quadraticCurveTo(rSh.x + 10, chest.y + 16, rSh.x - 12, chest.y + 28);
      ctx.quadraticCurveTo(rSh.x - 24, rSh.y + 10, rSh.x - 16, rSh.y - 4); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 2.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. EXPRESSIVE VANAR HEAD & FOUR DISTINCT RANK HEADGEARS!
    // ------------------------------------------------------------------------
    _drawBackHair(ctx, headPivot, headAng, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng * 0.5);
      const wind = Math.max(0.3, this.windStrength), dir = this.windDirection;
      const clumps = [
        { ox: -22, oy: -42, dx: -26, dy: 42, w: 20, ph: 0.2, col: pal.hairDark },
        { ox: -14, oy: -30, dx: -32, dy: 52, w: 22, ph: 1.0, col: pal.hairMid },
        { ox: -4,  oy: -28, dx: -18, dy: 54, w: 22, ph: 1.8, col: pal.hairDark },
        { ox: 14,  oy: -34, dx: 16,  dy: 40, w: 16, ph: 2.5, col: pal.hairDark }
      ];
      for (const C of clumps) {
        const sw = Math.sin(t * 3.6 + C.ph) * (4 + wind * 6), push = dir * (8 + wind * 15);
        ctx.fillStyle = C.col;
        ctx.beginPath(); ctx.moveTo(C.ox - C.w * 0.45, C.oy);
        ctx.quadraticCurveTo(C.ox + C.dx * 0.65 + push * 0.5 + sw * 0.4, C.oy + C.dy * 0.55, C.ox + C.dx + push + sw, C.oy + C.dy);
        ctx.quadraticCurveTo(C.ox + C.dx * 0.25 + C.w * 0.5 + push * 0.35, C.oy + C.dy * 0.55, C.ox + C.w * 0.45, C.oy);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    _drawVanarHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // 1. Sculpted Vanar Ears + Rank-Specific Kundals!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 32, -34);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -11); ctx.bezierCurveTo(side * 12, -16, side * 14, -4, side * 9, 9);
        ctx.quadraticCurveTo(side * 4, 15, -side * 1, 10); ctx.closePath(); ctx.fill(); ctx.stroke();

        const swing = -headAng * 0.55 + Math.sin(t * 3.2 + side) * 0.06 * this.windStrength;
        ctx.save(); ctx.translate(side * 4, 13); ctx.rotate(swing);
        ctx.strokeStyle = pal.isPrince ? '#F8C94E' : '#C48D35';
        ctx.lineWidth = pal.isPrince ? 4.2 : 3.4;
        ctx.beginPath(); ctx.arc(0, 7, pal.isPrince ? 7.6 : 6.2, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.0; ctx.stroke();
        if (pal.isPrince) this._drawJewel(ctx, 0, 16, 2.7, 3.2, pal.gemMain, pal.gemLight, pal.gemDark);
        ctx.restore(); ctx.restore();
      }

      // 2. Sculpted Expressive Vanar Warrior Head Silhouette
      const fg = ctx.createLinearGradient(-34, -56, 36, -10);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.30, pal.skinBase); fg.addColorStop(0.85, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.05;
      ctx.beginPath();
      ctx.moveTo(0, -75); ctx.bezierCurveTo(27, -75, 34, -55, 33, -35);
      ctx.bezierCurveTo(35, -21, 30, -4, 17, 6); ctx.quadraticCurveTo(2, 12, -15, 6);
      ctx.bezierCurveTo(-29, -4, -34, -21, -32, -35); ctx.bezierCurveTo(-33, -55, -26, -75, 0, -75);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.moveTo(-36, -77); ctx.lineTo(-15, -77);
      ctx.bezierCurveTo(-23, -45, -21, -15, -8, 12); ctx.lineTo(-36, 12); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;

      const mzG = ctx.createRadialGradient(4, -16, 5, 2, -14, 32);
      mzG.addColorStop(0, pal.muzzleBase); mzG.addColorStop(0.58, pal.muzzleBase); mzG.addColorStop(1, 'rgba(180, 120, 72, 0)');
      ctx.fillStyle = mzG;
      ctx.beginPath(); ctx.moveTo(-23, -22); ctx.bezierCurveTo(-28, -5, -20, 9, 2, 11);
      ctx.bezierCurveTo(24, 9, 30, -5, 24, -22); ctx.quadraticCurveTo(2, -32, -23, -22); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.76; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(30, -46); ctx.bezierCurveTo(34, -34, 33, -14, 16, 6); ctx.stroke();
      ctx.restore();

      // 3. Sculpted Vanar Sideburns
      ctx.fillStyle = pal.hairDark;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(s * 35, -56); ctx.lineTo(s * 33, -22); ctx.lineTo(s * 26, -13); ctx.lineTo(s * 28, -28); ctx.lineTo(s * 26, -54); ctx.closePath(); ctx.fill();
      }

      // 4. Sculpted Nose
      const nx = 2.0, ny = -25;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.moveTo(nx - 2.2, ny - 15); ctx.lineTo(nx - 7.0, ny + 1); ctx.quadraticCurveTo(nx - 2, ny + 5.0, nx + 2, ny + 2); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(nx - 8.0, ny + 0.5); ctx.quadraticCurveTo(nx - 4.0, ny + 4.8, nx + 1, ny + 3.4); ctx.quadraticCurveTo(nx + 6.0, ny + 4.6, nx + 8.6, ny + 0.2); ctx.stroke();
      ctx.fillStyle = pal.outline;
      ctx.beginPath(); ctx.ellipse(nx - 4.4, ny + 1.9, 2.2, 1.1, -0.22, 0, Math.PI * 2); ctx.ellipse(nx + 5.4, ny + 1.7, 2.1, 1.05, 0.22, 0, Math.PI * 2); ctx.fill();

      // 5. Expressive 8-Viseme Lip-Sync Mouth (Supports Triumphant Cheer Roar!)
      this._drawWarriorLips(ctx, p, pal);

      // 6. 100% Mirrored Symmetric Eyes & Expressive Brows
      this._drawWarriorEyesAndBrows(ctx, p, pal, t);

      // 7. Distinct Warrior Forehead Tilak
      ctx.fillStyle = '#E62212';
      ctx.beginPath(); ctx.moveTo(1.8, -59); ctx.quadraticCurveTo(4.6, -53, 1.8, -47.5); ctx.quadraticCurveTo(-1.0, -53, 1.8, -59); ctx.closePath(); ctx.fill();
      if (pal.isPrince) {
        ctx.strokeStyle = '#FFE47A'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-2.4, -57); ctx.quadraticCurveTo(-2.0, -48.5, 1.8, -46.8); ctx.quadraticCurveTo(5.6, -48.5, 6.0, -57); ctx.stroke();
      }

      // 8. Sealed Hair Crown + 4 DISTINCT RANK HEADGEARS (Angad Crown / Neel Band / Nala Jata / Sainik Headband!)
      this._drawRankHairAndHeadgear(ctx, pal, t);

      ctx.restore();
    }

    _drawWarriorLips(ctx, p, pal) {
      ctx.save();
      const mx = 2.0, my = -9.4;
      const vis = this._curViseme;
      const smile = this._curExpr.smile + p.devotionalEyes * 0.20;
      const roarOpen = Math.max(this._curExpr.roar, p.cheerRoarBoost);
      const effectiveOpen = Math.max(vis.open, roarOpen * 0.82);

      const halfW = 13.8 * (roarOpen > 0.4 ? 1.12 : vis.width);
      const openH = 10.2 * effectiveOpen;
      const cornerY = my - smile * 3.0 + (vis.round * 1.0);
      const upperArchY = my - 2.3 - vis.upperLift * 2.0;
      const lowerDropY = my + 3.4 + openH;

      if (openH > 0.8) {
        ctx.fillStyle = '#360D0C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.88, cornerY); ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, lowerDropY - 1.0, mx - halfW * 0.88, cornerY); ctx.closePath(); ctx.fill();
        if (openH > 3.0) {
          ctx.fillStyle = '#8E3832';
          ctx.beginPath(); ctx.ellipse(mx, lowerDropY - 3.0, halfW * 0.46, Math.min(openH * 0.35, 3.6), 0, Math.PI, Math.PI * 2); ctx.fill();
        }
        if (vis.teeth > 0.15 || roarOpen > 0.3) {
          ctx.fillStyle = '#FCF5E8';
          ctx.beginPath(); ctx.moveTo(mx - halfW * 0.68, cornerY - 0.1); ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.68, cornerY - 0.1);
          ctx.lineTo(mx + halfW * 0.62, upperArchY + 4.2); ctx.quadraticCurveTo(mx, upperArchY + 4.9, mx - halfW * 0.62, upperArchY + 4.2); ctx.closePath(); ctx.fill();
        }
      }

      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath(); ctx.moveTo(mx - halfW, cornerY); ctx.bezierCurveTo(mx - 5, upperArchY - 1, mx - 2.5, upperArchY - 1.5, mx, upperArchY - 0.4);
      ctx.bezierCurveTo(mx + 2.5, upperArchY - 1.5, mx + 5, upperArchY - 1, mx + halfW, cornerY); ctx.quadraticCurveTo(mx, upperArchY + 2.4, mx - halfW, cornerY); ctx.closePath(); ctx.fill();

      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.moveTo(mx - halfW * 0.84, cornerY + 0.4); ctx.quadraticCurveTo(mx, lowerDropY - 1.6, mx + halfW * 0.84, cornerY + 0.4);
      ctx.bezierCurveTo(mx + halfW * 0.5, lowerDropY + 2.2, mx - halfW * 0.5, lowerDropY + 2.2, mx - halfW * 0.84, cornerY + 0.4); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(mx - halfW - 0.8, cornerY); ctx.quadraticCurveTo(mx, upperArchY + 2.3, mx + halfW + 0.8, cornerY); ctx.stroke();
      ctx.restore();
    }

    _drawWarriorEyesAndBrows(ctx, p, pal, t) {
      let blink = 0;
      const bCyc = t % 4.3;
      if (this.blinkOverride !== null) blink = MathUtils.clamp(this.blinkOverride, 0, 1);
      else if (bCyc > 4.13) blink = Math.sin(((bCyc - 4.13) / 0.17) * Math.PI);

      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - p.devotionalEyes), 0, 0.96);

      for (const E of [{ cx: -12.2, cy: -41.5, side: -1, b: this._curExpr.browL }, { cx: 15.4, cy: -41.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.8, eh = 4.6 * openF;

        ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.36;
        ctx.beginPath(); ctx.ellipse(0, -1.2, ew + 2.8, 6.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        if (openF > 0.14) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.bezierCurveTo(-ew * 0.42, -eh * 1.24, ew * 0.54, -eh * 1.22, ew, -0.7);
          ctx.bezierCurveTo(ew * 0.48, eh * 1.06, -ew * 0.42, eh * 1.04, -ew, 0.5); ctx.closePath();
          ctx.fillStyle = '#FCF7F0'; ctx.fill(); ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.8 + 0.4;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.35;
          const ig = ctx.createRadialGradient(px, py + 0.4, 0.6, px, py, 4.6);
          ig.addColorStop(0, pal.irisInner); ig.addColorStop(0.70, pal.irisOuter); ig.addColorStop(1, '#120602');
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0D0603'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.4 * E.side, py - 1.2, 1.25, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew - 0.3, 0.5); ctx.bezierCurveTo(-ew * 0.42, -eh * 1.26, ew * 0.54, -eh * 1.24, ew + 0.7, -0.8); ctx.stroke();
        } else {
          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.2); ctx.quadraticCurveTo(0, 4.0, ew + 0.4, -0.3); ctx.stroke();
        }

        const r = -this._curExpr.browRaise * 3.2, dip = E.b * 4.4;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-8.8, -8.8 + r + dip); ctx.lineTo(2.0, -11.4 + r - E.b * 1.0); ctx.lineTo(11.8, -7.8 + r - dip * 0.35);
        ctx.lineTo(2.0, -7.4 + r - E.b * 0.5); ctx.lineTo(-8.8, -4.6 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    _drawRankHairAndHeadgear(ctx, pal, t) {
      ctx.save();
      const wind = Math.max(0.35, this.windStrength), dir = this.windDirection;

      // Sealed Warrior Hairline
      const hGrad = ctx.createLinearGradient(-36, -84, 36, -34);
      hGrad.addColorStop(0, pal.hairDark); hGrad.addColorStop(0.52, pal.hairMid); hGrad.addColorStop(1, pal.hairDark);
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(-34, -34); ctx.bezierCurveTo(-40, -58, -27, -82, 0, -83);
      ctx.bezierCurveTo(27, -82, 40, -58, 35, -34); ctx.lineTo(29, -40);
      ctx.quadraticCurveTo(26, -58, 14, -62); ctx.quadraticCurveTo(1, -65, -13, -62);
      ctx.quadraticCurveTo(-25, -58, -28, -40); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.hairHighlight; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.globalAlpha = 0.50;
      ctx.beginPath(); ctx.arc(0, -58, 24, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke();
      ctx.globalAlpha = 1;

      if (!this.showHeadgear) { ctx.restore(); return; }

      if (pal.headgear === 'yuvraj_crown') {
        // 1. YUVRAJ ANGAD: Sleek 2-Tier Sculpted Golden Prince Ratna-Mukut!
        const cg = ctx.createLinearGradient(-34, -132, 34, -56);
        cg.addColorStop(0, '#6B3A05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5A3003');
        ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.55;

        // Prince Winged Diadem Finials
        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(sx * 24, -64); ctx.quadraticCurveTo(sx * 40, -76, sx * 36, -96);
          ctx.quadraticCurveTo(sx * 26, -86, sx * 20, -80); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.beginPath(); ctx.moveTo(-34, -56); ctx.quadraticCurveTo(0, -66, 35, -56); ctx.lineTo(31, -76); ctx.quadraticCurveTo(0, -86, -31, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-22, -76); ctx.bezierCurveTo(-24, -100, -10, -118, 0.5, -130); ctx.bezierCurveTo(11, -118, 25, -100, 23, -76); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Individual Faceted Crown Jewels (Separate beginPath each!)
        this._drawJewel(ctx, 0.5, -69, 5.4, 6.8, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx, 0.5, -99, 4.0, 4.8, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx, -16, -68, 2.8, 3.2, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawJewel(ctx,  17, -68, 2.8, 3.2, pal.gemMain, pal.gemLight, pal.gemDark);
        ctx.fillStyle = '#FFFDF5'; ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(0.5, -131, 3.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (pal.headgear === 'commander_band') {
        // 2. SENAPATI NEEL: Wild Spiked Warrior Mane + Heavy Studded Bronze Veer-Patt Band!
        ctx.fillStyle = pal.hairDark;
        for (const s of [{ x: -24, dx: -14, dy: -22 }, { x: -8, dx: -4, dy: -28 }, { x: 10, dx: 6, dy: -26 }, { x: 24, dx: 16, dy: -20 }]) {
          ctx.beginPath(); ctx.moveTo(s.x - 10, -72); ctx.quadraticCurveTo(s.x + s.dx * 0.5, -82 + s.dy * 0.6, s.x + s.dx, -72 + s.dy);
          ctx.quadraticCurveTo(s.x + 6, -78, s.x + 10, -72); ctx.closePath(); ctx.fill();
        }
        // Heavy Crimson-Bronze Commander Forehead Band
        ctx.fillStyle = '#8A1A14'; ctx.strokeStyle = '#380905'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-36, -54); ctx.quadraticCurveTo(0, -64, 36, -54); ctx.lineTo(35, -65); ctx.quadraticCurveTo(0, -75, -35, -65); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawMetalBand(ctx, 0.5, -64, 18, 12, false, pal.gemMain, pal.gemLight, pal.gemDark);
      } else if (pal.headgear === 'warrior_jata') {
        // 3. SHILPI NALA: Neat Warrior Top-Knot Jata with Copper-Gold Hair Ring!
        const jg = ctx.createRadialGradient(4, -96, 4, 0, -90, 24);
        jg.addColorStop(0, pal.hairHighlight); jg.addColorStop(0.5, pal.hairMid); jg.addColorStop(1, pal.hairDark);
        ctx.fillStyle = jg; ctx.strokeStyle = pal.hairDark; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, -92, 20, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        this._drawMetalBand(ctx, 0, -78, 34, 7.5, true, pal.gemMain, pal.gemLight, pal.gemDark);
      } else {
        // 4. VANAR SAINIK: Tied Saffron Soldier Headband with Fluttering Wind Tails!
        const sw = Math.sin(t * 4.8) * (7 + wind * 8);
        ctx.fillStyle = pal.dhotiBase; ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(dir * 32, -58); ctx.quadraticCurveTo(dir * 54, -56 + sw * 0.4, dir * 74, -42 + sw);
        ctx.lineTo(dir * 66, -34 + sw); ctx.quadraticCurveTo(dir * 48, -48 + sw * 0.4, dir * 30, -52); ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.fillStyle = pal.dhotiLight;
        ctx.beginPath(); ctx.moveTo(-36, -54); ctx.quadraticCurveTo(0, -64, 36, -54); ctx.lineTo(35, -63); ctx.quadraticCurveTo(0, -73, -35, -63); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. FOUR DISTINCT RANK WEAPONS (GROUNDED AT +236, HEAD AT -162!)
    // ------------------------------------------------------------------------
    _drawWarriorWeapon(ctx, wrist, worldAng, pal, t) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);

      if (pal.weaponType === 'royal_parigha') {
        // YUVRAJ ANGAD: Ornate Golden Kishkindha War-Parigha (Fluted Mace-Scepter!)
        const sg = ctx.createLinearGradient(-5.5, 0, 5.5, 0);
        sg.addColorStop(0, '#6B3A05'); sg.addColorStop(0.32, '#F7C644'); sg.addColorStop(0.55, '#FFF8D4'); sg.addColorStop(1, '#5C3103');
        ctx.fillStyle = sg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.roundRect(-5.2, -148, 10.4, 384, 3.5); ctx.fill(); ctx.stroke();

        this._drawMetalBand(ctx, 0, 230, 14, 12, true, null);
        ctx.fillStyle = pal.dhotiBase; ctx.fillRect(-5.8, -24, 11.6, 48);
        ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.3;
        for (let g = -20; g <= 20; g += 8) { ctx.beginPath(); ctx.moveTo(-5.8, g); ctx.lineTo(5.8, g + 4); ctx.stroke(); }

        const hy = -168;
        const hg = ctx.createRadialGradient(6, hy - 8, 4, 0, hy, 30);
        hg.addColorStop(0, '#FFFCE0'); hg.addColorStop(0.35, '#FAD055'); hg.addColorStop(0.8, '#B87312'); hg.addColorStop(1, '#5C3103');
        ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0, hy, 25, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        this._drawMetalBand(ctx, 0, hy, 50, 9, true, pal.gemMain, pal.gemLight, pal.gemDark);
        ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-7, hy - 28); ctx.quadraticCurveTo(0, hy - 54, 0, hy - 54); ctx.quadraticCurveTo(0, hy - 54, 7, hy - 28); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (pal.weaponType === 'iron_mudgar') {
        // SENAPATI NEEL: Heavy Iron-Banded Hardwood War-Mudgar Club!
        const wg = ctx.createLinearGradient(-16, 0, 16, 0);
        wg.addColorStop(0, '#2B160B'); wg.addColorStop(0.42, '#6E3E22'); wg.addColorStop(1, '#241006');
        ctx.fillStyle = wg; ctx.strokeStyle = '#170B04'; ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(-5.5, 236); ctx.lineTo(-6.5, -20);
        ctx.bezierCurveTo(-12, -85, -26, -135, -22, -182);
        ctx.quadraticCurveTo(0, -198, 22, -182);
        ctx.bezierCurveTo(26, -135, 12, -85, 6.5, -20);
        ctx.lineTo(5.5, 236); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Heavy Studded Iron-Bronze Combat Bands
        this._drawMetalBand(ctx, 0, -162, 46, 12, false, null);
        this._drawMetalBand(ctx, 0, -118, 34, 10, false, null);
        this._drawMetalBand(ctx, 0, 230, 14, 12, false, null);
      } else if (pal.weaponType === 'timber_staff') {
        // SHILPI NALA: Brass-Capped Mountain Timber Quarterstaff!
        const wg = ctx.createLinearGradient(-6, 0, 6, 0);
        wg.addColorStop(0, '#361E0E'); wg.addColorStop(0.45, '#8A5630'); wg.addColorStop(1, '#2B160A');
        ctx.fillStyle = wg; ctx.strokeStyle = '#1E0E05'; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.roundRect(-5.5, -186, 11, 422, 4); ctx.fill(); ctx.stroke();
        this._drawMetalBand(ctx, 0, -178, 15, 16, true, pal.gemMain, pal.gemLight, pal.gemDark);
        this._drawMetalBand(ctx, 0, 228, 14, 16, true, null);
        this._drawMetalBand(ctx, 0, -34, 13, 7, false, null);
        this._drawMetalBand(ctx, 0,  34, 13, 7, false, null);
      } else {
        // VANAR SAINIK: Rugged Gnarled Forest Hardwood Club!
        const wg = ctx.createLinearGradient(-14, 0, 14, 0);
        wg.addColorStop(0, '#2E1A0D'); wg.addColorStop(0.45, '#784828'); wg.addColorStop(1, '#241208');
        ctx.fillStyle = wg; ctx.strokeStyle = '#1A0C05'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-5, 236); ctx.lineTo(-6, -24);
        ctx.bezierCurveTo(-14, -82, -20, -134, -15, -178);
        ctx.quadraticCurveTo(0, -190, 16, -176);
        ctx.bezierCurveTo(21, -132, 13, -82, 6, -24);
        ctx.lineTo(5, 236); ctx.closePath(); ctx.fill(); ctx.stroke();
        this._drawMetalBand(ctx, 0, -148, 34, 9, false, null);
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. EXPRESSIVE VANAR TAIL, SHADOW, AURA & METAL / JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawVanarTail(ctx, hip, p, pal, t) {
      ctx.save();
      const segs = 9, segLen = 26, pts = [];
      let cx = hip.x - 16, cy = hip.y + 10, ang = p.tailBaseAngle;
      pts.push({ x: cx, y: cy, w: 10.2 });

      for (let i = 1; i <= segs; i++) {
        const f = i / segs;
        const wave = Math.sin(t * (2.4 + p.tailEnergy * 2.2) - i * 0.62) * (0.10 + p.tailEnergy * 0.13) * f;
        ang += p.tailCurl * (f * 0.36) + wave;
        if (p.seatedFactor > 0.6 && cy > -16) ang = MathUtils.lerp(ang, -1.52, 0.45);
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        if (p.seatedFactor > 0.6) cy = Math.min(cy, -10);
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(9.8, 4.3, f) });
      }

      const lp = [], rp = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rp.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      ctx.fillStyle = this._makeSkinGrad(ctx, pts[3].x, pts[3].y, 88, pal, true);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i < lp.length; i++) {
        ctx.quadraticCurveTo(lp[i - 1].x, lp[i - 1].y, (lp[i - 1].x + lp[i].x) * 0.5, (lp[i - 1].y + lp[i].y) * 0.5);
      }
      const tip = pts[segs];
      ctx.lineTo(tip.x, tip.y);
      for (let i = rp.length - 1; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      if (pal.tailGoldRing) {
        const ringPt = pts[segs - 2], prevPt = pts[segs - 3];
        ctx.save(); ctx.translate(ringPt.x, ringPt.y);
        ctx.rotate(Math.atan2(ringPt.y - prevPt.y, ringPt.x - prevPt.x) - Math.PI / 2);
        this._drawMetalBand(ctx, 0, 0, 14, 6.2, true, null); ctx.restore();
      }

      const tipPrev = pts[segs - 1];
      ctx.save(); ctx.translate(tip.x, tip.y);
      ctx.rotate(Math.atan2(tip.y - tipPrev.y, tip.x - tipPrev.x));
      ctx.fillStyle = pal.skinCelShadow; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-4, -4.5); ctx.quadraticCurveTo(10, -9.5, 22, -0.5); ctx.quadraticCurveTo(10, 9.5, -4, 4.5);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore(); ctx.restore();
    }

    _drawWarriorAura(ctx, center, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 4.0) * 0.05;
      const g = ctx.createRadialGradient(center.x, center.y, 20, center.x, center.y, 285 * pulse);
      g.addColorStop(0, `rgba(255, 232, 160, ${0.46 * this.auraIntensity})`);
      g.addColorStop(0.5, `rgba(245, 145, 38, ${0.22 * this.auraIntensity})`);
      g.addColorStop(1, 'rgba(220, 80, 10, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(center.x, center.y, 285 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawGroundShadow(ctx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 12, p.hipX, 0, 134 * p.shadowScale);
      grad.addColorStop(0, `rgba(18, 8, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(18, 8, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 4, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(p.hipX, 2, 134 * p.shadowScale, 22 * p.shadowScale, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.48, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }

    _drawMetalBand(ctx, cx, cy, w, h, isGold, gemCol, gemLight, gemDark) {
      ctx.save();
      const hw = w * 0.5, hh = h * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      if (isGold) {
        g.addColorStop(0, '#6B3A05'); g.addColorStop(0.28, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      } else {
        g.addColorStop(0, '#3D220A'); g.addColorStop(0.30, '#B58034'); g.addColorStop(0.55, '#E8C882'); g.addColorStop(0.82, '#805218'); g.addColorStop(1, '#2E1706');
      }
      ctx.fillStyle = g; ctx.strokeStyle = '#381B04'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.5); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.4), Math.min(hh * 0.62, 3.4), gemCol, gemLight, gemDark);
      ctx.restore();
    }

    _drawWaistBelt(ctx, cx, cy, w, pal, t) {
      const isGold = pal.isPrince || pal.id === 'nala';
      this._drawMetalBand(ctx, cx, cy, w, pal.isPrince ? 15 : 13, isGold, null);
      ctx.save();
      if (pal.isPrince) {
        ctx.fillStyle = '#FFE484';
        for (let i = 0; i < 9; i++) {
          ctx.beginPath(); ctx.arc(cx - w * 0.40 + (i / 8) * (w * 0.80), cy + 7.5, 2.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#F8C94E'; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx, cy, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        this._drawJewel(ctx, cx, cy, 5.2, 5.2, pal.gemMain, pal.gemLight, pal.gemDark);
      } else {
        this._drawMetalBand(ctx, cx, cy, 20, 15, isGold, pal.id === 'sainik' ? null : pal.gemMain, pal.gemLight, pal.gemDark);
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 4. REGISTERED CLASS 1: CharAngad (👑 Yuvraj Angad — Crown Prince)
  // --------------------------------------------------------------------------
  class CharAngad extends VanarSenaRig {
    constructor(options = {}) {
      super('angad', { action: 'explain_limit', expression: 'earnest_speak', ...options });
    }
    static get STUDIO_META() {
      return {
        label: '👑 Yuvraj Angad',
        standingHeight: 562,
        faceLocalY: -468,
        seatedFaceLocalY: -290,
        actions: [
          'explain_limit', 'despair_ocean', 'sit_dejected', 'sit_listening',
          'cheer_hanuman', 'heroic_stance', 'walk_warrior', 'namaskar'
        ],
        expressions: [
          'earnest_speak', 'dejected_worry', 'awe_listening',
          'triumphant_joy', 'warrior_fierce', 'calm_dignity', 'reverent_bow'
        ],
        lightings: ['ocean_sunset', 'twilight_shore', 'golden_glory', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showWeapon', label: 'Show Royal Kishkindha Parigha' },
          { key: 'showSash', label: 'Show Billowing Saffron-Gold Sash' },
          { key: 'showHeadgear', label: 'Show Yuvraj Ratna-Mukut Crown' }
        ]
      };
    }
  }

  // --------------------------------------------------------------------------
  // 5. REGISTERED CLASS 2: CharVanarWarrior (🐒 Modular Neel / Nala / Sainik)
  // --------------------------------------------------------------------------
  class CharVanarWarrior extends VanarSenaRig {
    constructor(options = {}) {
      super(options.form || 'neel', { action: 'despair_ocean', expression: 'dejected_worry', ...options });
    }
    static get STUDIO_META() {
      return {
        label: '🐒 Vanar Warrior (3 Forms)',
        standingHeight: 550,
        faceLocalY: -456,
        seatedFaceLocalY: -282,
        forms: [
          { id: 'neel', label: '🔥 Senapati Neel' },
          { id: 'nala', label: '🌿 Shilpi Nala' },
          { id: 'sainik', label: '🐒 Vanar Sainik' }
        ],
        actions: [
          'despair_ocean', 'explain_limit', 'sit_dejected', 'sit_listening',
          'cheer_hanuman', 'heroic_stance', 'walk_warrior', 'namaskar'
        ],
        expressions: [
          'dejected_worry', 'earnest_speak', 'awe_listening',
          'triumphant_joy', 'warrior_fierce', 'calm_dignity', 'reverent_bow'
        ],
        lightings: ['ocean_sunset', 'twilight_shore', 'golden_glory', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showWeapon', label: 'Show Warrior Club / Staff' },
          { key: 'showSash', label: 'Show Flowing Cloth Sash' },
          { key: 'showHeadgear', label: 'Show Rank Headband / Jata' }
        ]
      };
    }
  }

  // --------------------------------------------------------------------------
  // 6. REGISTERED CLASS 3: CharVanarSena (🐒⚔️ 4-Warrior Ocean Shore Squad!)
  // --------------------------------------------------------------------------
  class CharVanarSena {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.action = options.action || 'despair_ocean';
      this.expression = options.expression || 'dejected_worry';
      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showWeapon = options.showWeapon !== undefined ? options.showWeapon : true;
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.72;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;
      this.actionProgress = 0;

      // 4 Distinct Depth-Layered Warriors with Organic Deterministic Phase Stagger!
      this.squad = [
        { char: new CharVanarWarrior({ form: 'sainik', action: this.action }), standX: -265, sitX: -292, baseY: -18, scale: 0.87, phase: 1.45 },
        { char: new CharVanarWarrior({ form: 'nala',   action: this.action }), standX: 170,  sitX: 190,  baseY: -14, scale: 0.91, phase: 2.30 },
        { char: new CharVanarWarrior({ form: 'neel',   action: this.action }), standX: -118, sitX: -128, baseY: -6,  scale: 0.96, phase: 0.70 },
        { char: new CharAngad({ action: this.action }),                         standX: 30,   sitX: 34,   baseY: 4,   scale: 1.00, phase: 0.00 }
      ];
    }

    static get STUDIO_META() {
      return {
        label: '🐒⚔️ Vanar Sena Squad',
        standingHeight: 562,
        faceLocalY: -464,
        seatedFaceLocalY: -286,
        actions: [
          'despair_ocean', 'explain_limit', 'sit_dejected', 'sit_listening',
          'cheer_hanuman', 'heroic_stance', 'walk_warrior', 'namaskar'
        ],
        expressions: [
          'dejected_worry', 'earnest_speak', 'awe_listening',
          'triumphant_joy', 'warrior_fierce', 'calm_dignity', 'reverent_bow'
        ],
        lightings: ['ocean_sunset', 'twilight_shore', 'golden_glory', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showWeapon', label: 'Show Squad Weapons' }
        ]
      };
    }

    setAction(a, opts = {}) {
      this.action = a;
      this.squad.forEach((m, idx) => {
        // In 'explain_limit', Angad speaks earnestly while companions listen/worry!
        const subAct = (a === 'explain_limit' && idx < 3) ? 'despair_ocean' : a;
        m.char.setAction(subAct, opts);
      });
    }
    setExpression(e) { this.expression = e; this.squad.forEach(m => m.char.setExpression(e)); }
    setViseme(v) { this.squad[3].char.setViseme(v); }
    setLighting(l) { this.lightingMode = l; this.squad.forEach(m => m.char.setLighting(l)); }

    update(dt = 1 / 60, absTime = null) {
      const isSit = String(this.action).startsWith('sit');
      for (const m of this.squad) {
        m.char.showWeapon = this.showWeapon;
        m.char.windStrength = this.windStrength;
        m.char.auraIntensity = this.auraIntensity;
        m.char.autoCycleAction = this.autoCycleAction;
        m.char.actionProgress = this.actionProgress;
        m.char.x = isSit ? m.sitX : m.standX;
        m.char.y = m.baseY;
        m.char.scale = m.scale;
        m.char.update(dt, absTime !== null ? absTime + m.phase : null);
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);
      for (const m of this.squad) {
        m.char.draw(ctx);
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 7. GLOBAL STUDIO REGISTRATION & MODULE EXPORT (ALL 3 TABS REGISTER!)
  // --------------------------------------------------------------------------
  global.CharAngad = CharAngad;
  global.CharVanarWarrior = CharVanarWarrior;
  global.CharVanarSena = CharVanarSena;

  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Angad = CharAngad;
  global.MythicStudio.Characters.VanarWarrior = CharVanarWarrior;
  global.MythicStudio.Characters.VanarSena = CharVanarSena;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CharAngad, CharVanarWarrior, CharVanarSena };
  }
})(typeof window !== 'undefined' ? window : globalThis);