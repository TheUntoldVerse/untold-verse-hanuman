/**
 * ============================================================================
 * FILE 5: char_bal_hanuman.js — DIVYA BAL HANUMAN (STUDIO-GRADE 2D VECTOR RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Script Fidelity (Part 7):
 *   - Exact Valmiki Ramayana Complexion: Luminous Ripe Golden Paddy Ear Glow
 *     ("पके हुए सुनहरे धान की बाली के समान आभा") + Soft Golden Aura!
 *   - Adorable 3.4-Head Chubby Divine Toddler Proportions (Big Round Expressive
 *     Head, Plump Rosy Cheeks, Soft Rounded Baby Tummy, Chubby Limbs, Curly Tail)
 *   - Lush Baby Hair with Bouncy Forehead Curl (Latt) & Tied Top-Knot (Shikha)
 *   - Huge Mirrored Sparkling Innocent Eyes with Optional Red-Surya Reflection
 *     Glints & Animated Sparkling Tears for 'hungry_cry'!
 *   - Crimson-Saffron Kaupin/Langot with Gold Zari, Golden Kardhani Waist-Chain
 *     with Hanging Ghungroo Bells, Miniature Bal-Pendant & Ghungroo Payal!
 *   - Full Choreographed 'crouch_and_leap' (Squash Crouch -> Ground Shockwave
 *     -> Supersonic Skyward Launch!) + 'sky_soar_fruit' Comet Flight!
 *
 * Built with ALL Locked Studio Rules (Zero Regressions):
 *   - Locked-Branch Deterministic 2-Bone IK (ZERO elbow snaps!)
 *   - 2-Pass Seamless Plump Limb Skinning (ZERO elbow/knee/shoulder/neck cuts!)
 *   - Pure Pendulum FK for Standing & Toddler Walk + Split-Layer Front Namaskar
 *   - 100% Deterministic Time-Based Physics (Browser Direct 60fps Export Ready)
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
      const dir = bendDir >= 0 ? 1 : -1;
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

      return { upperAng, lowerAng, mid, end };
    }
  };

  // --------------------------------------------------------------------------
  // 2. GOLDEN PADDY-EAR LIGHTING PALETTES (EXACT VALMIKI RAMAYANA DESCRIPTION!)
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    cave_warmth: {
      skinBase: '#F2BF66',      // Pake hue sunahare dhaan ki baali (Ripe Golden Paddy!)
      skinWarm: '#FFE89E',
      skinCelShadow: '#CC8B33',
      skinDeepShadow: '#915614',
      outline: '#4A240A',
      muzzleBase: '#FFE7A8',
      cheekBlush: 'rgba(235, 98, 78, 0.28)',
      lipUpper: '#B54F38',
      lipLower: '#D97255',
      rimColor: '#FFF3B0',
      rimAlpha: 0.90,
      hairDark: '#120E16',
      hairMid: '#261D2C',
      hairHighlight: '#6E5A75',
      hairRim: '#FFD875',
      langotLight: '#FF6B2B',
      langotBase: '#D92E14',
      langotShadow: '#8F1406',
      zariGold: '#FFE373'
    },
    surya_crimson: {
      skinBase: '#F5B85B',
      skinWarm: '#FFE294',
      skinCelShadow: '#CC7E29',
      skinDeepShadow: '#8F4A0E',
      outline: '#4A1F08',
      muzzleBase: '#FFE2A1',
      cheekBlush: 'rgba(242, 88, 62, 0.34)',
      lipUpper: '#B84730',
      lipLower: '#DE6A4C',
      rimColor: '#FF9E5E',      // Crimson-Orange Rising Surya Backlight!
      rimAlpha: 0.96,
      hairDark: '#140C12',
      hairMid: '#2B181E',
      hairHighlight: '#8F4E42',
      hairRim: '#FF8C42',
      langotLight: '#FF7836',
      langotBase: '#E03314',
      langotShadow: '#941505',
      zariGold: '#FFE87A'
    },
    golden_glory: {
      skinBase: '#F7C96A',
      skinWarm: '#FFF0AD',
      skinCelShadow: '#D49535',
      skinDeepShadow: '#945B12',
      outline: '#4A2408',
      muzzleBase: '#FFF0B8',
      cheekBlush: 'rgba(235, 102, 82, 0.26)',
      lipUpper: '#B5523A',
      lipLower: '#DB7658',
      rimColor: '#FFF8BF',
      rimAlpha: 0.94,
      hairDark: '#120E15',
      hairMid: '#271E29',
      hairHighlight: '#7D666E',
      hairRim: '#FFE07A',
      langotLight: '#FF7530',
      langotBase: '#DB3014',
      langotShadow: '#911405',
      zariGold: '#FFE678'
    },
    divine_awakening: {
      skinBase: '#FAD270',
      skinWarm: '#FFF8C4',
      skinCelShadow: '#D99930',
      skinDeepShadow: '#995E0E',
      outline: '#4D2506',
      muzzleBase: '#FFF6C9',
      cheekBlush: 'rgba(240, 108, 82, 0.25)',
      lipUpper: '#B85438',
      lipLower: '#DE7A58',
      rimColor: '#FFFBD1',
      rimAlpha: 0.98,
      hairDark: '#140E12',
      hairMid: '#2C1E22',
      hairHighlight: '#967248',
      hairRim: '#FFF08F',
      langotLight: '#FF8436',
      langotBase: '#E63812',
      langotShadow: '#991804',
      zariGold: '#FFED85'
    }
  };

  // Cute Expressive Baby Lip-Sync Visemes
  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.02, width: 0.90, round: 0.10, teeth: 0.0 },
    A:    { open: 0.92, width: 1.08, round: 0.26, teeth: 0.55 },
    E:    { open: 0.48, width: 1.18, round: 0.0,  teeth: 0.65 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.50 },
    O:    { open: 0.78, width: 0.62, round: 0.95, teeth: 0.20 },
    U:    { open: 0.46, width: 0.52, round: 1.0,  teeth: 0.08 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.70 }
  };

  // Adorable Expressive Toddler Emotions (Part 7 Story Arc!)
  const EXPRESSIONS = {
    innocent_joy:    { browL: -0.06, browR: -0.06, browRaise: 0.16,  eyeOpen: 0.96, smile: 0.72, cry: 0.0, wonder: 0.0 },
    hungry_crying:   { browL: -0.58, browR: -0.58, browRaise: 0.34,  eyeOpen: 0.22, smile: -0.85,cry: 1.0, wonder: 0.0 },
    surya_wonder:    { browL: -0.08, browR: -0.08, browRaise: 0.50,  eyeOpen: 1.12, smile: 0.45, cry: 0.0, wonder: 1.0 },
    determined_leap: { browL: 0.48,  browR: 0.48,  browRaise: -0.10, eyeOpen: 0.96, smile: 0.30, cry: 0.0, wonder: 0.5 },
    playful_giggle:  { browL: -0.05, browR: -0.05, browRaise: 0.22,  eyeOpen: 0.12, smile: 0.95, cry: 0.0, wonder: 0.0 },
    serene_bhakti:   { browL: 0.0,   browR: 0.0,   browRaise: 0.06,  eyeOpen: 0.35, smile: 0.42, cry: 0.0, wonder: 0.0 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharBalHanuman
  // --------------------------------------------------------------------------
  class CharBalHanuman {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'cave_warmth';
      this.showPaddyAura = options.showPaddyAura !== undefined ? options.showPaddyAura : true;
      this.showJaneu = options.showJaneu !== undefined ? options.showJaneu : true;
      this.showSuryaGlint = options.showSuryaGlint !== undefined ? options.showSuryaGlint : false;

      this.action = options.action || 'cave_play_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.6;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'innocent_joy';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.55;
      this.breathRate = options.breathRate || 2.3;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePoseForAction(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '👶✨ Bal Hanuman',
        standingHeight: 388,
        faceLocalY: -292,
        seatedFaceLocalY: -212,
        actions: [
          'cave_play_idle', 'hungry_cry', 'spot_surya_wonder',
          'crouch_and_leap', 'sky_soar_fruit', 'happy_stand_idle',
          'toddle_walk', 'namaskar'
        ],
        expressions: [
          'innocent_joy', 'hungry_crying', 'surya_wonder',
          'determined_leap', 'playful_giggle', 'serene_bhakti'
        ],
        lightings: ['cave_warmth', 'surya_crimson', 'golden_glory', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showPaddyAura', label: 'Show Golden Paddy Glow Aura' },
          { key: 'showJaneu', label: 'Show Tiny Sacred Janeu' },
          { key: 'showSuryaGlint', label: 'Show Red Sun Reflection in Eyes' }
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
      if (options.expression !== undefined) this.expression = options.expression;
      if (options.auraIntensity !== undefined) this.auraIntensity = options.auraIntensity;

      // Smart default expressive pairing in Studio (overridable anytime!)
      if (!options.keepExpression) {
        if (actionName === 'hungry_cry') this.expression = 'hungry_crying';
        else if (actionName === 'spot_surya_wonder') this.expression = 'surya_wonder';
        else if (actionName === 'crouch_and_leap' || actionName === 'sky_soar_fruit') this.expression = 'determined_leap';
        else if (actionName === 'namaskar') this.expression = 'serene_bhakti';
        else if (this.expression === 'hungry_crying') this.expression = 'innocent_joy';
      }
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

      const smooth = MathUtils.clamp(dt * 9.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const targetExpr = EXPRESSIONS[this.expression] || EXPRESSIONS.innocent_joy;
      for (const k in this._curExpr) {
        this._curExpr[k] = MathUtils.lerp(this._curExpr[k], targetExpr[k], smooth);
      }

      const lipSmooth = MathUtils.clamp(dt * 18.0, 0.05, 1.0);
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
    // 4. POSE & ACTION STATE MACHINE (8 ADORABLE & EPIC PART 7 ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -124,           // Standing chubby toddler hip height
        torsoTilt: 0.02,
        headTilt: 0.0,
        headNodY: 0,
        seatedFactor: 0.0,    // 1.0 = adorable seated cave toddler!
        seatKick: 0.0,        // Playful/crying baby foot wiggle!

        rUseFK: 1.0,
        rUpperArm: -0.24,
        rLowerArm: 0.04,
        rTargetX: -54,
        rTargetY: -126,
        rBendDir: -1,
        rHandPose: 'open_cute',

        lUseFK: 1.0,
        lUpperArm: 0.22,
        lLowerArm: 0.36,
        lTargetX: 56,
        lTargetY: -126,
        lBendDir: -1,
        lHandPose: 'open_cute',
        lForearmFront: false,

        rThigh: -0.18,
        rShin: -0.04,
        lThigh: 0.20,
        lShin: 0.06,
        footPoint: 0.0,

        tailBaseAngle: -1.15,
        tailCurl: 0.85,
        tailWagSpeed: 3.4,

        // Special Part 7 Visual Drivers
        cryShake: 0.0,
        forceCry: 0.0,
        suryaLookBoost: 0.0,
        launchShock: 0.0,     // 0..1 expanding golden ground shockwave on supersonic leap!
        cometTrail: 0.0,      // 0..1 supersonic golden flight trail & speed lines!
        namaskarFactor: 0.0,
        devotionalEyes: 0.0,

        shadowScale: 1.0,
        shadowAlpha: 0.36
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

    _computePoseForAction(actionName, t, elapsed) {
      const p = this._basePose();
      const bounce = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 1.4);

      switch (actionName) {
        // --------------------------------------------------------------------
        // 1. CAVE PLAY IDLE (Happy Glowing Golden Baby Sitting in Cave — PART 7!)
        // --------------------------------------------------------------------
        case 'cave_play_idle': {
          p.seatedFactor = 1.0;
          p.hipY = -44 + Math.abs(bounce) * 3.5;
          p.torsoTilt = sway * 0.04;
          p.headTilt = -sway * 0.05;
          p.seatKick = Math.sin(t * 3.6) * 0.45;

          // Playful bouncing baby arms (Right hand waving cheerfully, left resting on thigh!)
          p.rUseFK = 1.0;
          p.rUpperArm = -0.45 + Math.sin(t * 3.2) * 0.16;
          p.rLowerArm = p.rUpperArm + 0.55 + Math.cos(t * 3.2) * 0.18;
          p.rHandPose = 'open_cute';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.65 + Math.sin(t * 3.8) * 0.18;
          p.lLowerArm = p.lUpperArm + 0.95 + Math.sin(t * 5.2) * 0.25;
          p.lHandPose = 'open_cute';

          p.tailBaseAngle = -1.35;
          p.tailCurl = 0.95;
          p.tailWagSpeed = 5.0;
          p.shadowScale = 1.24;
          break;
        }

        // --------------------------------------------------------------------
        // 2. HUNGRY CRY ("भूख से व्याकुल होकर रोने लगा" — PART 7!)
        // --------------------------------------------------------------------
        case 'hungry_cry': {
          const sob = Math.sin(t * 9.0);
          p.seatedFactor = 1.0;
          p.hipY = -44 + Math.abs(sob) * 3.0;
          p.torsoTilt = -0.04 + sob * 0.03;
          p.headTilt = -0.10 + Math.sin(t * 6.5) * 0.05;
          p.cryShake = 1.0;
          p.forceCry = 1.0;
          p.seatKick = Math.sin(t * 9.5) * 1.0; // Energetic frustrated baby foot kicks!

          // Right chubby fist rubbing near chubby cheek; Left chubby fist waving up crying!
          p.rUseFK = 0.0;
          p.rTargetX = -46 + sob * 3;
          p.rTargetY = -176 + Math.cos(t * 9.0) * 5;
          p.rBendDir = -1;
          p.rHandPose = 'fist_cute';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.92 + sob * 0.22;
          p.lLowerArm = p.lUpperArm + 0.88 - sob * 0.25;
          p.lHandPose = 'fist_cute';

          p.tailBaseAngle = -1.55;
          p.tailWagSpeed = 7.5;
          p.shadowScale = 1.24;
          break;
        }

        // --------------------------------------------------------------------
        // 3. SPOT SURYA WONDER ("लाल सूर्य को पका हुआ लाल फल समझा!" — PART 7!)
        // --------------------------------------------------------------------
        case 'spot_surya_wonder': {
          const reach = Math.sin(t * 3.8) * 5;
          p.seatedFactor = 1.0;
          p.hipY = -46 + Math.abs(bounce) * 2.5;
          p.torsoTilt = 0.08;
          p.headTilt = -0.22; // Looking eagerly UPWARD-RIGHT at the glowing Red Sun!
          p.suryaLookBoost = 1.0;
          p.seatKick = Math.sin(t * 4.5) * 0.55;

          // Both tiny chubby arms reaching joyfully SKYWARD-RIGHT toward the "ripe red fruit"!
          p.rUseFK = 1.0;
          p.rUpperArm = -0.28;
          p.rLowerArm = 2.02 + reach * 0.012; // Forearm reaching eagerly up-right past cheek (NO face cover!)
          p.rHandPose = 'grab_fruit';

          p.lUseFK = 1.0;
          p.lUpperArm = 2.08 + reach * 0.015;
          p.lLowerArm = 2.38 + reach * 0.018; // Reaching eagerly high toward rising Sun!
          p.lHandPose = 'grab_fruit';

          p.tailBaseAngle = -1.15;
          p.tailCurl = 1.05;
          p.tailWagSpeed = 6.5;
          p.shadowScale = 1.22;
          break;
        }

        // --------------------------------------------------------------------
        // 4. CROUCH & SUPERSONIC SKYWARD LEAP (PART 7 CLIMAX SHOWSTOPPER!)
        // --------------------------------------------------------------------
        case 'crouch_and_leap': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.30) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.suryaLookBoost = 0.85;

          if (prog < 0.34) {
            // Phase 1: Deep Coiled Squash Crouch on Cave Rock (Anticipation!)
            const q = MathUtils.smoothstep(0, 0.34, prog);
            p.hipY = MathUtils.lerp(-124, -76, q);
            p.torsoTilt = MathUtils.lerp(0.05, 0.44, q);
            p.headTilt = MathUtils.lerp(0.0, -0.46, q); // Eyes locked skyward on Red Sun!

            p.rThigh = MathUtils.lerp(-0.18, -0.78, q);
            p.rShin  = MathUtils.lerp(-0.04, -1.25, q);
            p.lThigh = MathUtils.lerp(0.20, 0.92, q);
            p.lShin  = MathUtils.lerp(0.06, -0.62, q);

            p.rUseFK = 1.0;
            p.rUpperArm = MathUtils.lerp(-0.24, -0.95, q);
            p.rLowerArm = MathUtils.lerp(0.04, -0.45, q);
            p.rHandPose = 'fist_cute';

            p.lUseFK = 1.0;
            p.lUpperArm = MathUtils.lerp(0.22, -0.65, q);
            p.lLowerArm = MathUtils.lerp(0.36, -0.15, q);
            p.lHandPose = 'fist_cute';

            p.tailBaseAngle = -1.35;
            p.tailWagSpeed = 8.0;
            p.shadowScale = 1.18 + q * 0.20;
          } else if (prog < 0.56) {
            // Phase 2: EXPLOSIVE PUSH-OFF & SUPERSONIC LAUNCH!
            const q = MathUtils.smoothstep(0.34, 0.56, prog);
            const launch = Math.pow(q, 0.65);
            p.hipY = MathUtils.lerp(-76, -242, launch);
            p.torsoTilt = MathUtils.lerp(0.44, 0.52, launch);
            p.headTilt = -0.44;
            p.footPoint = launch;
            p.launchShock = q; // Exact ground shockwave burst at y=0 as tiny feet push off!
            p.cometTrail = launch;

            p.lUseFK = 1.0;
            p.lUpperArm = MathUtils.lerp(-0.65, 2.28, launch); // Skyward leading punch/grab!
            p.lLowerArm = MathUtils.lerp(-0.15, 2.38, launch);
            p.lHandPose = 'grab_fruit';

            p.rUseFK = 1.0;
            p.rUpperArm = MathUtils.lerp(-0.95, -0.62, launch);
            p.rLowerArm = MathUtils.lerp(-0.45, 0.55, launch);
            p.rHandPose = 'fist_cute';

            p.rThigh = MathUtils.lerp(-0.78, -0.58, launch);
            p.rShin  = MathUtils.lerp(-1.25, -0.88, launch);
            p.lThigh = MathUtils.lerp(0.92, 0.78, launch);
            p.lShin  = MathUtils.lerp(-0.62, -0.35, launch);

            p.tailBaseAngle = -1.65;
            p.tailCurl = 0.25;
            p.shadowScale = MathUtils.lerp(1.38, 0.52, launch);
            p.shadowAlpha = MathUtils.lerp(0.42, 0.10, launch);
          } else if (prog < 0.86) {
            // Phase 3: High Supersonic Skyward Soar Hold!
            const q = MathUtils.smoothstep(0.56, 0.86, prog);
            p.hipY = -242 + Math.sin(t * 7.5) * 6;
            p.torsoTilt = 0.54;
            p.headTilt = -0.45;
            p.footPoint = 1.0;
            p.launchShock = Math.min(1, 0.5 + q * 1.2);
            p.cometTrail = 1.0;

            p.lUseFK = 1.0;
            p.lUpperArm = 2.28; p.lLowerArm = 2.38; p.lHandPose = 'grab_fruit';
            p.rUseFK = 1.0;
            p.rUpperArm = -0.62; p.rLowerArm = 0.55; p.rHandPose = 'fist_cute';

            p.rThigh = -0.58; p.rShin = -0.88;
            p.lThigh = 0.78;  p.lShin = -0.35;
            p.tailBaseAngle = -1.65;
            p.tailCurl = 0.22;
            p.shadowScale = 0.52;
            p.shadowAlpha = 0.10;
          } else {
            // Phase 4: Smooth Touchdown Reset for Studio Loop
            const q = MathUtils.smoothstep(0.86, 1.0, prog);
            p.hipY = MathUtils.lerp(-242, -124, q);
            p.torsoTilt = MathUtils.lerp(0.54, 0.05, q);
            p.headTilt = MathUtils.lerp(-0.45, 0.0, q);
            p.footPoint = 1.0 - q;
            p.cometTrail = 1.0 - q;

            p.lUseFK = 1.0;
            p.lUpperArm = MathUtils.lerp(2.28, 0.22, q);
            p.lLowerArm = MathUtils.lerp(2.38, 0.36, q);
            p.rUseFK = 1.0;
            p.rUpperArm = MathUtils.lerp(-0.62, -0.24, q);
            p.rLowerArm = MathUtils.lerp(0.55, 0.04, q);

            p.rThigh = MathUtils.lerp(-0.58, -0.18, q);
            p.rShin  = MathUtils.lerp(-0.88, -0.04, q);
            p.lThigh = MathUtils.lerp(0.78, 0.20, q);
            p.lShin  = MathUtils.lerp(-0.35, 0.06, q);
            p.shadowScale = MathUtils.lerp(0.52, 1.0, q);
            p.shadowAlpha = MathUtils.lerp(0.10, 0.36, q);
          }
          break;
        }

        // --------------------------------------------------------------------
        // 5. SKY SOAR FRUIT (Flying Fearlessly Toward the Red Sun — PART 7 CLIFFHANGER!)
        // --------------------------------------------------------------------
        case 'sky_soar_fruit': {
          const hover = Math.sin(t * 5.2) * 8;
          p.hipY = -215 + hover;
          p.torsoTilt = 0.62 + Math.sin(t * 4.0) * 0.03;
          p.headTilt = -0.48; // Face 100% unobstructed, gazing joyfully at red Sun!
          p.footPoint = 1.0;
          p.cometTrail = 1.0;
          p.suryaLookBoost = 1.0;

          // Leading Far/Left Arm reaching eagerly forward-upward (CLEAR above brow!)
          p.lUseFK = 1.0;
          p.lUpperArm = 2.18;
          p.lLowerArm = 2.28;
          p.lHandPose = 'grab_fruit';

          // Near/Right Arm tucked heroically at lower rib thrust (ZERO face cover!)
          p.rUseFK = 1.0;
          p.rUpperArm = -0.58;
          p.rLowerArm = 0.65;
          p.rHandPose = 'fist_cute';

          p.lThigh = 0.82;  p.lShin = -0.38;
          p.rThigh = -0.60; p.rShin = -0.94;

          p.tailBaseAngle = -1.62;
          p.tailCurl = 0.20;
          p.tailWagSpeed = 6.0;
          p.shadowScale = 0.55;
          p.shadowAlpha = 0.12;
          break;
        }

        // --------------------------------------------------------------------
        // 6. HAPPY STANDING TODDLER IDLE
        // --------------------------------------------------------------------
        case 'happy_stand_idle': {
          p.hipY = -124 + Math.abs(bounce) * 3.0;
          p.torsoTilt = sway * 0.03;
          p.headTilt = -sway * 0.04;

          // Pure Pendulum FK Cute Hanging Chubby Arms
          p.rUseFK = 1.0;
          p.rUpperArm = -0.26 + sway * 0.05;
          p.rLowerArm = p.rUpperArm + 0.24;
          p.rHandPose = 'open_cute';

          p.lUseFK = 1.0;
          p.lUpperArm = 0.24 - sway * 0.05;
          p.lLowerArm = p.lUpperArm + 0.20;
          p.lHandPose = 'open_cute';

          p.tailBaseAngle = -1.10;
          p.tailCurl = 0.92;
          p.tailWagSpeed = 4.6;
          break;
        }

        // --------------------------------------------------------------------
        // 7. CUTE ENERGETIC TODDLER WALK / WADDLE
        // --------------------------------------------------------------------
        case 'toddle_walk': {
          const cyc = t * 6.4;
          const s = Math.sin(cyc);
          const c = Math.cos(cyc);
          const hop = Math.abs(c) * 9;

          p.hipY = -120 - hop;
          p.torsoTilt = 0.08 + s * 0.05;
          p.headTilt = -s * 0.05;

          p.rThigh = s * 0.48 - 0.04;
          p.rShin  = p.rThigh - Math.max(0.06, -c * 0.58 + 0.10);
          p.lThigh = -s * 0.48 + 0.04;
          p.lShin  = p.lThigh - Math.max(0.06, c * 0.58 + 0.10);

          // Pure Forward-Bending Pendulum Toddler Arm Swing!
          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.46 + 0.08;
          p.lLowerArm = p.lUpperArm + 0.26 + Math.max(0, s) * 0.24;
          p.lHandPose = 'open_cute';

          p.rUseFK = 1.0;
          p.rUpperArm = -s * 0.46 - 0.08;
          p.rLowerArm = p.rUpperArm + 0.26 + Math.max(0, -s) * 0.24;
          p.rHandPose = 'open_cute';

          p.tailBaseAngle = -1.15 + s * 0.18;
          p.tailWagSpeed = 6.0;
          break;
        }

        // --------------------------------------------------------------------
        // 8. HEART-MELTING TINY BAL HANUMAN NAMASKAR (Split-Layer Front!)
        // --------------------------------------------------------------------
        case 'namaskar': {
          let f = 0;
          if (this.autoCycleAction && this.actionProgress === 0) {
            const cyc = elapsed % 6.4;
            if (cyc < 0.8) f = 0;
            else if (cyc < 2.0) f = MathUtils.smoothstep(0.8, 2.0, cyc);
            else if (cyc < 5.0) f = 1.0;
            else if (cyc < 6.0) f = 1.0 - MathUtils.smoothstep(5.0, 6.0, cyc);
            else f = 0;
          } else {
            f = MathUtils.smoothstep(0.04, 0.86, this.actionProgress);
          }

          const bow = MathUtils.smoothstep(0.55, 1.0, f);
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.65;
          p.lForearmFront = f > 0.08;

          p.hipY = -124 + Math.abs(bounce) * 2.0;
          p.torsoTilt = MathUtils.lerp(0.02, 0.10, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.16, bow);
          p.headNodY = bow * 3.0;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.rUpperArm = -0.24; p.rLowerArm = 0.0;
          p.lUpperArm = 0.24;  p.lLowerArm = 0.42;

          const heartX = 6 + bow * 2;
          const heartY = -176 + bow * 4;

          p.rTargetX = MathUtils.lerp(-58, heartX - 2, f);
          p.rTargetY = MathUtils.lerp(-124, heartY, f);
          p.rBendDir = -1;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_cute';

          p.lTargetX = MathUtils.lerp(58, heartX + 2, f);
          p.lTargetY = MathUtils.lerp(-124, heartY, f);
          p.lBendDir = 1;
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_cute';
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE (3.4-HEAD CHUBBY DIVINE TODDLER!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const pal = LIGHTING_PRESETS[this.lightingMode] || LIGHTING_PRESETS.cave_warmth;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 102;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt);
      const cosT = Math.cos(p.torsoTilt);

      const chestCenter = {
        x: hip.x + sinT * (torsoLen * 0.62),
        y: hip.y - cosT * (torsoLen * 0.62)
      };
      const neckBase = {
        x: hip.x + sinT * torsoLen,
        y: hip.y - cosT * torsoLen
      };
      // Cute Short Chubby Baby Neck -> Big Round Head!
      const headPivot = {
        x: neckBase.x + sinT * 10,
        y: neckBase.y - cosT * 10 + p.headNodY
      };

      const lShoulder = {
        x: neckBase.x + cosT * 38 - sinT * 14,
        y: neckBase.y + sinT * 38 + cosT * 14
      };
      const rShoulder = {
        x: neckBase.x - cosT * 40 - sinT * 12,
        y: neckBase.y - sinT * 40 + cosT * 12
      };

      const upperArmLen = 52;
      const lowerArmLen = 48;

      const resolveArm = (root, useFK, fkUpper, fkLower, targetX, targetY, bendDir) => {
        const ik = MathUtils.solve2BoneIK(root, { x: targetX, y: targetY }, upperArmLen, lowerArmLen, bendDir);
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

      const armL = resolveArm(lShoulder, p.lUseFK, p.lUpperArm, p.lLowerArm, p.lTargetX, p.lTargetY, p.lBendDir);
      const armR = resolveArm(rShoulder, p.rUseFK, p.rUpperArm, p.rLowerArm, p.rTargetX, p.rTargetY, p.rBendDir);

      // 1. RIPE GOLDEN PADDY RADIANT AURA & SUPERSONIC COMET TRAIL
      if (this.showPaddyAura || this.auraIntensity > 0.02 || p.cometTrail > 0.05) {
        const aura = Math.max(this.showPaddyAura ? 0.55 : 0, this.auraIntensity, p.cometTrail * 0.95);
        this._drawGoldenPaddyAura(ctx, chestCenter, aura, p.cometTrail, t);
      }

      // 2. GROUND CONTACT SHADOW & SUPERSONIC LEAP SHOCKWAVE AT y=0!
      this._drawGroundShadow(ctx, p);
      if (p.launchShock > 0.01 && p.launchShock < 0.98) {
        this._drawLeapGroundShockwave(ctx, hip.x, p.launchShock);
      }

      // 3. PLAYFUL CURLY LITTLE TAIL (8-Segment Wagging S-Curl!)
      this._drawCurlyBabyTail(ctx, hip, p, pal, t);

      // 4. FAR/LEFT CHUBBY BABY ARM
      if (p.lForearmFront) {
        this._drawChubbyArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessChubbyArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true);
      }

      // 5. STANDING CHUBBY BABY LEGS (OR Seated Splayed Toddler Legs Drawn After Torso!)
      if (p.seatedFactor <= 0.5) {
        this._drawStandingChubbyLegs(ctx, hip, p, pal);
      }

      // 6. UNIFIED CHUBBY ROUNDED BABY TORSO, NECK, BAL-PENDANT & TINY JANEU
      this._drawChubbyBabyTorso(ctx, hip, torsoLen, p.torsoTilt, pal, t);

      // 7. CRIMSON-SAFFRON KAUPIN/LANGOT + GOLDEN KARDHANI WAIST-CHAIN ON TOP!
      //    (And Adorable Splayed Seated Baby Legs with Wiggling Golden-Payal Feet!)
      if (p.seatedFactor > 0.5) {
        this._drawSeatedToddlerLegsAndLangot(ctx, hip, p.seatKick, pal, t);
      } else {
        this._drawStandingLangotAndKardhani(ctx, hip, p.cometTrail, pal, t);
      }

      // 8. ADORABLE BIG EXPRESSIVE BAL HANUMAN HEAD (Big Sparkling Eyes, Tears, Curly Latt, Top-Knot!)
      this._drawBalHanumanHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);

      // 9. LEFT FOREARM IN FRONT OF PLUMP TUMMY (Namaskar ONLY!)
      if (p.lForearmFront) {
        const lHandNow = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawChubbyArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, lHandNow, hip.x, pal, true);
      }

      // 10. NEAR/RIGHT CHUBBY BABY ARM
      const rHandNow = p.namaskarFactor > 0.78 ? 'none' : p.rHandPose;
      this._drawSeamlessChubbyArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHandNow, hip.x, pal, false);

      // 11. ADORABLE TINY JOINED NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        const jx = (armR.end.x + armL.end.x) * 0.5;
        const jy = (armR.end.y + armL.end.y) * 0.5;
        this._drawTinyBalNamaskar(ctx, jx, jy, p.torsoTilt, pal);
      }

      // 12. FOREGROUND GOLDEN SPARKLES & SUPERSONIC SPEED LINES!
      if (p.cometTrail > 0.08 || this.showPaddyAura) {
        this._drawForegroundGoldenSparks(ctx, chestCenter, p.cometTrail, t);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS CHUBBY BABY LIMB ENGINE (SOFT PLUMP TODDLER ARMS & LEGS!)
    // ------------------------------------------------------------------------
    _buildChubbySegment(ctx, p0, p1, wStart, wMid, wEnd) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;

      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-wStart, 0);
      ctx.bezierCurveTo(-wMid, len * 0.35, -wMid * 0.95, len * 0.72, -wEnd, len);
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(wMid * 0.95, len * 0.72, wMid, len * 0.35, wStart, 0);
      ctx.closePath();
      ctx.restore();
    }

    _makeBabySkinGrad(ctx, bodyX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyX - span, refY - 20, bodyX + span, refY + 24);
      if (isBack) {
        g.addColorStop(0, pal.skinDeepShadow);
        g.addColorStop(0.45, pal.skinCelShadow);
        g.addColorStop(1, pal.skinBase);
      } else {
        g.addColorStop(0, pal.skinCelShadow);
        g.addColorStop(0.32, pal.skinBase);
        g.addColorStop(0.84, pal.skinWarm);
        g.addColorStop(1, pal.skinWarm);
      }
      return g;
    }

    _strokeChubbyShoulderOuter(ctx, shoulder, elbow, r, isBack) {
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uAng = Math.atan2(uDy, uDx);
      ctx.beginPath();
      if (!isBack) ctx.arc(shoulder.x, shoulder.y, r, Math.PI * 0.55, Math.PI * 1.56);
      else ctx.arc(shoulder.x, shoulder.y, r, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();

      const len = Math.hypot(uDx, uDy) || 1;
      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(uAng - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-r, 2); ctx.quadraticCurveTo(-r * 1.06, len * 0.5, -13, len);
      ctx.moveTo(r * 0.92, 14); ctx.quadraticCurveTo(r * 1.05, len * 0.5, 13, len);
      ctx.stroke();
      ctx.restore();
    }

    _drawChubbyArmUpperOnly(ctx, shoulder, elbow, upperAng, bodyX, pal, isBack) {
      const shR = 15.5, elR = 13;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._strokeChubbyShoulderOuter(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath(); ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      const fill = this._makeBabySkinGrad(ctx, bodyX, shoulder.y, 75, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildChubbySegment(ctx, shoulder, elbow, shR, 16.5, elR + 0.4); ctx.fill();
      ctx.beginPath(); ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawChubbyArmForearmOnly(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, bodyX, pal, isBack) {
      const elR = 13, wrR = 9.5;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._buildChubbySegment(ctx, elbow, wrist, elR, 14, wrR); ctx.stroke();
      ctx.restore();

      const fill = this._makeBabySkinGrad(ctx, bodyX, shoulder.y, 75, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(elbow.x, elbow.y, elR + 0.2, 0, Math.PI * 2); ctx.fill();
      this._buildChubbySegment(ctx, elbow, wrist, elR + 0.2, 14.2, wrR + 0.2); ctx.fill();
      ctx.restore();

      // Cute Golden Baby Wristlet Kangan
      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.85);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.85);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-lowerAng);
      this._drawBabyGoldBand(ctx, 0, 0, 22, 8, true);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawChubbyBabyHand(ctx, wrist, lowerAng, handPose, pal, isBack);
      }
    }

    _drawSeamlessChubbyArm(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, bodyX, pal, isBack) {
      const shR = isBack ? 15 : 16;
      const elR = 13;
      const wrR = 9.5;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._strokeChubbyShoulderOuter(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath(); ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildChubbySegment(ctx, elbow, wrist, elR, 14, wrR); ctx.stroke();
      ctx.restore();

      const fill = this._makeBabySkinGrad(ctx, bodyX, shoulder.y, 75, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildChubbySegment(ctx, shoulder, elbow, shR - 0.2, 16.5, elR + 0.4); ctx.fill();
      ctx.beginPath(); ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildChubbySegment(ctx, elbow, wrist, elR + 0.2, 14.2, wrR + 0.2); ctx.fill();
      ctx.restore();

      // Cute Chubby Baby Wrist Dimple + Golden Kangan Wristlet!
      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.84);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.84);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-lowerAng);
      this._drawBabyGoldBand(ctx, 0, 0, 22, 8, true);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawChubbyBabyHand(ctx, wrist, lowerAng, handPose, pal, isBack);
      }
    }

    // ------------------------------------------------------------------------
    // 7. STANDING CHUBBY LEGS & ADORABLE SPLAYED SEATED TODDLER LEGS + LANGOT!
    // ------------------------------------------------------------------------
    _drawStandingChubbyLegs(ctx, hip, p, pal) {
      const thighLen = 56;
      const shinLen = 52;

      const rHip = { x: hip.x - 22, y: hip.y + 6 };
      const lHip = { x: hip.x + 22, y: hip.y + 6 };

      const rKnee = { x: rHip.x + Math.sin(p.rThigh) * thighLen, y: rHip.y + Math.cos(p.rThigh) * thighLen };
      const rAnkle = { x: rKnee.x + Math.sin(p.rShin) * shinLen, y: rKnee.y + Math.cos(p.rShin) * shinLen };

      const lKnee = { x: lHip.x + Math.sin(p.lThigh) * thighLen, y: lHip.y + Math.cos(p.lThigh) * thighLen };
      const lAnkle = { x: lKnee.x + Math.sin(p.lShin) * shinLen, y: lKnee.y + Math.cos(p.lShin) * shinLen };

      this._drawSeamlessChubbyLeg(ctx, lHip, lKnee, lAnkle, p.lShin, p.footPoint, hip.x, pal, true);
      this._drawSeamlessChubbyLeg(ctx, rHip, rKnee, rAnkle, p.rShin, p.footPoint, hip.x, pal, false);
    }

    _drawSeamlessChubbyLeg(ctx, hipPt, kneePt, anklePt, shinAng, footPoint, bodyX, pal, isBack) {
      const kneeR = 16;
      const ankleR = 11.5;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._buildChubbySegment(ctx, hipPt, kneePt, 21, 22, kneeR); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildChubbySegment(ctx, kneePt, anklePt, kneeR, 16.5, ankleR); ctx.stroke();
      ctx.restore();

      const fill = this._makeBabySkinGrad(ctx, bodyX, kneePt.y, 75, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      this._buildChubbySegment(ctx, hipPt, kneePt, 21.2, 22.2, kneeR + 0.4); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildChubbySegment(ctx, kneePt, anklePt, kneeR + 0.3, 16.7, ankleR + 0.2); ctx.fill();
      ctx.restore();

      // Golden Ghungroo Payal (Tiny Bells on Chubby Baby Ankles!)
      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.85);
      const ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.85);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawBabyPayal(ctx, 0, 0, 26);
      ctx.restore();

      // Cute Plump Bare Baby Foot (Grounded OR Pointed in Supersonic Leap!)
      ctx.save();
      ctx.translate(anklePt.x, anklePt.y);
      ctx.rotate(footPoint > 0.4 ? -shinAng + 0.65 * footPoint : 0);

      const footFill = this._makeBabySkinGrad(ctx, 8, 8, 34, pal, isBack);
      ctx.fillStyle = footFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(-10, -2);
      ctx.quadraticCurveTo(-14, 11, -7, 17);
      ctx.quadraticCurveTo(8, 19, 28, 16.5);
      ctx.quadraticCurveTo(33, 12, 25, 6);
      ctx.quadraticCurveTo(15, 2, 10, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tiny Cute Baby Toes
      ctx.strokeStyle = pal.outline;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(23, 10); ctx.lineTo(26, 15.5);
      ctx.moveTo(18, 11); ctx.lineTo(20.5, 16);
      ctx.stroke();
      ctx.restore();
    }

    _drawSeatedToddlerLegsAndLangot(ctx, hip, seatKick, pal, t) {
      // Adorable Real Seated Baby Legs Splayed Outward-Forward on Cave Rock + Wiggling Feet!
      ctx.save();
      const kL = seatKick * 8;
      const kR = -seatKick * 8;

      const drawSeatedBabyLeg = (side, kickY, isBack) => {
        const fill = this._makeBabySkinGrad(ctx, hip.x, hip.y + 18, 85, pal, isBack);
        ctx.save();
        ctx.fillStyle = fill;
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 2.0;
        ctx.lineJoin = 'round';

        // Plump Seated Baby Thigh + Bent Knee Splaying Adorably Outward-Forward!
        ctx.beginPath();
        ctx.moveTo(hip.x + side * 14, hip.y - 6);
        ctx.bezierCurveTo(hip.x + side * 52, hip.y - 6, hip.x + side * 72, hip.y + 14 + kickY * 0.4, hip.x + side * 60, hip.y + 34 + kickY * 0.5);
        ctx.quadraticCurveTo(hip.x + side * 34, hip.y + 44 + kickY * 0.4, hip.x + side * 8, hip.y + 34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Tiny Cute Bare Baby Foot Peeking Outward & Wiggling Happily!
        const fx = hip.x + side * 56;
        const fy = hip.y + 28 + kickY;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(side * (-0.22 + seatKick * 0.14));

        // Golden Ghungroo Payal around Seated Baby Ankle!
        this._drawBabyPayal(ctx, -side * 5, -2, 22);

        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.ellipse(side * 10, 2, 16, 11, side * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Adorable Little Pinkish-Gold Baby Foot Sole Pad & 4 Tiny Round Baby Toes!
        ctx.fillStyle = 'rgba(235, 110, 88, 0.25)';
        ctx.beginPath();
        ctx.ellipse(side * 10, 4, 9, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.skinWarm;
        for (let i = 0; i < 4; i++) {
          const tx = side * (16 - i * 3.8);
          const ty = -6 + i * 1.4;
          ctx.beginPath();
          ctx.arc(tx, ty, i === 0 ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
        ctx.restore();
      };

      drawSeatedBabyLeg(1, kL, true);
      drawSeatedBabyLeg(-1, kR, false);

      // Crimson-Saffron Baby Langot & Golden Kardhani Waist-Chain ON TOP!
      this._drawStandingLangotAndKardhani(ctx, hip, 0, pal, t);
      ctx.restore();
    }

    _drawStandingLangotAndKardhani(ctx, hip, cometTrail, pal, t) {
      ctx.save();
      const flutter = Math.sin(t * (4.5 + cometTrail * 5)) * (5 + cometTrail * 10) * this.windDirection;

      // Crimson-Saffron Baby Kaupin / Langot (Snug Traditional Indian Baby Wrap!)
      const lg = ctx.createLinearGradient(hip.x - 42, hip.y - 12, hip.x + 42, hip.y + 38);
      lg.addColorStop(0, pal.langotShadow);
      lg.addColorStop(0.45, pal.langotBase);
      lg.addColorStop(1, pal.langotLight);

      ctx.fillStyle = lg;
      ctx.strokeStyle = '#6B0D06';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(hip.x - 41, hip.y - 10);
      ctx.quadraticCurveTo(hip.x, hip.y - 4, hip.x + 41, hip.y - 10);
      ctx.bezierCurveTo(hip.x + 44, hip.y + 12, hip.x + 24, hip.y + 30, hip.x + 12, hip.y + 34);
      ctx.quadraticCurveTo(hip.x, hip.y + 38, hip.x - 12, hip.y + 34);
      ctx.bezierCurveTo(hip.x - 24, hip.y + 30, hip.x - 44, hip.y + 12, hip.x - 41, hip.y - 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden Zari Trim along Langot Edges
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Cute Fluttering Central Front Langot Pleat Tab!
      ctx.fillStyle = pal.langotLight;
      ctx.beginPath();
      ctx.moveTo(hip.x - 12, hip.y - 6);
      ctx.lineTo(hip.x + 12, hip.y - 6);
      ctx.quadraticCurveTo(hip.x + 15 + flutter * 0.5, hip.y + 22, hip.x + 11 + flutter, hip.y + 42);
      ctx.quadraticCurveTo(hip.x + flutter, hip.y + 48, hip.x - 11 + flutter * 0.9, hip.y + 42);
      ctx.quadraticCurveTo(hip.x - 15 + flutter * 0.4, hip.y + 22, hip.x - 12, hip.y - 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#6B0D06';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Golden Kardhani (Traditional Baby Waist-Chain with Hanging Tiny Ghungroo Bells!)
      this._drawBabyGoldBand(ctx, hip.x, hip.y - 10, 86, 10, true);
      ctx.fillStyle = '#FFF0A8';
      ctx.strokeStyle = '#784406';
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 7; i++) {
        const bx = hip.x - 33 + i * 11;
        ctx.beginPath();
        ctx.arc(bx, hip.y - 3, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. CHUBBY ROUNDED BABY TORSO, CUTE BELLY BUTTON, BAL-PENDANT & TINY JANEU
    // ------------------------------------------------------------------------
    _drawChubbyBabyTorso(ctx, hip, torsoLen, tilt, pal, t) {
      ctx.save();
      ctx.translate(hip.x, hip.y);
      ctx.rotate(tilt);

      const topY = -torsoLen;
      const headY = topY - 12;
      const bellyW = 44;  // Soft Cute Plump Rounded Toddler Tummy!
      const chestW = 39;
      const neckW = 18;

      const skinGrad = ctx.createLinearGradient(-bellyW, topY, bellyW, 10);
      skinGrad.addColorStop(0, pal.skinCelShadow);
      skinGrad.addColorStop(0.32, pal.skinBase);
      skinGrad.addColorStop(0.84, pal.skinWarm);
      skinGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;

      ctx.beginPath();
      ctx.moveTo(-bellyW + 3, 6);
      // Adorable Rounded Pear-Shaped Chubby Baby Belly -> Soft Shoulders -> Short Neck!
      ctx.bezierCurveTo(-bellyW - 5, -24, -chestW - 4, -68, -chestW, topY + 14);
      ctx.quadraticCurveTo(-30, topY, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.quadraticCurveTo(30, topY, chestW - 2, topY + 14);
      ctx.bezierCurveTo(chestW + 4, -68, bellyW + 5, -24, bellyW - 3, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      // Cast Shadow under Big Cute Baby Chin
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.ellipse(0, headY + 4, 24, 11, 0, 0, Math.PI * 2);
      ctx.fill();

      // Soft Shadow-Side Chubby Tummy Curve
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(-bellyW - 8, topY - 10); ctx.lineTo(-16, topY - 10);
      ctx.bezierCurveTo(-28, topY + 34, -30, -34, -18, 12);
      ctx.lineTo(-bellyW - 8, 12); ctx.closePath();
      ctx.fill();

      // Cute Warm Sunlit Highlight on Plump Baby Belly!
      ctx.fillStyle = pal.skinWarm;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.ellipse(10, -36, 18, 22, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Cute Tiny Belly Button (Navel) Dimple!
      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(4, -26, 3.0, 0.2, Math.PI - 0.2);
      ctx.stroke();

      // Radiant Golden Rim-Light along Lit Right Tummy Edge
      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.85;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(18, headY + 2);
      ctx.quadraticCurveTo(30, topY + 2, chestW - 3, topY + 16);
      ctx.bezierCurveTo(chestW + 2, -68, bellyW + 3, -24, bellyW - 4, 2);
      ctx.stroke();
      ctx.restore();

      // Tiny Sacred Baby Janeu (Yajnopavita Thread)
      if (this.showJaneu) {
        ctx.save();
        ctx.strokeStyle = '#FFFDF5';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-22, topY + 2);
        ctx.bezierCurveTo(-10, topY + 34, 16, -48, bellyW - 6, -6);
        ctx.stroke();
        ctx.restore();
      }

      // Traditional Red-Thread & Golden Bal-Kantha Necklace with Tiny Sun/Ruby Pendant!
      ctx.save();
      ctx.strokeStyle = '#C91A14';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(2, topY + 6, 22, Math.PI * 0.16, Math.PI * 0.84);
      ctx.stroke();

      const pg = ctx.createRadialGradient(0, topY + 28, 1, 2, topY + 30, 8);
      pg.addColorStop(0, '#FFF8D4');
      pg.addColorStop(0.55, '#F5C13D');
      pg.addColorStop(1, '#8C5208');
      ctx.fillStyle = pg;
      ctx.strokeStyle = '#522C03';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(2, topY + 30, 7.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D91A14';
      ctx.beginPath();
      ctx.arc(2, topY + 30, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. ADORABLE BIG EXPRESSIVE BAL HANUMAN HEAD (HUGE EYES, TEARS, CURLY LATT!)
    // ------------------------------------------------------------------------
    _drawBalHanumanHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save();
      const shakeX = p.cryShake * Math.sin(t * 28) * 2.2;
      ctx.translate(headPivot.x + shakeX, headPivot.y);
      ctx.rotate(headAng);

      // Cute Rounded-Pointed Baby Ears + Tiny Swinging Golden Kundals!
      this._drawBabyEarAndKundal(ctx, -49, -46, -1, headAng, pal, t);
      this._drawBabyEarAndKundal(ctx, 49, -46, 1, headAng, pal, t);

      // Big Adorable Round Chubby Baby Head Silhouette (54u wide, plump rosy cheeks!)
      const faceG = ctx.createLinearGradient(-52, -88, 54, -12);
      faceG.addColorStop(0, pal.skinCelShadow);
      faceG.addColorStop(0.28, pal.skinBase);
      faceG.addColorStop(0.84, pal.skinWarm);
      faceG.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = faceG;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.2;

      ctx.beginPath();
      ctx.moveTo(0, -104);
      ctx.bezierCurveTo(42, -104, 54, -76, 51, -46);
      // Plump Chubby Pinchable Toddler Cheeks curving into soft round baby chin!
      ctx.bezierCurveTo(56, -24, 42, -2, 18, 4);
      ctx.quadraticCurveTo(0, 9, -18, 4);
      ctx.bezierCurveTo(-42, -2, -56, -24, -51, -46);
      ctx.bezierCurveTo(-54, -76, -42, -104, 0, -104);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      // Soft Shadow-Side Baby Cheek Contour
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(-58, -108); ctx.lineTo(-24, -108);
      ctx.bezierCurveTo(-36, -64, -36, -24, -16, 12);
      ctx.lineTo(-58, 12); ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      // Soft Adorable Cute Baby Hanuman Lower-Face Muzzle Highlight (Warm Honey-Cream!)
      const mzG = ctx.createRadialGradient(4, -22, 6, 2, -20, 42);
      mzG.addColorStop(0, pal.muzzleBase);
      mzG.addColorStop(0.65, 'rgba(255, 232, 168, 0.58)');
      mzG.addColorStop(1, 'rgba(242, 191, 102, 0)');
      ctx.fillStyle = mzG;
      ctx.beginPath();
      ctx.ellipse(2, -20, 38, 25, 0, 0, Math.PI * 2);
      ctx.fill();

      // Adorable Plump Rosy Baby Cheek Blush (Brighter when crying/giggling!)
      const isCrying = Math.max(this._curExpr.cry, p.forceCry) > 0.4;
      ctx.fillStyle = isCrying ? 'rgba(245, 86, 72, 0.40)' : pal.cheekBlush;
      ctx.beginPath();
      ctx.ellipse(-28, -29, 13, 8.5, 0.12, 0, Math.PI * 2);
      ctx.ellipse(31, -29, 13, 8.5, -0.12, 0, Math.PI * 2);
      ctx.fill();

      // Luminous Golden Rim-Light along Lit Right Cheek
      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.82;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(46, -64);
      ctx.bezierCurveTo(54, -38, 48, -8, 18, 4);
      ctx.stroke();
      ctx.restore();

      // Cute Button Baby Nose
      this._drawBabyButtonNose(ctx, pal);

      // Adorable Expressive Baby Mouth (Smile / Hungry Cry / "Ooh!" Wonder / 8-Viseme Lip-Sync!)
      this._drawBabyMouth(ctx, pal, p);

      // HUGE MIRRORED SPARKLING INNOCENT BABY EYES + RED SURYA GLINT + ANIMATED TEARS!
      this._drawHugeBabyEyesAndTears(ctx, pal, p, t);

      // Tiny Glowing Sindoor & Chandan Bal-Tilak
      this._drawBalTilak(ctx, pal);

      // Lush Baby Hair Crown + Cute Tied Top-Knot (Shikha) + Bouncy Curly Forehead Latt!
      this._drawBabyHairAndTopKnot(ctx, pal, p, t);

      ctx.restore();
    }

    _drawBabyEarAndKundal(ctx, ex, ey, side, headAng, pal, t) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(side * 5, 0, 11, 14, side * -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.ellipse(side * 5, 1, 5.5, 8, side * -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Tiny Swinging Golden Bal-Kundal
      const swing = -headAng * 0.6 + Math.sin(t * 4.0 + side) * 0.08;
      ctx.save();
      ctx.translate(side * 5, 14);
      ctx.rotate(swing);
      ctx.strokeStyle = '#F7C644';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(0, 5.5, 6.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#5C3204';
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawBabyButtonNose(ctx, pal) {
      ctx.save();
      const nx = 2.0, ny = -32;
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.ellipse(nx, ny - 2, 4.5, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.75;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(nx - 6.5, ny + 0.5);
      ctx.quadraticCurveTo(nx, ny + 5.2, nx + 6.5, ny + 0.5);
      ctx.stroke();

      ctx.fillStyle = pal.outline;
      ctx.beginPath();
      ctx.ellipse(nx - 3.6, ny + 1.4, 1.8, 1.0, -0.2, 0, Math.PI * 2);
      ctx.ellipse(nx + 4.0, ny + 1.4, 1.8, 1.0, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawBabyMouth(ctx, pal, p) {
      ctx.save();
      const mx = 2.0, my = -14.5;
      const vis = this._curViseme;
      const cry = Math.max(this._curExpr.cry, p.forceCry);
      const wonder = Math.max(this._curExpr.wonder, p.suryaLookBoost * 0.7);
      const smile = this._curExpr.smile;

      // 1. HUNGRY CRYING WIDE TREMBLING BABY MOUTH!
      if (cry > 0.5 && vis.open < 0.1) {
        const wail = 1 + Math.sin(this.time * 14) * 0.14;
        ctx.fillStyle = '#591216';
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(mx - 17, my + 2);
        ctx.quadraticCurveTo(mx, my - 11 * wail, mx + 17, my + 2);
        ctx.bezierCurveTo(mx + 14, my + 17 * wail, mx - 14, my + 17 * wail, mx - 17, my + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Cute Pinkish Baby Tongue inside Crying Mouth!
        ctx.fillStyle = '#D95B66';
        ctx.beginPath();
        ctx.ellipse(mx, my + 10 * wail, 10, 5.2, 0, Math.PI, Math.PI * 2);
        ctx.fill();

        // Two Tiny Adorable Baby Upper Front Teeth!
        ctx.fillStyle = '#FFFDF5';
        ctx.beginPath();
        ctx.roundRect(mx - 5, my - 4, 4.5, 4.5, 1.5);
        ctx.roundRect(mx + 0.5, my - 4, 4.5, 4.5, 1.5);
        ctx.fill();
        ctx.restore();
        return;
      }

      // 2. SURYA WONDER EXCITED "OOH!" OPEN BABY MOUTH!
      if (wonder > 0.65 && vis.open < 0.1) {
        ctx.fillStyle = '#5E151B';
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(mx, my + 2, 10.5, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#D95B66';
        ctx.beginPath();
        ctx.ellipse(mx, my + 7.5, 6.5, 3.6, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      // 3. ADORABLE SMILE / GIGGLE / 8-VISEME LIP-SYNC MOUTH!
      const halfW = 14.5 * vis.width;
      const openH = Math.max(vis.open * 13.5, smile > 0.6 ? (smile - 0.5) * 18 : 0);
      const cornerY = my - smile * 5.2;
      const upperY = my - 2.2;
      const lowerY = my + 3.0 + openH;

      if (openH > 1.2) {
        ctx.fillStyle = '#5C1418';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, upperY + 1.5, mx + halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, lowerY + 2, mx - halfW * 0.88, cornerY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#DE646E';
        ctx.beginPath();
        ctx.ellipse(mx, lowerY - 2.2, halfW * 0.45, Math.min(openH * 0.36, 4.2), 0, Math.PI, Math.PI * 2);
        ctx.fill();

        if (vis.teeth > 0.15 || smile > 0.65) {
          ctx.fillStyle = '#FFFDF5';
          ctx.beginPath();
          ctx.roundRect(mx - 5.5, upperY + 1.2, 5, 4.2, 1.5);
          ctx.roundRect(mx + 0.5, upperY + 1.2, 5, 4.2, 1.5);
          ctx.fill();
        }
      }

      // Soft Cute Baby Smile Curve & Lower Lip Tint
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - halfW, cornerY);
      ctx.quadraticCurveTo(mx, upperY + 3.2, mx + halfW, cornerY);
      ctx.stroke();

      ctx.fillStyle = pal.lipLower;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.ellipse(mx, lowerY + 2.2, halfW * 0.42, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // HUGE MIRRORED SPARKLING BABY EYES + RED SURYA REFLECTION + ANIMATED TEARS!
    _drawHugeBabyEyesAndTears(ctx, pal, p, t) {
      let blinkFactor = 0;
      if (this.blinkOverride !== null) {
        blinkFactor = MathUtils.clamp(this.blinkOverride, 0, 1);
      } else {
        const cycle = t % 3.8;
        if (cycle > 3.62) blinkFactor = Math.sin(((cycle - 3.62) / 0.18) * Math.PI);
      }

      const cry = Math.max(this._curExpr.cry, p.forceCry);
      const suryaGlint = this.showSuryaGlint || p.suryaLookBoost > 0.4 || this._curExpr.wonder > 0.5;
      const softClose = Math.max(blinkFactor, p.devotionalEyes * 0.65);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - softClose), 0.0, 1.15);

      const lookX = p.suryaLookBoost > 0.4 ? MathUtils.lerp(this.eyeLookX, 0.55, p.suryaLookBoost) : this.eyeLookX;
      const lookY = p.suryaLookBoost > 0.4 ? MathUtils.lerp(this.eyeLookY, -0.55, p.suryaLookBoost) : this.eyeLookY;

      const eyes = [
        { cx: -19.5, cy: -52.0, side: -1, browAng: this._curExpr.browL },
        { cx: 22.5,  cy: -52.0, side: 1,  browAng: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save();
        ctx.translate(E.cx, E.cy);
        ctx.scale(E.side, 1); // 100% Symmetric Mirror!

        const ew = 13.8;
        const eh = 12.2 * openFinal;

        if (cry > 0.65) {
          // Adorable Scrunched Crying Baby Eyes (> <) + Watery Lower Lid!
          ctx.strokeStyle = '#1E0D06';
          ctx.lineWidth = 3.0;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew * 0.72, -4.5);
          ctx.lineTo(ew * 0.25, 0.5);
          ctx.lineTo(-ew * 0.65, 5.5);
          ctx.stroke();

          // Glistening Well of Watery Tears at Eye Corner!
          ctx.fillStyle = 'rgba(185, 236, 255, 0.88)';
          ctx.beginPath();
          ctx.ellipse(ew * 0.35, 5.5, 6.5, 3.6, 0.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (openFinal > 0.16) {
          // HUGE SPARKLING INNOCENT BABY EYES!
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, 0, ew, eh, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFDF9';
          ctx.fill();
          ctx.clip();

          // Huge Deep Soulful Warm Chestnut-Amber Baby Iris!
          const px = MathUtils.clamp(lookX, -1, 1) * E.side * 3.8;
          const py = MathUtils.clamp(lookY, -1, 1) * 3.2;
          const irisR = 9.4;

          const irisG = ctx.createRadialGradient(px, py + 2.2, 1.2, px, py, irisR);
          irisG.addColorStop(0, '#BA6922');
          irisG.addColorStop(0.55, '#592508');
          irisG.addColorStop(0.88, '#260D03');
          irisG.addColorStop(1, '#120602');
          ctx.fillStyle = irisG;
          ctx.beginPath();
          ctx.arc(px, py, irisR, 0, Math.PI * 2);
          ctx.fill();

          // Big Glossy Innocent Pupil
          ctx.fillStyle = '#0D0502';
          ctx.beginPath();
          ctx.arc(px, py, 5.0, 0, Math.PI * 2);
          ctx.fill();

          // Oversized Pixar-Grade Dual Starlight Catchlights (Instant Cuteness!)
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px + 3.4 * E.side, py - 3.6, 3.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.82;
          ctx.beginPath();
          ctx.arc(px - 3.2 * E.side, py + 3.4, 1.6, 0, Math.PI * 2);
          ctx.fill();

          // Special Part 7 Detail: Reflecting Glowing Red Fruit / Rising Surya in His Eyes!
          if (suryaGlint) {
            ctx.globalAlpha = 0.92;
            const sg = ctx.createRadialGradient(px + 2.4 * E.side, py - 2.6, 0.5, px + 2.4 * E.side, py - 2.6, 3.6);
            sg.addColorStop(0, '#FFF09E');
            sg.addColorStop(0.55, '#FF541C');
            sg.addColorStop(1, 'rgba(255, 50, 10, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(px + 2.4 * E.side, py - 2.6, 3.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          ctx.restore();

          // Crisp Cute Curved Upper Eyelid Line
          ctx.strokeStyle = '#1E0C06';
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, ew, Math.PI * 1.05, Math.PI * 1.98);
          ctx.stroke();
        } else {
          // Joyful Happy Curved Giggle / Bhakti Closed Eyes (^ ^)
          ctx.strokeStyle = '#1E0C06';
          ctx.lineWidth = 2.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          if (this._curExpr.smile > 0.65) {
            ctx.arc(0, 4, ew * 0.72, Math.PI * 1.15, Math.PI * 1.85);
          } else {
            ctx.moveTo(-ew * 0.8, 1);
            ctx.quadraticCurveTo(0, 5.5, ew * 0.8, 1);
          }
          ctx.stroke();
        }

        // ANIMATED SPARKLING TEARDROPS STREAMING DOWN CHUBBY CHEEKS (PART 7 HUNGRY CRY!)
        if (cry > 0.45) {
          for (let d = 0; d < 2; d++) {
            const phase = (t * 2.1 + d * 0.5 + (E.side > 0 ? 0.22 : 0)) % 1.0;
            const tx = ew * 0.35 + phase * 14;
            const ty = 6 + phase * 36 + phase * phase * 10;
            const a = Math.sin(phase * Math.PI) * cry;
            ctx.fillStyle = `rgba(175, 234, 255, ${0.92 * a})`;
            ctx.strokeStyle = `rgba(92, 175, 224, ${0.75 * a})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(tx, ty - 5);
            ctx.quadraticCurveTo(tx + 4.2, ty + 2, tx, ty + 5.5);
            ctx.quadraticCurveTo(tx - 4.2, ty + 2, tx, ty - 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }

        // Expressive Cute Soft Baby Eyebrows!
        const raise = -this._curExpr.browRaise * 4.2;
        const innerDip = E.browAng * 4.8;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath();
        ctx.moveTo(-10, -15.5 + raise + innerDip);
        ctx.quadraticCurveTo(1, -20.5 + raise - E.browAng, 12.5, -15.0 + raise - innerDip * 0.4);
        ctx.quadraticCurveTo(1, -16.8 + raise - E.browAng * 0.5, -10, -12.2 + raise + innerDip);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }
    }

    _drawBalTilak(ctx, pal) {
      ctx.save();
      const tx = 1.5, ty = -72;
      ctx.strokeStyle = '#FFF8DC';
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 3.8, ty - 8.5);
      ctx.quadraticCurveTo(tx - 3.4, ty + 1.5, tx, ty + 3.2);
      ctx.quadraticCurveTo(tx + 3.4, ty + 1.5, tx + 3.8, ty - 8.5);
      ctx.stroke();

      ctx.fillStyle = '#E62212';
      ctx.beginPath();
      ctx.moveTo(tx, ty - 10.5);
      ctx.quadraticCurveTo(tx + 2.6, ty - 3.5, tx, ty + 1.5);
      ctx.quadraticCurveTo(tx - 2.6, ty - 3.5, tx, ty - 10.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawBabyHairAndTopKnot(ctx, pal, p, t) {
      ctx.save();
      const bounce = Math.sin(t * (4.2 + p.cometTrail * 5)) * (4 + p.cometTrail * 8);
      const push = this.windDirection * (6 + this.windStrength * 10 + p.cometTrail * 18);

      // 1. Adorable Tied Baby Top-Knot (Choti / Shikha) with Golden Band!
      const knotG = ctx.createRadialGradient(4, -122, 4, 0, -118, 22);
      knotG.addColorStop(0, pal.hairHighlight);
      knotG.addColorStop(0.5, pal.hairMid);
      knotG.addColorStop(1, pal.hairDark);

      // Bouncy Playful Shikha Tuft Flying from Top-Knot!
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-8, -126);
      ctx.quadraticCurveTo(-4 + push * 0.6, -148 + bounce * 0.4, push * 1.4 - 6, -134 + bounce);
      ctx.quadraticCurveTo(push * 0.7, -126 + bounce * 0.5, 8, -122);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = knotG;
      ctx.beginPath();
      ctx.ellipse(0, -116, 19, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.hairDark;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Tiny Golden Hair-Tie Ring around Top-Knot
      this._drawBabyGoldBand(ctx, 0, -104, 28, 6.8, true);

      // 2. Sealed Plush Dark Baby Hair Crown Framing Big Round Forehead!
      const crownG = ctx.createLinearGradient(-54, -108, 54, -56);
      crownG.addColorStop(0, pal.hairDark);
      crownG.addColorStop(0.52, pal.hairMid);
      crownG.addColorStop(1, pal.hairDark);

      ctx.fillStyle = crownG;
      ctx.beginPath();
      ctx.moveTo(-52, -46);
      ctx.bezierCurveTo(-58, -82, -36, -110, 0, -110);
      ctx.bezierCurveTo(36, -110, 58, -82, 52, -46);
      ctx.quadraticCurveTo(46, -74, 26, -84);
      ctx.quadraticCurveTo(0, -90, -26, -84);
      ctx.quadraticCurveTo(-46, -74, -52, -46);
      ctx.closePath();
      ctx.fill();

      // Glossy Soft Hair Crown Specular Sheen
      ctx.strokeStyle = pal.hairHighlight;
      ctx.lineWidth = 4.0;
      ctx.lineCap = 'round';
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(0, -76, 32, -Math.PI * 0.76, -Math.PI * 0.24);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // 3. ICONIC BOUNCY CURLY FOREHEAD BABY LOCK (LATT)!
      const curlSway = Math.sin(t * 4.8) * 3.5 + push * 0.25;
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-10, -88);
      ctx.bezierCurveTo(-16 + curlSway * 0.4, -74, -4 + curlSway, -66, -12 + curlSway, -64);
      ctx.bezierCurveTo(-18 + curlSway, -63, -21 + curlSway, -70, -14 + curlSway * 0.5, -73);
      ctx.bezierCurveTo(-4 + curlSway * 0.3, -76, -2, -84, 4, -88);
      ctx.closePath();
      ctx.fill();

      // Cute Tiny Soft Side Forehead Wisps
      ctx.beginPath();
      ctx.moveTo(22, -84); ctx.quadraticCurveTo(30 + curlSway * 0.3, -72, 24 + curlSway * 0.5, -66); ctx.quadraticCurveTo(22, -74, 15, -84);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. CHUBBY BABY HANDS, TINY NAMASKAR & PLAYFUL CURLY LITTLE TAIL!
    // ------------------------------------------------------------------------
    _drawTinyBalNamaskar(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.4 + 0.05);

      const backFill = this._makeBabySkinGrad(ctx, 4, -12, 28, pal, true);
      const frontFill = this._makeBabySkinGrad(ctx, -4, -12, 28, pal, false);

      ctx.fillStyle = backFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(4, -14, 9, 17, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.ellipse(-3, -14, 9.5, 17, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawChubbyBabyHand(ctx, wrist, handAng, pose, pal, isBack) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-handAng);

      const fill = this._makeBabySkinGrad(ctx, 0, 8, 28, pal, isBack);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.lineJoin = 'round';

      if (pose === 'fist_cute') {
        // Plump Adorable Clenched Baby Fist!
        ctx.beginPath();
        ctx.arc(0, 9, 11.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-4, 10); ctx.lineTo(-4, 18);
        ctx.moveTo(2, 10);  ctx.lineTo(2, 18);
        ctx.stroke();
      } else if (pose === 'grab_fruit') {
        // Eager Spread Tiny Baby Fingers Reaching for the Red Sun Fruit!
        ctx.beginPath();
        ctx.moveTo(-8, -1);
        ctx.quadraticCurveTo(-17, 6, -13, 13);
        ctx.quadraticCurveTo(-9, 14, -6, 10);
        ctx.lineTo(-8, 21);
        ctx.quadraticCurveTo(-3, 24, -1, 16);
        ctx.lineTo(1, 23);
        ctx.quadraticCurveTo(6, 24, 6, 15);
        ctx.lineTo(10, 20);
        ctx.quadraticCurveTo(14, 18, 10, 7);
        ctx.lineTo(8, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Soft Cute Plump Starfish Baby Hand!
        ctx.beginPath();
        ctx.moveTo(-8, -1);
        ctx.quadraticCurveTo(-15, 7, -11, 13);
        ctx.quadraticCurveTo(-7, 13, -5, 10);
        ctx.quadraticCurveTo(-6, 20, -1, 21);
        ctx.quadraticCurveTo(2, 22, 3, 15);
        ctx.quadraticCurveTo(7, 21, 10, 17);
        ctx.quadraticCurveTo(13, 12, 8, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawCurlyBabyTail(ctx, hip, p, pal, t) {
      ctx.save();
      const segs = 8, segLen = 19, pts = [];
      let cx = hip.x - 16, cy = hip.y + 4;
      let ang = p.tailBaseAngle + Math.sin(t * p.tailWagSpeed) * 0.14;

      pts.push({ x: cx, y: cy, w: 8.5 });
      for (let i = 1; i <= segs; i++) {
        const f = i / segs;
        const wave = Math.sin(t * p.tailWagSpeed - i * 0.65) * 0.14 * f;
        ang += p.tailCurl * (f * 0.52) + wave;
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        if (p.seatedFactor > 0.5) cy = Math.min(cy, -8);
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(8.2, 4.2, f) });
      }

      const lp = [], rp = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rp.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      const tailFill = this._makeBabySkinGrad(ctx, pts[3].x, pts[3].y, 65, pal, true);
      ctx.fillStyle = tailFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i < lp.length; i++) {
        ctx.quadraticCurveTo(lp[i - 1].x, lp[i - 1].y, (lp[i - 1].x + lp[i].x) * 0.5, (lp[i - 1].y + lp[i].y) * 0.5);
      }
      const tip = pts[segs];
      ctx.lineTo(tip.x, tip.y);
      for (let i = rp.length - 1; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cute Fluffy Little Tail Tip!
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. RIPE GOLDEN PADDY AURA, SUPERSONIC SHOCKWAVE & BABY ORNAMENT HELPERS
    // ------------------------------------------------------------------------
    _drawGoldenPaddyAura(ctx, chest, intensity, cometTrail, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.6) * 0.06;

      // Radiant Ripe Golden Paddy Glow surrounding Bal Hanuman!
      const g = ctx.createRadialGradient(chest.x, chest.y - 40, 18, chest.x, chest.y - 40, (215 + cometTrail * 75) * pulse);
      g.addColorStop(0, `rgba(255, 248, 195, ${0.65 * intensity})`);
      g.addColorStop(0.45, `rgba(255, 204, 72, ${0.38 * intensity})`);
      g.addColorStop(0.80, `rgba(255, 145, 25, ${0.14 * intensity})`);
      g.addColorStop(1, 'rgba(255, 120, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(chest.x, chest.y - 40, (215 + cometTrail * 75) * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Blazing Supersonic Golden Comet Cone Behind Baby During Skyward Leap!
      if (cometTrail > 0.08) {
        const cg = ctx.createLinearGradient(chest.x + 20, chest.y - 60, chest.x - 290, chest.y + 180);
        cg.addColorStop(0, `rgba(255, 246, 175, ${0.72 * cometTrail})`);
        cg.addColorStop(0.5, `rgba(255, 165, 38, ${0.38 * cometTrail})`);
        cg.addColorStop(1, 'rgba(255, 110, 10, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(chest.x + 10, chest.y - 95);
        ctx.quadraticCurveTo(chest.x - 130, chest.y + 40, chest.x - 280, chest.y + 175);
        ctx.lineTo(chest.x - 190, chest.y + 225);
        ctx.quadraticCurveTo(chest.x - 60, chest.y + 85, chest.x + 40, chest.y + 10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _drawLeapGroundShockwave(ctx, gx, progress) {
      const alpha = Math.pow(1 - progress, 1.3);
      const r = 24 + progress * 175;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      ctx.strokeStyle = `rgba(255, 240, 165, ${0.95 * alpha})`;
      ctx.lineWidth = Math.max(1.4, 5.2 * alpha);
      ctx.beginPath();
      ctx.ellipse(gx, 0, r, r * 0.24, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 175, 55, ${0.65 * alpha})`;
      ctx.lineWidth = Math.max(1.0, 2.6 * alpha);
      ctx.beginPath();
      ctx.ellipse(gx, 0, r * 0.62, r * 0.14, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Explosive Golden Push-Off Sparks
      for (let i = 0; i < 10; i++) {
        const dirX = (i % 2 === 0 ? 1 : -1) * (0.35 + MathUtils.hash(i + 2) * 1.1);
        const px = gx + dirX * progress * 125;
        const py = -(Math.sin(progress * Math.PI) * (32 + MathUtils.hash(i + 7) * 44));
        ctx.fillStyle = `rgba(255, 242, 180, ${0.90 * alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, (2.4 + MathUtils.hash(i + 11) * 2.5) * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawForegroundGoldenSparks(ctx, chest, cometTrail, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const count = cometTrail > 0.2 ? 18 : 10;
      for (let i = 0; i < count; i++) {
        const s = i + 4;
        const life = (t * (0.55 + MathUtils.hash(s * 3) * 0.6) + MathUtils.hash(s * 7)) % 1.0;
        const sx = chest.x + (MathUtils.hash(s * 11) - 0.5) * 230 + Math.sin(t * 3 + i) * 12;
        const sy = chest.y + 95 - life * 340;
        const a = Math.sin(life * Math.PI) * (0.65 + cometTrail * 0.3);
        ctx.fillStyle = `rgba(255, 244, 175, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + MathUtils.hash(s * 13) * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (cometTrail > 0.15) {
        for (let i = 0; i < 10; i++) {
          const cy = chest.y - 165 + i * 34;
          const prog = (t * (3.8 + (i % 3) * 0.7) + i * 0.31) % 1.0;
          const x0 = 240 - prog * 620;
          const len = 85 + (i % 3) * 55;
          const lg = ctx.createLinearGradient(x0, cy, x0 - len, cy + 36);
          lg.addColorStop(0, `rgba(255, 248, 200, ${0.65 * cometTrail})`);
          lg.addColorStop(1, 'rgba(255, 190, 60, 0)');
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1.8 + (i % 2);
          ctx.beginPath();
          ctx.moveTo(x0, cy);
          ctx.lineTo(x0 - len, cy + 36);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawGroundShadow(ctx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 10, p.hipX, 0, 96 * p.shadowScale);
      grad.addColorStop(0, `rgba(24, 10, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(24, 10, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(24, 10, 4, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(p.hipX, 2, 96 * p.shadowScale, 18 * p.shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawBabyGoldBand(ctx, cx, cy, width, height, withGem) {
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
      ctx.roundRect(cx - hw, cy - hh, width, height, 3.5);
      ctx.fill();
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      if (withGem) {
        ctx.fillStyle = '#D91A14';
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(hh * 0.62, 2.8), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawBabyPayal(ctx, cx, cy, width) {
      this._drawBabyGoldBand(ctx, cx, cy, width, 6.5, false);
      ctx.save();
      ctx.fillStyle = '#FFF0A8';
      ctx.strokeStyle = '#6E3E05';
      ctx.lineWidth = 0.8;
      for (const ox of [-width * 0.32, 0, width * 0.32]) {
        ctx.beginPath();
        ctx.arc(cx + ox, cy + 4.2, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 12. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharBalHanuman = CharBalHanuman;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.BalHanuman = CharBalHanuman;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharBalHanuman;
  }
})(typeof window !== 'undefined' ? window : globalThis);