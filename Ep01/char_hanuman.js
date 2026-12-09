/**
 * ============================================================================
 * FILE 1 (v3.1 STUDIO-LOCKED): char_hanuman.js — MAHABALI HANUMAN
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v3.1 Studio-Locked Precision Fixes:
 *   - Real-World Gada Physics & Z-Order: Full Suvarna Gada rests visibly ON TOP
 *     of Right Shoulder & Chest (with subtle shoulder contact shadow), while
 *     ONLY foreground curled fingers & locked thumb wrap OVER the crimson grip!
 *   - True Layered Namaskar Z-Order: Left Upper Arm behind chest -> Left Forearm
 *     & Cuff seamlessly IN FRONT of chest converging via exact 2-Bone IK with
 *     Right Forearm into sculpted, smooth-blended Anjali-Mudra Joined Palms!
 *   - Seamless Human Shoulders: Eliminated inner chest-cutting balloon outline
 *     on front deltoid & naturally tucked far shoulder along trapezius slope!
 *   - Sealed Full-Temple Masculine Hairline (ZERO skin sliver near Keshbandh!)
 *   - Royal Golden Zari + Hanging Pearl Jhalar Fringe on Billowing S-Wave Silk
 *   - Sealed Hip-Hugging Layered Warrior Dhoti & Refined Sculpted Bare Feet
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & 2-BONE INVERSE KINEMATICS ENGINE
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
    solve2BoneIK(root, target, len1, len2, bendDir = 1) {
      const dx = target.x - root.x;
      const dy = target.y - root.y;
      const minD = Math.abs(len1 - len2) + 2;
      const maxD = len1 + len2 - 1;
      const dist = MathUtils.clamp(Math.hypot(dx, dy), minD, maxD);

      const baseAng = Math.atan2(dx, dy);
      const cosA = MathUtils.clamp(
        (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist),
        -1,
        1
      );
      const angOffset = Math.acos(cosA);
      const upperAng = baseAng + bendDir * angOffset;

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
  // 2. MODERN 2D MYTHOLOGICAL LIGHTING PALETTES
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    ocean_sunset: {
      skinBase: '#DD8F55',
      skinWarm: '#F2B177',
      skinCelShadow: '#AE5C2B',
      skinDeepShadow: '#783614',
      outline: '#3A1708',
      muzzleBase: '#EFB782',
      muzzleShadow: '#CE8C57',
      lipUpper: '#8A4428',
      lipLower: '#B56643',
      rimColor: '#FFD988',
      rimAlpha: 0.86,
      hairDark: '#0F0D14',
      hairMid: '#221D2C',
      hairHighlight: '#50435C',
      hairRim: '#FFBC68',
      dhotiBase: '#EB6014',
      dhotiLight: '#FF8D30',
      dhotiShadow: '#A63105',
      dhotiDeep: '#691902',
      silkUnderside: '#B83C08',
      borderDeep: '#6B0C0C'
    },
    twilight_shore: {
      skinBase: '#BF7A4D',
      skinWarm: '#D9986B',
      skinCelShadow: '#8B4A27',
      skinDeepShadow: '#572914',
      outline: '#291109',
      muzzleBase: '#D9A177',
      muzzleShadow: '#AA6E48',
      lipUpper: '#753924',
      lipLower: '#9C563A',
      rimColor: '#9CD6FF',
      rimAlpha: 0.74,
      hairDark: '#0B0B14',
      hairMid: '#1C1E30',
      hairHighlight: '#435378',
      hairRim: '#8CCBFF',
      dhotiBase: '#D14E14',
      dhotiLight: '#ED7630',
      dhotiShadow: '#8C2808',
      dhotiDeep: '#521304',
      silkUnderside: '#7A2207',
      borderDeep: '#520B0D'
    },
    divine_awakening: {
      skinBase: '#E99D4F',
      skinWarm: '#FFD486',
      skinCelShadow: '#B9621E',
      skinDeepShadow: '#7D380A',
      outline: '#401905',
      muzzleBase: '#FCD396',
      muzzleShadow: '#D89552',
      lipUpper: '#944722',
      lipLower: '#C06D3C',
      rimColor: '#FFF4AD',
      rimAlpha: 0.98,
      hairDark: '#140E12',
      hairMid: '#2B1F24',
      hairHighlight: '#7E5938',
      hairRim: '#FFE680',
      dhotiBase: '#F56B10',
      dhotiLight: '#FFA840',
      dhotiShadow: '#B33900',
      dhotiDeep: '#701D00',
      silkUnderside: '#C24200',
      borderDeep: '#7A0E0A'
    },
    golden_glory: {
      skinBase: '#E29453',
      skinWarm: '#F7BD7E',
      skinCelShadow: '#B25E28',
      skinDeepShadow: '#783612',
      outline: '#3A1708',
      muzzleBase: '#F4BE88',
      muzzleShadow: '#D08C53',
      lipUpper: '#8D4426',
      lipLower: '#BA6842',
      rimColor: '#FFE78E',
      rimAlpha: 0.90,
      hairDark: '#100D14',
      hairMid: '#241E2B',
      hairHighlight: '#624F5E',
      hairRim: '#FFD26A',
      dhotiBase: '#F06412',
      dhotiLight: '#FF9638',
      dhotiShadow: '#A83504',
      dhotiDeep: '#681B01',
      silkUnderside: '#B83D06',
      borderDeep: '#730D0B'
    }
  };

  // Sculpted Masculine Lip-Sync Visemes
  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.88, width: 1.04, round: 0.24, teeth: 0.72, upperLift: 0.28 },
    E:    { open: 0.44, width: 1.16, round: 0.0,  teeth: 0.82, upperLift: 0.22 },
    I:    { open: 0.26, width: 1.12, round: 0.0,  teeth: 0.64, upperLift: 0.14 },
    O:    { open: 0.70, width: 0.62, round: 0.95, teeth: 0.24, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.90, upperLift: 0.20 }
  };

  // Masculine Composed Heroic Expressions
  const EXPRESSIONS = {
    calm:          { browL: 0.08,  browR: 0.08,  browRaise: -0.04, eyeOpen: 0.80, smile: 0.10,  eyeGlow: 0.0 },
    humble_silent: { browL: -0.14, browR: -0.14, browRaise: 0.08,  eyeOpen: 0.62, smile: -0.04, eyeGlow: 0.0 },
    meditating:    { browL: 0.02,  browR: 0.02,  browRaise: 0.04,  eyeOpen: 0.03, smile: 0.14,  eyeGlow: 0.0 },
    listening:     { browL: 0.04,  browR: 0.10,  browRaise: 0.16,  eyeOpen: 0.86, smile: 0.02,  eyeGlow: 0.15 },
    awakened:      { browL: 0.48,  browR: 0.48,  browRaise: -0.14, eyeOpen: 0.90, smile: 0.08,  eyeGlow: 1.0 },
    fierce_action: { browL: 0.76,  browR: 0.76,  browRaise: -0.26, eyeOpen: 0.78, smile: -0.22, eyeGlow: 0.88 },
    heroic_smile:  { browL: 0.06,  browR: 0.06,  browRaise: 0.10,  eyeOpen: 0.84, smile: 0.48,  eyeGlow: 0.35 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharHanuman (v3.1 Studio-Locked Final)
  // --------------------------------------------------------------------------
  class CharHanuman {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showGada = options.showGada !== undefined ? Boolean(options.showGada) : true;
      this.gadaHand = options.gadaHand || 'right';
      this.showAngavastram = options.showAngavastram !== undefined ? options.showAngavastram : true;
      this.showKeshbandh = options.showKeshbandh !== undefined ? options.showKeshbandh : true;

      this.action = options.action || 'heroic_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'calm';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.70;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.speedLinesIntensity = options.speedLinesIntensity || 0.0;
      this.breathRate = options.breathRate || 1.75;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePoseForAction(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '🐒 Mahabali Hanuman',
        standingHeight: 555,
        faceLocalY: -478,
        seatedFaceLocalY: -292,
        actions: [
          'heroic_idle', 'namaskar', 'sit_silent', 'sit_listening',
          'awakening_rise', 'wind_dash', 'walk', 'run',
          'prahaar_gada', 'mukka_prahaar'
        ],
        expressions: [
          'calm', 'humble_silent', 'meditating', 'listening',
          'awakened', 'fierce_action', 'heroic_smile'
        ],
        lightings: ['ocean_sunset', 'twilight_shore', 'divine_awakening', 'golden_glory'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showGada', label: 'Show Suvarna Gada (Mace)' },
          { key: 'showAngavastram', label: 'Show Flowing Angavastram' },
          { key: 'showKeshbandh', label: 'Show Gold Keshbandh' }
        ]
      };
    }

    // ------------------------------------------------------------------------
    // DIRECTOR CONTROLS
    // ------------------------------------------------------------------------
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
      if (options.showGada !== undefined) this.showGada = options.showGada;
      if (options.expression !== undefined) this.expression = options.expression;
      if (options.auraIntensity !== undefined) this.auraIntensity = options.auraIntensity;
    }

    setExpression(exprName) {
      if (EXPRESSIONS[exprName]) this.expression = exprName;
    }

    setViseme(visemeName) {
      if (VISEMES[visemeName]) this.viseme = visemeName;
    }

    setLighting(modeName) {
      if (LIGHTING_PRESETS[modeName]) this.lightingMode = modeName;
    }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime;
      else this.time += dt;

      const smooth = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const targetExpr = EXPRESSIONS[this.expression] || EXPRESSIONS.calm;
      for (const k in this._curExpr) {
        this._curExpr[k] = MathUtils.lerp(this._curExpr[k], targetExpr[k], smooth);
      }

      const lipSmooth = MathUtils.clamp(dt * 18.0, 0.05, 1.0);
      const targetVis = VISEMES[this.viseme] || VISEMES.rest;
      for (const k in this._curViseme) {
        this._curViseme[k] = MathUtils.lerp(this._curViseme[k], targetVis[k], lipSmooth);
      }

      const actionElapsed = Math.max(0, this.time - this._actionStartTime);
      const targetPose = this._computePoseForAction(this.action, this.time, actionElapsed);
      if (this.actionBlend < 1.0 && this.prevAction !== this.action) {
        const oldPose = this._computePoseForAction(this.prevAction, this.time, actionElapsed);
        const t = MathUtils.smoothstep(0, 1, this.actionBlend);
        this._curPose = this._blendPoses(oldPose, targetPose, t);
      } else {
        this._curPose = targetPose;
      }
    }

    // ------------------------------------------------------------------------
    // 4. POSE & ACTION STATE MACHINE
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -254,
        torsoTilt: 0.02,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,
        seatedFactor: 0.0,

        lUpperArm: 0.20,
        lLowerArm: 0.08,
        lHandPose: 'fist',
        lUseIK: false,
        lTargetX: 78,
        lTargetY: -235,
        lBendDir: 1,

        rUpperArm: -0.22,
        rLowerArm: -0.04,
        rHandPose: 'open_calm',
        rUseIK: false,
        rTargetX: -82,
        rTargetY: -235,
        rBendDir: -1,

        rThigh: -0.21,
        rShin: -0.08,
        rFoot: 0.04,

        lThigh: 0.25,
        lShin: 0.13,
        lFoot: 0.06,

        footPoint: 0.0,
        clothDrag: 0.0,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0,

        tailBaseAngle: -1.05,
        tailCurl: 0.52,
        tailEnergy: 0.35,

        gadaVisible: true,
        gadaMode: 'shoulder_rest',
        gadaWorldAng: -2.50,
        strikeTrail: 0.0,

        shadowScale: 1.05,
        shadowAlpha: 0.40
      };
    }

    _blendPoses(a, b, t) {
      const out = {};
      for (const k in a) {
        if (typeof a[k] === 'number') out[k] = MathUtils.lerp(a[k], b[k], t);
        else out[k] = t < 0.5 ? a[k] : b[k];
      }
      return out;
    }

    _computePoseForAction(actionName, t, elapsed) {
      const p = this._basePose();
      const breath = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 0.85);

      switch (actionName) {
        // 1. HEROIC IDLE — Gada Resting ON TOP of Right Shoulder + Gripping Fist!
        case 'heroic_idle': {
          p.hipY = -254 + breath * 2.2;
          p.torsoTilt = -0.02 + sway * 0.012;
          p.chestLift = 4 + breath * 3.2;
          p.headTilt = -0.02 + Math.sin(t * 1.05) * 0.015;

          p.lUpperArm = 0.22 + breath * 0.016;
          p.lLowerArm = 0.06 + breath * 0.010;
          p.lHandPose = 'fist';

          if (this.showGada && this.gadaHand === 'right') {
            // Right wrist cleanly placed forward-chest; shaft rests visibly ON TOP of right shoulder!
            p.rUseIK = true;
            p.rTargetX = -42 + sway * 1.5;
            p.rTargetY = -362 - breath * 2.4;
            p.rBendDir = -1;
            p.rHandPose = 'grip_gada';
            p.gadaMode = 'shoulder_rest';
            p.gadaWorldAng = -2.50 + breath * 0.018;
          } else {
            p.rUpperArm = -0.24 - breath * 0.016;
            p.rLowerArm = -0.04 - breath * 0.010;
            p.rHandPose = 'open_calm';
          }

          p.rThigh = -0.21; p.rShin = -0.08;
          p.lThigh = 0.25;  p.lShin = 0.13;
          p.tailBaseAngle = -0.82;
          p.tailCurl = 0.50;
          p.tailEnergy = 0.42;
          break;
        }

        // 2. NAMASKAR — Idle -> Smooth Raise (BOTH Forearms IN FRONT of Chest!) -> Bow -> Hold
        case 'namaskar': {
          let f = 0;
          if (this.autoCycleAction && this.actionProgress === 0) {
            const cyc = elapsed % 6.8;
            if (cyc < 0.9) f = 0;
            else if (cyc < 2.2) f = MathUtils.smoothstep(0.9, 2.2, cyc);
            else if (cyc < 5.3) f = 1.0;
            else if (cyc < 6.4) f = 1.0 - MathUtils.smoothstep(5.3, 6.4, cyc);
            else f = 0;
          } else {
            f = MathUtils.smoothstep(0.04, 0.86, this.actionProgress);
          }

          const bow = MathUtils.smoothstep(0.58, 1.0, f);

          p.gadaVisible = false;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.55;

          p.hipY = -254 + breath * 1.8;
          p.torsoTilt = MathUtils.lerp(-0.01, 0.08, bow) + breath * 0.008;
          p.chestLift = 3 + breath * 2.2;
          p.headTilt = MathUtils.lerp(0.0, 0.15, bow) + Math.sin(t * 1.1) * 0.01;
          p.headNodY = bow * 3.5;

          // Graceful outward sweep arc converging BOTH forearms IN FRONT of mid-chest!
          const arcOut = Math.sin(f * Math.PI) * 24;
          const heartX = 8 + bow * 3;
          const heartY = -326 + bow * 5 - breath * 1.5;

          // Right Wrist: Idle right side (-86, -236) -> Heart center
          p.rUseIK = true;
          p.rTargetX = MathUtils.lerp(-86, heartX - 3, f) - arcOut * 0.55;
          p.rTargetY = MathUtils.lerp(-236, heartY, f) + arcOut * 0.25;
          p.rBendDir = -1;
          p.rHandPose = f > 0.80 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'open_calm');

          // Left Wrist: Idle left side (+82, -236) -> Heart center (IN FRONT OF CHEST!)
          p.lUseIK = true;
          p.lTargetX = MathUtils.lerp(82, heartX + 4, f) + arcOut * 0.65;
          p.lTargetY = MathUtils.lerp(-236, heartY, f) + arcOut * 0.25;
          p.lBendDir = 1;
          p.lHandPose = f > 0.80 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'open_calm');

          p.rThigh = MathUtils.lerp(-0.21, -0.14, f);
          p.rShin  = MathUtils.lerp(-0.08, -0.05, f);
          p.lThigh = MathUtils.lerp(0.25, 0.16, f);
          p.lShin  = MathUtils.lerp(0.13, 0.08, f);

          p.tailBaseAngle = MathUtils.lerp(-0.88, -1.22, f);
          p.tailEnergy = MathUtils.lerp(0.38, 0.18, f);
          break;
        }

        // 3. SILENT MEDITATIVE SITTING ON OCEAN SHORE (PART 1 & PART 2)
        case 'sit_silent': {
          p.gadaVisible = false;
          p.seatedFactor = 1.0;
          p.hipY = -74 + breath * 1.4;
          p.torsoTilt = 0.07 + breath * 0.01;
          p.chestLift = breath * 2.2;
          p.headTilt = 0.13 + Math.sin(t * 0.7) * 0.016;
          p.headNodY = 3;

          p.rUseIK = true;
          p.rTargetX = -82;
          p.rTargetY = -56;
          p.rBendDir = -1;
          p.rHandPose = 'resting_knee';

          p.lUseIK = true;
          p.lTargetX = 82;
          p.lTargetY = -58;
          p.lBendDir = 1;
          p.lHandPose = 'resting_knee';

          p.tailBaseAngle = -1.78;
          p.tailCurl = 1.08;
          p.tailEnergy = 0.12;
          p.shadowScale = 1.40;
          p.shadowAlpha = 0.45;
          break;
        }

        // 4. SEATED ATTENTIVE LISTENING TO JAMBAVAN (PART 2 & PART 3)
        case 'sit_listening': {
          p.gadaVisible = false;
          p.seatedFactor = 1.0;
          p.hipY = -76 + breath * 1.8;
          p.torsoTilt = 0.01 + breath * 0.012;
          p.chestLift = 3.0 + breath * 2.6;
          p.headTilt = -0.09 + Math.sin(t * 1.1) * 0.018;
          p.headNodY = -2;

          p.rUseIK = true;
          p.rTargetX = -78;
          p.rTargetY = -62;
          p.rBendDir = -1;
          p.rHandPose = 'open_calm';

          p.lUseIK = true;
          p.lTargetX = 84;
          p.lTargetY = -60;
          p.lBendDir = 1;
          p.lHandPose = 'resting_knee';

          p.tailBaseAngle = -1.55;
          p.tailCurl = 0.80;
          p.tailEnergy = 0.30;
          p.shadowScale = 1.38;
          break;
        }

        // 5. DIVINE AWAKENING & RISING ("UTHO HANUMAN!" — PART 7 PEAK)
        case 'awakening_rise': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? MathUtils.smoothstep(0, 1, (Math.sin(t * 0.65 - Math.PI / 2) + 1) * 0.5)
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.gadaVisible = false;
          if (prog < 0.38) {
            const q = MathUtils.smoothstep(0, 0.38, prog);
            p.seatedFactor = 1.0 - q * 0.38;
            p.hipY = MathUtils.lerp(-74, -142, q);
            p.torsoTilt = MathUtils.lerp(0.07, 0.18, q);
            p.headTilt = MathUtils.lerp(0.13, -0.14, q);
            p.chestLift = 3 + q * 5;

            p.lUpperArm = MathUtils.lerp(0.32, 0.42, q);
            p.lLowerArm = MathUtils.lerp(0.20, 0.12, q);
            p.rUpperArm = MathUtils.lerp(-0.32, -0.44, q);
            p.rLowerArm = MathUtils.lerp(0.22, -0.10, q);
            p.lHandPose = 'fist';
            p.rHandPose = 'fist';

            p.rThigh = -0.54; p.rShin = -0.92;
            p.lThigh = 0.64;  p.lShin = -0.12;
          } else {
            const q = MathUtils.smoothstep(0.38, 1.0, prog);
            p.seatedFactor = Math.max(0, 0.62 * (1 - q * 1.9));
            p.hipY = MathUtils.lerp(-142, -258, q) + breath * 2.4;
            p.torsoTilt = MathUtils.lerp(0.18, -0.06, q);
            p.headTilt = MathUtils.lerp(-0.14, -0.05, q);
            p.chestLift = 8 + breath * 3.5;

            p.lUpperArm = MathUtils.lerp(0.42, 0.44, q);
            p.lLowerArm = MathUtils.lerp(0.12, 0.24, q);
            p.rUpperArm = MathUtils.lerp(-0.44, -0.48, q);
            p.rLowerArm = MathUtils.lerp(-0.10, -0.22, q);
            p.lHandPose = 'fist';
            p.rHandPose = 'fist';

            p.rThigh = MathUtils.lerp(-0.54, -0.26, q);
            p.rShin  = MathUtils.lerp(-0.92, -0.10, q);
            p.lThigh = MathUtils.lerp(0.64, 0.28, q);
            p.lShin  = MathUtils.lerp(-0.12, 0.15, q);
          }

          p.tailBaseAngle = MathUtils.lerp(-1.62, -0.55, prog);
          p.tailCurl = MathUtils.lerp(0.95, 0.40, prog);
          p.tailEnergy = 0.45 + prog * 1.0;
          break;
        }

        // 6. PAVAN-VEG WIND DASH / FLIGHT (100% UNOBSTRUCTED FACE!)
        case 'wind_dash': {
          const hover = Math.sin(t * 4.4) * 9;
          p.hipY = -335 + hover;
          p.torsoTilt = 0.68 + Math.sin(t * 3.5) * 0.025;
          p.chestLift = 6;
          p.headTilt = -0.50;
          p.headNodY = -4;
          p.footPoint = 1.0;
          p.clothDrag = 1.0;

          p.lUpperArm = 2.08;
          p.lLowerArm = 2.16;
          p.lHandPose = 'fist';

          p.rUpperArm = -0.12;
          p.rLowerArm = 1.02;
          p.rHandPose = this.showGada ? 'grip_gada' : 'fist';
          p.gadaMode = 'combat_hold';
          p.gadaWorldAng = 1.24;

          p.lThigh = 0.86;  p.lShin = -0.45; p.lFoot = -0.65;
          p.rThigh = -0.64; p.rShin = -0.98; p.rFoot = -1.05;

          p.tailBaseAngle = -1.48;
          p.tailCurl = 0.16;
          p.tailEnergy = 1.55;
          p.shadowScale = 0.55;
          p.shadowAlpha = 0.12;
          break;
        }

        // 7. WEIGHTED GROUNDED HEROIC WALK CYCLE
        case 'walk': {
          const cycle = t * 4.8;
          const s = Math.sin(cycle);
          const c = Math.cos(cycle);
          const bounce = Math.abs(c) * 9;

          p.hipY = -249 - bounce;
          p.torsoTilt = 0.06 + s * 0.02;
          p.chestLift = 3 + Math.abs(s) * 1.8;
          p.headTilt = -0.02 - s * 0.014;
          p.clothDrag = 0.18;

          p.rThigh = s * 0.42 - 0.04;
          p.rShin  = p.rThigh - Math.max(0.06, -c * 0.54 + 0.10);
          p.rFoot  = p.rShin * 0.45;

          p.lThigh = -s * 0.42 + 0.04;
          p.lShin  = p.lThigh - Math.max(0.06, c * 0.54 + 0.10);
          p.lFoot  = p.lShin * 0.45;

          p.lUpperArm = s * 0.38 + 0.06;
          p.lLowerArm = p.lUpperArm + 0.24 + Math.max(0, s) * 0.22;
          p.lHandPose = 'open_calm';

          if (this.showGada) {
            p.rUseIK = true;
            p.rTargetX = -44 + s * 4;
            p.rTargetY = -358 - bounce * 0.6;
            p.rBendDir = -1;
            p.rHandPose = 'grip_gada';
            p.gadaMode = 'shoulder_rest';
            p.gadaWorldAng = -2.50 + s * 0.05;
          } else {
            p.rUpperArm = -s * 0.38 - 0.06;
            p.rLowerArm = p.rUpperArm + 0.24 + Math.max(0, -s) * 0.22;
            p.rHandPose = 'open_calm';
          }

          p.tailBaseAngle = -0.95 + s * 0.12;
          p.tailEnergy = 0.55;
          break;
        }

        // 8. ATHLETIC RUN CYCLE
        case 'run': {
          const cycle = t * 9.0;
          const s = Math.sin(cycle);
          const c = Math.cos(cycle);
          const bounce = Math.abs(c) * 18;

          p.hipY = -242 - bounce;
          p.torsoTilt = 0.34 + s * 0.04;
          p.chestLift = 4;
          p.headTilt = -0.22;
          p.clothDrag = 0.65;
          p.footPoint = 0.35;

          p.rThigh = s * 0.76 + 0.08;
          p.rShin  = p.rThigh - Math.max(0.16, -c * 0.96 + 0.32);
          p.rFoot  = p.rShin - 0.10;

          p.lThigh = -s * 0.76 + 0.08;
          p.lShin  = p.lThigh - Math.max(0.16, c * 0.96 + 0.32);
          p.lFoot  = p.lShin - 0.10;

          p.lUpperArm = s * 0.80 - 0.06;
          p.lLowerArm = p.lUpperArm + 1.05;
          p.lHandPose = 'fist';

          p.rUpperArm = -s * 0.80 - 0.06;
          p.rLowerArm = p.rUpperArm + 1.05;
          p.rHandPose = this.showGada ? 'grip_gada' : 'fist';
          p.gadaMode = 'combat_hold';
          p.gadaWorldAng = p.rLowerArm - 0.22;

          p.tailBaseAngle = -1.28;
          p.tailCurl = 0.28;
          p.tailEnergy = 1.25;
          p.shadowScale = 0.92 - bounce * 0.008;
          break;
        }

        // 9. PRAHAAR — SUVARNA GADA OVERHEAD SMASH
        case 'prahaar_gada': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (t * 0.85) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          this.showGada = true;
          p.gadaMode = 'combat_hold';
          p.clothDrag = 0.4;

          if (prog < 0.38) {
            const q = MathUtils.smoothstep(0, 0.38, prog);
            p.hipY = MathUtils.lerp(-254, -240, q);
            p.torsoTilt = MathUtils.lerp(0.0, -0.26, q);
            p.headTilt = 0.08 * q;
            p.rUpperArm = MathUtils.lerp(-0.55, -2.52, q);
            p.rLowerArm = MathUtils.lerp(2.40, -2.18, q);
            p.lUpperArm = MathUtils.lerp(0.22, 0.85, q);
            p.lLowerArm = MathUtils.lerp(0.10, 1.38, q);
            p.gadaWorldAng = MathUtils.lerp(-2.50, -2.40, q);
            p.rThigh = -0.38; p.rShin = -0.44;
            p.lThigh = 0.42;  p.lShin = 0.08;
          } else if (prog < 0.62) {
            const q = MathUtils.smoothstep(0.38, 0.62, prog);
            p.hipY = MathUtils.lerp(-240, -224, q);
            p.torsoTilt = MathUtils.lerp(-0.26, 0.40, q);
            p.headTilt = MathUtils.lerp(0.08, -0.20, q);
            p.rUpperArm = MathUtils.lerp(-2.52, 1.25, q);
            p.rLowerArm = MathUtils.lerp(-2.18, 1.18, q);
            p.lUpperArm = MathUtils.lerp(0.85, -0.76, q);
            p.lLowerArm = MathUtils.lerp(1.38, -0.42, q);
            p.gadaWorldAng = MathUtils.lerp(-2.40, 1.08, q);
            p.strikeTrail = Math.sin(q * Math.PI);
            p.rThigh = -0.54; p.rShin = -0.66;
            p.lThigh = 0.60;  p.lShin = 0.04;
          } else {
            const q = MathUtils.smoothstep(0.62, 1.0, prog);
            p.hipY = MathUtils.lerp(-224, -254, q);
            p.torsoTilt = MathUtils.lerp(0.40, -0.02, q);
            p.headTilt = MathUtils.lerp(-0.20, -0.02, q);
            p.rUpperArm = MathUtils.lerp(1.25, -0.55, q);
            p.rLowerArm = MathUtils.lerp(1.18, 2.40, q);
            p.lUpperArm = MathUtils.lerp(-0.76, 0.22, q);
            p.lLowerArm = MathUtils.lerp(-0.42, 0.08, q);
            p.gadaWorldAng = MathUtils.lerp(1.08, -2.50, q);
            p.rThigh = MathUtils.lerp(-0.54, -0.21, q);
            p.rShin  = MathUtils.lerp(-0.66, -0.08, q);
            p.lThigh = MathUtils.lerp(0.60, 0.25, q);
            p.lShin  = MathUtils.lerp(0.04, 0.13, q);
          }

          p.rHandPose = 'grip_gada';
          p.lHandPose = 'fist';
          p.tailEnergy = 1.2;
          break;
        }

        // 10. MUKKA PRAHAAR — VAJRA PUNCH
        case 'mukka_prahaar': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (t * 1.05) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.gadaVisible = false;
          p.clothDrag = 0.35;

          if (prog < 0.35) {
            const q = MathUtils.smoothstep(0, 0.35, prog);
            p.hipY = MathUtils.lerp(-252, -236, q);
            p.torsoTilt = MathUtils.lerp(0.02, -0.18, q);
            p.rUpperArm = MathUtils.lerp(-0.24, -0.88, q);
            p.rLowerArm = MathUtils.lerp(-0.04, 0.82, q);
            p.lUpperArm = MathUtils.lerp(0.22, 0.90, q);
            p.lLowerArm = MathUtils.lerp(0.08, 1.38, q);
            p.rThigh = -0.44; p.rShin = -0.50;
            p.lThigh = 0.48;  p.lShin = 0.04;
          } else if (prog < 0.56) {
            const q = MathUtils.smoothstep(0.35, 0.56, prog);
            p.hipY = -234;
            p.torsoTilt = MathUtils.lerp(-0.18, 0.34, q);
            p.headTilt = -0.20;
            p.rUpperArm = MathUtils.lerp(-0.88, 1.44, q);
            p.rLowerArm = MathUtils.lerp(0.82, 1.48, q);
            p.lUpperArm = MathUtils.lerp(0.90, -0.68, q);
            p.lLowerArm = MathUtils.lerp(1.38, 0.38, q);
            p.strikeTrail = Math.sin(q * Math.PI);
            p.rThigh = -0.58; p.rShin = -0.72;
            p.lThigh = 0.62;  p.lShin = 0.02;
          } else {
            const q = MathUtils.smoothstep(0.56, 1.0, prog);
            p.hipY = MathUtils.lerp(-234, -252, q);
            p.torsoTilt = MathUtils.lerp(0.34, 0.02, q);
            p.headTilt = MathUtils.lerp(-0.20, 0.0, q);
            p.rUpperArm = MathUtils.lerp(1.44, -0.24, q);
            p.rLowerArm = MathUtils.lerp(1.48, 0.38, q);
            p.lUpperArm = MathUtils.lerp(-0.68, 0.22, q);
            p.lLowerArm = MathUtils.lerp(0.38, 0.08, q);
            p.rThigh = MathUtils.lerp(-0.58, -0.21, q);
            p.rShin  = MathUtils.lerp(-0.72, -0.08, q);
            p.lThigh = MathUtils.lerp(0.62, 0.25, q);
            p.lShin  = MathUtils.lerp(0.02, 0.13, q);
          }

          p.rHandPose = 'fist';
          p.lHandPose = 'fist';
          p.tailEnergy = 1.1;
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE (100% REAL PHYSICS LAYERING!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const pal = LIGHTING_PRESETS[this.lightingMode] || LIGHTING_PRESETS.ocean_sunset;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 156;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt);
      const cosT = Math.cos(p.torsoTilt);

      const chestCenter = {
        x: hip.x + sinT * (torsoLen * 0.72),
        y: hip.y - cosT * (torsoLen * 0.72) - p.chestLift * 0.5
      };
      const neckBase = {
        x: hip.x + sinT * (torsoLen + 4),
        y: hip.y - cosT * (torsoLen + 4) - p.chestLift
      };
      const headPivot = {
        x: neckBase.x + sinT * 24,
        y: neckBase.y - cosT * 24 + p.headNodY
      };

      // Naturally Tucked Far Shoulder & Seamless Near Shoulder Anchors (NO balloon domes!)
      const lShoulder = {
        x: neckBase.x + cosT * 52 - sinT * 22,
        y: neckBase.y + sinT * 52 + cosT * 22
      };
      const rShoulder = {
        x: neckBase.x - cosT * 62 - sinT * 16,
        y: neckBase.y - sinT * 62 + cosT * 16
      };

      const upperArmLen = 90;
      const lowerArmLen = 82;

      let lUpperAng = p.lUpperArm, lLowerAng = p.lLowerArm, lElbow, lWrist;
      if (p.lUseIK) {
        const ikL = MathUtils.solve2BoneIK(lShoulder, { x: p.lTargetX, y: p.lTargetY }, upperArmLen, lowerArmLen, p.lBendDir);
        lUpperAng = ikL.upperAng; lLowerAng = ikL.lowerAng; lElbow = ikL.mid; lWrist = ikL.end;
      } else {
        lElbow = { x: lShoulder.x + Math.sin(lUpperAng) * upperArmLen, y: lShoulder.y + Math.cos(lUpperAng) * upperArmLen };
        lWrist = { x: lElbow.x + Math.sin(lLowerAng) * lowerArmLen, y: lElbow.y + Math.cos(lLowerAng) * lowerArmLen };
      }

      let rUpperAng = p.rUpperArm, rLowerAng = p.rLowerArm, rElbow, rWrist;
      if (p.rUseIK) {
        const ikR = MathUtils.solve2BoneIK(rShoulder, { x: p.rTargetX, y: p.rTargetY }, upperArmLen, lowerArmLen, p.rBendDir);
        rUpperAng = ikR.upperAng; rLowerAng = ikR.lowerAng; rElbow = ikR.mid; rWrist = ikR.end;
      } else {
        rElbow = { x: rShoulder.x + Math.sin(rUpperAng) * upperArmLen, y: rShoulder.y + Math.cos(rUpperAng) * upperArmLen };
        rWrist = { x: rElbow.x + Math.sin(rLowerAng) * lowerArmLen, y: rElbow.y + Math.cos(rLowerAng) * lowerArmLen };
      }

      const gadaActive = this.showGada && p.gadaVisible && this.gadaHand === 'right';
      const splitLeftForNamaskar = p.namaskarFactor > 0.08;

      // 1. DIVINE AURA BACKDROP
      if (this.auraIntensity > 0.01) {
        this._drawDivineAuraBack(ctx, hip, chestCenter, t);
      }

      // 2. PAVAN-VEG SPEED LINES
      if (this.speedLinesIntensity > 0.01 || this.action === 'wind_dash') {
        const spd = Math.max(this.speedLinesIntensity, this.action === 'wind_dash' ? 0.92 : 0);
        this._drawSpeedLines(ctx, chestCenter, spd, t);
      }

      // 3. GROUND CONTACT SHADOW
      this._drawGroundShadow(ctx, p);

      // 4. BILLOWING S-WAVE SILK ANGAVASTRAM (With Woven Zari Pearl Jhalar!)
      if (this.showAngavastram) {
        this._drawBillowingAngavastram(ctx, rShoulder, hip, pal, t, p.clothDrag);
      }

      // 5. EXPRESSIVE PREHENSILE TAIL
      this._drawTail(ctx, hip, p, pal, t);

      // 6. FAR/LEFT ARM (Full behind chest normally; UPPER ARM ONLY behind chest during Namaskar!)
      if (splitLeftForNamaskar) {
        this._drawArmUpperOnly(ctx, lShoulder, lElbow, lUpperAng, pal, true);
      } else {
        this._drawSeamlessArm(ctx, lShoulder, lElbow, lWrist, lUpperAng, lLowerAng, p.lHandPose, pal, true);
      }

      // 7. RUGGED MASCULINE WARRIOR BACK HAIR
      this._drawMasculineHairBack(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      // 8. STANDING SEAMLESS LEGS (Zero Knee Cuts + Sculpted Feet)
      if (p.seatedFactor <= 0.5) {
        this._drawStandingLegsOnly(ctx, hip, p, pal);
      }

      // 9. UNIFIED SEAMLESS NECK + MASSIVE TRAPEZIUS + MAHABALI TORSO
      this._drawUnifiedTorsoAndNeck(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 10. LAYERED HIP-HUGGING WARRIOR DHOTI & ORNATE GOLDEN MEKHALA
      if (p.seatedFactor > 0.5) {
        this._drawSeatedLowerBodyAndDhoti(ctx, hip, pal, t);
      } else {
        this._drawStandingDhotiAndMekhala(ctx, hip, p, pal, t);
      }

      // 11. FRONT ANGAVASTRAM SHOULDER DRAPE
      if (this.showAngavastram) {
        this._drawAngavastramShoulder(ctx, rShoulder, chestCenter, pal);
      }

      // 12. AUTHENTIC REVERENT MAHABALI HANUMAN HEAD (Sealed Hairline!)
      this._drawAuthenticHanumanHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 13. NAMASKAR LEFT FOREARM IN FRONT OF CHEST! (Fixes video rib-clipping 100%!)
      if (splitLeftForNamaskar) {
        const lHandNow = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, lElbow, lWrist, lUpperAng, lLowerAng, lHandNow, pal, true, p.namaskarFactor);
      }

      // 14. NEAR/RIGHT ARM (Seamless Deltoid Blend into Chest — NO Balloon Cut Outline!)
      //     When holding Gada, draw Palm-Back here -> Full Gada ON TOP -> Curled Fingers OVER Grip!
      const rHandDuringArm = p.namaskarFactor > 0.78
        ? 'none'
        : (gadaActive ? 'grip_gada_back' : p.rHandPose);
      this._drawSeamlessArm(ctx, rShoulder, rElbow, rWrist, rUpperAng, rLowerAng, rHandDuringArm, pal, false, gadaActive ? p.gadaWorldAng : null, p.namaskarFactor);

      // 15. FULL SUVARNA GADA RESTING VISIBLY ON TOP OF SHOULDER & PASSING THROUGH FIST!
      if (gadaActive) {
        // Subtle weight contact shadow where shaft rests atop right shoulder!
        if (p.gadaMode === 'shoulder_rest') {
          this._drawGadaShoulderShadow(ctx, rWrist, p.gadaWorldAng);
        }
        this._drawSuvarnaGada(ctx, rWrist, p.gadaWorldAng, pal, t, p.strikeTrail);
        // Foreground Curled Fingers + Locked Thumb Wrapping OVER the Crimson Grip!
        this._drawGadaGripOverlay(ctx, rWrist, p.gadaWorldAng, pal);
      }

      // 16. UNIFIED JOINED ANJALI-MUDRA NAMASKAR PALMS (In Front of Both Forearms!)
      if (p.namaskarFactor > 0.78) {
        const joinX = (rWrist.x + lWrist.x) * 0.5;
        const joinY = (rWrist.y + lWrist.y) * 0.5;
        this._drawUnifiedNamaskarPalms(ctx, joinX, joinY, p.torsoTilt, pal);
      }

      // 17. EMPTY-HAND VAJRA PUNCH SHOCKWAVE
      if (!gadaActive && p.strikeTrail > 0.05) {
        this._drawPunchEnergyBurst(ctx, rWrist, p.strikeTrail);
      }

      // 18. FOREGROUND DIVYA TEJ SPARKS
      if (this.auraIntensity > 0.05) {
        this._drawDivineAuraSparks(ctx, hip, chestCenter, t);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS ORGANIC ARM ENGINE (ZERO BALLOON SHOULDERS & SPLIT NAMASKAR!)
    // ------------------------------------------------------------------------
    _buildSegmentPath(ctx, p0, p1, wStart, wMid1, wMid2, wEnd, bulgeDir) {
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;

      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-wStart, 0);
      ctx.bezierCurveTo(
        -wMid1 * (bulgeDir < 0 ? 1.14 : 0.94), len * 0.28,
        -wMid2 * (bulgeDir < 0 ? 1.06 : 0.96), len * 0.68,
        -wEnd, len
      );
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(
        wMid2 * (bulgeDir > 0 ? 1.08 : 0.96), len * 0.68,
        wMid1 * (bulgeDir > 0 ? 1.15 : 0.94), len * 0.28,
        wStart, 0
      );
      ctx.closePath();
      ctx.restore();
    }

    _makeBodySkinGradient(ctx, refX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(refX - span, refY - 22, refX + span, refY + 26);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow);
        g.addColorStop(0.50, pal.skinCelShadow);
        g.addColorStop(1, pal.skinBase);
      } else {
        g.addColorStop(0, pal.skinCelShadow);
        g.addColorStop(0.34, pal.skinBase);
        g.addColorStop(0.84, pal.skinWarm);
        g.addColorStop(1, pal.skinWarm);
      }
      return g;
    }

    // Helper: Strokes ONLY the outer visible human contour of shoulder + upper arm (ZERO inner chest balloon cut!)
    _strokeShoulderOuterOnly(ctx, shoulder, elbow, deltoidR, isBack) {
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uAng = Math.atan2(uDy, uDx);
      // Outer arc wraps smoothly over outer top & outside of deltoid, staying OPEN on inner chest side!
      ctx.beginPath();
      if (!isBack) {
        // Right/Near shoulder: outer edge is left/top-left (PI*0.55 to PI*1.58)
        ctx.arc(shoulder.x, shoulder.y, deltoidR, Math.PI * 0.55, Math.PI * 1.56);
      } else {
        // Left/Far shoulder: outer edge is right/top-right (-PI*0.45 to PI*0.45)
        ctx.arc(shoulder.x, shoulder.y, deltoidR, -Math.PI * 0.42, Math.PI * 0.48);
      }
      ctx.stroke();

      // Also stroke the bicep walls starting cleanly below shoulder merge so inner chest stays seamless!
      const len = Math.hypot(uDx, uDy) || 1;
      const rot = uAng - Math.PI / 2;
      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(rot);
      ctx.beginPath();
      // Left/outer arm wall
      ctx.moveTo(-24.2, 4);
      ctx.bezierCurveTo(-25.0, len * 0.28, -20.5, len * 0.68, -17, len);
      // Right/inner arm wall (starts neatly below armpit fold at y = 20, NEVER slicing collarbone!)
      ctx.moveTo(22.5, 22);
      ctx.bezierCurveTo(28.5, len * 0.36, 23.2, len * 0.68, 17, len);
      ctx.stroke();
      ctx.restore();
    }

    // Split Part A (For Namaskar Left Upper Arm behind Torso)
    _drawArmUpperOnly(ctx, shoulder, elbow, upperAng, pal, isBack) {
      const deltoidR = 22;
      const elbowR = 17;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, deltoidR, isBack);
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elbowR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const skinFill = this._makeBodySkinGradient(ctx, shoulder.x, shoulder.y, 115, pal, isBack);
      ctx.save();
      ctx.fillStyle = skinFill;
      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, deltoidR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, shoulder, elbow, 22.5, 25.5, 21.0, elbowR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elbowR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Clipped Upper Arm Cel Shadow
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uLen = Math.hypot(uDx, uDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, shoulder, elbow, 22.5, 25.5, 21.0, elbowR, 1);
      ctx.clip();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(Math.atan2(uDy, uDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.moveTo(-34, -10); ctx.lineTo(-10, -10);
      ctx.bezierCurveTo(-16, uLen * 0.35, -14, uLen * 0.72, -8, uLen + 8);
      ctx.lineTo(-34, uLen + 8); ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Keyur Armlet on Upper Arm
      const keyurX = MathUtils.lerp(shoulder.x, elbow.x, 0.44);
      const keyurY = MathUtils.lerp(shoulder.y, elbow.y, 0.44);
      ctx.save();
      ctx.translate(keyurX, keyurY);
      ctx.rotate(-upperAng);
      this._drawKeyurArmlet(ctx, 0, 0, 47);
      ctx.restore();
    }

    // Split Part B (For Namaskar Left Forearm cleanly IN FRONT of Torso!)
    _drawArmForearmOnly(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, namaskarFactor = 0) {
      const elbowR = 17;
      const wristR = 11.2;

      // PASS 1: Outline forearm walls + outer elbow bend cap (leaving upper-arm junction seamless!)
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      this._buildSegmentPath(ctx, elbow, wrist, elbowR, 20.8, 15.6, wristR, 1);
      ctx.stroke();
      ctx.restore();

      // PASS 2: Seamless Skin Fill over Elbow Bridge + Forearm (Matches Upper Arm identically!)
      const skinFill = this._makeBodySkinGradient(ctx, shoulder.x, shoulder.y, 115, pal, isBack);
      ctx.save();
      ctx.fillStyle = skinFill;
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elbowR + 0.2, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elbowR + 0.3, 21.0, 15.8, wristR + 0.3, 1);
      ctx.fill();
      ctx.restore();

      // PASS 3: Clipped Forearm Cel Shadow + Natural Elbow Skin Fold Crease
      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elbowR, 20.8, 15.6, wristR, 1);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.moveTo(-26, -6); ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-12, fLen * 0.35, -10, fLen * 0.75, -6, fLen + 6);
      ctx.lineTo(-26, fLen + 6); ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Natural Elbow Crease
      this._drawElbowCrease(ctx, shoulder, elbow, wrist, pal);

      // Golden Kankana Wristband ON FRONT OF CHEST
      const cuffX = MathUtils.lerp(elbow.x, wrist.x, 0.86);
      const cuffY = MathUtils.lerp(elbow.y, wrist.y, 0.86);
      ctx.save();
      ctx.translate(cuffX, cuffY);
      ctx.rotate(-lowerAng);
      this._drawGoldBand(ctx, 0, 0, 26, 11.5, true);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    // Complete Unified Seamless Arm (Front/Right Arm OR Full Back/Left Arm)
    _drawSeamlessArm(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, gadaGripAng = null, namaskarFactor = 0) {
      const deltoidR = isBack ? 22 : 24.5;
      const elbowR = 17;
      const wristR = 11.2;

      // PASS 1: Sleek Outer Contour ONLY (NO inner balloon circle cutting into chest!)
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, deltoidR, isBack);

      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elbowR, 0, Math.PI * 2);
      ctx.stroke();

      this._buildSegmentPath(ctx, elbow, wrist, elbowR, 20.8, 15.6, wristR, 1);
      ctx.stroke();
      ctx.restore();

      // PASS 2: Unified Character-Space Skin Fill (Melts seamlessly across shoulder, elbow & forearm!)
      const skinFill = this._makeBodySkinGradient(ctx, shoulder.x, shoulder.y, 115, pal, isBack);
      ctx.save();
      ctx.fillStyle = skinFill;

      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, deltoidR + 0.5, 0, Math.PI * 2);
      ctx.fill();

      this._buildSegmentPath(ctx, shoulder, elbow, deltoidR - 0.3, 26.2, 21.5, elbowR + 0.4, 1);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elbowR + 0.5, 0, Math.PI * 2);
      ctx.fill();

      this._buildSegmentPath(ctx, elbow, wrist, elbowR + 0.3, 21.0, 15.8, wristR + 0.3, 1);
      ctx.fill();
      ctx.restore();

      // PASS 3: CONTOUR-FOLLOWING CEL SHADING + SOFT DELTO-PECTORAL MERGE
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uLen = Math.hypot(uDx, uDy) || 1;
      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;

      // Clipped Upper Arm Cel Shadow
      ctx.save();
      this._buildSegmentPath(ctx, shoulder, elbow, deltoidR - 0.5, 26.0, 21.5, elbowR, 1);
      ctx.clip();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(Math.atan2(uDy, uDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.28 : 0.19;
      ctx.beginPath();
      ctx.moveTo(-34, -10);
      ctx.lineTo(-10, -10);
      ctx.bezierCurveTo(-16, uLen * 0.35, -14, uLen * 0.72, -8, uLen + 8);
      ctx.lineTo(-34, uLen + 8);
      ctx.closePath();
      ctx.fill();

      // Delicate Deltoid-Bicep Sculpt Line (Soft muscle shading, never a cut!)
      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.30;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-12, 24);
      ctx.quadraticCurveTo(2, 34, 16, 22);
      ctx.stroke();
      ctx.restore();

      // Subtle Natural Delto-Pectoral Groove on Front Right Shoulder (Replaces balloon outline!)
      if (!isBack) {
        ctx.save();
        ctx.strokeStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.32;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shoulder.x + 17, shoulder.y - 12);
        ctx.quadraticCurveTo(shoulder.x + 24, shoulder.y + 4, shoulder.x + 19, shoulder.y + 22);
        ctx.stroke();
        ctx.restore();
      }

      // Clipped Forearm Cel Shadow & Sun Rim
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elbowR, 20.8, 15.6, wristR, 1);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath();
      ctx.moveTo(-26, -6);
      ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-12, fLen * 0.35, -10, fLen * 0.75, -6, fLen + 6);
      ctx.lineTo(-26, fLen + 6);
      ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.55;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(15, 10);
        ctx.quadraticCurveTo(18, fLen * 0.42, 10, fLen - 12);
        ctx.stroke();
      }
      ctx.restore();

      // Natural Inner Elbow Crease
      this._drawElbowCrease(ctx, shoulder, elbow, wrist, pal);

      // PASS 4: TEMPLE-GOLD KEYUR & KANKANA
      const keyurX = MathUtils.lerp(shoulder.x, elbow.x, 0.43);
      const keyurY = MathUtils.lerp(shoulder.y, elbow.y, 0.43);
      ctx.save();
      ctx.translate(keyurX, keyurY);
      ctx.rotate(-upperAng);
      this._drawKeyurArmlet(ctx, 0, 0, 48);
      ctx.restore();

      const cuffX = MathUtils.lerp(elbow.x, wrist.x, 0.86);
      const cuffY = MathUtils.lerp(elbow.y, wrist.y, 0.86);
      ctx.save();
      ctx.translate(cuffX, cuffY);
      ctx.rotate(-lowerAng);
      this._drawGoldBand(ctx, 0, 0, 26, 11.5, true);
      ctx.restore();

      // PASS 5: SCULPTED HAND
      if (handPose && handPose !== 'none') {
        const handRotAng = (handPose === 'grip_gada_back' && gadaGripAng !== null) ? gadaGripAng : lowerAng;
        this._drawHand(ctx, wrist, handRotAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    _drawElbowCrease(ctx, shoulder, elbow, wrist, pal) {
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uLen = Math.hypot(uDx, uDy) || 1;
      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      const u1x = uDx / uLen, u1y = uDy / uLen;
      const u2x = fDx / fLen, u2y = fDy / fLen;
      if (u1x * u2x + u1y * u2y < 0.85) {
        const cross = u1x * u2y - u1y * u2x;
        const innerSign = cross >= 0 ? -1 : 1;
        const uNx = -u1y * innerSign, uNy = u1x * innerSign;
        ctx.save();
        ctx.strokeStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(elbow.x + uNx * 12, elbow.y + uNy * 12);
        ctx.quadraticCurveTo(elbow.x + uNx * 3, elbow.y + uNy * 3, elbow.x - u1x * 7 + uNx * 4, elbow.y - u1y * 7 + uNy * 4);
        ctx.stroke();
        ctx.restore();
      }
    }

    // ------------------------------------------------------------------------
    // 7. SEAMLESS STANDING LEGS + SCULPTED WARRIOR FEET
    // ------------------------------------------------------------------------
    _drawStandingLegsOnly(ctx, hip, p, pal) {
      const thighLen = 118;
      const shinLen = 116;

      const rHip = { x: hip.x - 31, y: hip.y + 8 };
      const lHip = { x: hip.x + 29, y: hip.y + 8 };

      const rKnee = { x: rHip.x + Math.sin(p.rThigh) * thighLen, y: rHip.y + Math.cos(p.rThigh) * thighLen };
      const rAnkle = { x: rKnee.x + Math.sin(p.rShin) * shinLen, y: rKnee.y + Math.cos(p.rShin) * shinLen };

      const lKnee = { x: lHip.x + Math.sin(p.lThigh) * thighLen, y: lHip.y + Math.cos(p.lThigh) * thighLen };
      const lAnkle = { x: lKnee.x + Math.sin(p.lShin) * shinLen, y: lKnee.y + Math.cos(p.lShin) * shinLen };

      this._drawSeamlessLeg(ctx, lHip, lKnee, lAnkle, p.lThigh, p.lShin, p.lFoot, p.footPoint, pal, true);
      this._drawSeamlessLeg(ctx, rHip, rKnee, rAnkle, p.rThigh, p.rShin, p.rFoot, p.footPoint, pal, false);
    }

    _drawSeamlessLeg(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, footPoint, pal, isBack) {
      const kneeR = 19;
      const ankleR = 11.5;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.2;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, hipPt, kneePt, 33, 34, 24, kneeR, 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 24.5, 16.5, ankleR, -1);
      ctx.stroke();
      ctx.restore();

      const skinFill = this._makeBodySkinGradient(ctx, hipPt.x, kneePt.y, 95, pal, isBack);
      ctx.save();
      ctx.fillStyle = skinFill;
      this._buildSegmentPath(ctx, hipPt, kneePt, 33.2, 34.2, 24.2, kneeR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR + 0.4, 24.7, 16.6, ankleR + 0.3, -1);
      ctx.fill();
      ctx.restore();

      // Clipped Contour-Following Calf Cel Shading
      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y;
      const sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 24.5, 16.5, ankleR, -1);
      ctx.clip();
      ctx.translate(kneePt.x, kneePt.y);
      ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.28 : 0.20;
      ctx.beginPath();
      ctx.moveTo(-36, -8); ctx.lineTo(-9, -8);
      ctx.bezierCurveTo(-14, sLen * 0.26, -12, sLen * 0.58, -5, sLen + 8);
      ctx.lineTo(-36, sLen + 8); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.65;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(16, 10);
        ctx.quadraticCurveTo(18, sLen * 0.48, 10, sLen - 10);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(kneePt.x + 5, kneePt.y + 1, 9.0, -0.45, 1.25);
      ctx.stroke();
      ctx.restore();

      const ankX = MathUtils.lerp(kneePt.x, anklePt.x, 0.89);
      const ankY = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save();
      ctx.translate(ankX, ankY);
      ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, 28, 11.5, true);
      ctx.restore();

      this._drawSculptedFoot(ctx, anklePt, shinAng, footAng, footPoint, pal, isBack);
    }

    _drawSculptedFoot(ctx, anklePt, shinAng, footAng, footPoint, pal, isBack) {
      ctx.save();
      ctx.translate(anklePt.x, anklePt.y);
      const baseRot = MathUtils.lerp(-footAng * 0.3, -shinAng + 0.85, footPoint);
      ctx.rotate(baseRot);

      const footFill = this._makeBodySkinGradient(ctx, 12, 10, 44, pal, isBack);
      ctx.fillStyle = footFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';

      if (footPoint > 0.55) {
        ctx.beginPath();
        ctx.moveTo(-11, -3);
        ctx.quadraticCurveTo(-15, 11, -9, 20);
        ctx.quadraticCurveTo(6, 26, 38, 30);
        ctx.quadraticCurveTo(42, 23, 30, 14);
        ctx.quadraticCurveTo(18, 4, 11, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-11, -3);
        ctx.bezierCurveTo(-15, 7, -17, 16, -10, 23);
        ctx.quadraticCurveTo(4, 21.5, 18, 23.5);
        ctx.quadraticCurveTo(32, 24.5, 42, 21.5);
        ctx.quadraticCurveTo(46, 17.5, 38, 13.5);
        ctx.bezierCurveTo(26, 9, 17, 4, 11, -3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Refined Soft Toe Contours
        ctx.strokeStyle = pal.outline;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.25;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(33, 15.0); ctx.quadraticCurveTo(36.5, 17.5, 35.8, 21.8);
        ctx.moveTo(28, 16.4); ctx.quadraticCurveTo(30.8, 18.6, 30.0, 22.3);
        ctx.moveTo(23, 17.8); ctx.quadraticCurveTo(25.0, 19.6, 24.5, 22.4);
        ctx.stroke();

        ctx.strokeStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.38;
        ctx.beginPath();
        ctx.arc(-2, 7, 4.2, 0.3, 2.2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. UNIFIED SEAMLESS NECK + MASSIVE TRAPEZIUS + MAHABALI TORSO
    // ------------------------------------------------------------------------
    _drawUnifiedTorsoAndNeck(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save();
      ctx.translate(hip.x, hip.y);
      ctx.rotate(tilt);

      const topY = -(torsoLen + chestLift);
      const headY = topY - 26;
      const waistW = 46;
      const chestW = 74;
      const neckW = 24;

      const skinGrad = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      skinGrad.addColorStop(0, pal.skinCelShadow);
      skinGrad.addColorStop(0.30, pal.skinBase);
      skinGrad.addColorStop(0.84, pal.skinWarm);
      skinGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.2;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 16);
      ctx.bezierCurveTo(-waistW - 8, -36, -chestW - 10, -88, -chestW, topY + 18);
      ctx.bezierCurveTo(-58, topY - 5, -34, topY - 10, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(34, topY - 10, 56, topY - 2, chestW - 4, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -86, waistW + 6, -34, waistW - 2, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.44;
      ctx.beginPath();
      ctx.ellipse(2, headY + 6, 30, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.52;
      ctx.beginPath();
      ctx.moveTo(-chestW - 12, topY - 10);
      ctx.lineTo(-26, topY - 10);
      ctx.bezierCurveTo(-48, topY + 34, -52, -78, -28, 18);
      ctx.lineTo(-chestW - 12, 18);
      ctx.closePath();
      ctx.fill();

      const pecY = topY + 64;
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(-58, pecY - 12);
      ctx.bezierCurveTo(-44, pecY + 14, -14, pecY + 14, -3, pecY + 2);
      ctx.bezierCurveTo(-18, pecY + 6, -42, pecY + 2, -58, pecY - 12);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(60, pecY - 12);
      ctx.bezierCurveTo(46, pecY + 14, 16, pecY + 14, 5, pecY + 2);
      ctx.bezierCurveTo(20, pecY + 6, 44, pecY + 2, 60, pecY - 12);
      ctx.fill();

      ctx.fillStyle = pal.skinWarm;
      ctx.globalAlpha = 0.40;
      ctx.beginPath();
      ctx.ellipse(30, pecY - 18, 22, 11, -0.18, 0, Math.PI * 2);
      ctx.ellipse(-24, pecY - 20, 17, 9, 0.16, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, pecY - 6); ctx.quadraticCurveTo(-24, pecY + 12, -3, pecY + 1);
      ctx.moveTo(52, pecY - 6);  ctx.quadraticCurveTo(26, pecY + 12, 5, pecY + 1);
      ctx.moveTo(1, topY + 28);  ctx.lineTo(1, -12);
      ctx.moveTo(-26, -78); ctx.quadraticCurveTo(-28, -46, -21, -14);
      ctx.moveTo(28, -78);  ctx.quadraticCurveTo(30, -46, 23, -14);
      ctx.moveTo(-22, -62); ctx.quadraticCurveTo(-11, -59, -3, -62);
      ctx.moveTo(24, -62);  ctx.quadraticCurveTo(13, -59, 5, -62);
      ctx.moveTo(-21, -38); ctx.quadraticCurveTo(-11, -35, -3, -38);
      ctx.moveTo(23, -38);  ctx.quadraticCurveTo(13, -35, 5, -38);
      ctx.stroke();

      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-16, headY + 12); ctx.quadraticCurveTo(-8, topY + 6, -3, topY + 16);
      ctx.moveTo(18, headY + 12);  ctx.quadraticCurveTo(10, topY + 6, 4, topY + 16);
      ctx.moveTo(-6, topY + 16);   ctx.quadraticCurveTo(-28, topY + 11, -54, topY + 20);
      ctx.moveTo(7, topY + 16);    ctx.quadraticCurveTo(28, topY + 11, 52, topY + 20);
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.78;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(23, headY + 4);
      ctx.bezierCurveTo(36, topY - 6, 56, topY + 2, chestW - 5, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -84, waistW + 4, -34, waistW - 3, 6);
      ctx.stroke();
      ctx.restore();

      // Contoured Sacred Janeu
      ctx.save();
      ctx.strokeStyle = '#FFF8E6';
      ctx.lineWidth = 2.3;
      ctx.shadowColor = 'rgba(40, 15, 4, 0.30)';
      ctx.shadowBlur = 3;
      for (let s = 0; s < 3; s++) {
        const off = s * 2.1;
        ctx.beginPath();
        ctx.moveTo(-31 + off, topY - 1);
        ctx.bezierCurveTo(-18 + off, topY + 44, 18 + off, -78, waistW - 6, 2 + off);
        ctx.stroke();
      }
      ctx.restore();

      this._drawNecklace(ctx, 2, topY + 14, t);
      ctx.restore();
    }

    _drawNecklace(ctx, cx, cy, t) {
      ctx.save();
      const beads = 15;
      for (let i = 0; i < beads; i++) {
        const f = i / (beads - 1);
        const a = MathUtils.lerp(Math.PI * 0.12, Math.PI * 0.88, f);
        const bx = cx + Math.cos(a) * 44;
        const by = cy + Math.sin(a) * 48;

        const rg = ctx.createRadialGradient(bx - 1.5, by - 1.5, 0.5, bx, by, 5.2);
        rg.addColorStop(0, '#BC6A3A');
        rg.addColorStop(0.55, '#6E3214');
        rg.addColorStop(1, '#381506');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(bx, by, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7C948';
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }

      const goldG = ctx.createLinearGradient(cx - 36, cy, cx + 36, cy + 32);
      goldG.addColorStop(0, '#854E08');
      goldG.addColorStop(0.28, '#F8C94E');
      goldG.addColorStop(0.54, '#FFF8D0');
      goldG.addColorStop(0.82, '#C98216');
      goldG.addColorStop(1, '#6E3E05');

      ctx.strokeStyle = goldG;
      ctx.lineWidth = 8.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy - 2, 34, Math.PI * 0.14, Math.PI * 0.86);
      ctx.stroke();
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      const px = cx, py = cy + 33;
      ctx.fillStyle = goldG;
      ctx.beginPath();
      ctx.moveTo(px, py - 8);
      ctx.lineTo(px + 10, py + 3);
      ctx.lineTo(px, py + 15);
      ctx.lineTo(px - 10, py + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const gemG = ctx.createRadialGradient(px - 2, py + 1, 1, px, py + 3, 6.5);
      gemG.addColorStop(0, '#FF9E9E');
      gemG.addColorStop(0.45, '#CF1717');
      gemG.addColorStop(1, '#5E0404');
      ctx.fillStyle = gemG;
      ctx.beginPath();
      ctx.arc(px, py + 3, 4.8, 0, Math.PI * 2);
      ctx.fill();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.2)), 14);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 235, ${glint * 0.9})`;
        ctx.beginPath();
        ctx.arc(px - 2, py + 1, 2.5 * glint + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. SEALED HIP-HUGGING LAYERED WARRIOR DHOTI & MEKHALA BELT
    // ------------------------------------------------------------------------
    _drawStandingDhotiAndMekhala(ctx, hip, p, pal, t) {
      ctx.save();
      const wind = this.windStrength;
      const drag = p.clothDrag;
      const wave = Math.sin(t * (3.8 + drag * 4.5)) * (9 + drag * 12) * Math.max(0.35, wind);

      const thighLen = 118;
      const rKneeX = (hip.x - 31) + Math.sin(p.rThigh) * thighLen;
      const rKneeY = (hip.y + 8) + Math.cos(p.rThigh) * thighLen;
      const lKneeX = (hip.x + 29) + Math.sin(p.lThigh) * thighLen;
      const lKneeY = (hip.y + 8) + Math.cos(p.lThigh) * thighLen;

      const dg = ctx.createLinearGradient(hip.x - 72, hip.y, hip.x + 72, hip.y + 110);
      dg.addColorStop(0, pal.dhotiDeep);
      dg.addColorStop(0.32, pal.dhotiShadow);
      dg.addColorStop(0.72, pal.dhotiBase);
      dg.addColorStop(1, pal.dhotiLight);

      // 1. Far/Left Thigh Wrap (Sealed cleanly around outer hip!)
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 6, hip.y - 5);
      ctx.lineTo(hip.x + 56, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 74, hip.y + 34, lKneeX + 34, lKneeY - 18, lKneeX + 24, lKneeY + 10);
      ctx.quadraticCurveTo(lKneeX - 4, lKneeY + 18, hip.x + 2, hip.y + 62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = '#FFD55E';
      ctx.lineWidth = 1.7;
      ctx.stroke();

      // 2. Near/Right Thigh Wrap (5px wider hip seal so ZERO thigh sliver peeks near belt!)
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 58, hip.y - 5);
      ctx.lineTo(hip.x + 14, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 14, hip.y + 52, rKneeX + 20, rKneeY + 12);
      ctx.quadraticCurveTo(rKneeX - 12, rKneeY + 22, rKneeX - 30, rKneeY + 4);
      ctx.bezierCurveTo(hip.x - 76, hip.y + 38, hip.x - 68, hip.y + 12, hip.x - 58, hip.y - 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 4.0;
      ctx.stroke();
      ctx.strokeStyle = '#FFD55E';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // 3. Hip-Hugging Draped Waist Collar
      const waistWrapG = ctx.createLinearGradient(hip.x - 58, hip.y, hip.x + 56, hip.y + 38);
      waistWrapG.addColorStop(0, pal.dhotiShadow);
      waistWrapG.addColorStop(0.5, pal.dhotiBase);
      waistWrapG.addColorStop(1, pal.dhotiLight);
      ctx.fillStyle = waistWrapG;
      ctx.beginPath();
      ctx.moveTo(hip.x - 58, hip.y - 3);
      ctx.lineTo(hip.x + 56, hip.y - 3);
      ctx.quadraticCurveTo(hip.x + 53, hip.y + 30, hip.x, hip.y + 42);
      ctx.quadraticCurveTo(hip.x - 55, hip.y + 30, hip.x - 58, hip.y - 3);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(hip.x - 50, hip.y + 8);  ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 50, hip.y + 8);
      ctx.moveTo(hip.x - 46, hip.y + 18); ctx.quadraticCurveTo(hip.x, hip.y + 36, hip.x + 46, hip.y + 18);
      ctx.moveTo(hip.x - 38, hip.y + 28); ctx.quadraticCurveTo(hip.x - 12, hip.y + 54, rKneeX - 10, rKneeY + 2);
      ctx.moveTo(hip.x + 36, hip.y + 26); ctx.quadraticCurveTo(hip.x + 20, hip.y + 48, lKneeX + 8, lKneeY + 4);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // 4. Dynamic Flowing Central Pleated Kachha
      const kachhaAng = drag * -1.18 + this.windDirection * 0.08 * wind;
      const kLen = 148 + drag * 16;
      const tipX = hip.x + Math.sin(kachhaAng) * kLen + wave * 0.85;
      const tipY = hip.y + Math.cos(kachhaAng) * kLen + Math.abs(wave) * 0.15;
      const midX = hip.x + Math.sin(kachhaAng * 0.7) * (kLen * 0.52) + wave * 0.35;
      const midY = hip.y + Math.cos(kachhaAng * 0.7) * (kLen * 0.52);

      const kNx = Math.cos(kachhaAng);
      const kNy = -Math.sin(kachhaAng);

      const kg = ctx.createLinearGradient(hip.x, hip.y, tipX, tipY);
      kg.addColorStop(0, pal.dhotiLight);
      kg.addColorStop(0.55, pal.dhotiBase);
      kg.addColorStop(1, pal.dhotiShadow);

      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 16, hip.y + 2);
      ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(midX + kNx * 22, midY + kNy * 22, tipX + kNx * 20, tipY + kNy * 20);
      ctx.quadraticCurveTo(tipX + Math.sin(kachhaAng) * 14, tipY + Math.cos(kachhaAng) * 14, tipX - kNx * 19, tipY - kNy * 19);
      ctx.quadraticCurveTo(midX - kNx * 20, midY - kNy * 20, hip.x - 16, hip.y + 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = '#FFE070';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.44;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hip.x - 5, hip.y + 8);
      ctx.quadraticCurveTo(midX - kNx * 6, midY - kNy * 6, tipX - kNx * 6, tipY - kNy * 6);
      ctx.moveTo(hip.x + 6, hip.y + 8);
      ctx.quadraticCurveTo(midX + kNx * 7, midY + kNy * 7, tipX + kNx * 7, tipY + kNy * 7);
      ctx.stroke();
      ctx.globalAlpha = 1;

      this._drawMekhalaBelt(ctx, hip.x, hip.y - 4, 114, t);
      ctx.restore();
    }

    _drawSeatedLowerBodyAndDhoti(ctx, hip, pal, t) {
      ctx.save();
      const windFlutter = Math.sin(t * 3.1) * 4 * this.windStrength;

      const dg = ctx.createLinearGradient(hip.x - 120, hip.y, hip.x + 120, hip.y + 70);
      dg.addColorStop(0, pal.dhotiDeep);
      dg.addColorStop(0.35, pal.dhotiShadow);
      dg.addColorStop(0.72, pal.dhotiBase);
      dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x + 8, hip.y - 6);
      ctx.bezierCurveTo(hip.x + 84, hip.y - 2, hip.x + 132, hip.y + 22, hip.x + 118, hip.y + 54);
      ctx.bezierCurveTo(hip.x + 92, hip.y + 74, hip.x + 18, hip.y + 72, hip.x - 14, hip.y + 58);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = '#FFD55E';
      ctx.lineWidth = 1.7;
      ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 52, hip.y - 8);
      ctx.bezierCurveTo(hip.x - 114, hip.y + 2, hip.x - 136, hip.y + 30, hip.x - 118, hip.y + 60);
      ctx.bezierCurveTo(hip.x - 92, hip.y + 78, hip.x - 8, hip.y + 78, hip.x + 48, hip.y + 68);
      ctx.quadraticCurveTo(hip.x + 52, hip.y + 42, hip.x + 18, hip.y + 16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 4.0;
      ctx.stroke();
      ctx.strokeStyle = '#FFD55E';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(hip.x - 42, hip.y + 8);  ctx.quadraticCurveTo(hip.x - 95, hip.y + 26, hip.x - 88, hip.y + 54);
      ctx.moveTo(hip.x + 42, hip.y + 8);  ctx.quadraticCurveTo(hip.x + 95, hip.y + 24, hip.x + 88, hip.y + 50);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const skinFill = this._makeBodySkinGradient(ctx, hip.x, hip.y + 52, 90, pal, false);
      ctx.fillStyle = skinFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(hip.x - 94, hip.y + 50);
      ctx.quadraticCurveTo(hip.x - 28, hip.y + 36, hip.x + 38, hip.y + 44);
      ctx.quadraticCurveTo(hip.x + 66, hip.y + 48, hip.x + 68, hip.y + 62);
      ctx.quadraticCurveTo(hip.x + 44, hip.y + 74, hip.x - 18, hip.y + 74);
      ctx.quadraticCurveTo(hip.x - 80, hip.y + 74, hip.x - 94, hip.y + 50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.translate(hip.x + 32, hip.y + 55);
      ctx.rotate(1.42);
      this._drawGoldBand(ctx, 0, 0, 26, 10, true);
      ctx.restore();

      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath();
      ctx.moveTo(hip.x - 18, hip.y + 2);
      ctx.lineTo(hip.x + 20, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 26 + windFlutter, hip.y + 46, hip.x + 14 + windFlutter, hip.y + 74);
      ctx.lineTo(hip.x - 20 + windFlutter * 0.7, hip.y + 72);
      ctx.quadraticCurveTo(hip.x - 24, hip.y + 40, hip.x - 18, hip.y + 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.6;
      ctx.stroke();
      ctx.strokeStyle = '#FFE070';
      ctx.lineWidth = 1.7;
      ctx.stroke();

      this._drawMekhalaBelt(ctx, hip.x, hip.y - 4, 110, t);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. 16-POINT BILLOWING S-WAVE SILK ANGAVASTRAM + ROYAL PEARL JHALAR FRINGE
    // ------------------------------------------------------------------------
    _drawBillowingAngavastram(ctx, rShoulder, hip, pal, t, clothDrag) {
      ctx.save();
      const wind = Math.max(0.35, this.windStrength) * (1 + clothDrag * 1.45);
      const dir = this.windDirection;
      const sx = rShoulder.x - 8;
      const sy = rShoulder.y - 2;

      const steps = 16;
      const spine = [];
      const topPts = [];
      const botPts = [];

      const totalReachX = dir * (168 + wind * 78 + clothDrag * 95);
      const totalDropY = MathUtils.lerp(245, 78, clothDrag);

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.65) * 34 * (1 - clothDrag * 0.45) * dir;
        const rippleY = Math.sin(u * 5.4 - t * (3.2 + clothDrag * 4.5)) * (14 + wind * 15) * Math.pow(u, 0.85);
        const rippleX = Math.cos(u * 4.2 - t * 2.8) * (8 + wind * 8) * u;

        const px = sx + totalReachX * Math.pow(u, 0.92) + sCurveX + rippleX;
        const py = sy + totalDropY * Math.pow(u, 0.85) + Math.sin(u * Math.PI) * 32 * (1 - clothDrag * 0.6) + rippleY;

        const twist = 0.72 + 0.36 * Math.cos(u * Math.PI * 2.1 - t * 1.8);
        const halfW = MathUtils.lerp(18, 28, u) * twist;
        spine.push({ x: px, y: py, hw: halfW, u });
      }

      for (let i = 0; i <= steps; i++) {
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(steps, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y;
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
        botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
      }

      const g = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
      g.addColorStop(0, pal.dhotiShadow);
      g.addColorStop(0.28, pal.dhotiBase);
      g.addColorStop(0.55, pal.dhotiLight);
      g.addColorStop(0.80, pal.silkUnderside);
      g.addColorStop(1, pal.dhotiBase);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) {
        const xc = (topPts[i - 1].x + topPts[i].x) * 0.5;
        const yc = (topPts[i - 1].y + topPts[i].y) * 0.5;
        ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, xc, yc);
      }
      ctx.lineTo(topPts[steps].x, topPts[steps].y);
      ctx.quadraticCurveTo(spine[steps].x + dir * 10, spine[steps].y + 8, botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) {
        const xc = (botPts[i + 1].x + botPts[i].x) * 0.5;
        const yc = (botPts[i + 1].y + botPts[i].y) * 0.5;
        ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, xc, yc);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = '#FFDC6B';
      ctx.lineWidth = 1.7;
      ctx.stroke();

      // Inner Billowing Silk Fold Shadow
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < steps; i++) {
        ctx.lineTo(spine[i].x, spine[i].y + Math.sin(i * 0.9) * 4);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Royal Woven Zari Band near End Hem + Hanging Golden Pearl Jhalar Droplets!
      ctx.strokeStyle = '#FFD966';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y);
      ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y);
      ctx.stroke();

      // Delicate Hanging Golden Bead Scallops (Classy Temple Silk Finish!)
      const beads = 6;
      for (let k = 0; k < beads; k++) {
        const f = (k + 0.5) / beads;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f);
        const by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        const swayB = Math.sin(t * 5.2 + k * 0.9) * 2.5;
        const px = bx + dir * 6 + swayB * 0.4;
        const py = by + 5 + swayB * 0.4;

        ctx.strokeStyle = '#E5A82E';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = '#FFF0A8';
        ctx.strokeStyle = '#7A4608';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawAngavastramShoulder(ctx, rShoulder, chest, pal) {
      ctx.save();
      const g = ctx.createLinearGradient(rShoulder.x - 16, rShoulder.y - 14, rShoulder.x + 28, chest.y + 38);
      g.addColorStop(0, pal.dhotiLight);
      g.addColorStop(0.55, pal.dhotiBase);
      g.addColorStop(1, pal.dhotiShadow);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rShoulder.x - 18, rShoulder.y - 5);
      ctx.quadraticCurveTo(rShoulder.x + 4, rShoulder.y - 20, rShoulder.x + 24, rShoulder.y - 5);
      ctx.quadraticCurveTo(rShoulder.x + 10, chest.y + 18, rShoulder.x - 14, chest.y + 30);
      ctx.quadraticCurveTo(rShoulder.x - 25, rShoulder.y + 12, rShoulder.x - 18, rShoulder.y - 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.0;
      ctx.stroke();
      ctx.strokeStyle = '#FFDC6B';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. MASCULINE WARRIOR HAIR (BACK LAYER)
    // ------------------------------------------------------------------------
    _drawMasculineHairBack(ctx, headPivot, headAng, pal, t) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng * 0.55);

      const wind = this.windStrength * (this.action === 'wind_dash' ? 2.1 : 1.0);
      const dir = this.windDirection;

      const clumps = [
        { ox: -24, oy: -44, dx: -28, dy: 45, w: 22, ph: 0.2, col: pal.hairDark },
        { ox: -18, oy: -32, dx: -38, dy: 58, w: 24, ph: 1.0, col: pal.hairMid },
        { ox: -8,  oy: -28, dx: -22, dy: 62, w: 26, ph: 1.8, col: pal.hairDark },
        { ox: 14,  oy: -36, dx: 18,  dy: 46, w: 18, ph: 2.5, col: pal.hairDark }
      ];

      for (const C of clumps) {
        const sway = Math.sin(t * 3.8 + C.ph) * (5 + wind * 7);
        const push = dir * (8 + wind * 18);

        ctx.fillStyle = C.col;
        ctx.beginPath();
        ctx.moveTo(C.ox - C.w * 0.45, C.oy);
        ctx.quadraticCurveTo(
          C.ox + C.dx * 0.65 + push * 0.5 + sway * 0.4,
          C.oy + C.dy * 0.55,
          C.ox + C.dx + push + sway,
          C.oy + C.dy
        );
        ctx.quadraticCurveTo(
          C.ox + C.dx * 0.25 + C.w * 0.5 + push * 0.35,
          C.oy + C.dy * 0.55,
          C.ox + C.w * 0.45,
          C.oy
        );
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.hairRim;
        ctx.globalAlpha = pal.rimAlpha * 0.38;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(C.ox - C.w * 0.4, C.oy + 8);
        ctx.quadraticCurveTo(
          C.ox + C.dx * 0.65 + push * 0.5 + sway * 0.4,
          C.oy + C.dy * 0.55,
          C.ox + C.dx + push + sway,
          C.oy + C.dy
        );
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 12. AUTHENTIC REVERENT MAHABALI HANUMAN HEAD (SEALED TEMPLE HAIRLINE!)
    // ------------------------------------------------------------------------
    _drawAuthenticHanumanHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng);

      this._drawEarAndKundal(ctx, -33, -34, -1, headAng, pal, t);
      this._drawEarAndKundal(ctx, 33, -34, 1, headAng, pal, t);

      const faceGrad = ctx.createLinearGradient(-34, -56, 36, -12);
      faceGrad.addColorStop(0, pal.skinCelShadow);
      faceGrad.addColorStop(0.30, pal.skinBase);
      faceGrad.addColorStop(0.86, pal.skinWarm);
      faceGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = faceGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;

      ctx.beginPath();
      ctx.moveTo(0, -76);
      ctx.bezierCurveTo(28, -76, 35, -56, 34, -36);
      ctx.bezierCurveTo(36, -22, 31, -4, 18, 6);
      ctx.quadraticCurveTo(2, 12, -16, 6);
      ctx.bezierCurveTo(-30, -4, -35, -22, -33, -36);
      ctx.bezierCurveTo(-34, -56, -27, -76, 0, -76);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      // Shadow-side face plane
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(-38, -78);
      ctx.lineTo(-16, -78);
      ctx.bezierCurveTo(-24, -46, -22, -16, -8, 12);
      ctx.lineTo(-38, 12);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      // Softly Blended Authentic Reverent Hanuman Lower-Face Plane
      const muzGrad = ctx.createRadialGradient(4, -16, 5, 2, -14, 33);
      muzGrad.addColorStop(0, pal.muzzleBase);
      muzGrad.addColorStop(0.55, pal.muzzleBase);
      muzGrad.addColorStop(0.82, 'rgba(222, 152, 95, 0.45)');
      muzGrad.addColorStop(1, 'rgba(210, 130, 72, 0)');
      ctx.fillStyle = muzGrad;
      ctx.beginPath();
      ctx.moveTo(-24, -22);
      ctx.bezierCurveTo(-29, -5, -21, 9, 2, 11);
      ctx.bezierCurveTo(25, 9, 31, -5, 25, -22);
      ctx.quadraticCurveTo(2, -33, -24, -22);
      ctx.closePath();
      ctx.fill();

      // Subtle Sculpted Nasolabial Fold
      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.24;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-18, -22); ctx.quadraticCurveTo(-22, -10, -14, -2);
      ctx.moveTo(22, -22);  ctx.quadraticCurveTo(25, -10, 17, -2);
      ctx.stroke();

      // Crisp Sun Rim Light along Right Cheek & Jaw
      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.78;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(31, -46);
      ctx.bezierCurveTo(35, -34, 34, -14, 17, 6);
      ctx.stroke();
      ctx.restore();

      this._drawHanumanJawSideburns(ctx, pal);
      this._drawAuthenticNose(ctx, pal);
      this._drawMasculineLips(ctx, pal, devotionalEyes);
      this._drawHeroicEyesAndBrows(ctx, pal, t, devotionalEyes);
      this._drawTilak(ctx, pal, t);
      this._drawMasculineHairCrown(ctx, pal, t);

      ctx.restore();
    }

    _drawEarAndKundal(ctx, ex, ey, side, headAng, pal, t) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.bezierCurveTo(side * 12, -17, side * 14, -4, side * 9, 9);
      ctx.quadraticCurveTo(side * 4, 16, -side * 1, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(side * 4, 0, 4.4, side > 0 ? -1.2 : 1.8, side > 0 ? 1.2 : 4.4);
      ctx.stroke();

      const swing = -headAng * 0.6 + Math.sin(t * 3.2 + side) * 0.06 * this.windStrength;
      ctx.save();
      ctx.translate(side * 4, 13);
      ctx.rotate(swing);
      const kg = ctx.createLinearGradient(-9, 0, 9, 17);
      kg.addColorStop(0, '#FFF8D0');
      kg.addColorStop(0.35, '#F8C94E');
      kg.addColorStop(0.75, '#B87314');
      kg.addColorStop(1, '#6E3E05');
      ctx.strokeStyle = kg;
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.arc(0, 8, 8.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = '#FFEFA8';
      ctx.beginPath();
      ctx.arc(0, 17, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    _drawHanumanJawSideburns(ctx, pal) {
      ctx.save();
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-36, -58);
      ctx.lineTo(-34, -24);
      ctx.lineTo(-27, -14);
      ctx.lineTo(-29, -28);
      ctx.lineTo(-27, -56);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(37, -58);
      ctx.lineTo(35, -24);
      ctx.lineTo(28, -14);
      ctx.lineTo(30, -28);
      ctx.lineTo(28, -56);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(-31, -18); ctx.lineTo(-35, -13); ctx.lineTo(-28, -9);
      ctx.moveTo(32, -18);  ctx.lineTo(36, -13);  ctx.lineTo(29, -9);
      ctx.fill();
      ctx.restore();
    }

    _drawAuthenticNose(ctx, pal) {
      ctx.save();
      const nx = 2.5, ny = -25;
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(nx - 2.5, ny - 16);
      ctx.lineTo(nx - 7.5, ny + 1);
      ctx.quadraticCurveTo(nx - 2, ny + 5.5, nx + 2, ny + 2);
      ctx.lineTo(nx + 0.5, ny - 15);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.muzzleBase;
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(nx + 0.5, ny - 15);
      ctx.lineTo(nx + 2.0, ny + 0.5);
      ctx.stroke();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.85;
      ctx.beginPath();
      ctx.moveTo(nx - 8.5, ny + 0.5);
      ctx.quadraticCurveTo(nx - 4.5, ny + 5.2, nx + 1, ny + 3.6);
      ctx.quadraticCurveTo(nx + 6.5, ny + 5.0, nx + 9.2, ny + 0.2);
      ctx.stroke();

      ctx.fillStyle = pal.outline;
      ctx.beginPath();
      ctx.ellipse(nx - 4.6, ny + 2.0, 2.3, 1.15, -0.22, 0, Math.PI * 2);
      ctx.ellipse(nx + 5.8, ny + 1.8, 2.2, 1.10, 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawMasculineLips(ctx, pal, devotionalSmileBoost = 0) {
      ctx.save();
      const mx = 2.5, my = -9.5;
      const vis = this._curViseme;
      const smile = this._curExpr.smile + devotionalSmileBoost * 0.25;

      const halfW = 14.0 * vis.width;
      const openH = 9.8 * vis.open;
      const cornerY = my - smile * 3.2 + (vis.round * 1.1);
      const upperArchY = my - 2.4 - vis.upperLift * 2.0;
      const lowerDropY = my + 3.5 + openH;

      if (openH > 0.8) {
        ctx.fillStyle = '#360D0C';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, lowerDropY - 1.2, mx - halfW * 0.88, cornerY);
        ctx.closePath();
        ctx.fill();

        if (openH > 3.0) {
          ctx.fillStyle = '#8E3832';
          ctx.beginPath();
          ctx.ellipse(mx, lowerDropY - 3.0, halfW * 0.46, Math.min(openH * 0.35, 3.5), 0, Math.PI, Math.PI * 2);
          ctx.fill();
        }
        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FCF5E8';
          ctx.beginPath();
          ctx.moveTo(mx - halfW * 0.68, cornerY - 0.1);
          ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.68, cornerY - 0.1);
          ctx.lineTo(mx + halfW * 0.62, upperArchY + 4.2);
          ctx.quadraticCurveTo(mx, upperArchY + 4.9, mx - halfW * 0.62, upperArchY + 4.2);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath();
      ctx.moveTo(mx - halfW, cornerY);
      ctx.bezierCurveTo(mx - halfW * 0.45, upperArchY - 0.8, mx - 3.2, upperArchY - 1.5, mx, upperArchY - 0.4);
      ctx.bezierCurveTo(mx + 3.2, upperArchY - 1.5, mx + halfW * 0.45, upperArchY - 0.8, mx + halfW, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.5, mx - halfW, cornerY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.lipLower;
      ctx.beginPath();
      ctx.moveTo(mx - halfW * 0.84, cornerY + 0.4);
      ctx.quadraticCurveTo(mx, lowerDropY - 1.8, mx + halfW * 0.84, cornerY + 0.4);
      ctx.bezierCurveTo(mx + halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.84, cornerY + 0.4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.55;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - halfW - 1.0, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.4, mx + halfW + 1.0, cornerY);
      ctx.stroke();

      // Soft warm corner shading for natural speech expression
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(mx - halfW - 1.2, cornerY + 0.4, 2.0, 0, Math.PI * 2);
      ctx.arc(mx + halfW + 1.2, cornerY + 0.4, 2.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.ellipse(mx, lowerDropY + 4.4, halfW * 0.46, 2.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawHeroicEyesAndBrows(ctx, pal, t, devotionalEyes = 0) {
      let blinkFactor = 0;
      if (this.blinkOverride !== null) {
        blinkFactor = MathUtils.clamp(this.blinkOverride, 0, 1);
      } else {
        const cycle = t % 4.4;
        if (cycle > 4.22) blinkFactor = Math.sin(((cycle - 4.22) / 0.18) * Math.PI);
      }

      const softClose = Math.max(blinkFactor, devotionalEyes * 0.55);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - softClose), 0.0, 0.96);
      const glow = Math.max(this._curExpr.eyeGlow, this.auraIntensity * 0.95);

      const eyes = [
        { cx: -12.5, cy: -42.5, side: -1, scaleX: 0.95, browAng: this._curExpr.browL },
        { cx: 16.0,  cy: -42.5, side: 1,  scaleX: 1.02, browAng: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save();
        ctx.translate(E.cx, E.cy);
        ctx.scale(E.scaleX, 1);

        const ew = 10.2;
        const eh = 4.6 * openFinal;

        ctx.fillStyle = pal.skinCelShadow;
        ctx.globalAlpha = 0.40;
        ctx.beginPath();
        ctx.ellipse(0, -1.5, ew + 3.2, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-ew, 0.4);
          ctx.bezierCurveTo(-ew * 0.42, -eh * 1.22, ew * 0.55, -eh * 1.20, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.48, eh * 1.05, -ew * 0.42, eh * 1.02, -ew, 0.4);
          ctx.closePath();

          const scGrad = ctx.createLinearGradient(0, -eh, 0, eh);
          if (glow > 0.72) {
            scGrad.addColorStop(0, '#FFF2A6');
            scGrad.addColorStop(1, '#FFD95E');
          } else {
            scGrad.addColorStop(0, '#DAC8BA');
            scGrad.addColorStop(0.38, '#FCF7F0');
            scGrad.addColorStop(1, '#F0E4D8');
          }
          ctx.fillStyle = scGrad;
          ctx.fill();
          ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * 3.0 + 0.5;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.4 - 0.5;
          const irisR = 4.8;

          const irisGrad = ctx.createRadialGradient(px, py + 0.6, 0.8, px, py, irisR);
          if (glow > 0.25) {
            irisGrad.addColorStop(0, '#FFFDE0');
            irisGrad.addColorStop(0.45, '#FFC630');
            irisGrad.addColorStop(0.85, '#D46200');
            irisGrad.addColorStop(1, '#4A1800');
          } else {
            irisGrad.addColorStop(0, '#964E1C');
            irisGrad.addColorStop(0.55, '#52240A');
            irisGrad.addColorStop(0.88, '#260E03');
            irisGrad.addColorStop(1, '#120602');
          }

          ctx.fillStyle = irisGrad;
          ctx.beginPath();
          ctx.arc(px, py, irisR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = glow > 0.75 ? '#FFF5BD' : '#0D0603';
          ctx.beginPath();
          ctx.arc(px, py, glow > 0.75 ? 1.8 : 2.3, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px + 1.5, py - 1.3, 1.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(px - 1.5, py + 1.2, 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.restore();

          if (glow > 0.3) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, 17);
            fg.addColorStop(0, `rgba(255, 240, 140, ${0.72 * glow})`);
            fg.addColorStop(1, 'rgba(255, 160, 20, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(0, 0, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          ctx.strokeStyle = '#180B07';
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew - 0.5, 0.5);
          ctx.bezierCurveTo(-ew * 0.42, -eh * 1.26, ew * 0.55, -eh * 1.24, ew + 0.8, -0.7);
          ctx.stroke();

          ctx.strokeStyle = pal.skinDeepShadow;
          ctx.lineWidth = 1.1;
          ctx.globalAlpha = 0.58;
          ctx.beginPath();
          ctx.moveTo(-ew * 0.68, 1.0);
          ctx.quadraticCurveTo(0, eh * 1.08, ew * 0.78, 0.2);
          ctx.stroke();
          ctx.globalAlpha = 1;

          ctx.strokeStyle = pal.skinDeepShadow;
          ctx.lineWidth = 1.05;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.moveTo(-ew * 0.74, -eh - 1.4);
          ctx.quadraticCurveTo(0, -eh - 3.4, ew * 0.78, -eh - 1.5);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = '#1D0E0A';
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew, 0.4);
          ctx.quadraticCurveTo(0, 3.4, ew, 0.0);
          ctx.stroke();
        }

        const raise = -this._curExpr.browRaise * 3.2;
        const innerDip = E.browAng * 4.4;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath();
        const ix = -E.side * 9.2;
        const ox = E.side * 12.2;
        ctx.moveTo(ix, -8.8 + raise + innerDip);
        ctx.lineTo(E.side * 1.8, -11.4 + raise - E.browAng * 1.2);
        ctx.lineTo(ox, -7.8 + raise - innerDip * 0.35);
        ctx.lineTo(E.side * 1.8, -7.2 + raise - E.browAng * 0.6);
        ctx.lineTo(ix, -4.4 + raise + innerDip);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    _drawTilak(ctx, pal, t) {
      ctx.save();
      const tx = 1.8, ty = -51.5;
      const pulse = 1 + Math.sin(t * 4.5) * 0.08 * this.auraIntensity;

      if (this.auraIntensity > 0.1) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const tg = ctx.createRadialGradient(tx, ty - 2, 1, tx, ty - 2, 15 * pulse);
        tg.addColorStop(0, `rgba(255, 225, 120, ${0.85 * this.auraIntensity})`);
        tg.addColorStop(1, 'rgba(255, 110, 0, 0)');
        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.arc(tx, ty - 2, 15 * pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = '#FFF6DC';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 3.8, ty - 9.0);
      ctx.quadraticCurveTo(tx - 3.4, ty + 1.5, tx, ty + 3.4);
      ctx.quadraticCurveTo(tx + 3.4, ty + 1.5, tx + 3.8, ty - 9.0);
      ctx.stroke();

      ctx.fillStyle = '#E62212';
      ctx.beginPath();
      ctx.moveTo(tx, ty - 11.2);
      ctx.quadraticCurveTo(tx + 2.5, ty - 3.8, tx, ty + 1.6);
      ctx.quadraticCurveTo(tx - 2.5, ty - 3.8, tx, ty - 11.2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawMasculineHairCrown(ctx, pal, t) {
      ctx.save();
      const wind = this.windStrength * (this.action === 'wind_dash' ? 2.1 : 1.0);
      const dir = this.windDirection;

      // 1. Rugged Masculine Warrior Jata-Joot Top-Knot
      const topSway = Math.sin(t * 4.0) * (6 + wind * 8);
      const topPush = dir * (12 + wind * 20);

      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-10, -96);
      ctx.quadraticCurveTo(-8 + topPush * 0.6, -118 + topSway * 0.3, topPush * 1.45 - 8, -104 + topSway);
      ctx.quadraticCurveTo(topPush * 0.85, -102 + topSway * 0.5, topPush * 1.15 - 12, -88 + topSway * 0.8);
      ctx.quadraticCurveTo(topPush * 0.5, -90, 8, -90);
      ctx.closePath();
      ctx.fill();

      const jataG = ctx.createRadialGradient(4, -92, 4, 0, -86, 28);
      jataG.addColorStop(0, pal.hairHighlight);
      jataG.addColorStop(0.45, pal.hairMid);
      jataG.addColorStop(1, pal.hairDark);

      ctx.fillStyle = jataG;
      ctx.beginPath();
      ctx.moveTo(-23, -74);
      ctx.bezierCurveTo(-29, -95, -14, -112, 2, -110);
      ctx.bezierCurveTo(21, -109, 29, -91, 23, -74);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.hairDark;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.strokeStyle = pal.hairDark;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-12, -82); ctx.quadraticCurveTo(-6, -100, 6, -105);
      ctx.moveTo(4, -80);   ctx.quadraticCurveTo(10, -96, 17, -99);
      ctx.stroke();

      this._drawGoldBand(ctx, 0, -80, 39, 8.5, false);

      // 2. Sealed Full-Temple Masculine Hair Crown (Wider wrap completely seals temple skin sliver!)
      const crownGrad = ctx.createLinearGradient(-39, -86, 39, -44);
      crownGrad.addColorStop(0, pal.hairDark);
      crownGrad.addColorStop(0.55, pal.hairMid);
      crownGrad.addColorStop(1, pal.hairDark);

      ctx.fillStyle = crownGrad;
      ctx.beginPath();
      ctx.moveTo(-37, -38);
      ctx.bezierCurveTo(-43, -64, -29, -87, 0, -88);
      ctx.bezierCurveTo(30, -87, 44, -64, 38, -38);
      ctx.lineTo(32, -46);
      ctx.quadraticCurveTo(28, -61, 16, -64);
      ctx.quadraticCurveTo(2, -67, -14, -64);
      ctx.quadraticCurveTo(-28, -61, -31, -46);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.hairHighlight;
      ctx.lineWidth = 3.8;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.56;
      ctx.beginPath();
      ctx.arc(0, -58, 25, -Math.PI * 0.78, -Math.PI * 0.24);
      ctx.stroke();

      ctx.strokeStyle = pal.hairRim;
      ctx.globalAlpha = pal.rimAlpha * 0.65;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(15, -86);
      ctx.bezierCurveTo(35, -78, 42, -60, 38, -40);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // 3. ORNATE GOLDEN KESHBANDH (Extends cleanly to outer sealed temple edge!)
      if (this.showKeshbandh) {
        const kbG = ctx.createLinearGradient(-37, -62, 38, -58);
        kbG.addColorStop(0, '#6E3E05');
        kbG.addColorStop(0.26, '#F8C94E');
        kbG.addColorStop(0.54, '#FFF8D4');
        kbG.addColorStop(0.80, '#C98216');
        kbG.addColorStop(1, '#5E3203');

        ctx.fillStyle = kbG;
        ctx.beginPath();
        ctx.moveTo(-37, -55);
        ctx.quadraticCurveTo(0, -65, 38, -55);
        ctx.lineTo(38, -62);
        ctx.quadraticCurveTo(0, -72, -37, -62);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#522C03';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        ctx.fillStyle = kbG;
        ctx.beginPath();
        ctx.moveTo(1.8, -75);
        ctx.lineTo(8.5, -64.5);
        ctx.lineTo(1.8, -55);
        ctx.lineTo(-5.0, -64.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#D91818';
        ctx.beginPath();
        ctx.arc(1.8, -64.5, 3.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Short Rugged Masculine Forehead Strands
      const shortLocks = [
        { x: -16, y: -64, len: 13, curve: -4, w: 4.0, ph: 0.4 },
        { x: 14,  y: -64, len: 14, curve: 5,  w: 4.2, ph: 1.5 },
        { x: 25,  y: -59, len: 15, curve: 6,  w: 4.4, ph: 2.3 }
      ];
      ctx.fillStyle = pal.hairDark;
      for (const W of shortLocks) {
        const s = Math.sin(t * 4.2 + W.ph) * (1.8 + wind * 2.5) + dir * wind * 2.2;
        ctx.beginPath();
        ctx.moveTo(W.x - W.w * 0.5, W.y);
        ctx.quadraticCurveTo(W.x + W.curve + s * 0.4, W.y + W.len * 0.55, W.x + W.curve * 0.7 + s, W.y + W.len);
        ctx.quadraticCurveTo(W.x + W.w * 0.5 + W.curve * 0.4 + s * 0.3, W.y + W.len * 0.45, W.x + W.w * 0.5, W.y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 13. SCULPTED HANDS, GADA GRIP OVERLAY & REFINED ANJALI-MUDRA PALMS
    // ------------------------------------------------------------------------
    _drawGadaGripOverlay(ctx, wrist, gadaWorldAng, pal) {
      // Drawn ON TOP of the Suvarna Gada shaft so curled fingers & thumb visibly lock around grip!
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-gadaWorldAng);

      const skinFill = this._makeBodySkinGradient(ctx, 0, 0, 28, pal, false);
      ctx.fillStyle = skinFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';

      // Four Strong Curled Fingers Wrapping Across Front of Crimson-Gold Handle
      for (let i = 0; i < 4; i++) {
        const fy = -11 + i * 6.2;
        ctx.beginPath();
        ctx.roundRect(-11.5, fy, 23, 6.2, 3.0);
        ctx.fill();
        ctx.stroke();
      }

      // Massive Locked Thumb Crossing Over Upper Knuckles!
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.roundRect(-8, -16.5, 19.5, 8.8, 4.2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    _drawUnifiedNamaskarPalms(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.45 + 0.04);

      const backFill = this._makeBodySkinGradient(ctx, 5, -20, 40, pal, true);
      const frontFill = this._makeBodySkinGradient(ctx, -5, -20, 40, pal, false);

      // 1. Far/Left Palm (Graceful vertical-angled devotional palm behind Near Palm)
      ctx.fillStyle = backFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, 9);
      ctx.quadraticCurveTo(12, 7, 16, -6);
      ctx.bezierCurveTo(18, -22, 15, -40, 8, -51);
      ctx.quadraticCurveTo(3, -53, 0, -44);
      ctx.lineTo(-4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 2. Near/Right Palm Pressed Smoothly Against Far Palm
      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.moveTo(-12, 7);
      ctx.bezierCurveTo(-17, -5, -13, -24, -5, -42);
      ctx.quadraticCurveTo(1, -53, 6, -50);
      ctx.bezierCurveTo(10, -35, 10, -15, 6, 5);
      ctx.quadraticCurveTo(-2, 13, -12, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sculpted Thumb Pressed Gently Toward Heart
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.moveTo(-10, 4);
      ctx.quadraticCurveTo(-17, -9, -12, -25);
      ctx.quadraticCurveTo(-7, -28, -4, -16);
      ctx.quadraticCurveTo(-4, -2, -10, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Refined Tapered Finger Dividers
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(-3, -27); ctx.lineTo(1, -46);
      ctx.moveTo(1, -24);  ctx.lineTo(4.5, -44);
      ctx.stroke();

      ctx.restore();
    }

    _drawHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-handAng);

      const skinFill = this._makeBodySkinGradient(ctx, 0, 10, 32, pal, isBack);
      ctx.fillStyle = skinFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';

      if (pose === 'grip_gada_back') {
        // Back palm base behind the Gada shaft (foreground fingers render AFTER Gada!)
        ctx.beginPath();
        ctx.roundRect(-13.5, -13, 27, 26, 8);
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'namaskar_prep') {
        // Smooth Mid-Transition Graceful Upward-Tilting Open Palm (Eliminates sudden snap!)
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.bezierCurveTo(-13, 10, -9, 26, -1, 36);
        ctx.quadraticCurveTo(6, 38, 9, 26);
        ctx.bezierCurveTo(12, 14, 11, 2, 10, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath();
        ctx.moveTo(-11, -2);
        ctx.quadraticCurveTo(-15, 10, -12, 21);
        ctx.quadraticCurveTo(-1, 28, 12, 23);
        ctx.quadraticCurveTo(15, 11, 11, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-5, 12); ctx.lineTo(-4, 24);
        ctx.moveTo(1, 12);  ctx.lineTo(2, 25);
        ctx.moveTo(7, 11);  ctx.lineTo(8, 23);
        ctx.stroke();

        ctx.fillStyle = isBack ? pal.skinBase : pal.skinWarm;
        ctx.beginPath();
        ctx.moveTo(-12, 4);
        ctx.quadraticCurveTo(2, 3, 8, 9);
        ctx.quadraticCurveTo(7, 15, -8, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'resting_knee') {
        ctx.beginPath();
        ctx.moveTo(-11, -2);
        ctx.bezierCurveTo(-15, 13, -10, 27, 2, 29);
        ctx.bezierCurveTo(15, 27, 17, 14, 11, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-3, 15); ctx.quadraticCurveTo(-2, 22, -4, 27);
        ctx.moveTo(3, 14);  ctx.quadraticCurveTo(4, 22, 2, 27);
        ctx.moveTo(8, 12);  ctx.quadraticCurveTo(9, 19, 7, 24);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.lineTo(-13, 11);
        ctx.quadraticCurveTo(-21, 15, -18, 22);
        ctx.quadraticCurveTo(-12, 24, -8, 17);
        ctx.lineTo(-7, 33);
        ctx.quadraticCurveTo(-2, 36, 0, 28);
        ctx.lineTo(3, 34);
        ctx.quadraticCurveTo(8, 35, 9, 26);
        ctx.lineTo(13, 27);
        ctx.quadraticCurveTo(16, 23, 12, 10);
        ctx.lineTo(10, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 14. ORNATE SUVARNA GADA + SHOULDER CONTACT WEIGHT SHADOW
    // ------------------------------------------------------------------------
    _drawGadaShoulderShadow(ctx, wrist, worldAng) {
      // Soft grounded contact shadow cast by Gada shaft directly onto right shoulder muscle!
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-worldAng);
      ctx.fillStyle = 'rgba(42, 14, 4, 0.26)';
      ctx.beginPath();
      ctx.ellipse(5, 56, 8, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawSuvarnaGada(ctx, wrist, worldAng, pal, t, strikeTrail) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-worldAng);

      if (strikeTrail > 0.05) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const ag = ctx.createRadialGradient(0, 152, 10, 0, 152, 128);
        ag.addColorStop(0, `rgba(255, 246, 170, ${0.85 * strikeTrail})`);
        ag.addColorStop(0.55, `rgba(255, 145, 20, ${0.48 * strikeTrail})`);
        ag.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(0, 152, 128, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const shaftG = ctx.createLinearGradient(-7, 0, 7, 0);
      shaftG.addColorStop(0, '#6B3A05');
      shaftG.addColorStop(0.30, '#F7C644');
      shaftG.addColorStop(0.54, '#FFF8D4');
      shaftG.addColorStop(0.84, '#B87412');
      shaftG.addColorStop(1, '#5C3103');

      ctx.fillStyle = shaftG;
      ctx.strokeStyle = '#4A2603';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-6, -54, 12, 188, 4);
      ctx.fill();
      ctx.stroke();

      // Ornate Pommel Lotus Cap (Cleanly visible below gripping fist!)
      ctx.beginPath();
      ctx.arc(0, -58, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crimson Leather Grip Wrap centered dead-on inside Fist (y = 0)
      ctx.fillStyle = '#7D1412';
      ctx.fillRect(-6.5, -26, 13, 52);
      ctx.strokeStyle = '#FFD358';
      ctx.lineWidth = 1.4;
      for (let g = -22; g <= 22; g += 8) {
        ctx.beginPath();
        ctx.moveTo(-6.5, g);
        ctx.lineTo(6.5, g + 4);
        ctx.stroke();
      }

      // Massive Ornate Fluted Golden Mace Head (Gada Shirsh)
      const headY = 152;
      const headG = ctx.createRadialGradient(10, headY - 12, 6, 0, headY, 45);
      headG.addColorStop(0, '#FFFCE0');
      headG.addColorStop(0.28, '#FAD055');
      headG.addColorStop(0.70, '#C47E14');
      headG.addColorStop(1, '#663804');

      ctx.fillStyle = headG;
      ctx.beginPath();
      ctx.ellipse(0, headY, 37, 43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 2.3;
      ctx.stroke();

      ctx.strokeStyle = '#7D4808';
      ctx.lineWidth = 1.9;
      for (const rx of [-21, -11, 0, 11, 21]) {
        ctx.beginPath();
        ctx.moveTo(rx * 0.55, headY - 39);
        ctx.quadraticCurveTo(rx * 1.45, headY, rx * 0.55, headY + 39);
        ctx.stroke();
      }

      this._drawGoldBand(ctx, 0, headY, 74, 11, true);

      ctx.fillStyle = headG;
      ctx.beginPath();
      ctx.moveTo(-11, headY + 41);
      ctx.quadraticCurveTo(0, headY + 69, 0, headY + 69);
      ctx.quadraticCurveTo(0, headY + 69, 11, headY + 41);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.0 + 1.2)), 16);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 230, ${glint * 0.9})`;
        ctx.beginPath();
        ctx.arc(12, headY - 16, 4.5 * glint + 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 15. EXPRESSIVE PREHENSILE TAIL
    // ------------------------------------------------------------------------
    _drawTail(ctx, hip, p, pal, t) {
      ctx.save();
      const segments = 9;
      const segLen = 28;
      const pts = [];
      let cx = hip.x - 16;
      let cy = hip.y + 10;
      let ang = p.tailBaseAngle;

      pts.push({ x: cx, y: cy, w: 11.2 });
      for (let i = 1; i <= segments; i++) {
        const frac = i / segments;
        const wave = Math.sin(t * (2.5 + p.tailEnergy * 2.2) - i * 0.62) * (0.11 + p.tailEnergy * 0.13) * frac;
        ang += p.tailCurl * (frac * 0.36) + wave;
        if (p.seatedFactor > 0.6 && cy > -16) ang = MathUtils.lerp(ang, -1.52, 0.45);
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        if (p.seatedFactor > 0.6) cy = Math.min(cy, -10);
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(10.8, 4.6, frac) });
      }

      const leftPts = [], rightPts = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y;
        const mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        leftPts.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rightPts.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      const tailFill = this._makeBodySkinGradient(ctx, pts[3].x, pts[3].y, 90, pal, true);
      ctx.beginPath();
      ctx.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) {
        const xc = (leftPts[i - 1].x + leftPts[i].x) * 0.5;
        const yc = (leftPts[i - 1].y + leftPts[i].y) * 0.5;
        ctx.quadraticCurveTo(leftPts[i - 1].x, leftPts[i - 1].y, xc, yc);
      }
      const tip = pts[segments];
      ctx.lineTo(tip.x, tip.y);
      for (let i = rightPts.length - 1; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
      ctx.closePath();

      ctx.fillStyle = tailFill;
      ctx.fill();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.5;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(leftPts[1].x, leftPts[1].y);
      for (let i = 2; i < leftPts.length; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const tipPrev = pts[segments - 1];
      const tipAng = Math.atan2(tip.y - tipPrev.y, tip.x - tipPrev.x);
      ctx.save();
      ctx.translate(tip.x, tip.y);
      ctx.rotate(tipAng);
      ctx.fillStyle = pal.skinCelShadow;
      ctx.beginPath();
      ctx.moveTo(-4, -5);
      ctx.quadraticCurveTo(10, -10, 23, -1);
      ctx.quadraticCurveTo(10, 10, -4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.7;
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 16. GROUND SHADOW, DIVINE AURA, SPEED LINES & GOLD ORNAMENT HELPERS
    // ------------------------------------------------------------------------
    _drawGroundShadow(ctx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 12, p.hipX, 0, 140 * p.shadowScale);
      grad.addColorStop(0, `rgba(18, 8, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(18, 8, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 4, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(p.hipX, 2, 140 * p.shadowScale, 24 * p.shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawDivineAuraBack(ctx, hip, chest, t) {
      const a = this.auraIntensity;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 5.0) * 0.06;
      const cy = (hip.y + chest.y) * 0.5 - 30;
      const g = ctx.createRadialGradient(chest.x, cy, 24, chest.x, cy, 315 * pulse);
      g.addColorStop(0, `rgba(255, 240, 175, ${0.60 * a})`);
      g.addColorStop(0.35, `rgba(255, 165, 45, ${0.40 * a})`);
      g.addColorStop(0.70, `rgba(235, 90, 15, ${0.15 * a})`);
      g.addColorStop(1, 'rgba(255, 120, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(chest.x, cy, 315 * pulse, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < 9; i++) {
        const angleSpread = (i - 4) * 28;
        const phase = (t * 2.8 + i * 0.77) % 1.0;
        const flameH = (125 + MathUtils.hash(i) * 145) * a;
        const bx = chest.x + angleSpread + Math.sin(t * 6 + i * 2) * 12;
        const by = hip.y + 40;
        const fg = ctx.createLinearGradient(bx, by, bx, by - flameH * 2.1);
        fg.addColorStop(0, `rgba(255, 220, 110, ${0.42 * a})`);
        fg.addColorStop(0.5, `rgba(255, 130, 25, ${0.24 * a})`);
        fg.addColorStop(1, 'rgba(255, 100, 0, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(bx - 18, by);
        ctx.quadraticCurveTo(bx + Math.sin(t * 8 + i) * 24, by - flameH * 1.1, bx + Math.cos(t * 5 + i) * 14, by - flameH * (1.7 + phase * 0.5));
        ctx.quadraticCurveTo(bx + 18, by - flameH * 0.8, bx + 18, by);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _drawDivineAuraSparks(ctx, hip, chest, t) {
      const a = this.auraIntensity;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 24; i++) {
        const seed = i + 1;
        const life = (t * (0.65 + MathUtils.hash(seed * 3) * 0.7) + MathUtils.hash(seed * 7)) % 1.0;
        const sx = chest.x + (MathUtils.hash(seed * 11) - 0.5) * 280 + Math.sin(t * 4 + i) * 16;
        const sy = hip.y + 70 - life * 540;
        const alpha = Math.sin(life * Math.PI) * a * 0.92;
        const r = (1.8 + MathUtils.hash(seed * 17) * 3.4) * (1 - life * 0.4);
        ctx.fillStyle = `rgba(255, 238, 160, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawSpeedLines(ctx, chest, intensity, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 16; i++) {
        const cy = chest.y - 230 + i * 34 + Math.sin(i * 3.1) * 12;
        const prog = (t * (3.4 + (i % 4) * 0.55) + i * 0.37) % 1.0;
        const xStart = 320 - prog * 840;
        const len = 125 + (i % 3) * 80;
        const g = ctx.createLinearGradient(xStart, cy, xStart - len, cy);
        g.addColorStop(0, `rgba(255, 246, 215, ${0.58 * intensity})`);
        g.addColorStop(0.5, `rgba(185, 235, 255, ${0.32 * intensity})`);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6 + (i % 3);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(xStart, cy);
        ctx.lineTo(xStart - len, cy + 14);
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawPunchEnergyBurst(ctx, wrist, trail) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(wrist.x + 20, wrist.y, 4, wrist.x + 20, wrist.y, 82 * trail);
      g.addColorStop(0, `rgba(255, 250, 210, ${0.95 * trail})`);
      g.addColorStop(0.45, `rgba(255, 165, 35, ${0.55 * trail})`);
      g.addColorStop(1, 'rgba(255, 90, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(wrist.x + 20, wrist.y, 82 * trail, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 238, 175, ${0.85 * trail})`;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.ellipse(wrist.x + 28, wrist.y, 18 * trail, 50 * trail, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    _drawGoldBand(ctx, cx, cy, width, height, withGems) {
      ctx.save();
      const hw = width * 0.5, hh = height * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#6B3B05');
      g.addColorStop(0.24, '#F2BE3E');
      g.addColorStop(0.52, '#FFF8D0');
      g.addColorStop(0.78, '#C98216');
      g.addColorStop(1, '#5A3003');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx - hw, cy - hh, width, height, 4);
      ctx.fill();
      ctx.strokeStyle = '#4A2603';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (withGems) {
        ctx.fillStyle = '#D91A1A';
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(hh * 0.62, 3.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawKeyurArmlet(ctx, cx, cy, width) {
      this._drawGoldBand(ctx, cx, cy, width, 12, false);
      ctx.save();
      const g = ctx.createLinearGradient(cx - 11, cy - 16, cx + 11, cy + 5);
      g.addColorStop(0, '#FFF8D4');
      g.addColorStop(0.5, '#F5C13D');
      g.addColorStop(1, '#9E610B');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 11, cy - 2);
      ctx.lineTo(cx, cy + 7);
      ctx.lineTo(cx - 11, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.fillStyle = '#E01E1E';
      ctx.beginPath();
      ctx.arc(cx, cy - 3, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawMekhalaBelt(ctx, cx, cy, width, t) {
      this._drawGoldBand(ctx, cx, cy, width, 16, false);
      ctx.save();
      ctx.fillStyle = '#FFE484';
      const count = 9;
      for (let i = 0; i < count; i++) {
        const bx = cx - width * 0.40 + (i / (count - 1)) * (width * 0.80);
        ctx.beginPath();
        ctx.arc(bx, cy + 8, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      const mg = ctx.createRadialGradient(cx - 2, cy - 2, 2, cx, cy, 13);
      mg.addColorStop(0, '#FFF8D0');
      mg.addColorStop(0.5, '#F5BE38');
      mg.addColorStop(1, '#8C5208');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = '#CC1414';
      ctx.beginPath();
      ctx.arc(cx, cy, 6.0, 0, Math.PI * 2);
      ctx.fill();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.4 + 0.5)), 16);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 235, ${glint * 0.9})`;
        ctx.beginPath();
        ctx.arc(cx - 2.5, cy - 2.5, 2.8 * glint + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 17. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharHanuman = CharHanuman;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Hanuman = CharHanuman;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharHanuman;
  }
})(typeof window !== 'undefined' ? window : globalThis);