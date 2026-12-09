/**
 * ============================================================================
 * FILE 2 (v2.1 STUDIO-LOCKED): char_anjana.js — MATA ANJANA (3-FORM RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v2.1 Studio-Locked Fixes:
 *   - Natural Pendulum Human Arm Swing in 'walk_graceful' & 'graceful_idle'
 *     (ZERO backwards/reverse left elbow! Soft classical relaxed poise!)
 *   - Hip-Anchored Attached Ankles & Feet (ZERO missing foot during walk AND
 *     ZERO detached floating sky-gap below saree hem in dance/shraap_fall!)
 *   - Lush Multi-Tier Undulating Wavy Silky Goddess Hair (ZERO flat square
 *     corner behind ear & ZERO stiff dark surfboard silhouette!)
 *   - Refined Classical Neck-to-Choli Proportion (+6px balanced bodice & haar)
 *   - Preserves all v2 breakthroughs: Symmetric Mirrored Kamal-Nayan Lotus Eyes,
 *     Gravity-Aware Natural IK for raised poses, Folded-Knee Seated Saree,
 *     Kink-Free Yellow-Red Billowing Pallu, Vanari Identity & Apsara Lotus Mukut!
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & GRAVITY-AWARE NATURAL ARM 2-BONE IK ENGINE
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
    solveNaturalArmIK(root, target, len1, len2, side = 1, outwardWeight = 0.42) {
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
      const angOffset = Math.acos(cosA);

      const makeSol = (dir) => {
        const upperAng = baseAng + dir * angOffset;
        const mid = {
          x: root.x + Math.sin(upperAng) * len1,
          y: root.y + Math.cos(upperAng) * len1
        };
        const lowerAng = Math.atan2(target.x - mid.x, target.y - mid.y);
        const end = {
          x: mid.x + Math.sin(lowerAng) * len2,
          y: mid.y + Math.cos(lowerAng) * len2
        };
        const score = mid.y + (side * (mid.x - root.x)) * outwardWeight;
        return { upperAng, lowerAng, mid, end, score };
      };

      const s1 = makeSol(1);
      const s2 = makeSol(-1);
      return s1.score >= s2.score ? s1 : s2;
    }
  };

  // --------------------------------------------------------------------------
  // 2. FORM COSTUME PALETTES (EXACT VALMIKI RAMAYANA DETAILS!)
  // --------------------------------------------------------------------------
  const FORM_PALETTES = {
    kamarupini: {
      skinBase: '#F2BE96',
      skinWarm: '#FFE0C4',
      skinCelShadow: '#CC8D63',
      skinDeepShadow: '#9B5F3C',
      outline: '#4A2116',
      cheekBlush: 'rgba(225, 95, 95, 0.22)',
      lipUpper: '#B03442',
      lipLower: '#D95663',
      sareeLight: '#FFE472',
      sareeBase: '#F5BE24',
      sareeShadow: '#C7860A',
      sareeDeep: '#8A5404',
      silkUnderside: '#D49212',
      borderDeep: '#8A0B14',
      borderAccent: '#B81420',
      zariGold: '#FFE47A',
      blouseBase: '#990E18',
      blouseLight: '#C71C28',
      blouseDark: '#5E060C',
      bangleMain: '#B81420',
      bindiColor: '#CC121E',
      irisInner: '#6E361E',
      irisOuter: '#240E07',
      hairDark: '#0D0B14',
      hairMid: '#1F1A2C',
      hairHighlight: '#5A4E78',
      hasTail: false,
      crownType: 'none',
      hasHaloDefault: false,
      hasVanariMuzzle: false
    },

    apsara: {
      skinBase: '#FAD4BA',
      skinWarm: '#FFF0E2',
      skinCelShadow: '#D9A587',
      skinDeepShadow: '#AA7458',
      outline: '#542B24',
      cheekBlush: 'rgba(242, 118, 138, 0.25)',
      lipUpper: '#C23E58',
      lipLower: '#EB6B82',
      sareeLight: '#FFFDF5',
      sareeBase: '#FCEBD2',
      sareeShadow: '#DEC099',
      sareeDeep: '#B38D62',
      silkUnderside: '#EBD1B0',
      borderDeep: '#B8336A',
      borderAccent: '#DE5B8C',
      zariGold: '#FFF0A0',
      blouseBase: '#D9557D',
      blouseLight: '#F280A3',
      blouseDark: '#8F2647',
      bangleMain: '#FFE6A0',
      bindiColor: '#D92B64',
      irisInner: '#5E3854',
      irisOuter: '#1E0E21',
      hairDark: '#100D1C',
      hairMid: '#241E3B',
      hairHighlight: '#7368A6',
      hasTail: false,
      crownType: 'apsara_lotus',
      hasHaloDefault: true,
      hasVanariMuzzle: false
    },

    vanari: {
      skinBase: '#DC9968',
      skinWarm: '#F0B98D',
      skinCelShadow: '#AE693C',
      skinDeepShadow: '#7A411E',
      outline: '#3F1B0C',
      cheekBlush: 'rgba(205, 86, 70, 0.16)',
      muzzleBase: '#F9D6B0',
      muzzleEdge: '#E8B584',
      lipUpper: '#993D34',
      lipLower: '#C25B4E',
      sareeLight: '#FFA652',
      sareeBase: '#E66724',
      sareeShadow: '#AD3D0C',
      sareeDeep: '#702004',
      silkUnderside: '#BA4512',
      borderDeep: '#6B0D18',
      borderAccent: '#991826',
      zariGold: '#FFD966',
      blouseBase: '#78101C',
      blouseLight: '#A81E2D',
      blouseDark: '#47060D',
      bangleMain: '#9E1422',
      bindiColor: '#D61818',
      irisInner: '#824018',
      irisOuter: '#291004',
      hairDark: '#120E14',
      hairMid: '#261D26',
      hairHighlight: '#634E5E',
      hasTail: true,
      crownType: 'sumeru_tiara',
      hasHaloDefault: false,
      hasVanariMuzzle: true
    }
  };

  const LIGHTING_MODES = {
    meghshikhar_mist: { rimColor: '#CBEAFF', rimAlpha: 0.78, hairRim: '#A8DBFF' },
    swarglok_divine:  { rimColor: '#FFF3B8', rimAlpha: 0.92, hairRim: '#FFE68F' },
    sumeru_gold:      { rimColor: '#FFDA7A', rimAlpha: 0.86, hairRim: '#FFC959' },
    cave_warmth:      { rimColor: '#FFC478', rimAlpha: 0.80, hairRim: '#FFA84C' },
    ocean_sunset:     { rimColor: '#FFD180', rimAlpha: 0.84, hairRim: '#FFB660' }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.88, width: 1.06, round: 0.24, teeth: 0.78, upperLift: 0.30 },
    E:    { open: 0.45, width: 1.18, round: 0.0,  teeth: 0.86, upperLift: 0.24 },
    I:    { open: 0.28, width: 1.14, round: 0.0,  teeth: 0.72, upperLift: 0.16 },
    O:    { open: 0.70, width: 0.62, round: 0.95, teeth: 0.25, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.02, round: 0.0,  teeth: 0.94, upperLift: 0.22 }
  };

  const EXPRESSIONS = {
    serene_grace:   { browL: 0.0,   browR: 0.0,   browRaise: 0.04,  eyeOpen: 0.84, smile: 0.22, tejGlow: 0.0 },
    blissful_smile: { browL: -0.04, browR: -0.04, browRaise: 0.14,  eyeOpen: 0.78, smile: 0.60, tejGlow: 0.15 },
    startled_alert: { browL: -0.16, browR: -0.16, browRaise: 0.38,  eyeOpen: 0.98, smile: -0.14,tejGlow: 0.0 },
    fearless_tej:   { browL: 0.54,  browR: 0.54,  browRaise: -0.12, eyeOpen: 0.88, smile: -0.18,tejGlow: 0.85 },
    maternal_love:  { browL: -0.08, browR: -0.08, browRaise: 0.12,  eyeOpen: 0.68, smile: 0.56, tejGlow: 0.25 },
    sorrow_curse:   { browL: -0.42, browR: -0.42, browRaise: 0.26,  eyeOpen: 0.74, smile: -0.38,tejGlow: 0.0 },
    reverent_calm:  { browL: 0.0,   browR: 0.0,   browRaise: 0.02,  eyeOpen: 0.38, smile: 0.24, tejGlow: 0.20 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharAnjana (v2.1 Studio-Locked Final)
  // --------------------------------------------------------------------------
  class CharAnjana {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.form = options.form || 'kamarupini';
      this.lightingMode = options.lightingMode || 'meghshikhar_mist';

      this.showPallu = options.showPallu !== undefined ? options.showPallu : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : false;
      this.showBabyBundle = options.showBabyBundle !== undefined ? options.showBabyBundle : false;

      this.action = options.action || 'graceful_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'serene_grace';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.75;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.breathRate = options.breathRate || 1.85;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePoseForAction(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '👑 Mata Anjana',
        standingHeight: 510,
        faceLocalY: -438,
        seatedFaceLocalY: -266,
        forms: [
          { id: 'kamarupini', label: '💛 Kamarupini (Yellow-Red)' },
          { id: 'apsara', label: '✨ Apsara Punjikasthala' },
          { id: 'vanari', label: '🐒 Vanari Anjana' }
        ],
        actions: [
          'graceful_idle', 'apsara_dance', 'walk_graceful',
          'wind_gust_reaction', 'fearless_challenge', 'namaskar',
          'cradle_baby', 'shraap_fall', 'sit_serene'
        ],
        expressions: [
          'serene_grace', 'blissful_smile', 'startled_alert',
          'fearless_tej', 'maternal_love', 'sorrow_curse', 'reverent_calm'
        ],
        lightings: ['meghshikhar_mist', 'swarglok_divine', 'sumeru_gold', 'cave_warmth', 'ocean_sunset'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showPallu', label: 'Show Billowing Silk Pallu' },
          { key: 'showHalo', label: 'Force Divine Halo' },
          { key: 'showBabyBundle', label: 'Show Glowing Navjat Balak' }
        ]
      };
    }

    // ------------------------------------------------------------------------
    // DIRECTOR CONTROLS
    // ------------------------------------------------------------------------
    setForm(formId) {
      if (FORM_PALETTES[formId]) {
        this.form = formId;
        if (formId === 'apsara' && this.lightingMode === 'meghshikhar_mist') {
          this.lightingMode = 'swarglok_divine';
        }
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
      if (options.form !== undefined) this.setForm(options.form);
      if (options.auraIntensity !== undefined) this.auraIntensity = options.auraIntensity;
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

      const targetExpr = EXPRESSIONS[this.expression] || EXPRESSIONS.serene_grace;
      for (const k in this._curExpr) {
        this._curExpr[k] = MathUtils.lerp(this._curExpr[k], targetExpr[k], smooth);
      }

      const lipSmooth = MathUtils.clamp(dt * 19.0, 0.05, 1.0);
      const targetVis = VISEMES[this.viseme] || VISEMES.rest;
      for (const k in this._curViseme) {
        this._curViseme[k] = MathUtils.lerp(this._curViseme[k], targetVis[k], lipSmooth);
      }

      const elapsed = Math.max(0, this.time - this._actionStartTime);
      const targetPose = this._computePoseForAction(this.action, this.time, elapsed);
      if (this.actionBlend < 1.0 && this.prevAction !== this.action) {
        const oldPose = this._computePoseForAction(this.prevAction, this.time, elapsed);
        const t = MathUtils.smoothstep(0, 1, this.actionBlend);
        this._curPose = this._blendPoses(oldPose, targetPose, t);
      } else {
        this._curPose = targetPose;
      }
    }

    // ------------------------------------------------------------------------
    // 4. POSE & ACTION STATE MACHINE (FK PENDULUM WALK/IDLE + NATURAL IK!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -242,
        hipSwayX: 0,
        torsoTilt: 0.02,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,
        seatedFactor: 0.0,

        // Direct FK Pendulum Mode (0 = IK, 1 = Pure Natural Human Pendulum Swing!)
        rUseFK: 0.0,
        rUpperArm: -0.10,
        rLowerArm: 0.10,
        rTargetX: -46,
        rTargetY: -222,
        rHandPose: 'mudra_grace',
        rOutWeight: 0.40,

        lUseFK: 0.0,
        lUpperArm: 0.08,
        lLowerArm: 0.22,
        lTargetX: 52,
        lTargetY: -220,
        lHandPose: 'mudra_grace',
        lOutWeight: 0.40,
        lForearmFront: false,

        footStride: 0.0,
        footLift: 0.0,
        floatY: 0.0,

        palluWindBoost: 0.0,
        palluLiftUp: 0.0,
        skirtSway: 0.0,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0,
        cradleActive: 0.0,
        tejSparkBoost: 0.0,

        shadowScale: 1.0,
        shadowAlpha: 0.34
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
      const sway = Math.sin(t * 0.92);

      switch (actionName) {
        // --------------------------------------------------------------------
        // 1. GRACEFUL IDLE (Pure Relaxed Natural Human Drape — ZERO Reverse Elbow!)
        // --------------------------------------------------------------------
        case 'graceful_idle': {
          p.hipY = -242 + breath * 1.5;
          p.hipSwayX = -3 + sway * 2.0;
          p.torsoTilt = 0.02 - sway * 0.01;
          p.chestLift = 2.0 + breath * 1.8;
          p.headTilt = -0.03 + Math.sin(t * 1.05) * 0.015;

          // Pure natural downward relaxed feminine arms (both elbows bend subtly forward/down!)
          p.rUseFK = 1.0;
          p.rUpperArm = -0.14 + sway * 0.02;
          p.rLowerArm = p.rUpperArm + 0.26;
          p.rHandPose = 'mudra_grace';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.06 + sway * 0.02;
          p.lLowerArm = p.lUpperArm + 0.16;
          p.lHandPose = 'mudra_grace';

          p.skirtSway = sway * 4;
          break;
        }

        // --------------------------------------------------------------------
        // 2. GRACEFUL WALK (100% Natural Forward-Bending Pendulum Arm Swing!)
        // --------------------------------------------------------------------
        case 'walk_graceful': {
          const cyc = t * 4.2;
          const s = Math.sin(cyc);
          const c = Math.cos(cyc);
          const bob = Math.abs(c) * 5;

          p.hipY = -240 - bob;
          p.hipSwayX = s * 4.0;
          p.torsoTilt = 0.045 + s * 0.014;
          p.headTilt = -0.02 - s * 0.012;
          p.footStride = s;

          // TRUE HUMAN PENDULUM WALK: Forearms ALWAYS bend gently FORWARD (+angle)!
          // ZERO backwards elbow sticking out to the right!
          p.rUseFK = 1.0;
          p.rUpperArm = -s * 0.30 - 0.04;
          p.rLowerArm = p.rUpperArm + 0.20 + Math.max(0, -s) * 0.20;
          p.rHandPose = 'mudra_grace';

          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.30 + 0.04;
          p.lLowerArm = p.lUpperArm + 0.20 + Math.max(0, s) * 0.20;
          p.lHandPose = 'mudra_grace';

          p.palluWindBoost = 0.42;
          p.skirtSway = -6 + s * 7;
          break;
        }

        // --------------------------------------------------------------------
        // 3. APSARA CELESTIAL DANCE (Soft Graceful Classical Mudras + Attached Feet!)
        // --------------------------------------------------------------------
        case 'apsara_dance': {
          const beat = t * 2.0;
          const s = Math.sin(beat);
          const c = Math.cos(beat);

          p.floatY = -22 + Math.sin(beat * 2) * 8;
          p.hipY = -242 + p.floatY;
          p.hipSwayX = s * 9;
          p.torsoTilt = -s * 0.08;
          p.chestLift = 4 + breath * 1.8;
          p.headTilt = s * 0.10;
          p.footLift = 1.0;

          // Softer graceful sweep (avoiding tight 90-deg V-bend)
          p.rTargetX = -116 + c * 14;
          p.rTargetY = -402 + s * 16;
          p.rHandPose = 'mudra_dance';
          p.rOutWeight = 0.25;

          p.lTargetX = 114 - s * 14;
          p.lTargetY = -346 + c * 18;
          p.lHandPose = 'mudra_dance';
          p.lOutWeight = 0.25;

          p.palluWindBoost = 0.65;
          p.palluLiftUp = 0.35 + Math.sin(beat) * 0.14;
          p.skirtSway = s * 14;
          p.shadowScale = 0.78;
          p.shadowAlpha = 0.22;
          break;
        }

        // --------------------------------------------------------------------
        // 4. WIND GUST REACTION (Part 5 — Vayudev ka Tej Jhonka!)
        // --------------------------------------------------------------------
        case 'wind_gust_reaction': {
          const gust = Math.sin(t * 4.8) * 0.2 + 1.0;

          p.hipY = -242 + breath * 1.8;
          p.hipSwayX = -5;
          p.torsoTilt = -0.04 + Math.sin(t * 3.8) * 0.015;
          p.chestLift = 4;
          p.headTilt = -0.04 + Math.sin(t * 2.1) * 0.045;

          p.rTargetX = -22 + Math.sin(t * 4.5) * 2;
          p.rTargetY = -336;
          p.rHandPose = 'hold_pallu';
          p.rOutWeight = 0.55;

          p.lTargetX = 104;
          p.lTargetY = -286 + Math.sin(t * 4.2) * 5;
          p.lHandPose = 'open_alert';
          p.lOutWeight = 0.25;

          p.palluWindBoost = 1.45 * gust;
          p.palluLiftUp = 0.58;
          p.skirtSway = -15 * gust;
          break;
        }

        // --------------------------------------------------------------------
        // 5. FEARLESS PATIVRATA CHALLENGE (Part 5 — "कौन है यहां? सामने आओ!")
        // --------------------------------------------------------------------
        case 'fearless_challenge': {
          const emphasis = Math.sin(t * 3.6) * 0.5 + 0.5;

          p.hipY = -243 + breath * 1.8;
          p.hipSwayX = 3;
          p.torsoTilt = 0.05;
          p.chestLift = 5 + breath * 2.0;
          p.headTilt = -0.06;

          p.lTargetX = 122 + emphasis * 10;
          p.lTargetY = -346 - emphasis * 7;
          p.lHandPose = 'command_stop';
          p.lOutWeight = 0.15;
          p.lForearmFront = true;

          p.rTargetX = -26;
          p.rTargetY = -312;
          p.rHandPose = 'hold_pallu';
          p.rOutWeight = 0.55;

          p.palluWindBoost = 0.85;
          p.palluLiftUp = 0.30;
          p.tejSparkBoost = 0.65;
          p.skirtSway = -9;
          break;
        }

        // --------------------------------------------------------------------
        // 6. CHOREOGRAPHED NAMASKAR (Natural Hanging Idle -> Front Chest Bow!)
        // --------------------------------------------------------------------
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

          const bow = MathUtils.smoothstep(0.55, 1.0, f);
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.65;
          p.lForearmFront = f > 0.08;

          p.hipY = -242 + breath * 1.4;
          p.torsoTilt = MathUtils.lerp(0.02, 0.08, bow);
          p.chestLift = 2 + breath * 1.6;
          p.headTilt = MathUtils.lerp(-0.02, 0.15, bow);
          p.headNodY = bow * 3.0;

          // Smooth blend from FK relaxed idle (f = 0) -> exact IK Heart Center (f = 1)!
          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.rUpperArm = -0.14; p.rLowerArm = 0.12;
          p.lUpperArm = 0.06;  p.lLowerArm = 0.22;

          const arcOut = Math.sin(f * Math.PI) * 16;
          const heartX = 6 + bow * 3;
          const heartY = -314 + bow * 5 - breath * 1.2;

          p.rTargetX = MathUtils.lerp(-38, heartX - 2, f) - arcOut * 0.5;
          p.rTargetY = MathUtils.lerp(-220, heartY, f) + arcOut * 0.15;
          p.rOutWeight = 0.55;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'mudra_grace');

          p.lTargetX = MathUtils.lerp(54, heartX + 3, f) + arcOut * 0.55;
          p.lTargetY = MathUtils.lerp(-218, heartY, f) + arcOut * 0.15;
          p.lOutWeight = 0.55;
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'mudra_grace');
          break;
        }

        // --------------------------------------------------------------------
        // 7. CRADLE DIVINE NEWBORN BAL HANUMAN (Part 7 — Cave Birth!)
        // --------------------------------------------------------------------
        case 'cradle_baby': {
          const rock = Math.sin(t * 2.2);
          p.cradleActive = 1.0;
          p.lForearmFront = true;

          p.hipY = -242 + breath * 1.4;
          p.torsoTilt = 0.06 + rock * 0.02;
          p.headTilt = 0.20 + rock * 0.022;
          p.headNodY = 4.5;

          p.rTargetX = -10 + rock * 5;
          p.rTargetY = -292 + Math.abs(rock) * 2;
          p.rOutWeight = 0.55;
          p.rHandPose = 'cradle_hold';

          p.lTargetX = 32 + rock * 5;
          p.lTargetY = -296 + Math.abs(rock) * 2;
          p.lOutWeight = 0.55;
          p.lHandPose = 'cradle_hold';

          p.skirtSway = rock * 4;
          break;
        }

        // --------------------------------------------------------------------
        // 8. SHRAAP DESCENT FROM SWARGLOK (Attached Feet + Soft Sweeping Arms!)
        // --------------------------------------------------------------------
        case 'shraap_fall': {
          const drift = Math.sin(t * 3.2) * 10;
          p.floatY = -44 + drift;
          p.hipY = -242 + p.floatY;
          p.torsoTilt = -0.16 + Math.sin(t * 2.5) * 0.032;
          p.headTilt = 0.12;
          p.footLift = 1.0;

          p.rTargetX = -120;
          p.rTargetY = -384 + Math.sin(t * 4.0) * 8;
          p.rOutWeight = 0.20;
          p.rHandPose = 'open_alert';

          p.lTargetX = 114;
          p.lTargetY = -374 + Math.cos(t * 4.0) * 8;
          p.lOutWeight = 0.20;
          p.lHandPose = 'open_alert';

          p.palluWindBoost = 1.25;
          p.palluLiftUp = 0.65;
          p.skirtSway = -14;
          p.shadowScale = 0.62;
          p.shadowAlpha = 0.14;
          break;
        }

        // --------------------------------------------------------------------
        // 9. SERENE CLASSICAL FOLDED-KNEE SIT (Authentic Saree Sit!)
        // --------------------------------------------------------------------
        case 'sit_serene': {
          p.seatedFactor = 1.0;
          p.hipY = -62 + breath * 1.2;
          p.torsoTilt = 0.03 + breath * 0.01;
          p.headTilt = 0.04;

          p.rTargetX = -46;
          p.rTargetY = -56;
          p.rOutWeight = 0.35;
          p.rHandPose = 'mudra_grace';

          p.lTargetX = 48;
          p.lTargetY = -58;
          p.lOutWeight = 0.35;
          p.lHandPose = 'mudra_grace';

          p.shadowScale = 1.38;
          p.shadowAlpha = 0.42;
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx) {
      const formPal = FORM_PALETTES[this.form] || FORM_PALETTES.kamarupini;
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.meghshikhar_mist;
      const pal = { ...formPal, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 136;
      const hip = { x: p.hipX + p.hipSwayX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt);
      const cosT = Math.cos(p.torsoTilt);

      const waistPt = {
        x: hip.x + sinT * 46,
        y: hip.y - cosT * 46
      };
      const chestCenter = {
        x: hip.x + sinT * (torsoLen * 0.72),
        y: hip.y - cosT * (torsoLen * 0.72) - p.chestLift * 0.4
      };
      const neckBase = {
        x: hip.x + sinT * torsoLen,
        y: hip.y - cosT * torsoLen - p.chestLift
      };
      // Refined Classical Neck Proportion (24u instead of 28u!)
      const headPivot = {
        x: neckBase.x + sinT * 24,
        y: neckBase.y - cosT * 24 + p.headNodY
      };

      // Balanced Classical Sloping Feminine Shoulders Aligned Cleanly with Lifted Choli!
      const lShoulder = {
        x: neckBase.x + cosT * 34 - sinT * 13,
        y: neckBase.y + sinT * 34 + cosT * 13
      };
      const rShoulder = {
        x: neckBase.x - cosT * 36 - sinT * 11,
        y: neckBase.y - sinT * 36 + cosT * 11
      };

      // Resolve Arms cleanly: Blends between Pure Natural FK Pendulum & Gravity-Aware IK!
      const upperArmLen = 75;
      const lowerArmLen = 71;

      const resolveArm = (root, useFK, fkUpper, fkLower, targetX, targetY, side, outW) => {
        const ik = MathUtils.solveNaturalArmIK(root, { x: targetX, y: targetY }, upperArmLen, lowerArmLen, side, outW);
        if (useFK <= 0.01) return ik;

        const fkMid = { x: root.x + Math.sin(fkUpper) * upperArmLen, y: root.y + Math.cos(fkUpper) * upperArmLen };
        const fkEnd = { x: fkMid.x + Math.sin(fkLower) * lowerArmLen, y: fkMid.y + Math.cos(fkLower) * lowerArmLen };
        if (useFK >= 0.99) return { upperAng: fkUpper, lowerAng: fkLower, mid: fkMid, end: fkEnd };

        const upperAng = MathUtils.lerp(ik.upperAng, fkUpper, useFK);
        const lowerAng = MathUtils.lerp(ik.lowerAng, fkLower, useFK);
        const mid = { x: root.x + Math.sin(upperAng) * upperArmLen, y: root.y + Math.cos(upperAng) * upperArmLen };
        const end = { x: mid.x + Math.sin(lowerAng) * lowerArmLen, y: mid.y + Math.cos(lowerAng) * lowerArmLen };
        return { upperAng, lowerAng, mid, end };
      };

      const armL = resolveArm(lShoulder, p.lUseFK, p.lUpperArm, p.lLowerArm, p.lTargetX, p.lTargetY, 1, p.lOutWeight);
      const armR = resolveArm(rShoulder, p.rUseFK, p.rUpperArm, p.rLowerArm, p.rTargetX, p.rTargetY, -1, p.rOutWeight);

      const activeAura = Math.max(this.auraIntensity, p.tejSparkBoost * 0.45, pal.hasHaloDefault ? 0.35 : 0);
      const showHaloNow = this.showHalo || pal.hasHaloDefault;
      const showBabyNow = this.showBabyBundle || p.cradleActive > 0.5;

      // 1. ETHEREAL AURA & ROTATING SWARGIYA HALO
      if (activeAura > 0.02) {
        this._drawDivineRadianceBack(ctx, chestCenter, activeAura, pal, t);
      }
      if (showHaloNow) {
        this._drawSwargiyaHalo(ctx, { x: headPivot.x, y: headPivot.y - 36 }, pal, t);
      }

      // 2. GROUND CONTACT SHADOW
      this._drawGroundShadow(ctx, hip.x, p);

      // 3. LUSH MULTI-TIER UNDULATING WAVY GODDESS BACK HAIR (NO Square Corner, NO Surfboard!)
      this._drawWavySilkyBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.palluWindBoost);

      // 4. KINK-FREE 16-POINT BILLOWING S-WAVE SILK PALLU
      if (this.showPallu) {
        this._drawBillowingSilkPallu(ctx, rShoulder, hip, pal, t, p.palluWindBoost, p.palluLiftUp);
      }

      // 5. SHADED FUR-TUFTED GRACEFUL VANARI TAIL (Vanari Form ONLY!)
      if (pal.hasTail) {
        this._drawFeminineVanariTail(ctx, hip, pal, t, p.seatedFactor);
      }

      // 6. FAR/LEFT ARM (Upper Behind Bodice if Split, or Full Behind Bodice)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, pal, true);
      } else {
        this._drawSeamlessArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, pal, true, p.namaskarFactor);
      }

      // 7. ATTACHED ANKLES/FEET + FLOWING SAREE SKIRT (OR Authentic Folded-Knee Seated Saree!)
      if (p.seatedFactor > 0.5) {
        this._drawAuthenticSeatedSaree(ctx, hip, pal, t);
      } else {
        this._drawStandingFeetAndSareeSkirt(ctx, hip, waistPt, p, pal, t);
      }

      // 8. UNIFIED BALANCED NECK, FEMININE TORSO, SEAMLESS CHOLI & DIAGONAL PALLU
      this._drawUnifiedFeminineTorsoAndBodice(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 9. CLASSICAL INDIAN GODDESS HEAD
      this._drawClassicalFeminineHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes, p.palluWindBoost);

      // 10. LEFT FOREARM IN FRONT OF BODICE (Namaskar / Cradle / Fearless Challenge!)
      if (p.lForearmFront) {
        const lHandNow = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, lHandNow, pal, true, p.namaskarFactor);
      }

      // 11. GLOWING NAVJAT BAL HANUMAN BUNDLE (Part 7 Cave Cradle)
      if (showBabyNow) {
        const bx = (armR.end.x + armL.end.x) * 0.5 + 3;
        const by = (armR.end.y + armL.end.y) * 0.5 - 6;
        this._drawGlowingNavjatBundle(ctx, bx, by, t);
      }

      // 12. NEAR/RIGHT ARM
      const rHandNow = p.namaskarFactor > 0.78 ? 'none' : p.rHandPose;
      this._drawSeamlessArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHandNow, pal, false, p.namaskarFactor);

      // 13. UNIFIED JOINED FEMININE ANJALI-MUDRA NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        const jx = (armR.end.x + armL.end.x) * 0.5;
        const jy = (armR.end.y + armL.end.y) * 0.5;
        this._drawUnifiedFeminineNamaskar(ctx, jx, jy, p.torsoTilt, pal);
      }

      // 14. CELESTIAL SPARKLES & PART 5 VAYUDEV WIND RIBBONS
      if (pal.hasHaloDefault || activeAura > 0.15 || p.palluWindBoost > 0.8) {
        this._drawForegroundSparklesAndWind(ctx, chestCenter, pal, t, activeAura, p.palluWindBoost);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS SLENDER FEMININE ARM ENGINE + INTEGRATED CHOLI SLEEVES
    // ------------------------------------------------------------------------
    _buildSegmentPath(ctx, p0, p1, wStart, wMid1, wMid2, wEnd) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;

      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-wStart, 0);
      ctx.bezierCurveTo(-wMid1, len * 0.30, -wMid2, len * 0.68, -wEnd, len);
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(wMid2, len * 0.68, wMid1, len * 0.30, wStart, 0);
      ctx.closePath();
      ctx.restore();
    }

    _makeSkinGrad(ctx, refX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(refX - span, refY - 18, refX + span, refY + 22);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow);
        g.addColorStop(0.50, pal.skinCelShadow);
        g.addColorStop(1, pal.skinBase);
      } else {
        g.addColorStop(0, pal.skinCelShadow);
        g.addColorStop(0.32, pal.skinBase);
        g.addColorStop(0.84, pal.skinWarm);
        g.addColorStop(1, pal.skinWarm);
      }
      return g;
    }

    _drawSeamlessBlouseSleeve(ctx, shoulder, elbow, upperAng, pal, isBack) {
      const sleeveLen = Math.hypot(elbow.x - shoulder.x, elbow.y - shoulder.y) * 0.44;
      const capR = isBack ? 14.2 : 15.2;

      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(-upperAng);

      const sg = ctx.createLinearGradient(-capR, -capR, capR, sleeveLen);
      sg.addColorStop(0, pal.blouseDark);
      sg.addColorStop(0.45, pal.blouseBase);
      sg.addColorStop(1, isBack ? pal.blouseBase : pal.blouseLight);

      ctx.fillStyle = sg;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(0, 0, capR, Math.PI * 0.92, Math.PI * 2.08);
      ctx.lineTo(capR * 0.86, sleeveLen);
      ctx.quadraticCurveTo(0, sleeveLen + 5, -capR * 0.86, sleeveLen);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(-capR * 0.84, sleeveLen - 2);
      ctx.quadraticCurveTo(0, sleeveLen + 3, capR * 0.84, sleeveLen - 2);
      ctx.stroke();

      this._drawGoldBand(ctx, 0, sleeveLen + 8.5, capR * 1.56, 5.2, true, pal.borderDeep);
      ctx.restore();
    }

    _drawStackedBangles(ctx, elbow, wrist, lowerAng, pal) {
      const bx = MathUtils.lerp(elbow.x, wrist.x, 0.85);
      const by = MathUtils.lerp(elbow.y, wrist.y, 0.85);
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-lowerAng);

      const rows = [
        { y: -5.2, w: 17.0, col: '#F8C94E' },
        { y: -1.8, w: 16.5, col: pal.bangleMain },
        { y:  1.3, w: 16.0, col: '#FFF0A8' },
        { y:  4.4, w: 15.6, col: pal.bangleMain },
        { y:  7.4, w: 15.4, col: '#F5BC38' }
      ];
      for (const R of rows) {
        ctx.fillStyle = R.col;
        ctx.strokeStyle = '#522904';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.roundRect(-R.w * 0.5, R.y - 1.4, R.w, 3.0, 1.4);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, shoulder, elbow, upperAng, pal, isBack) {
      const shR = 13.0, elR = 9.8;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, shoulder, elbow, shR, 12.4, 10.8, elR);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeSkinGrad(ctx, shoulder.x, shoulder.y, 90, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      this._buildSegmentPath(ctx, shoulder, elbow, shR + 0.3, 12.6, 11.0, elR + 0.3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      this._drawSeamlessBlouseSleeve(ctx, shoulder, elbow, upperAng, pal, isBack);
    }

    _drawArmForearmOnly(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, namaskarFactor = 0) {
      const elR = 9.8, wrR = 6.6;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, elbow, wrist, elR, 10.2, 8.0, wrR);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeSkinGrad(ctx, shoulder.x, shoulder.y, 90, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.2, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.2, 10.4, 8.2, wrR + 0.2);
      ctx.fill();
      ctx.restore();

      this._drawStackedBangles(ctx, elbow, wrist, lowerAng, pal);
      if (handPose && handPose !== 'none') {
        this._drawGracefulHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    _drawSeamlessArm(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, namaskarFactor = 0) {
      const shR = isBack ? 12.8 : 13.6;
      const elR = 9.8;
      const wrR = 6.6;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, shoulder, elbow, shR, 12.4, 10.8, elR);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 10.2, 8.0, wrR);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeSkinGrad(ctx, shoulder.x, shoulder.y, 95, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      this._buildSegmentPath(ctx, shoulder, elbow, shR + 0.3, 12.6, 11.0, elR + 0.3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.4, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.2, 10.4, 8.2, wrR + 0.2);
      ctx.fill();
      ctx.restore();

      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 10.2, 8.0, wrR);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.22 : 0.14;
      ctx.beginPath();
      ctx.moveTo(-15, -4); ctx.lineTo(-4, -4);
      ctx.quadraticCurveTo(-7, fLen * 0.48, -3, fLen + 4);
      ctx.lineTo(-15, fLen + 4); ctx.closePath();
      ctx.fill();
      ctx.restore();

      this._drawSeamlessBlouseSleeve(ctx, shoulder, elbow, upperAng, pal, isBack);
      this._drawStackedBangles(ctx, elbow, wrist, lowerAng, pal);

      if (handPose && handPose !== 'none') {
        this._drawGracefulHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    // ------------------------------------------------------------------------
    // 7. HIP-ANCHORED ATTACHED ANKLES/FEET & FLOWING SAREE SKIRT
    //    (ZERO Missing Foot in Walk + ZERO Empty Air Gap in Dance/Shraap!)
    // ------------------------------------------------------------------------
    _drawStandingFeetAndSareeSkirt(ctx, hip, waistPt, p, pal, t) {
      const sway = p.skirtSway + Math.sin(t * 2.8) * 4 * this.windStrength * this.windDirection;

      // Exact Hip-Anchored Hem & Ankle Geometry (100% Connected at ALL elevations!)
      const topY = waistPt.y + 4;
      const hemY = hip.y + 216;       // Sits cleanly at ankle height (-26 standing, -70 floating!)
      const ankleBaseY = hip.y + 220; // Always seamlessly overlaps 4px inside saree hem!

      // 1. BOTH Slender Attached Ankles + Alta-Tinted Bare Feet & Golden Payal!
      const stride = p.footStride;
      const feet = [
        {
          // Far/Left Foot (Striding cleanly forward/back — NEVER disappears behind saree!)
          x: hip.x + 19 + stride * 24,
          y: ankleBaseY - Math.max(0, stride) * 6,
          rot: p.footLift > 0.3 ? 0.42 * p.footLift : (-stride * 0.10),
          isBack: true
        },
        {
          // Near/Right Foot (Grounded firmly on earth or gracefully pointed in air!)
          x: hip.x - 18 - stride * 24,
          y: ankleBaseY - Math.max(0, -stride) * 6,
          rot: p.footLift > 0.3 ? 0.35 * p.footLift : (stride * 0.10),
          isBack: false
        }
      ];

      for (const F of feet) {
        ctx.save();
        ctx.translate(F.x, F.y);
        ctx.rotate(F.rot);

        const fg = this._makeSkinGrad(ctx, 6, 4, 30, pal, F.isBack);
        ctx.fillStyle = fg;
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 1.65;
        ctx.lineJoin = 'round';

        // Slender Attached Lower Shin/Ankle extending 26px UP inside Saree Hem -> ZERO floating gap!
        ctx.beginPath();
        ctx.moveTo(-7.5, -26);
        ctx.lineTo(-7.5, -2);
        // Sculpted Heel -> Subtle Arch -> Delicate Tapered Bare Foot & Toes
        ctx.quadraticCurveTo(-11.5, 11, -6, 19);
        ctx.quadraticCurveTo(6, 21.5, 25, 19.5);
        ctx.quadraticCurveTo(30, 15.5, 22, 10.5);
        ctx.quadraticCurveTo(13, 5.5, 7.5, -2);
        ctx.lineTo(8.0, -26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Delicate Classical Red Alta Tint along Foot Rim
        ctx.strokeStyle = 'rgba(195, 24, 36, 0.54)';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(-4, 18);
        ctx.quadraticCurveTo(10, 20.5, 24, 18.2);
        ctx.stroke();

        // Subtle Delicate Toe Lines
        ctx.strokeStyle = pal.outline;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(21, 13.5); ctx.lineTo(23.5, 18.5);
        ctx.moveTo(17, 14.8); ctx.lineTo(19, 19.2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Ornate Golden Payal (Anklet with Tiny Ghungroo Pearls!)
        this._drawGoldBand(ctx, 0, 1.5, 18.5, 5.2, true, pal.borderDeep);
        ctx.restore();
      }

      // 2. Flowing Hourglass Draped Silk Saree Skirt (Overlaps upper ankles cleanly!)
      ctx.save();
      const skGrad = ctx.createLinearGradient(hip.x - 68, topY, hip.x + 68, hemY);
      skGrad.addColorStop(0, pal.sareeDeep);
      skGrad.addColorStop(0.28, pal.sareeShadow);
      skGrad.addColorStop(0.68, pal.sareeBase);
      skGrad.addColorStop(1, pal.sareeLight);

      ctx.fillStyle = skGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;

      ctx.beginPath();
      ctx.moveTo(waistPt.x - 27, topY);
      ctx.lineTo(waistPt.x + 28, topY);
      ctx.bezierCurveTo(hip.x + 54, hip.y - 6, hip.x + 64, hip.y + 88, hip.x + 68 + sway, hemY);
      ctx.bezierCurveTo(hip.x + 26 + sway, hemY + 10, hip.x - 24 + sway, hemY + 10, hip.x - 66 + sway, hemY);
      ctx.bezierCurveTo(hip.x - 64, hip.y + 88, hip.x - 56, hip.y - 6, waistPt.x - 27, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      // Deep Crimson-Red Zari Bottom Border (Gehre Laal Rang ki Kinari!)
      const bH = 26;
      ctx.fillStyle = pal.borderDeep;
      ctx.beginPath();
      ctx.moveTo(hip.x - 80 + sway, hemY - bH);
      ctx.quadraticCurveTo(hip.x + sway, hemY - bH + 10, hip.x + 80 + sway, hemY - bH);
      ctx.lineTo(hip.x + 80 + sway, hemY + 24);
      ctx.lineTo(hip.x - 80 + sway, hemY + 24);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(hip.x - 76 + sway, hemY - bH + 3);
      ctx.quadraticCurveTo(hip.x + sway, hemY - bH + 13, hip.x + 76 + sway, hemY - bH + 3);
      ctx.stroke();

      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(hip.x - 76 + sway, hemY - 6);
      ctx.quadraticCurveTo(hip.x + sway, hemY + 4, hip.x + 76 + sway, hemY - 6);
      ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (let d = -56; d <= 56; d += 16) {
        const dx = hip.x + d + sway;
        const dy = hemY - 12 + (1 - Math.abs(d) / 70) * 4;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 4); ctx.lineTo(dx + 4, dy);
        ctx.lineTo(dx, dy + 4); ctx.lineTo(dx - 4, dy);
        ctx.closePath();
        ctx.fill();
      }

      // Curved Classical Hip Drape Folds
      ctx.strokeStyle = pal.sareeDeep;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(waistPt.x - 24, topY + 12); ctx.quadraticCurveTo(hip.x + 4, hip.y - 10, hip.x + 46, hip.y - 4);
      ctx.moveTo(waistPt.x - 26, topY + 26); ctx.quadraticCurveTo(hip.x + 2, hip.y + 10, hip.x + 52, hip.y + 16);
      ctx.moveTo(hip.x - 48, hip.y + 8);     ctx.quadraticCurveTo(hip.x - 20, hip.y + 42, hip.x - 42 + sway * 0.5, hemY - 30);
      ctx.stroke();

      // Central Vertical Saree Pleats (Patli)
      const pleatGrad = ctx.createLinearGradient(hip.x - 22, topY, hip.x + 26 + sway, hemY);
      pleatGrad.addColorStop(0, pal.sareeLight);
      pleatGrad.addColorStop(0.55, pal.sareeBase);
      pleatGrad.addColorStop(1, pal.sareeShadow);
      ctx.globalAlpha = 1;
      ctx.fillStyle = pleatGrad;
      ctx.beginPath();
      ctx.moveTo(waistPt.x - 10, topY + 2);
      ctx.lineTo(waistPt.x + 14, topY + 2);
      ctx.bezierCurveTo(hip.x + 24, hip.y + 70, hip.x + 28 + sway * 0.7, hemY - 38, hip.x + 26 + sway, hemY + 6);
      ctx.lineTo(hip.x - 18 + sway, hemY + 6);
      ctx.bezierCurveTo(hip.x - 20 + sway * 0.6, hemY - 38, hip.x - 18, hip.y + 70, waistPt.x - 10, topY + 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.sareeDeep;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.4;
      for (const pf of [-8, 0, 8]) {
        ctx.beginPath();
        ctx.moveTo(waistPt.x + pf * 0.7, topY + 6);
        ctx.quadraticCurveTo(hip.x + pf * 1.4 + sway * 0.4, hip.y + 88, hip.x + pf * 1.6 + sway, hemY - 4);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(waistPt.x + 13, topY + 4);
      ctx.quadraticCurveTo(hip.x + 24 + sway * 0.4, hip.y + 88, hip.x + 25 + sway, hemY + 4);
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Golden Silk Buti Dots
      ctx.fillStyle = pal.zariGold;
      ctx.globalAlpha = 0.65;
      for (const B of [{ x: -34, y: 40 }, { x: 34, y: 48 }, { x: -38, y: 102 }, { x: 38, y: 112 }, { x: -42, y: 160 }, { x: 42, y: 164 }]) {
        ctx.beginPath();
        ctx.arc(hip.x + B.x + sway * (B.y / 210), hip.y + B.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.62;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(waistPt.x + 27, topY + 6);
      ctx.bezierCurveTo(hip.x + 53, hip.y - 4, hip.x + 63, hip.y + 88, hip.x + 67 + sway, hemY - 4);
      ctx.stroke();
      ctx.restore();

      this._drawKamarbandh(ctx, waistPt.x, waistPt.y + 4, 62, pal, t);
      ctx.restore();
    }

    _drawAuthenticSeatedSaree(ctx, hip, pal, t) {
      ctx.save();
      const sg = ctx.createLinearGradient(hip.x - 105, hip.y - 45, hip.x + 105, hip.y + 62);
      sg.addColorStop(0, pal.sareeDeep);
      sg.addColorStop(0.32, pal.sareeShadow);
      sg.addColorStop(0.70, pal.sareeBase);
      sg.addColorStop(1, pal.sareeLight);

      ctx.fillStyle = sg;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(hip.x + 4, hip.y - 42);
      ctx.quadraticCurveTo(hip.x + 36, hip.y - 32, hip.x + 76, hip.y + 4);
      ctx.bezierCurveTo(hip.x + 104, hip.y + 24, hip.x + 102, hip.y + 54, hip.x + 74, hip.y + 60);
      ctx.quadraticCurveTo(hip.x + 28, hip.y + 64, hip.x - 12, hip.y + 56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const fg = ctx.createLinearGradient(hip.x - 100, hip.y - 38, hip.x + 64, hip.y + 64);
      fg.addColorStop(0, pal.sareeShadow);
      fg.addColorStop(0.45, pal.sareeBase);
      fg.addColorStop(1, pal.sareeLight);
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 28, hip.y - 42);
      ctx.lineTo(hip.x + 26, hip.y - 42);
      ctx.quadraticCurveTo(hip.x + 38, hip.y - 12, hip.x + 36, hip.y + 28);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 62, hip.x - 42, hip.y + 64);
      ctx.bezierCurveTo(hip.x - 94, hip.y + 62, hip.x - 108, hip.y + 34, hip.x - 82, hip.y + 6);
      ctx.quadraticCurveTo(hip.x - 44, hip.y - 24, hip.x - 28, hip.y - 42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 8.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hip.x - 84, hip.y + 52);
      ctx.quadraticCurveTo(hip.x - 22, hip.y + 64, hip.x + 42, hip.y + 56);
      ctx.quadraticCurveTo(hip.x + 72, hip.y + 56, hip.x + 88, hip.y + 46);
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (const dx of [-62, -38, -14, 10, 34, 58]) {
        const dy = hip.y + 58 - Math.abs(dx) * 0.08;
        ctx.beginPath();
        ctx.moveTo(hip.x + dx, dy - 3.2); ctx.lineTo(hip.x + dx + 3.2, dy);
        ctx.lineTo(hip.x + dx, dy + 3.2); ctx.lineTo(hip.x + dx - 3.2, dy);
        ctx.closePath();
        ctx.fill();
      }

      ctx.strokeStyle = pal.sareeDeep;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hip.x - 20, hip.y - 28); ctx.quadraticCurveTo(hip.x - 66, hip.y + 4, hip.x - 68, hip.y + 46);
      ctx.moveTo(hip.x - 6, hip.y - 26);  ctx.quadraticCurveTo(hip.x - 22, hip.y + 14, hip.x - 16, hip.y + 52);
      ctx.moveTo(hip.x + 10, hip.y - 26); ctx.quadraticCurveTo(hip.x + 12, hip.y + 16, hip.x + 16, hip.y + 50);
      ctx.moveTo(hip.x + 28, hip.y - 16); ctx.quadraticCurveTo(hip.x + 68, hip.y + 10, hip.x + 66, hip.y + 44);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(hip.x + 22, hip.y + 50);
      const footG = this._makeSkinGrad(ctx, 8, 4, 28, pal, false);
      ctx.fillStyle = footG;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.quadraticCurveTo(4, -8, 22, 0);
      ctx.quadraticCurveTo(28, 7, 18, 12);
      ctx.quadraticCurveTo(-2, 13, -16, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(195, 24, 36, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-10, 9); ctx.quadraticCurveTo(8, 12, 21, 7);
      ctx.stroke();
      this._drawGoldBand(ctx, -10, 1, 12, 4.5, true, pal.borderDeep);
      ctx.restore();

      this._drawKamarbandh(ctx, hip.x, hip.y - 42, 60, pal, t);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. UNIFIED BALANCED NECK, FEMININE TORSO & LIFTED CHOLI BODICE (+6px!)
    // ------------------------------------------------------------------------
    _drawUnifiedFeminineTorsoAndBodice(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save();
      ctx.translate(hip.x, hip.y);
      ctx.rotate(tilt);

      const topY = -(torsoLen + chestLift);
      const headY = topY - 24; // Balanced graceful classical neck height!
      const waistY = -46;
      const waistW = 26;
      const chestW = 39;
      const neckW = 12;

      const skinGrad = ctx.createLinearGradient(-chestW, topY, chestW, waistY);
      skinGrad.addColorStop(0, pal.skinCelShadow);
      skinGrad.addColorStop(0.32, pal.skinBase);
      skinGrad.addColorStop(0.84, pal.skinWarm);
      skinGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;

      ctx.beginPath();
      ctx.moveTo(-waistW, waistY + 4);
      ctx.bezierCurveTo(-waistW - 3, -72, -chestW - 2, -104, -chestW, topY + 14);
      ctx.bezierCurveTo(-34, topY + 1, -17, topY - 2, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(17, topY - 2, 32, topY + 1, chestW - 2, topY + 14);
      ctx.bezierCurveTo(chestW + 2, -104, waistW + 3, -72, waistW, waistY + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.30;
      ctx.beginPath();
      ctx.ellipse(1, headY + 4, 15, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-4, topY + 8); ctx.quadraticCurveTo(-15, topY + 5, -27, topY + 11);
      ctx.moveTo(5, topY + 8);  ctx.quadraticCurveTo(15, topY + 5, 26, topY + 11);
      ctx.stroke();
      ctx.restore();

      // Fitted Royal Silk Choli Bodice (Lifted gracefully by 6px for balanced neckline!)
      const choliGrad = ctx.createLinearGradient(-chestW, topY + 8, chestW, -66);
      choliGrad.addColorStop(0, pal.blouseDark);
      choliGrad.addColorStop(0.35, pal.blouseBase);
      choliGrad.addColorStop(0.85, pal.blouseLight);
      choliGrad.addColorStop(1, pal.blouseBase);

      ctx.fillStyle = choliGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-chestW, topY + 14);
      ctx.quadraticCurveTo(-30, topY + 4, -18, topY + 8);
      ctx.quadraticCurveTo(0, topY + 28, 18, topY + 8);
      ctx.quadraticCurveTo(28, topY + 4, chestW - 1, topY + 14);
      ctx.bezierCurveTo(chestW + 2, -98, waistW + 6, -74, waistW + 2, -68);
      ctx.quadraticCurveTo(0, -61, -waistW - 2, -68);
      ctx.bezierCurveTo(-waistW - 6, -74, -chestW - 2, -98, -chestW, topY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-18, topY + 8);
      ctx.quadraticCurveTo(0, topY + 28, 18, topY + 8);
      ctx.moveTo(-waistW - 2, -68);
      ctx.quadraticCurveTo(0, -61, waistW + 2, -68);
      ctx.stroke();

      // Diagonal Pleated Yellow-Red Saree Pallu across Bodice
      const palluG = ctx.createLinearGradient(-chestW, topY + 6, waistW + 4, waistY);
      palluG.addColorStop(0, pal.sareeLight);
      palluG.addColorStop(0.45, pal.sareeBase);
      palluG.addColorStop(1, pal.sareeShadow);

      ctx.fillStyle = palluG;
      ctx.beginPath();
      ctx.moveTo(-chestW + 2, topY + 10);
      ctx.quadraticCurveTo(-24, topY + 4, -16, topY + 8);
      ctx.bezierCurveTo(-4, -98, 18, -74, waistW + 2, waistY + 2);
      ctx.lineTo(waistW - 14, waistY + 6);
      ctx.bezierCurveTo(-8, -68, -28, -88, -chestW + 2, topY + 34);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 5.0;
      ctx.beginPath();
      ctx.moveTo(-16, topY + 8);
      ctx.bezierCurveTo(-4, -98, 18, -74, waistW + 2, waistY + 2);
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      ctx.strokeStyle = pal.sareeDeep;
      ctx.globalAlpha = 0.38;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-26, topY + 12); ctx.bezierCurveTo(-14, -88, 6, -68, waistW - 6, waistY + 4);
      ctx.moveTo(-34, topY + 20); ctx.bezierCurveTo(-22, -80, -4, -64, waistW - 12, waistY + 5);
      ctx.stroke();
      ctx.globalAlpha = 1;

      this._drawFeminineJewelryNeck(ctx, 1, topY + 2, pal, t);
      ctx.restore();
    }

    _drawFeminineJewelryNeck(ctx, cx, cy, pal, t) {
      ctx.save();
      const goldG = ctx.createLinearGradient(cx - 24, cy, cx + 24, cy + 30);
      goldG.addColorStop(0, '#854E08');
      goldG.addColorStop(0.30, '#FAD058');
      goldG.addColorStop(0.55, '#FFF9D8');
      goldG.addColorStop(0.82, '#C98216');
      goldG.addColorStop(1, '#6E3E05');

      const pearls = 13;
      for (let i = 0; i < pearls; i++) {
        const f = i / (pearls - 1);
        const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, f);
        const px = cx + Math.cos(a) * 25;
        const py = cy + 6 + Math.sin(a) * 33;
        ctx.fillStyle = '#FFF9EC';
        ctx.strokeStyle = '#996A1E';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(px, py, 2.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.strokeStyle = goldG;
      ctx.lineWidth = 5.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 18.5, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      const py = cy + 23;
      ctx.fillStyle = goldG;
      ctx.beginPath();
      ctx.moveTo(cx, py - 5); ctx.lineTo(cx + 6.5, py + 2);
      ctx.lineTo(cx, py + 11); ctx.lineTo(cx - 6.5, py + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.borderAccent;
      ctx.beginPath();
      ctx.arc(cx, py + 2.5, 3.1, 0, Math.PI * 2);
      ctx.fill();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.3 + 0.7)), 14);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 240, ${glint * 0.92})`;
        ctx.beginPath();
        ctx.arc(cx - 1, py + 1, 2.4 * glint + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. KINK-FREE 16-POINT BILLOWING S-WAVE SILK PALLU
    // ------------------------------------------------------------------------
    _drawBillowingSilkPallu(ctx, rShoulder, hip, pal, t, windBoost, liftUp) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.35, this.windStrength) + windBoost, 0.35, 2.6);
      const dir = this.windDirection;
      const sx = rShoulder.x - 2;
      const sy = rShoulder.y - 2;

      const steps = 16;
      const spine = [], topPts = [], botPts = [];

      const reachX = dir * (148 + wind * 68);
      const dropY = MathUtils.lerp(215, -18, MathUtils.clamp(liftUp, 0, 1.0));
      const waveAmp = (12 + wind * 11);
      const waveFreq = 4.2;
      const waveSpeed = 3.2 + windBoost * 2.1;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = sx + reachX * u + dir * Math.sin(u * Math.PI) * 14;
        const py = sy + dropY * Math.pow(u, 1.08) + Math.sin(u * waveFreq - t * waveSpeed) * waveAmp * Math.pow(u, 0.9);
        const hw = MathUtils.lerp(17, 30, u) * (0.86 + 0.14 * Math.cos(u * Math.PI * 2.2 - t * 1.8));
        spine.push({ x: px, y: py, hw });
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
      g.addColorStop(0, pal.sareeShadow);
      g.addColorStop(0.28, pal.sareeBase);
      g.addColorStop(0.58, pal.sareeLight);
      g.addColorStop(0.82, pal.silkUnderside);
      g.addColorStop(1, pal.sareeBase);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) {
        const xc = (topPts[i - 1].x + topPts[i].x) * 0.5;
        const yc = (topPts[i - 1].y + topPts[i].y) * 0.5;
        ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, xc, yc);
      }
      ctx.lineTo(topPts[steps].x, topPts[steps].y);
      ctx.quadraticCurveTo(spine[steps].x + dir * 8, spine[steps].y + 4, botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) {
        const xc = (botPts[i + 1].x + botPts[i].x) * 0.5;
        const yc = (botPts[i + 1].y + botPts[i].y) * 0.5;
        ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, xc, yc);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 6.0;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      ctx.strokeStyle = pal.sareeDeep;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < steps; i++) ctx.lineTo(spine[i].x, spine[i].y + Math.sin(i * 0.8) * 3);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y);
      ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y);
      ctx.stroke();

      const beads = 7;
      for (let k = 0; k < beads; k++) {
        const f = (k + 0.5) / beads;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f);
        const by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        const swayB = Math.sin(t * 5.2 + k * 0.9) * 2.5;
        const px = bx + dir * 6 + swayB * 0.4;
        const py = by + 4 + swayB * 0.4;

        ctx.strokeStyle = '#E5A82E';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(bx, by); ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = '#FFF3B5';
        ctx.strokeStyle = '#7A4608';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. LUSH MULTI-TIER UNDULATING WAVY GODDESS BACK HAIR
    //     (Tucked cleanly behind ears — ZERO Square Corner & ZERO Dark Surfboard!)
    // ------------------------------------------------------------------------
    _drawWavySilkyBackHair(ctx, headPivot, headAng, pal, t, windBoost) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng * 0.40);

      const wind = MathUtils.clamp(Math.max(0.3, this.windStrength) + windBoost, 0.3, 2.4);
      const dir = this.windDirection;

      // Draws a lush, softly scalloped S-wave flowing hair tress tucked smoothly behind skull!
      const drawWavyTress = (ox, oy, topW, midW, len, phase, col, withRim) => {
        const steps = 12;
        const leftEdge = [];
        const rightEdge = [];
        const pushTotal = dir * (16 + wind * 38);

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          // Graceful undulating S-wave curl along hair length!
          const sCurl = Math.sin(u * 5.8 - t * (2.6 + windBoost * 1.8) + phase) * (6 + wind * 7) * Math.pow(u, 0.8);
          const cx = ox + pushTotal * Math.pow(u, 1.15) + sCurl;
          const cy = oy + len * u;

          // Smooth tapering width: tucked narrow inside skull at u=0 -> lush wavy volume mid -> soft curled tip!
          let halfW;
          if (u < 0.25) {
            halfW = MathUtils.lerp(topW * 0.5, midW * 0.5, MathUtils.smoothstep(0, 0.25, u));
          } else {
            const tap = MathUtils.smoothstep(0.25, 1.0, u);
            // Soft sinusoidal wave-scallop along outer thickness!
            halfW = MathUtils.lerp(midW * 0.5, 4.5, Math.pow(tap, 1.35)) * (1 + 0.14 * Math.sin(u * 10.5 + phase));
          }
          leftEdge.push({ x: cx - halfW, y: cy });
          rightEdge.push({ x: cx + halfW, y: cy });
        }

        const hg = ctx.createLinearGradient(ox, oy, ox + pushTotal, oy + len);
        hg.addColorStop(0, pal.hairDark);
        hg.addColorStop(0.40, col);
        hg.addColorStop(0.75, pal.hairMid);
        hg.addColorStop(1, pal.hairDark);

        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
        for (let i = 1; i <= steps; i++) {
          const xc = (leftEdge[i - 1].x + leftEdge[i].x) * 0.5;
          const yc = (leftEdge[i - 1].y + leftEdge[i].y) * 0.5;
          ctx.quadraticCurveTo(leftEdge[i - 1].x, leftEdge[i - 1].y, xc, yc);
        }
        // Soft Curled Silky Wave Tip (Neither needle spike nor flat square!)
        const tipL = leftEdge[steps], tipR = rightEdge[steps];
        ctx.quadraticCurveTo((tipL.x + tipR.x) * 0.5 + dir * 7, tipL.y + 11, tipR.x, tipR.y);
        for (let i = steps - 1; i >= 0; i--) {
          const xc = (rightEdge[i + 1].x + rightEdge[i].x) * 0.5;
          const yc = (rightEdge[i + 1].y + rightEdge[i].y) * 0.5;
          ctx.quadraticCurveTo(rightEdge[i + 1].x, rightEdge[i + 1].y, xc, yc);
        }
        ctx.closePath();
        ctx.fill();

        // Clipped Internal Layered Hair Strand Depth & Glossy Wave Highlights!
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = '#08060D';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.4;
        for (const frac of [-0.35, 0.05, 0.42]) {
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const sx = MathUtils.lerp(leftEdge[i].x, rightEdge[i].x, 0.5 + frac);
            const sy = leftEdge[i].y;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }

        // Soft Horizontal Silky Wave-Crest Gloss Bands
        ctx.strokeStyle = pal.hairHighlight;
        ctx.globalAlpha = 0.34;
        ctx.lineWidth = 3.6;
        ctx.lineCap = 'round';
        for (const idx of [4, 8]) {
          ctx.beginPath();
          ctx.moveTo(leftEdge[idx].x, leftEdge[idx].y);
          ctx.quadraticCurveTo((leftEdge[idx].x + rightEdge[idx].x) * 0.5, leftEdge[idx].y + 5, rightEdge[idx].x, rightEdge[idx].y);
          ctx.stroke();
        }

        if (withRim) {
          ctx.strokeStyle = pal.hairRim;
          ctx.globalAlpha = pal.rimAlpha * 0.45;
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(leftEdge[1].x, leftEdge[1].y);
          for (let i = 2; i <= steps; i++) ctx.lineTo(leftEdge[i].x, leftEdge[i].y);
          ctx.stroke();
        }
        ctx.restore();
      };

      // 4 Staggered Flowing Silky Wavy Tresses — ALL roots tucked neatly inside [-20, +20]!
      drawWavyTress(-8, -48, 28, 42, 206, 0.0, pal.hairDark, true);
      drawWavyTress(6,  -46, 28, 38, 192, 1.3, pal.hairMid,  false);
      drawWavyTress(-2, -46, 30, 44, 242, 0.7, pal.hairDark, true);
      drawWavyTress(-12,-42, 22, 30, 174, 2.2, pal.hairMid,  false);

      // Fresh White Jasmine / Mogra Gajra Peeking Gracefully Behind Hair Crown
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = '#C9BFA5';
      ctx.lineWidth = 0.8;
      for (let g = -24; g <= 24; g += 8.0) {
        const gy = -34 + Math.abs(g) * 0.28;
        ctx.beginPath();
        ctx.arc(g, gy, 4.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. CLASSICAL GODDESS HEAD (MIRRORED LOTUS EYES, LIPS, BINDI, CROWN)
    // ------------------------------------------------------------------------
    _drawClassicalFeminineHead(ctx, headPivot, headAng, pal, t, devotionalEyes, windBoost) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng);

      this._drawEarAndJhumka(ctx, -25, -28, -1, headAng, pal, t, windBoost);
      this._drawEarAndJhumka(ctx, 25, -28, 1, headAng, pal, t, windBoost);

      const faceGrad = ctx.createLinearGradient(-26, -54, 28, -8);
      faceGrad.addColorStop(0, pal.skinCelShadow);
      faceGrad.addColorStop(0.28, pal.skinBase);
      faceGrad.addColorStop(0.84, pal.skinWarm);
      faceGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = faceGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;

      ctx.beginPath();
      ctx.moveTo(0, -66);
      ctx.bezierCurveTo(22, -66, 28, -50, 26, -32);
      if (pal.hasVanariMuzzle) {
        ctx.bezierCurveTo(27, -17, 20, -3, 10, 4);
        ctx.quadraticCurveTo(0.5, 8, -9, 4);
        ctx.bezierCurveTo(-19, -3, -26, -17, -25, -32);
      } else {
        ctx.bezierCurveTo(25, -16, 17, -3, 8, 3);
        ctx.quadraticCurveTo(0.5, 7, -7, 3);
        ctx.bezierCurveTo(-16, -3, -24, -16, -25, -32);
      }
      ctx.bezierCurveTo(-27, -50, -21, -66, 0, -66);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.30;
      ctx.beginPath();
      ctx.moveTo(-30, -68); ctx.lineTo(-14, -68);
      ctx.bezierCurveTo(-20, -40, -18, -14, -6, 10);
      ctx.lineTo(-30, 10); ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.cheekBlush;
      ctx.beginPath();
      ctx.ellipse(-14, -22, 8.2, 4.8, 0.15, 0, Math.PI * 2);
      ctx.ellipse(16, -22, 8.2, 4.8, -0.15, 0, Math.PI * 2);
      ctx.fill();

      if (pal.hasVanariMuzzle) {
        const mzG = ctx.createRadialGradient(2, -14, 4, 1, -13, 24);
        mzG.addColorStop(0, pal.muzzleBase);
        mzG.addColorStop(0.68, pal.muzzleEdge);
        mzG.addColorStop(1, 'rgba(220, 153, 104, 0)');
        ctx.fillStyle = mzG;
        ctx.beginPath();
        ctx.moveTo(-18, -20);
        ctx.bezierCurveTo(-22, -6, -15, 7, 1, 8);
        ctx.bezierCurveTo(17, 7, 23, -6, 19, -20);
        ctx.quadraticCurveTo(1, -28, -18, -20);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-14, -20); ctx.quadraticCurveTo(-17, -10, -11, -3);
        ctx.moveTo(16, -20);  ctx.quadraticCurveTo(19, -10, 13, -3);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.72;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(24, -44);
      ctx.bezierCurveTo(26, -28, 22, -10, 8, 3);
      ctx.stroke();
      ctx.restore();

      if (pal.hasVanariMuzzle) {
        ctx.save();
        ctx.fillStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.42;
        ctx.beginPath();
        ctx.moveTo(-25, -22); ctx.lineTo(-29, -17); ctx.lineTo(-23, -14); ctx.lineTo(-27, -10); ctx.lineTo(-20, -8);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(26, -22); ctx.lineTo(30, -17); ctx.lineTo(24, -14); ctx.lineTo(28, -10); ctx.lineTo(21, -8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      this._drawDelicateNose(ctx, pal);
      this._drawFeminineLips(ctx, pal, devotionalEyes);
      this._drawMirroredKamalNayanEyes(ctx, pal, t, devotionalEyes);
      this._drawBindi(ctx, pal);
      this._drawFeminineFrontHairAndCrown(ctx, pal, t, windBoost);

      ctx.restore();
    }

    _drawEarAndJhumka(ctx, ex, ey, side, headAng, pal, t, windBoost) {
      ctx.save();
      ctx.translate(ex, ey);

      ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (pal.hasVanariMuzzle) {
        ctx.moveTo(0, -9);
        ctx.bezierCurveTo(side * 10, -14, side * 11, -2, side * 7, 7);
        ctx.quadraticCurveTo(side * 2, 11, -side * 1, 7);
      } else {
        ctx.moveTo(0, -8);
        ctx.bezierCurveTo(side * 8, -11, side * 9, -2, side * 6, 7);
        ctx.quadraticCurveTo(side * 2, 11, -side * 1, 7);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const swing = -headAng * 0.7 + Math.sin(t * (3.6 + windBoost * 2.0) + side) * (0.08 + windBoost * 0.06);
      ctx.save();
      ctx.translate(side * 3.5, 9);
      ctx.rotate(swing);

      const jg = ctx.createLinearGradient(-6, 0, 6, 16);
      jg.addColorStop(0, '#FFF8D4');
      jg.addColorStop(0.4, '#F8C94E');
      jg.addColorStop(1, '#9E610B');

      ctx.fillStyle = jg;
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-2.5, 3);
      ctx.quadraticCurveTo(-7.5, 10, -7, 14);
      ctx.lineTo(7, 14);
      ctx.quadraticCurveTo(7.5, 10, 2.5, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFDF5';
      for (const px of [-5, -1.7, 1.7, 5]) {
        ctx.beginPath();
        ctx.arc(px, 16.2, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.restore();
    }

    _drawDelicateNose(ctx, pal) {
      ctx.save();
      const nx = 1.2, ny = -22;

      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(nx - 1.2, ny - 13);
      ctx.lineTo(nx - 4.2, ny + 0.5);
      ctx.quadraticCurveTo(nx - 1, ny + 3.0, nx + 1.5, ny + 1);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.skinWarm;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(nx + 0.3, ny - 12);
      ctx.lineTo(nx + 1.2, ny - 0.5);
      ctx.stroke();

      const noseW = pal.hasVanariMuzzle ? 5.6 : 4.5;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(nx - noseW, ny + 0.4);
      ctx.quadraticCurveTo(nx - noseW * 0.45, ny + 3.2, nx + 0.8, ny + 2.0);
      ctx.quadraticCurveTo(nx + noseW * 0.78, ny + 3.0, nx + noseW + 0.6, ny + 0.2);
      ctx.stroke();

      ctx.fillStyle = '#FFF8CC';
      ctx.strokeStyle = '#9E610B';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(nx - noseW + 0.3, ny - 0.8, 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawFeminineLips(ctx, pal, devotionalBoost = 0) {
      ctx.save();
      const mx = 1.2, my = -9.2;
      const vis = this._curViseme;
      const smile = this._curExpr.smile + devotionalBoost * 0.22;

      const halfW = 10.6 * vis.width;
      const openH = 8.4 * vis.open;
      const cornerY = my - smile * 3.0 + (vis.round * 0.9);
      const upperArchY = my - 2.4 - vis.upperLift * 2.0;
      const lowerDropY = my + 3.4 + openH;

      if (openH > 0.7) {
        ctx.fillStyle = '#47101C';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.86, cornerY);
        ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.86, cornerY);
        ctx.quadraticCurveTo(mx, lowerDropY - 1.2, mx - halfW * 0.86, cornerY);
        ctx.closePath();
        ctx.fill();

        if (openH > 2.6) {
          ctx.fillStyle = '#B84658';
          ctx.beginPath();
          ctx.ellipse(mx, lowerDropY - 2.8, halfW * 0.44, Math.min(openH * 0.34, 3.0), 0, Math.PI, Math.PI * 2);
          ctx.fill();
        }
        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FFFDF7';
          ctx.beginPath();
          ctx.moveTo(mx - halfW * 0.66, cornerY - 0.1);
          ctx.quadraticCurveTo(mx, upperArchY + 1.9, mx + halfW * 0.66, cornerY - 0.1);
          ctx.lineTo(mx + halfW * 0.60, upperArchY + 3.8);
          ctx.quadraticCurveTo(mx, upperArchY + 4.4, mx - halfW * 0.60, upperArchY + 3.8);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath();
      ctx.moveTo(mx - halfW, cornerY);
      ctx.bezierCurveTo(mx - halfW * 0.42, upperArchY - 1.2, mx - 2.6, upperArchY - 2.2, mx, upperArchY - 0.6);
      ctx.bezierCurveTo(mx + 2.6, upperArchY - 2.2, mx + halfW * 0.42, upperArchY - 1.2, mx + halfW, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.5, mx - halfW, cornerY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.lipLower;
      ctx.beginPath();
      ctx.moveTo(mx - halfW * 0.86, cornerY + 0.3);
      ctx.quadraticCurveTo(mx, lowerDropY - 1.6, mx + halfW * 0.86, cornerY + 0.3);
      ctx.bezierCurveTo(mx + halfW * 0.52, lowerDropY + 2.5, mx - halfW * 0.52, lowerDropY + 2.5, mx - halfW * 0.86, cornerY + 0.3);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 232, 236, 0.55)';
      ctx.beginPath();
      ctx.ellipse(mx + 0.6, lowerDropY - 0.2, halfW * 0.34, 1.3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#6E1826';
      ctx.lineWidth = 1.15;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - halfW - 0.6, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.3, mx + halfW + 0.6, cornerY);
      ctx.stroke();

      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.26;
      ctx.beginPath();
      ctx.ellipse(mx, lowerDropY + 3.6, halfW * 0.38, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawMirroredKamalNayanEyes(ctx, pal, t, devotionalEyes = 0) {
      let blinkFactor = 0;
      if (this.blinkOverride !== null) {
        blinkFactor = MathUtils.clamp(this.blinkOverride, 0, 1);
      } else {
        const cycle = t % 4.1;
        if (cycle > 3.92) blinkFactor = Math.sin(((cycle - 3.92) / 0.18) * Math.PI);
      }

      const softClose = Math.max(blinkFactor, devotionalEyes * 0.62);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - softClose), 0.0, 1.02);
      const tej = Math.max(this._curExpr.tejGlow, this.auraIntensity * 0.8);

      const eyes = [
        { cx: -10.8, cy: -36.5, side: -1, browAng: this._curExpr.browL },
        { cx: 12.8,  cy: -36.5, side: 1,  browAng: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save();
        ctx.translate(E.cx, E.cy);
        ctx.scale(E.side, 1);

        const ew = 8.4;
        const eh = 4.8 * openFinal;

        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-ew, 0.9);
          ctx.bezierCurveTo(-ew * 0.35, -eh * 1.32, ew * 0.48, -eh * 1.32, ew, -1.0);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.08, -ew * 0.38, eh * 1.08, -ew, 0.9);
          ctx.closePath();

          const scGrad = ctx.createLinearGradient(0, -eh, 0, eh);
          scGrad.addColorStop(0, '#E8DBD4');
          scGrad.addColorStop(0.32, '#FFFFFF');
          scGrad.addColorStop(1, '#FAF2EC');
          ctx.fillStyle = scGrad;
          ctx.fill();
          ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.55;
          const irisR = 4.4;

          const irisG = ctx.createRadialGradient(px, py + 0.6, 0.7, px, py, irisR);
          if (tej > 0.55) {
            irisG.addColorStop(0, '#FFE799');
            irisG.addColorStop(0.45, '#994616');
            irisG.addColorStop(0.85, '#3A1508');
            irisG.addColorStop(1, '#1A0704');
          } else {
            irisG.addColorStop(0, pal.irisInner);
            irisG.addColorStop(0.65, pal.irisOuter);
            irisG.addColorStop(1, '#0F0606');
          }

          ctx.fillStyle = irisG;
          ctx.beginPath();
          ctx.arc(px, py, irisR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#0D0608';
          ctx.beginPath();
          ctx.arc(px, py, 2.05, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px + 1.45 * E.side, py - 1.35, 1.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.arc(px - 1.35 * E.side, py + 1.3, 0.68, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.restore();

          ctx.strokeStyle = '#14090C';
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew, 0.9);
          ctx.bezierCurveTo(-ew * 0.35, -eh * 1.36, ew * 0.48, -eh * 1.34, ew, -1.0);
          ctx.quadraticCurveTo(ew + 2.0, -1.8, ew + 3.0, -2.6);
          ctx.stroke();

          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(ew * 0.62, -eh * 0.85); ctx.lineTo(ew * 0.82 + 1.2, -eh * 1.15 - 1.0);
          ctx.moveTo(ew * 0.84, -eh * 0.45); ctx.lineTo(ew * 1.04 + 1.4, -eh * 0.70 - 1.0);
          ctx.stroke();

          ctx.strokeStyle = pal.skinDeepShadow;
          ctx.lineWidth = 0.9;
          ctx.globalAlpha = 0.36;
          ctx.beginPath();
          ctx.moveTo(-ew * 0.55, 1.4);
          ctx.quadraticCurveTo(0, eh * 1.10, ew * 0.82, -0.2);
          ctx.stroke();

          ctx.globalAlpha = 0.38;
          ctx.beginPath();
          ctx.moveTo(-ew * 0.65, -eh - 1.3);
          ctx.quadraticCurveTo(0, -eh - 3.0, ew * 0.72, -eh - 1.5);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = '#180A0E';
          ctx.lineWidth = 2.0;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew, 0.6);
          ctx.quadraticCurveTo(0, 3.2, ew + 2.2, -0.5);
          ctx.stroke();
        }

        const raise = -this._curExpr.browRaise * 2.8;
        const innerDip = E.browAng * 3.6;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath();
        ctx.moveTo(-7.2, -7.8 + raise + innerDip);
        ctx.quadraticCurveTo(2.2, -12.0 + raise - E.browAng * 1.0, 10.6, -7.6 + raise - innerDip * 0.35);
        ctx.quadraticCurveTo(2.0, -9.8 + raise - E.browAng * 0.7, -7.2, -5.9 + raise + innerDip);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    _drawBindi(ctx, pal) {
      ctx.save();
      const bx = 1.0, by = -45.0;
      ctx.fillStyle = pal.bindiColor;
      ctx.beginPath();
      ctx.moveTo(bx, by - 4.4);
      ctx.quadraticCurveTo(bx + 2.4, by, bx, by + 3.0);
      ctx.quadraticCurveTo(bx - 2.4, by, bx, by - 4.4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFE47A';
      ctx.beginPath();
      ctx.arc(bx, by - 5.8, 1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawFeminineFrontHairAndCrown(ctx, pal, t, windBoost) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.3, this.windStrength) + windBoost, 0.3, 2.2);
      const dir = this.windDirection;

      const crownPath = () => {
        ctx.beginPath();
        ctx.moveTo(-29, -25);
        ctx.bezierCurveTo(-35, -52, -23, -76, 0, -76);
        ctx.bezierCurveTo(23, -76, 35, -52, 30, -25);
        ctx.quadraticCurveTo(25, -48, 13, -56);
        ctx.quadraticCurveTo(2, -62, 0.8, -64);
        ctx.quadraticCurveTo(-1, -62, -12, -56);
        ctx.quadraticCurveTo(-24, -48, -29, -25);
        ctx.closePath();
      };

      const crownG = ctx.createLinearGradient(-34, -74, 34, -30);
      crownG.addColorStop(0, pal.hairDark);
      crownG.addColorStop(0.50, pal.hairMid);
      crownG.addColorStop(1, pal.hairDark);

      crownPath();
      ctx.fillStyle = crownG;
      ctx.fill();

      ctx.save();
      crownPath();
      ctx.clip();

      ctx.strokeStyle = pal.hairHighlight;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.56;
      ctx.beginPath();
      ctx.arc(-5, -52, 18, -Math.PI * 0.82, -Math.PI * 0.54);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5, -52, 18, -Math.PI * 0.46, -Math.PI * 0.18);
      ctx.stroke();

      ctx.strokeStyle = pal.hairRim;
      ctx.globalAlpha = pal.rimAlpha * 0.65;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(8, -75);
      ctx.bezierCurveTo(24, -72, 34, -52, 29, -25);
      ctx.stroke();
      ctx.restore();

      const wisps = [
        { x: -26, y: -34, len: 30, curve: -5, ph: 0.3 },
        { x: 27,  y: -34, len: 28, curve: 6,  ph: 1.4 }
      ];
      ctx.strokeStyle = pal.hairDark;
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      for (const W of wisps) {
        const s = Math.sin(t * (3.8 + windBoost * 2.0) + W.ph) * (2.5 + wind * 4) + dir * wind * 3.5;
        ctx.beginPath();
        ctx.moveTo(W.x, W.y);
        ctx.quadraticCurveTo(W.x + W.curve + s * 0.4, W.y + W.len * 0.5, W.x + W.curve * 0.5 + s, W.y + W.len);
        ctx.stroke();
      }

      const goldG = ctx.createLinearGradient(-26, -98, 26, -52);
      goldG.addColorStop(0, '#9E610B');
      goldG.addColorStop(0.32, '#FAD058');
      goldG.addColorStop(0.55, '#FFFAD8');
      goldG.addColorStop(0.82, '#C98216');
      goldG.addColorStop(1, '#7A4606');

      ctx.strokeStyle = goldG;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(1.0, -74);
      ctx.lineTo(1.0, -58);
      ctx.stroke();

      ctx.strokeStyle = '#FFF5D0';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([2.2, 2.2]);
      ctx.beginPath();
      ctx.moveTo(1.0, -62); ctx.quadraticCurveTo(-15, -60, -27, -46);
      ctx.moveTo(1.0, -62); ctx.quadraticCurveTo(16, -60, 28, -46);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = goldG;
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(1.0, -55.5, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.borderAccent;
      ctx.beginPath();
      ctx.arc(1.0, -55.5, 2.1, 0, Math.PI * 2);
      ctx.fill();

      if (pal.crownType === 'apsara_lotus') {
        ctx.save();
        ctx.fillStyle = goldG;
        ctx.strokeStyle = '#5C3204';
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.moveTo(-26, -63);
        ctx.quadraticCurveTo(0.8, -73, 27, -63);
        ctx.lineTo(25, -70);
        ctx.quadraticCurveTo(0.8, -80, -24, -70);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        for (const sx of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sx * 7, -72);
          ctx.quadraticCurveTo(sx * 16, -92, sx * 22, -74);
          ctx.quadraticCurveTo(sx * 14, -76, sx * 7, -72);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(sx * 3, -76);
          ctx.quadraticCurveTo(sx * 11, -100, sx * 13, -78);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(-9, -74);
        ctx.bezierCurveTo(-11, -92, -4, -104, 0.8, -110);
        ctx.bezierCurveTo(6, -104, 12, -92, 10, -74);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#E83A76';
        ctx.beginPath();
        ctx.ellipse(0.8, -87, 3.6, 5.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFDF5';
        ctx.beginPath();
        ctx.arc(0.8, -110, 2.2, 0, Math.PI * 2);
        ctx.arc(-14, -84, 1.8, 0, Math.PI * 2);
        ctx.arc(15.5, -84, 1.8, 0, Math.PI * 2);
        ctx.arc(-22, -71, 1.6, 0, Math.PI * 2);
        ctx.arc(23, -71, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (pal.crownType === 'sumeru_tiara') {
        ctx.save();
        ctx.fillStyle = goldG;
        ctx.strokeStyle = '#522C03';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-24, -64);
        ctx.quadraticCurveTo(-18, -81, -11, -76);
        ctx.quadraticCurveTo(-5, -91, 0.8, -96);
        ctx.quadraticCurveTo(7, -91, 13, -76);
        ctx.quadraticCurveTo(20, -81, 25, -64);
        ctx.quadraticCurveTo(0.8, -72, -24, -64);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#C71422';
        ctx.beginPath();
        ctx.arc(0.8, -81, 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFDF5';
        ctx.beginPath();
        ctx.arc(-11, -73, 1.9, 0, Math.PI * 2);
        ctx.arc(12.5, -73, 1.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 12. GRACEFUL CLASSICAL HANDS, NAMASKAR & GLOWING NAVJAT BALAK BUNDLE
    // ------------------------------------------------------------------------
    _drawUnifiedFeminineNamaskar(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.45 + 0.04);

      const backFill = this._makeSkinGrad(ctx, 4, -18, 32, pal, true);
      const frontFill = this._makeSkinGrad(ctx, -4, -18, 32, pal, false);

      ctx.fillStyle = backFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.65;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-1, 6);
      ctx.quadraticCurveTo(8, 5, 11, -5);
      ctx.bezierCurveTo(13, -18, 10, -34, 5, -42);
      ctx.quadraticCurveTo(1, -44, -1, -36);
      ctx.lineTo(-3, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.moveTo(-8, 5);
      ctx.bezierCurveTo(-12, -4, -9, -20, -3, -36);
      ctx.quadraticCurveTo(1, -44, 4, -41);
      ctx.bezierCurveTo(7, -28, 7, -12, 4, 4);
      ctx.quadraticCurveTo(-2, 10, -8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.moveTo(-7, 3);
      ctx.quadraticCurveTo(-12, -7, -9, -19);
      ctx.quadraticCurveTo(-5, -21, -3, -12);
      ctx.quadraticCurveTo(-3, -1, -7, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawGracefulHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-handAng);

      const fill = this._makeSkinGrad(ctx, 0, 10, 26, pal, isBack);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';

      if (pose === 'namaskar_prep') {
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath();
        ctx.moveTo(-6, -2);
        ctx.bezierCurveTo(-9, 9, -6, 22, -1, 30);
        ctx.quadraticCurveTo(5, 31, 7, 21);
        ctx.bezierCurveTo(9, 10, 8, 2, 6, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'command_stop' || pose === 'open_alert') {
        ctx.beginPath();
        ctx.moveTo(-5.5, -2);
        ctx.lineTo(-8.5, 9);
        ctx.quadraticCurveTo(-14, 13, -11.5, 18);
        ctx.quadraticCurveTo(-7.5, 18, -5, 12);
        ctx.lineTo(-4.5, 27);
        ctx.quadraticCurveTo(-1.2, 30, 0.5, 23);
        ctx.lineTo(2.5, 28);
        ctx.quadraticCurveTo(5.8, 28, 6.2, 20);
        ctx.lineTo(9, 22);
        ctx.quadraticCurveTo(11.5, 18, 7.5, 8);
        ctx.lineTo(5.5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'hold_pallu' || pose === 'cradle_hold') {
        ctx.beginPath();
        ctx.moveTo(-5.5, -2);
        ctx.bezierCurveTo(-9, 7, -6.5, 18, 1, 20);
        ctx.bezierCurveTo(8.5, 18, 10, 9, 5.5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'mudra_dance') {
        ctx.beginPath();
        ctx.moveTo(-5, -2);
        ctx.quadraticCurveTo(-11, 6, -12, 14);
        ctx.quadraticCurveTo(-8.5, 16, -4.5, 10);
        ctx.quadraticCurveTo(-5.5, 21, -2.5, 27);
        ctx.quadraticCurveTo(0, 27, 1, 18);
        ctx.quadraticCurveTo(4, 25, 6.5, 24);
        ctx.quadraticCurveTo(7.5, 17, 5.5, 11);
        ctx.quadraticCurveTo(11, 15, 12, 10);
        ctx.quadraticCurveTo(10, 4, 5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-5, -2);
        ctx.bezierCurveTo(-8, 7, -6.5, 18, -2.5, 26);
        ctx.quadraticCurveTo(1, 28, 2.8, 21);
        ctx.lineTo(5.5, 24);
        ctx.quadraticCurveTo(9, 22, 7.5, 9);
        ctx.lineTo(5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawGlowingNavjatBundle(ctx, cx, cy, t) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.14);
      const pulse = 1 + Math.sin(t * 3.8) * 0.08;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const ag = ctx.createRadialGradient(0, 0, 8, 0, 0, 72 * pulse);
      ag.addColorStop(0, 'rgba(255, 246, 185, 0.92)');
      ag.addColorStop(0.45, 'rgba(255, 198, 68, 0.55)');
      ag.addColorStop(1, 'rgba(255, 150, 20, 0)');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(0, 0, 72 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const swG = ctx.createLinearGradient(-34, -14, 34, 22);
      swG.addColorStop(0, '#FFE47A');
      swG.addColorStop(0.5, '#F5A623');
      swG.addColorStop(1, '#C45808');
      ctx.fillStyle = swG;
      ctx.strokeStyle = '#6B2404';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(2, 4, 38, 19, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const faceG = ctx.createRadialGradient(-16, -5, 2, -16, -2, 15);
      faceG.addColorStop(0, '#FFF2B8');
      faceG.addColorStop(0.6, '#F7C96B');
      faceG.addColorStop(1, '#D4913B');
      ctx.fillStyle = faceG;
      ctx.beginPath();
      ctx.arc(-16, -2, 13.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#3A1708';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-20, -3, 2.8, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-11, -3, 2.8, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-15.5, 2.5, 2.6, 0.2, Math.PI - 0.2);
      ctx.stroke();

      ctx.strokeStyle = '#181018';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(-16, -12, 3.2, 0.3, Math.PI * 1.4);
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 13. SHADED FUR-TUFTED VANARI TAIL, HALO, VFX & GOLD ORNAMENTS
    // ------------------------------------------------------------------------
    _drawFeminineVanariTail(ctx, hip, pal, t, seatedFactor) {
      ctx.save();
      const segs = 9, segLen = 23, pts = [];
      let cx = hip.x - 16, cy = hip.y + 18, ang = -1.16;
      pts.push({ x: cx, y: cy, w: 7.4 });

      for (let i = 1; i <= segs; i++) {
        const f = i / segs;
        ang += 0.38 * f + Math.sin(t * 2.5 - i * 0.62) * 0.12 * f;
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        if (seatedFactor > 0.5) cy = Math.min(cy, -10);
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(7.2, 3.2, f) });
      }

      const lp = [], rp = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rp.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      const tailFill = this._makeSkinGrad(ctx, pts[4].x, pts[4].y, 75, pal, true);
      ctx.fillStyle = tailFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i < lp.length; i++) {
        const xc = (lp[i - 1].x + lp[i].x) * 0.5;
        const yc = (lp[i - 1].y + lp[i].y) * 0.5;
        ctx.quadraticCurveTo(lp[i - 1].x, lp[i - 1].y, xc, yc);
      }
      const tip = pts[segs];
      ctx.lineTo(tip.x, tip.y);
      for (let i = rp.length - 1; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.45;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lp[1].x, lp[1].y);
      for (let i = 2; i < lp.length; i++) ctx.lineTo(lp[i].x, lp[i].y);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const tipPrev = pts[segs - 1];
      const tipAng = Math.atan2(tip.y - tipPrev.y, tip.x - tipPrev.x);
      ctx.save();
      ctx.translate(tip.x, tip.y);
      ctx.rotate(tipAng);
      ctx.fillStyle = pal.skinCelShadow;
      ctx.beginPath();
      ctx.moveTo(-3, -3.5);
      ctx.quadraticCurveTo(8, -7.5, 17, -0.5);
      ctx.quadraticCurveTo(8, 7.5, -3, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawSwargiyaHalo(ctx, center, pal, t) {
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.globalCompositeOperation = 'screen';

      const g = ctx.createRadialGradient(0, 0, 14, 0, 0, 82);
      g.addColorStop(0, 'rgba(255, 250, 210, 0.78)');
      g.addColorStop(0.55, 'rgba(255, 215, 115, 0.34)');
      g.addColorStop(1, 'rgba(255, 190, 70, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 82, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(t * 0.25);
      ctx.strokeStyle = 'rgba(255, 240, 165, 0.78)';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(0, 0, 58, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1.1;
      for (let i = 0; i < 16; i++) {
        ctx.save();
        ctx.rotate((i / 16) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -58);
        ctx.quadraticCurveTo(5, -66, 0, -72);
        ctx.quadraticCurveTo(-5, -66, 0, -58);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawDivineRadianceBack(ctx, chest, intensity, pal, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.4) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 20, chest.x, chest.y - 20, 270 * pulse);
      g.addColorStop(0, `rgba(255, 244, 196, ${0.48 * intensity})`);
      g.addColorStop(0.5, `rgba(255, 204, 108, ${0.24 * intensity})`);
      g.addColorStop(1, 'rgba(255, 180, 60, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(chest.x, chest.y - 20, 270 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawForegroundSparklesAndWind(ctx, chest, pal, t, aura, windBoost) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const count = pal.hasHaloDefault ? 16 : 10;
      for (let i = 0; i < count; i++) {
        const seed = i + 3;
        const life = (t * (0.45 + MathUtils.hash(seed * 3) * 0.5) + MathUtils.hash(seed * 9)) % 1.0;
        const sx = chest.x + (MathUtils.hash(seed * 13) - 0.5) * 240 + Math.sin(t * 2.5 + i) * 14;
        const sy = chest.y + 180 - life * 440;
        const a = Math.sin(life * Math.PI) * Math.max(aura, 0.45) * 0.85;
        const r = 1.6 + MathUtils.hash(seed * 19) * 2.4;
        ctx.fillStyle = `rgba(255, 245, 195, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (windBoost > 0.75) {
        const str = MathUtils.clamp((windBoost - 0.75) * 0.9, 0, 1);
        for (let w = 0; w < 5; w++) {
          const wy = chest.y - 110 + w * 68;
          const prog = (t * (1.8 + w * 0.25) + w * 0.31) % 1.0;
          const x0 = 240 - prog * 540;
          const g = ctx.createLinearGradient(x0, wy, x0 - 150, wy - 20);
          g.addColorStop(0, 'rgba(220, 244, 255, 0)');
          g.addColorStop(0.5, `rgba(220, 244, 255, ${0.42 * str})`);
          g.addColorStop(1, 'rgba(220, 244, 255, 0)');
          ctx.strokeStyle = g;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(x0, wy);
          ctx.quadraticCurveTo(x0 - 75, wy - 22 * Math.sin(t * 4 + w), x0 - 150, wy - 8);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawGroundShadow(ctx, cx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, 0, 10, cx, 0, 108 * p.shadowScale);
      grad.addColorStop(0, `rgba(18, 8, 6, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(18, 8, 6, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 6, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, 2, 108 * p.shadowScale, 19 * p.shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawGoldBand(ctx, cx, cy, width, height, withGem, gemCol) {
      ctx.save();
      const hw = width * 0.5, hh = height * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#784406');
      g.addColorStop(0.28, '#F8C94E');
      g.addColorStop(0.54, '#FFF9D8');
      g.addColorStop(0.82, '#C98216');
      g.addColorStop(1, '#633604');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx - hw, cy - hh, width, height, 3);
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      if (withGem) {
        ctx.fillStyle = gemCol || '#CC141E';
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(hh * 0.65, 2.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawKamarbandh(ctx, cx, cy, width, pal, t) {
      this._drawGoldBand(ctx, cx, cy, width, 9.5, true, pal.borderAccent);
      ctx.save();
      ctx.strokeStyle = '#FAD058';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - width * 0.44, cy + 4);
      ctx.quadraticCurveTo(cx - width * 0.22, cy + 16, cx, cy + 5);
      ctx.quadraticCurveTo(cx + width * 0.22, cy + 16, cx + width * 0.44, cy + 4);
      ctx.stroke();

      ctx.fillStyle = '#FFFDF5';
      for (const px of [cx - width * 0.22, cx, cx + width * 0.22]) {
        ctx.beginPath();
        ctx.arc(px, px === cx ? cy + 8 : cy + 12, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 14. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharAnjana = CharAnjana;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Anjana = CharAnjana;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharAnjana;
  }
})(typeof window !== 'undefined' ? window : globalThis);