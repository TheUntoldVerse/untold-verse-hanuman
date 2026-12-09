/**
 * ============================================================================
 * FILE 3 (v1.2 STUDIO-LOCKED): char_jambavan.js — RIKSHARAJ JAMBAVAN
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v1.2 Permanent Zero-Snap IK Fix:
 *   - Eliminated mid-motion elbow branch-flipping ("broken arm snap") completely
 *     by replacing heuristic branch switching with Locked Deterministic 2-Bone IK!
 *   - Smooth Continuous Outward-Left Elbow Arc in 'staff_strike' lift -> slam
 *     + exact ground-impact resonance shockwave & subtle rising dust sparks!
 *   - Preserves 100% of Jambavan's full studio detailing: Massive barrel-chest
 *     elder bear physique, silver-frosted fur mantle, rounded bear ears & bronze
 *     rings, Vibhuti Tripundra tilak, mirrored wise amber eyes + crow's-feet,
 *     jaw-synced flowing silver-white beard lip-sync, heavy Rudraksha mala,
 *     maroon elder shawl + golden pearl jhalar, gnarled Raj-Dand staff + ribbon,
 *     and dedicated upright Abhaya blessing palm!
 *
 * Export Ready: 100% Deterministic HTML5 Canvas 2D (Browser Direct 60fps Export)
 * ============================================================================
 */

(function (global) {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC MATH & LOCKED-BRANCH 2-BONE IK ENGINE (ZERO ELBOW FLIPS!)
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
    /**
     * Exact Locked-Branch Analytical 2-Bone IK Solver
     * Strictly honors explicit bendDir (-1 or +1) — mathematically guarantees
     * continuous smooth elbow arcs with ZERO mid-animation snap/flip glitches!
     */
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
  // 2. ELDER BEAR-KING LIGHTING PALETTES
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    ocean_sunset: {
      furBase: '#5C4234',
      furWarm: '#7D5D4B',
      furCelShadow: '#3D291F',
      furDeep: '#24160F',
      outline: '#1C0F09',
      silverFrost: '#C7C1BA',
      silverLight: '#ECE8E2',
      silverShadow: '#8A837C',
      muzzleBase: '#9E7B63',
      muzzleLight: '#BDA088',
      muzzleShadow: '#6E503D',
      noseDark: '#241612',
      noseHighlight: '#6E554B',
      rimColor: '#FFD685',
      rimAlpha: 0.84,
      dhotiLight: '#C95428',
      dhotiBase: '#9C3418',
      dhotiShadow: '#691D0B',
      dhotiDeep: '#400E05',
      shawlLight: '#B0282C',
      shawlBase: '#82181E',
      shawlDark: '#4F0B10',
      zariGold: '#F2C555'
    },
    twilight_shore: {
      furBase: '#4A3832',
      furWarm: '#66514A',
      furCelShadow: '#30221F',
      furDeep: '#1A1110',
      outline: '#120A0A',
      silverFrost: '#B3BAC7',
      silverLight: '#DCE3F0',
      silverShadow: '#737B8C',
      muzzleBase: '#856B5E',
      muzzleLight: '#A38B7D',
      muzzleShadow: '#59443A',
      noseDark: '#1A1212',
      noseHighlight: '#5A4A48',
      rimColor: '#9CD6FF',
      rimAlpha: 0.74,
      dhotiLight: '#AD4526',
      dhotiBase: '#822B18',
      dhotiShadow: '#54170C',
      dhotiDeep: '#300B06',
      shawlLight: '#96222B',
      shawlBase: '#6B131C',
      shawlDark: '#3E0910',
      zariGold: '#E0B85C'
    },
    golden_glory: {
      furBase: '#634736',
      furWarm: '#87654E',
      furCelShadow: '#422D20',
      furDeep: '#26180F',
      outline: '#1E1008',
      silverFrost: '#D4CEC4',
      silverLight: '#F5F1E8',
      silverShadow: '#918A80',
      muzzleBase: '#A88468',
      muzzleLight: '#C9A98D',
      muzzleShadow: '#755640',
      noseDark: '#261712',
      noseHighlight: '#755A4D',
      rimColor: '#FFE894',
      rimAlpha: 0.90,
      dhotiLight: '#D45C2A',
      dhotiBase: '#A63A18',
      dhotiShadow: '#70200B',
      dhotiDeep: '#451004',
      shawlLight: '#BD2E30',
      shawlBase: '#8C1B20',
      shawlDark: '#540D12',
      zariGold: '#FFD666'
    },
    divine_awakening: {
      furBase: '#6A4B35',
      furWarm: '#966F4F',
      furCelShadow: '#472E1D',
      furDeep: '#29180D',
      outline: '#211007',
      silverFrost: '#DED7C8',
      silverLight: '#FFF9EC',
      silverShadow: '#9C9384',
      muzzleBase: '#B58D69',
      muzzleLight: '#DBB793',
      muzzleShadow: '#7D5B3F',
      noseDark: '#261610',
      noseHighlight: '#826350',
      rimColor: '#FFF4AE',
      rimAlpha: 0.96,
      dhotiLight: '#E0682B',
      dhotiBase: '#B04016',
      dhotiShadow: '#782309',
      dhotiDeep: '#4A1203',
      shawlLight: '#CC3432',
      shawlBase: '#961F20',
      shawlDark: '#5C0E10',
      zariGold: '#FFE278'
    }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.03, width: 0.92, round: 0.10, teeth: 0.0 },
    A:    { open: 0.94, width: 1.08, round: 0.25, teeth: 0.76 },
    E:    { open: 0.48, width: 1.20, round: 0.0,  teeth: 0.84 },
    I:    { open: 0.30, width: 1.14, round: 0.0,  teeth: 0.68 },
    O:    { open: 0.74, width: 0.64, round: 0.95, teeth: 0.26 },
    U:    { open: 0.44, width: 0.54, round: 1.0,  teeth: 0.12 },
    F:    { open: 0.18, width: 1.02, round: 0.0,  teeth: 0.90 }
  };

  const EXPRESSIONS = {
    wise_calm:       { browL: 0.04,  browR: 0.04,  browRaise: 0.08,  eyeOpen: 0.76, smile: 0.18, fireGlow: 0.0 },
    inspiring_fire:  { browL: 0.38,  browR: 0.38,  browRaise: 0.16,  eyeOpen: 0.94, smile: 0.12, fireGlow: 0.85 },
    paternal_warmth: { browL: -0.08, browR: -0.08, browRaise: 0.20,  eyeOpen: 0.72, smile: 0.56, fireGlow: 0.15 },
    grave_solemn:    { browL: 0.30,  browR: 0.30,  browRaise: -0.14, eyeOpen: 0.66, smile: -0.24,fireGlow: 0.0 },
    proud_smile:     { browL: -0.04, browR: -0.04, browRaise: 0.22,  eyeOpen: 0.84, smile: 0.68, fireGlow: 0.35 },
    reverent_bow:    { browL: 0.0,   browR: 0.0,   browRaise: 0.04,  eyeOpen: 0.28, smile: 0.22, fireGlow: 0.10 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharJambavan (v1.2 Studio-Locked Final)
  // --------------------------------------------------------------------------
  class CharJambavan {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showStaff = options.showStaff !== undefined ? options.showStaff : true;
      this.showShawl = options.showShawl !== undefined ? options.showShawl : true;
      this.showRudraksha = options.showRudraksha !== undefined ? options.showRudraksha : true;

      this.action = options.action || 'elder_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 3.8;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'wise_calm';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.breathRate = options.breathRate || 1.45;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePoseForAction(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '🐻 Riksharaj Jambavan',
        standingHeight: 530,
        faceLocalY: -446,
        seatedFaceLocalY: -446,
        actions: [
          'elder_idle', 'walk_elder', 'speak_wise', 'inspire_peak',
          'narrate_story', 'point_ocean', 'bless_hanuman',
          'staff_strike', 'namaskar'
        ],
        expressions: [
          'wise_calm', 'inspiring_fire', 'paternal_warmth',
          'grave_solemn', 'proud_smile', 'reverent_bow'
        ],
        lightings: ['ocean_sunset', 'twilight_shore', 'golden_glory', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showStaff', label: 'Show Ancient Raj-Dand Staff' },
          { key: 'showShawl', label: 'Show Royal Elder Angavastram' },
          { key: 'showRudraksha', label: 'Show Elder Rudraksha Mala' }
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
      if (options.showStaff !== undefined) this.showStaff = options.showStaff;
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

      const smooth = MathUtils.clamp(dt * 8.0, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const targetExpr = EXPRESSIONS[this.expression] || EXPRESSIONS.wise_calm;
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
    // 4. POSE & ACTION STATE MACHINE (100% LOCKED BEND DIRECTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -226,
        torsoTilt: 0.08,
        chestLift: 0,
        headTilt: -0.04,
        headNodY: 0,

        // Right Arm ALWAYS locks bendDir = -1 (Outward-left human elbow — NEVER breaks inward!)
        rUseFK: 0.0,
        rUpperArm: -0.14,
        rLowerArm: 0.04,
        rTargetX: -90,
        rTargetY: -224,
        rBendDir: -1,
        rHandPose: 'grip_staff',

        // Left Arm locks bendDir = -1 for outward gestures (downward elbow!), +1 for Namaskar!
        lUseFK: 1.0,
        lUpperArm: 0.14,
        lLowerArm: 0.30,
        lTargetX: 112,
        lTargetY: -228,
        lBendDir: -1,
        lHandPose: 'open_wise',
        lForearmFront: false,

        rThigh: -0.18,
        rShin: -0.06,
        rFoot: 0.03,

        lThigh: 0.20,
        lShin: 0.10,
        lFoot: 0.05,

        staffVisible: true,
        staffWorldAng: -0.06,
        staffGroundShock: 0.0,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0,
        inspireBoost: 0.0,

        shadowScale: 1.18,
        shadowAlpha: 0.44
      };
    }

    _blendPoses(a, b, t) {
      const out = {};
      for (const k in a) {
        if (k === 'rBendDir' || k === 'lBendDir') {
          // Discrete lock — NEVER interpolate bendDir through 0!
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
      const breath = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 0.72);

      switch (actionName) {
        // 1. ELDER IDLE
        case 'elder_idle': {
          p.hipY = -226 + breath * 1.8;
          p.torsoTilt = 0.08 + sway * 0.012;
          p.chestLift = 2.5 + breath * 2.5;
          p.headTilt = -0.04 + Math.sin(t * 0.85) * 0.018;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -90 + sway * 1.5;
            p.rTargetY = -224 - breath * 1.4;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.06 + sway * 0.008;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.18;
            p.rLowerArm = 0.02;
            p.rHandPose = 'open_wise';
          }

          p.lUseFK = 1.0;
          p.lUpperArm = 0.14 + breath * 0.014;
          p.lLowerArm = p.lUpperArm + 0.22;
          p.lHandPose = 'open_wise';
          break;
        }

        // 2. WEIGHTY ELDER WALK (Part 2)
        case 'walk_elder': {
          const cyc = t * 3.1;
          const s = Math.sin(cyc);
          const c = Math.cos(cyc);
          const stepLift = Math.abs(c) * 7;

          p.hipY = -222 - stepLift;
          p.torsoTilt = 0.12 + s * 0.024;
          p.chestLift = 2 + Math.abs(s) * 1.8;
          p.headTilt = -0.05 - s * 0.018;

          p.rThigh = s * 0.34 - 0.03;
          p.rShin  = p.rThigh - Math.max(0.05, -c * 0.42 + 0.08);
          p.rFoot  = p.rShin * 0.45;

          p.lThigh = -s * 0.34 + 0.03;
          p.lShin  = p.lThigh - Math.max(0.05, c * 0.42 + 0.08);
          p.lFoot  = p.lShin * 0.45;

          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.30 + 0.04;
          p.lLowerArm = p.lUpperArm + 0.22 + Math.max(0, s) * 0.18;
          p.lHandPose = 'open_wise';

          if (this.showStaff) {
            const staffRaise = Math.max(0, -s);
            p.rUseFK = 0.0;
            p.rTargetX = -88 - s * 22;
            p.rTargetY = -224 - staffRaise * 20;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.04 - s * 0.10;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -s * 0.30 - 0.04;
            p.rLowerArm = p.rUpperArm + 0.22 + Math.max(0, -s) * 0.18;
            p.rHandPose = 'open_wise';
          }
          break;
        }

        // 3. SPEAK WISE (Full Clear Outward Muscular Arm!)
        case 'speak_wise': {
          const gest = Math.sin(t * 2.4);
          const gest2 = Math.cos(t * 1.6);

          p.hipY = -226 + breath * 1.8;
          p.torsoTilt = 0.13 + gest * 0.016;
          p.chestLift = 3 + breath * 2.2;
          p.headTilt = 0.07 + gest2 * 0.025;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -90;
            p.rTargetY = -224;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.06;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 176 + gest * 16;
          p.lTargetY = -286 + gest2 * 14;
          p.lBendDir = -1;
          p.lHandPose = 'gesture_explain';
          break;
        }

        // 4. INSPIRE PEAK ("जागो हनुमान! उठो हनुमान!")
        case 'inspire_peak': {
          const surge = Math.sin(t * 3.0) * 0.5 + 0.5;

          p.hipY = -228 + breath * 2.4;
          p.torsoTilt = 0.02;
          p.chestLift = 7 + breath * 3.0;
          p.headTilt = -0.08;
          p.inspireBoost = 0.85;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -102;
            p.rTargetY = -236;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.11;
          } else {
            p.rUseFK = 0.0;
            p.rTargetX = -142;
            p.rTargetY = -362;
            p.rBendDir = -1;
            p.rHandPose = 'open_wise';
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 186 + surge * 10;
          p.lTargetY = -408 - surge * 12;
          p.lBendDir = -1;
          p.lHandPose = 'bless_palm';

          p.rThigh = -0.24; p.rShin = -0.08;
          p.lThigh = 0.28;  p.lShin = 0.12;
          break;
        }

        // 5. NARRATE STORY (Part 3 Swarglok Katha)
        case 'narrate_story': {
          const wave = Math.sin(t * 1.9);
          p.hipY = -226 + breath * 1.6;
          p.torsoTilt = 0.07 + wave * 0.015;
          p.headTilt = -0.06 + wave * 0.03;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -90;
            p.rTargetY = -224;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.05;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 178 + wave * 14;
          p.lTargetY = -326 + Math.cos(t * 1.9) * 12;
          p.lBendDir = -1;
          p.lHandPose = 'gesture_explain';
          break;
        }

        // 6. POINT TO 100-YOJAN OCEAN (Part 2)
        case 'point_ocean': {
          p.hipY = -226 + breath * 1.8;
          p.torsoTilt = 0.10;
          p.headTilt = -0.02;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -90;
            p.rTargetY = -224;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.06;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 212;
          p.lTargetY = -334 + Math.sin(t * 2.2) * 5;
          p.lBendDir = -1;
          p.lHandPose = 'point_forward';
          break;
        }

        // 7. BLESS HANUMAN (Dignified Outward Arm + Upright Abhaya Blessing Palm)
        case 'bless_hanuman': {
          p.hipY = -226 + breath * 1.6;
          p.torsoTilt = 0.06;
          p.headTilt = 0.04;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -90;
            p.rTargetY = -224;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.05;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 172;
          p.lTargetY = -346 + breath * 4;
          p.lBendDir = -1;
          p.lHandPose = 'bless_palm';
          break;
        }

        // 8. STAFF STRIKE (v1.2 PERMANENT FIX: Locked rBendDir = -1 -> ZERO Broken Elbow Snap!)
        case 'staff_strike': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.62) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          this.showStaff = true;
          p.lUseFK = 1.0;
          p.lUpperArm = 0.18;
          p.lLowerArm = 0.40;
          p.lHandPose = 'fist';

          // Right Elbow strictly locked outward-left (rBendDir = -1) through ALL 4 phases!
          p.rUseFK = 0.0;
          p.rBendDir = -1;
          p.rHandPose = 'grip_staff';

          if (prog < 0.38) {
            // Phase 1: Weighty, smooth vertical lift of the ancient staff (elbow arcs smoothly outward-left!)
            const q = MathUtils.smoothstep(0, 0.38, prog);
            p.hipY = -226 - q * 6;
            p.chestLift = 2 + q * 4;
            p.torsoTilt = MathUtils.lerp(0.08, 0.02, q);
            p.headTilt = MathUtils.lerp(-0.04, -0.09, q);
            p.rTargetX = MathUtils.lerp(-90, -94, q);
            p.rTargetY = MathUtils.lerp(-224, -278, q); // Clean 54px vertical staff lift!
            p.staffWorldAng = MathUtils.lerp(-0.06, -0.08, q);
            p.staffGroundShock = 0.0;
          } else if (prog < 0.50) {
            // Phase 2: Fast decisive downward slam straight onto coastal rock!
            const q = MathUtils.smoothstep(0.38, 0.50, prog);
            const easeIn = q * q;
            p.hipY = MathUtils.lerp(-232, -219, easeIn);
            p.chestLift = MathUtils.lerp(6, 1, easeIn);
            p.torsoTilt = MathUtils.lerp(0.02, 0.13, easeIn);
            p.headTilt = MathUtils.lerp(-0.09, 0.02, easeIn);
            p.rTargetX = MathUtils.lerp(-94, -96, easeIn);
            p.rTargetY = MathUtils.lerp(-278, -223, easeIn); // Brass ferrule hits exact y = 0 at q = 1!
            p.staffWorldAng = MathUtils.lerp(-0.08, -0.05, easeIn);
            p.staffGroundShock = 0.0;
          } else if (prog < 0.86) {
            // Phase 3: EXACT GROUND IMPACT — Staff planted solidly on y=0 while shockwave & dust expand!
            const q = MathUtils.smoothstep(0.50, 0.86, prog);
            const settle = MathUtils.smoothstep(0.0, 0.25, q);
            p.hipY = MathUtils.lerp(-219, -226, settle);
            p.torsoTilt = MathUtils.lerp(0.13, 0.08, settle);
            p.headTilt = MathUtils.lerp(0.02, -0.04, settle);
            p.rTargetX = -96;
            p.rTargetY = -223;
            p.staffWorldAng = -0.05;
            p.staffGroundShock = q;
          } else {
            // Phase 4: Calm recovery back to idle grip
            const q = MathUtils.smoothstep(0.86, 1.0, prog);
            p.hipY = -226;
            p.torsoTilt = 0.08;
            p.rTargetX = MathUtils.lerp(-96, -90, q);
            p.rTargetY = MathUtils.lerp(-223, -224, q);
            p.staffWorldAng = MathUtils.lerp(-0.05, -0.06, q);
            p.staffGroundShock = 0.0;
          }
          break;
        }

        // 9. CHOREOGRAPHED ELDER NAMASKAR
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
          p.staffVisible = false;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.60;
          p.lForearmFront = f > 0.08;

          p.hipY = -226 + breath * 1.5;
          p.torsoTilt = MathUtils.lerp(0.08, 0.16, bow);
          p.chestLift = 2 + breath * 1.8;
          p.headTilt = MathUtils.lerp(-0.04, 0.14, bow);
          p.headNodY = bow * 3.5;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.rUpperArm = -0.18; p.rLowerArm = 0.02;
          p.lUpperArm = 0.14;  p.lLowerArm = 0.34;

          const arcOut = Math.sin(f * Math.PI) * 24;
          const heartX = 14 + bow * 4;
          const heartY = -296 + bow * 6 - breath * 1.2;

          p.rTargetX = MathUtils.lerp(-90, heartX - 4, f) - arcOut * 0.55;
          p.rTargetY = MathUtils.lerp(-208, heartY, f) + arcOut * 0.20;
          p.rBendDir = -1; // Outward-left elbow beside right ribs
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'open_wise');

          p.lTargetX = MathUtils.lerp(100, heartX + 4, f) + arcOut * 0.60;
          p.lTargetY = MathUtils.lerp(-208, heartY, f) + arcOut * 0.20;
          p.lBendDir = 1;  // Outward-right elbow beside left ribs!
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'open_wise');
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx) {
      const pal = LIGHTING_PRESETS[this.lightingMode] || LIGHTING_PRESETS.ocean_sunset;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 152;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt);
      const cosT = Math.cos(p.torsoTilt);

      const chestCenter = {
        x: hip.x + sinT * (torsoLen * 0.68),
        y: hip.y - cosT * (torsoLen * 0.68) - p.chestLift * 0.5
      };
      const neckBase = {
        x: hip.x + sinT * torsoLen,
        y: hip.y - cosT * torsoLen - p.chestLift
      };
      const headPivot = {
        x: neckBase.x + sinT * 18 + 8,
        y: neckBase.y - cosT * 18 + p.headNodY
      };

      const lShoulder = {
        x: neckBase.x + cosT * 74 - sinT * 20,
        y: neckBase.y + sinT * 74 + cosT * 20
      };
      const rShoulder = {
        x: neckBase.x - cosT * 74 - sinT * 18,
        y: neckBase.y - sinT * 74 + cosT * 18
      };

      const upperArmLen = 92;
      const lowerArmLen = 84;

      // Locked-Branch Deterministic Arm Resolution (ZERO Elbow Branch-Flipping!)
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

      const staffActive = this.showStaff && p.staffVisible;
      const activeAura = Math.max(this.auraIntensity, p.inspireBoost * 0.55);

      // 1. INSPIRATIONAL GOLDEN AURA BACKDROP
      if (activeAura > 0.02) {
        this._drawWisdomAuraBack(ctx, chestCenter, activeAura, t);
      }

      // 2. GROUND CONTACT SHADOW + EXACT-IMPACT SHOCKWAVE & DUST SPARKS
      this._drawGroundShadow(ctx, p);
      if (staffActive && p.staffGroundShock > 0.005 && p.staffGroundShock < 0.995) {
        const staffTipX = armR.end.x + Math.sin(p.staffWorldAng) * 224;
        this._drawStaffGroundShockwave(ctx, staffTipX, p.staffGroundShock);
      }

      // 3. BILLOWING MAROON-GOLD ROYAL ELDER ANGAVASTRAM
      if (this.showShawl) {
        this._drawElderShawlBack(ctx, rShoulder, hip, pal, t);
      }

      // 4. FAR/LEFT ARM
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, pal, true);
      } else {
        this._drawSeamlessBearArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, pal, true, p.namaskarFactor);
      }

      // 5. SEAMLESS HEAVYWEIGHT STANDING LEGS & BEAR-WARRIOR FEET
      this._drawStandingLegsOnly(ctx, hip, p, pal);

      // 6. UNIFIED MASSIVE BARREL-CHEST TORSO + SILVER-FROSTED TRAPS + NECK
      this._drawUnifiedElderBearTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 7. HEAVY LAYERED ELDER DHOTI & ANTIQUE BRONZE MEKHALA
      this._drawElderDhotiAndMekhala(ctx, hip, p, pal, t);

      // 8. ROYAL MAROON ELDER ANGAVASTRAM CHEST SASH
      if (this.showShawl) {
        this._drawElderShawlChestDrape(ctx, rShoulder, chestCenter, hip, pal);
      }

      // 9. NOBLE ANCIENT BEAR-KING HEAD & JAW-SYNCED SILVER-WHITE BEARD
      this._drawElderBearHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 10. LEFT FOREARM IN FRONT OF CHEST (Namaskar ONLY!)
      if (p.lForearmFront) {
        const lHandNow = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, lHandNow, pal, true, p.namaskarFactor);
      }

      // 11. NEAR/RIGHT ARM
      const rHandDuringArm = p.namaskarFactor > 0.78
        ? 'none'
        : (staffActive ? 'grip_staff_back' : p.rHandPose);
      this._drawSeamlessBearArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHandDuringArm, pal, false, p.namaskarFactor);

      // 12. 3-LAYER PHYSICAL ANCIENT RAJ-DAND STAFF + WRAPPED FURRED FINGERS
      if (staffActive) {
        this._drawAncientRajDandStaff(ctx, armR.end, p.staffWorldAng, pal, t);
        this._drawStaffGripFingersOverlay(ctx, armR.end, p.staffWorldAng, pal);
      }

      // 13. UNIFIED JOINED HEAVY ELDER NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        const jx = (armR.end.x + armL.end.x) * 0.5;
        const jy = (armR.end.y + armL.end.y) * 0.5;
        this._drawUnifiedElderNamaskar(ctx, jx, jy, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS HEAVY FURRED BEAR-WARRIOR ARM ENGINE
    // ------------------------------------------------------------------------
    _buildSegmentPath(ctx, p0, p1, wStart, wMid1, wMid2, wEnd, bulgeDir) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;

      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-wStart, 0);
      ctx.bezierCurveTo(
        -wMid1 * (bulgeDir < 0 ? 1.14 : 0.96), len * 0.28,
        -wMid2 * (bulgeDir < 0 ? 1.08 : 0.96), len * 0.68,
        -wEnd, len
      );
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(
        wMid2 * (bulgeDir > 0 ? 1.08 : 0.96), len * 0.68,
        wMid1 * (bulgeDir > 0 ? 1.14 : 0.96), len * 0.28,
        wStart, 0
      );
      ctx.closePath();
      ctx.restore();
    }

    _makeFurGrad(ctx, refX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(refX - span, refY - 22, refX + span, refY + 26);
      if (isBack) {
        g.addColorStop(0, pal.furDeep);
        g.addColorStop(0.50, pal.furCelShadow);
        g.addColorStop(1, pal.furBase);
      } else {
        g.addColorStop(0, pal.furCelShadow);
        g.addColorStop(0.35, pal.furBase);
        g.addColorStop(0.86, pal.furWarm);
        g.addColorStop(1, pal.furWarm);
      }
      return g;
    }

    _strokeShoulderOuterOnly(ctx, shoulder, elbow, deltoidR, isBack) {
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uAng = Math.atan2(uDy, uDx);
      ctx.beginPath();
      if (!isBack) {
        ctx.arc(shoulder.x, shoulder.y, deltoidR, Math.PI * 0.55, Math.PI * 1.56);
      } else {
        ctx.arc(shoulder.x, shoulder.y, deltoidR, -Math.PI * 0.42, Math.PI * 0.48);
      }
      ctx.stroke();

      const len = Math.hypot(uDx, uDy) || 1;
      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(uAng - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-28, 4);
      ctx.bezierCurveTo(-30, len * 0.28, -24, len * 0.68, -21, len);
      ctx.moveTo(26, 24);
      ctx.bezierCurveTo(32, len * 0.36, 26, len * 0.68, 21, len);
      ctx.stroke();
      ctx.restore();
    }

    _drawFurTuftsAlongEdge(ctx, p0, p1, sideSign, offset, pal) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;
      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.fillStyle = pal.furBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      for (const f of [0.22, 0.52, 0.78]) {
        const y = len * f;
        const x = sideSign * offset;
        ctx.beginPath();
        ctx.moveTo(x - sideSign * 3, y - 8);
        ctx.lineTo(x + sideSign * 7, y + 2);
        ctx.lineTo(x - sideSign * 2, y + 7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, shoulder, elbow, upperAng, pal, isBack) {
      const shR = 26, elR = 21;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeFurGrad(ctx, shoulder.x, shoulder.y, 120, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, shoulder, elbow, shR, 29, 24, elR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const kx = MathUtils.lerp(shoulder.x, elbow.x, 0.46);
      const ky = MathUtils.lerp(shoulder.y, elbow.y, 0.46);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(-upperAng);
      this._drawAntiqueBronzeBand(ctx, 0, 0, 56, 13, true);
      ctx.restore();
    }

    _drawArmForearmOnly(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, namaskarFactor = 0) {
      const elR = 21, wrR = 14.5;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.4;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, elbow, wrist, elR, 24.5, 19.5, wrR, 1);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeFurGrad(ctx, shoulder.x, shoulder.y, 120, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.2, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.3, 24.8, 19.8, wrR + 0.3, 1);
      ctx.fill();
      ctx.restore();

      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 24.5, 19.5, wrR, 1);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.moveTo(-30, -6); ctx.lineTo(-10, -6);
      ctx.bezierCurveTo(-15, fLen * 0.35, -13, fLen * 0.72, -8, fLen + 6);
      ctx.lineTo(-30, fLen + 6); ctx.closePath();
      ctx.fill();
      ctx.restore();

      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.85);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.85);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-lowerAng);
      this._drawAntiqueBronzeBand(ctx, 0, 0, 34, 13, true);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawElderBearHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    _drawSeamlessBearArm(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, pal, isBack, namaskarFactor = 0) {
      const shR = isBack ? 26 : 29;
      const elR = 21;
      const wrR = 14.5;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 24.5, 19.5, wrR, 1);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeFurGrad(ctx, shoulder.x, shoulder.y, 120, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, shoulder, elbow, shR - 0.2, 29.5, 24.5, elR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.3, 24.8, 19.8, wrR + 0.3, 1);
      ctx.fill();
      ctx.restore();

      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uLen = Math.hypot(uDx, uDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, shoulder, elbow, shR - 0.5, 29, 24, elR, 1);
      ctx.clip();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(Math.atan2(uDy, uDx) - Math.PI / 2);
      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = isBack ? 0.30 : 0.22;
      ctx.beginPath();
      ctx.moveTo(-36, -12); ctx.lineTo(-12, -12);
      ctx.bezierCurveTo(-18, uLen * 0.35, -16, uLen * 0.72, -10, uLen + 8);
      ctx.lineTo(-36, uLen + 8); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.fillStyle = pal.silverFrost;
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.ellipse(-6, 4, 18, 14, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!isBack) {
        this._drawFurTuftsAlongEdge(ctx, shoulder, elbow, -1, 25, pal);
      }

      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 24.5, 19.5, wrR, 1);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = isBack ? 0.28 : 0.20;
      ctx.beginPath();
      ctx.moveTo(-28, -6); ctx.lineTo(-9, -6);
      ctx.bezierCurveTo(-14, fLen * 0.35, -12, fLen * 0.75, -7, fLen + 6);
      ctx.lineTo(-28, fLen + 6); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.45;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(18, 10);
        ctx.quadraticCurveTo(21, fLen * 0.45, 13, fLen - 12);
        ctx.stroke();
      }
      ctx.restore();

      const kx = MathUtils.lerp(shoulder.x, elbow.x, 0.45);
      const ky = MathUtils.lerp(shoulder.y, elbow.y, 0.45);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(-upperAng);
      this._drawAntiqueBronzeBand(ctx, 0, 0, 58, 13.5, true);
      ctx.restore();

      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.85);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.85);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-lowerAng);
      this._drawAntiqueBronzeBand(ctx, 0, 0, 34, 13, true);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawElderBearHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    // ------------------------------------------------------------------------
    // 7. SEAMLESS HEAVYWEIGHT STANDING LEGS & BEAR-WARRIOR GROUNDED FEET
    // ------------------------------------------------------------------------
    _drawStandingLegsOnly(ctx, hip, p, pal) {
      const thighLen = 104;
      const shinLen = 102;

      const rHip = { x: hip.x - 38, y: hip.y + 8 };
      const lHip = { x: hip.x + 36, y: hip.y + 8 };

      const rKnee = { x: rHip.x + Math.sin(p.rThigh) * thighLen, y: rHip.y + Math.cos(p.rThigh) * thighLen };
      const rAnkle = { x: rKnee.x + Math.sin(p.rShin) * shinLen, y: rKnee.y + Math.cos(p.rShin) * shinLen };

      const lKnee = { x: lHip.x + Math.sin(p.lThigh) * thighLen, y: lHip.y + Math.cos(p.lThigh) * thighLen };
      const lAnkle = { x: lKnee.x + Math.sin(p.lShin) * shinLen, y: lKnee.y + Math.cos(p.lShin) * shinLen };

      this._drawSeamlessBearLeg(ctx, lHip, lKnee, lAnkle, p.lThigh, p.lShin, p.lFoot, pal, true);
      this._drawSeamlessBearLeg(ctx, rHip, rKnee, rAnkle, p.rThigh, p.rShin, p.rFoot, pal, false);
    }

    _drawSeamlessBearLeg(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, pal, isBack) {
      const kneeR = 24;
      const ankleR = 16;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.4;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, hipPt, kneePt, 39, 41, 30, kneeR, 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 29, 21, ankleR, -1);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeFurGrad(ctx, hipPt.x, kneePt.y, 105, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      this._buildSegmentPath(ctx, hipPt, kneePt, 39.3, 41.3, 30.3, kneeR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR + 0.4, 29.2, 21.2, ankleR + 0.3, -1);
      ctx.fill();
      ctx.restore();

      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y;
      const sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 29, 21, ankleR, -1);
      ctx.clip();
      ctx.translate(kneePt.x, kneePt.y);
      ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = isBack ? 0.30 : 0.22;
      ctx.beginPath();
      ctx.moveTo(-40, -8); ctx.lineTo(-11, -8);
      ctx.bezierCurveTo(-18, sLen * 0.3, -16, sLen * 0.65, -8, sLen + 8);
      ctx.lineTo(-40, sLen + 8); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.36;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(20, 14);
        ctx.quadraticCurveTo(22, sLen * 0.48, 14, sLen - 10);
        ctx.stroke();
      }
      ctx.restore();

      const ankX = MathUtils.lerp(kneePt.x, anklePt.x, 0.87);
      const ankY = MathUtils.lerp(kneePt.y, anklePt.y, 0.87);
      ctx.save();
      ctx.translate(ankX, ankY);
      ctx.rotate(-shinAng);
      this._drawAntiqueBronzeBand(ctx, 0, 0, 36, 12.5, true);
      ctx.restore();

      ctx.save();
      ctx.translate(anklePt.x, anklePt.y);
      ctx.rotate(-footAng * 0.35);

      const footFill = this._makeFurGrad(ctx, 14, 10, 50, pal, isBack);
      ctx.fillStyle = footFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(-15, -3);
      ctx.bezierCurveTo(-20, 8, -22, 18, -14, 26);
      ctx.quadraticCurveTo(6, 27, 26, 26.5);
      ctx.quadraticCurveTo(42, 26.5, 48, 22);
      ctx.quadraticCurveTo(50, 16, 40, 11);
      ctx.bezierCurveTo(28, 7, 19, 3, 14, -3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#382B24';
      ctx.beginPath();
      ctx.moveTo(45, 19); ctx.lineTo(52, 23); ctx.lineTo(44, 24);
      ctx.moveTo(39, 20); ctx.lineTo(45, 24.5); ctx.lineTo(38, 25);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. UNIFIED MASSIVE BARREL-CHEST BEAR-KING TORSO & SILVER-FROSTED TRAPS
    // ------------------------------------------------------------------------
    _drawUnifiedElderBearTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save();
      ctx.translate(hip.x, hip.y);
      ctx.rotate(tilt);

      const topY = -(torsoLen + chestLift);
      const headY = topY - 20;
      const waistW = 64;
      const chestW = 86;
      const neckW = 34;

      const bodyGrad = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      bodyGrad.addColorStop(0, pal.furCelShadow);
      bodyGrad.addColorStop(0.32, pal.furBase);
      bodyGrad.addColorStop(0.84, pal.furWarm);
      bodyGrad.addColorStop(1, pal.furWarm);

      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.4;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 18);
      ctx.bezierCurveTo(-waistW - 14, -44, -chestW - 14, -104, -chestW + 2, topY + 24);
      ctx.bezierCurveTo(-76, topY - 14, -46, topY - 18, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(48, topY - 16, 72, topY - 8, chestW - 4, topY + 24);
      ctx.bezierCurveTo(chestW + 8, -100, waistW + 8, -42, waistW - 2, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(-chestW - 16, topY - 20);
      ctx.lineTo(-32, topY - 20);
      ctx.bezierCurveTo(-56, topY + 40, -64, -70, -38, 22);
      ctx.lineTo(-chestW - 16, 22);
      ctx.closePath();
      ctx.fill();

      const silverG = ctx.createRadialGradient(0, topY + 8, 12, 0, topY + 18, 92);
      silverG.addColorStop(0, pal.silverFrost);
      silverG.addColorStop(0.55, 'rgba(185, 178, 170, 0.32)');
      silverG.addColorStop(1, 'rgba(185, 178, 170, 0)');
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = silverG;
      ctx.beginPath();
      ctx.ellipse(0, topY + 14, 92, 54, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.30;
      ctx.fillStyle = pal.muzzleLight;
      ctx.beginPath();
      ctx.moveTo(-42, topY + 34);
      ctx.quadraticCurveTo(0, topY + 94, 46, topY + 34);
      ctx.quadraticCurveTo(0, topY + 62, -42, topY + 34);
      ctx.closePath();
      ctx.fill();

      const pecY = topY + 70;
      ctx.fillStyle = pal.furDeep;
      ctx.globalAlpha = 0.34;
      ctx.beginPath();
      ctx.moveTo(-64, pecY - 10);
      ctx.quadraticCurveTo(-30, pecY + 18, -2, pecY + 4);
      ctx.quadraticCurveTo(-28, pecY + 6, -64, pecY - 10);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(66, pecY - 10);
      ctx.quadraticCurveTo(32, pecY + 18, 4, pecY + 4);
      ctx.quadraticCurveTo(30, pecY + 6, 66, pecY - 10);
      ctx.fill();

      ctx.strokeStyle = pal.furDeep;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (const ft of [[-38, -58], [32, -52], [-18, -32], [22, -28], [0, -76]]) {
        ctx.beginPath();
        ctx.moveTo(ft[0], ft[1]); ctx.lineTo(ft[0] - 4, ft[1] + 9);
        ctx.moveTo(ft[0] + 6, ft[1] + 2); ctx.lineTo(ft[0] + 3, ft[1] + 11);
        ctx.stroke();
      }

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.68;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(32, headY + 4);
      ctx.bezierCurveTo(50, topY - 12, 74, topY - 4, chestW - 5, topY + 26);
      ctx.bezierCurveTo(chestW + 6, -96, waistW + 6, -40, waistW - 3, 10);
      ctx.stroke();
      ctx.restore();

      if (this.showRudraksha) {
        this._drawElderRudrakshaMala(ctx, 4, topY + 16);
      }
      ctx.restore();
    }

    _drawElderRudrakshaMala(ctx, cx, cy) {
      ctx.save();
      const beads = 15;
      for (let i = 0; i < beads; i++) {
        const f = i / (beads - 1);
        const a = MathUtils.lerp(Math.PI * 0.10, Math.PI * 0.90, f);
        const bx = cx + Math.cos(a) * 56;
        const by = cy + Math.sin(a) * 64;

        const rg = ctx.createRadialGradient(bx - 2, by - 2, 0.8, bx, by, 7.2);
        rg.addColorStop(0, '#B8693B');
        rg.addColorStop(0.55, '#6B2F12');
        rg.addColorStop(1, '#331204');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(bx, by, 6.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C9963B';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. HEAVY LAYERED ELDER DHOTI & ROYAL MAROON ANGAVASTRAM SHAWL
    // ------------------------------------------------------------------------
    _drawElderDhotiAndMekhala(ctx, hip, p, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.0) * 7 * Math.max(0.3, this.windStrength) * this.windDirection;
      const thighLen = 104;
      const rKneeX = (hip.x - 38) + Math.sin(p.rThigh) * thighLen;
      const rKneeY = (hip.y + 8) + Math.cos(p.rThigh) * thighLen;
      const lKneeX = (hip.x + 36) + Math.sin(p.lThigh) * thighLen;
      const lKneeY = (hip.y + 8) + Math.cos(p.lThigh) * thighLen;

      const dg = ctx.createLinearGradient(hip.x - 84, hip.y, hip.x + 84, hip.y + 115);
      dg.addColorStop(0, pal.dhotiDeep);
      dg.addColorStop(0.32, pal.dhotiShadow);
      dg.addColorStop(0.72, pal.dhotiBase);
      dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 8, hip.y - 6);
      ctx.lineTo(hip.x + 70, hip.y - 6);
      ctx.bezierCurveTo(hip.x + 88, hip.y + 34, lKneeX + 42, lKneeY - 12, lKneeX + 30, lKneeY + 14);
      ctx.quadraticCurveTo(lKneeX - 6, lKneeY + 20, hip.x + 2, hip.y + 68);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 4.2;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 72, hip.y - 6);
      ctx.lineTo(hip.x + 16, hip.y - 6);
      ctx.quadraticCurveTo(hip.x + 16, hip.y + 56, rKneeX + 24, rKneeY + 16);
      ctx.quadraticCurveTo(rKneeX - 16, rKneeY + 26, rKneeX - 38, rKneeY + 8);
      ctx.bezierCurveTo(hip.x - 90, hip.y + 40, hip.x - 84, hip.y + 12, hip.x - 72, hip.y - 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 4.4;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 72, hip.y - 4);
      ctx.lineTo(hip.x + 70, hip.y - 4);
      ctx.quadraticCurveTo(hip.x + 66, hip.y + 32, hip.x, hip.y + 44);
      ctx.quadraticCurveTo(hip.x - 68, hip.y + 32, hip.x - 72, hip.y - 4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(hip.x - 64, hip.y + 8);  ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 62, hip.y + 8);
      ctx.moveTo(hip.x - 58, hip.y + 20); ctx.quadraticCurveTo(hip.x, hip.y + 38, hip.x + 56, hip.y + 20);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const kg = ctx.createLinearGradient(hip.x - 22, hip.y, hip.x + 26 + wave, hip.y + 145);
      kg.addColorStop(0, pal.dhotiLight);
      kg.addColorStop(0.55, pal.dhotiBase);
      kg.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 22, hip.y + 2);
      ctx.lineTo(hip.x + 23, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 30 + wave * 0.5, hip.y + 72, hip.x + 24 + wave, hip.y + 142);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 154, hip.x - 22 + wave * 0.9, hip.y + 138);
      ctx.quadraticCurveTo(hip.x - 28 + wave * 0.4, hip.y + 72, hip.x - 22, hip.y + 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 4.0;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      this._drawAntiqueBronzeBand(ctx, hip.x, hip.y - 5, 142, 18, true);
      ctx.restore();
    }

    _drawElderShawlBack(ctx, rShoulder, hip, pal, t) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.3, this.windStrength), 0.3, 2.0);
      const dir = this.windDirection;
      const sx = rShoulder.x - 6;
      const sy = rShoulder.y - 10;

      const steps = 14;
      const spine = [], topPts = [], botPts = [];
      const reachX = dir * (135 + wind * 58);
      const dropY = 232;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = sx + reachX * u + dir * Math.sin(u * Math.PI) * 12;
        const py = sy + dropY * Math.pow(u, 1.06) + Math.sin(u * 3.8 - t * 2.5) * (9 + wind * 9) * u;
        const hw = MathUtils.lerp(24, 38, u) * (0.88 + 0.12 * Math.cos(u * Math.PI * 2.0 - t * 1.4));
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
      g.addColorStop(0, pal.shawlDark);
      g.addColorStop(0.42, pal.shawlBase);
      g.addColorStop(0.78, pal.shawlLight);
      g.addColorStop(1, pal.shawlDark);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) {
        ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      }
      ctx.lineTo(topPts[steps].x, topPts[steps].y);
      ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) {
        ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.shawlDark;
      ctx.lineWidth = 4.2;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 2.0;
      ctx.stroke();

      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y);
      ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y);
      ctx.stroke();

      for (let k = 0; k < 6; k++) {
        const f = (k + 0.5) / 6;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f);
        const by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        const px = bx + dir * 6;
        const py = by + 5;
        ctx.strokeStyle = '#C9963B';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = '#FFE9A3';
        ctx.strokeStyle = '#522C03';
        ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawElderShawlChestDrape(ctx, rShoulder, chest, hip, pal) {
      ctx.save();
      const g = ctx.createLinearGradient(rShoulder.x - 16, rShoulder.y - 24, hip.x + 64, hip.y);
      g.addColorStop(0, pal.shawlLight);
      g.addColorStop(0.50, pal.shawlBase);
      g.addColorStop(1, pal.shawlDark);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rShoulder.x - 20, rShoulder.y - 16);
      ctx.quadraticCurveTo(rShoulder.x + 12, rShoulder.y - 32, rShoulder.x + 36, rShoulder.y - 14);
      ctx.bezierCurveTo(chest.x + 16, chest.y + 18, hip.x + 50, hip.y - 54, hip.x + 68, hip.y - 12);
      ctx.lineTo(hip.x + 38, hip.y - 4);
      ctx.bezierCurveTo(chest.x - 8, chest.y + 34, rShoulder.x - 24, rShoulder.y + 28, rShoulder.x - 20, rShoulder.y - 16);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.shawlDark;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      ctx.strokeStyle = pal.shawlDark;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(rShoulder.x + 12, rShoulder.y - 14);
      ctx.quadraticCurveTo(chest.x, chest.y + 24, hip.x + 54, hip.y - 10);
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. NOBLE ANCIENT BEAR-KING HEAD + JAW-SYNCED SILVER-WHITE ELDER BEARD
    // ------------------------------------------------------------------------
    _drawElderBearHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng);

      const vis = this._curViseme;
      const jawDrop = vis.open * 9.5;

      this._drawBearEarAndRing(ctx, -36, -66, -1, headAng, pal, t);
      this._drawBearEarAndRing(ctx, 36, -66, 1, headAng, pal, t);

      const maneG = ctx.createRadialGradient(0, -34, 16, 0, -34, 58);
      maneG.addColorStop(0, pal.furBase);
      maneG.addColorStop(0.65, pal.furCelShadow);
      maneG.addColorStop(1, pal.silverShadow);
      ctx.fillStyle = maneG;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.bezierCurveTo(32, -82, 48, -62, 46, -38);
      ctx.lineTo(52, -26); ctx.lineTo(44, -18);
      ctx.lineTo(49, -6);  ctx.lineTo(36, 8);
      ctx.quadraticCurveTo(0, 22, -36, 8);
      ctx.lineTo(-49, -6); ctx.lineTo(-44, -18);
      ctx.lineTo(-52, -26);ctx.lineTo(-46, -38);
      ctx.bezierCurveTo(-48, -62, -32, -82, 0, -82);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const crownSilver = ctx.createRadialGradient(2, -74, 4, 0, -68, 36);
      crownSilver.addColorStop(0, pal.silverLight);
      crownSilver.addColorStop(0.55, pal.silverFrost);
      crownSilver.addColorStop(1, 'rgba(199, 193, 186, 0)');
      ctx.fillStyle = crownSilver;
      ctx.beginPath();
      ctx.ellipse(0, -68, 34, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.silverFrost;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(-45, -34); ctx.quadraticCurveTo(-50, -14, -36, 4); ctx.quadraticCurveTo(-34, -16, -34, -32); ctx.closePath();
      ctx.moveTo(45, -34);  ctx.quadraticCurveTo(50, -14, 36, 4);   ctx.quadraticCurveTo(34, -16, 34, -32);  ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      const faceG = ctx.createLinearGradient(-34, -64, 36, -12);
      faceG.addColorStop(0, pal.furCelShadow);
      faceG.addColorStop(0.32, pal.furBase);
      faceG.addColorStop(0.84, pal.furWarm);
      faceG.addColorStop(1, pal.furWarm);

      ctx.fillStyle = faceG;
      ctx.beginPath();
      ctx.ellipse(1, -38, 34, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      const mzG = ctx.createRadialGradient(5, -24, 4, 2, -20, 30);
      mzG.addColorStop(0, pal.muzzleLight);
      mzG.addColorStop(0.60, pal.muzzleBase);
      mzG.addColorStop(0.95, pal.muzzleShadow);
      mzG.addColorStop(1, 'rgba(110, 80, 61, 0)');

      ctx.fillStyle = mzG;
      ctx.beginPath();
      ctx.moveTo(-22, -32);
      ctx.bezierCurveTo(-28, -14, -22, 2, 2, 4);
      ctx.bezierCurveTo(26, 2, 32, -14, 25, -32);
      ctx.quadraticCurveTo(2, -44, -22, -32);
      ctx.closePath();
      ctx.fill();

      this._drawJawSyncedBeardAndMouth(ctx, pal, vis, jawDrop, t);
      this._drawBearNose(ctx, pal);
      this._drawWiseElderEyesAndBrows(ctx, pal, t, devotionalEyes);
      this._drawElderTilak(ctx, pal);
      ctx.restore();
    }

    _drawBearEarAndRing(ctx, ex, ey, side, headAng, pal, t) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = side < 0 ? pal.furCelShadow : pal.furBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.muzzleShadow;
      ctx.beginPath();
      ctx.arc(side * 1.5, 1.5, 8.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.silverFrost;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.moveTo(-side * 4, 2); ctx.lineTo(side * 4, -3); ctx.lineTo(side * 2, 5);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      const swing = -headAng * 0.5 + Math.sin(t * 2.8 + side) * 0.05;
      ctx.save();
      ctx.translate(side * 9, 11);
      ctx.rotate(swing);
      ctx.strokeStyle = '#D9A13B';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(0, 4, 6.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#4A2603';
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    _drawJawSyncedBeardAndMouth(ctx, pal, vis, jawDrop, t) {
      ctx.save();
      const mx = 2.0, my = -10.5;
      const windSway = Math.sin(t * 2.4) * 3.5 * this.windStrength * this.windDirection;
      const smile = this._curExpr.smile;

      const bY = my + 2 + jawDrop;
      const beardG = ctx.createLinearGradient(mx - 36, bY, mx + 36, bY + 74);
      beardG.addColorStop(0, pal.silverLight);
      beardG.addColorStop(0.45, pal.silverFrost);
      beardG.addColorStop(1, pal.silverShadow);

      ctx.fillStyle = beardG;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - 36, my - 8);
      ctx.bezierCurveTo(mx - 42, bY + 24, mx - 28 + windSway * 0.5, bY + 58, mx - 12 + windSway, bY + 68);
      ctx.quadraticCurveTo(mx + windSway * 1.15, bY + 80, mx + 14 + windSway, bY + 68);
      ctx.bezierCurveTo(mx + 30 + windSway * 0.5, bY + 56, mx + 42, bY + 24, mx + 36, my - 8);
      ctx.quadraticCurveTo(mx, my + 2, mx - 36, my - 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.silverShadow;
      ctx.globalAlpha = 0.65;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - 22, bY + 8);  ctx.quadraticCurveTo(mx - 18, bY + 38, mx - 8 + windSway * 0.8, bY + 62);
      ctx.moveTo(mx - 6, bY + 12);  ctx.quadraticCurveTo(mx - 4, bY + 42, mx + windSway, bY + 70);
      ctx.moveTo(mx + 12, bY + 10); ctx.quadraticCurveTo(mx + 14, bY + 40, mx + 8 + windSway * 0.8, bY + 64);
      ctx.moveTo(mx + 25, bY + 6);  ctx.quadraticCurveTo(mx + 26, bY + 32, mx + 18 + windSway * 0.6, bY + 54);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const halfW = 15.5 * vis.width;
      const openH = 11.2 * vis.open;
      const cornerY = my - smile * 3.0 + (vis.round * 1.0);
      const upperY = my - 2.2;
      const lowerY = my + 3.2 + openH;

      if (openH > 0.8) {
        ctx.fillStyle = '#300C0B';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, upperY + 1.8, mx + halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, lowerY - 1.0, mx - halfW * 0.88, cornerY);
        ctx.closePath();
        ctx.fill();

        if (openH > 3.2) {
          ctx.fillStyle = '#8C3836';
          ctx.beginPath();
          ctx.ellipse(mx, lowerY - 3.0, halfW * 0.48, Math.min(openH * 0.36, 3.8), 0, Math.PI, Math.PI * 2);
          ctx.fill();
        }
        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FCF4E4';
          ctx.beginPath();
          ctx.moveTo(mx - halfW * 0.72, cornerY - 0.2);
          ctx.quadraticCurveTo(mx, upperY + 2.0, mx + halfW * 0.72, cornerY - 0.2);
          ctx.lineTo(mx + halfW * 0.66, upperY + 4.4);
          ctx.quadraticCurveTo(mx, upperY + 5.0, mx - halfW * 0.66, upperY + 4.4);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.fillStyle = '#6E4738';
      ctx.beginPath();
      ctx.moveTo(mx - halfW * 0.84, cornerY + 0.4);
      ctx.quadraticCurveTo(mx, lowerY - 1.5, mx + halfW * 0.84, cornerY + 0.4);
      ctx.bezierCurveTo(mx + halfW * 0.48, lowerY + 2.6, mx - halfW * 0.48, lowerY + 2.6, mx - halfW * 0.84, cornerY + 0.4);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.silverLight;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(mx, upperY - 4.5);
      ctx.bezierCurveTo(mx - 12, upperY - 7, mx - 28, upperY - 2, mx - 33, cornerY + 12);
      ctx.quadraticCurveTo(mx - 20, cornerY + 10, mx - 10, upperY + 2.5);
      ctx.quadraticCurveTo(mx - 3, upperY + 2.0, mx, upperY - 0.5);
      ctx.quadraticCurveTo(mx + 3, upperY + 2.0, mx + 10, upperY + 2.5);
      ctx.quadraticCurveTo(mx + 20, cornerY + 10, mx + 33, cornerY + 12);
      ctx.bezierCurveTo(mx + 28, upperY - 2, mx + 12, upperY - 7, mx, upperY - 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawBearNose(ctx, pal) {
      ctx.save();
      const nx = 2.0, ny = -24.5;

      ctx.fillStyle = pal.muzzleShadow;
      ctx.globalAlpha = 0.40;
      ctx.beginPath();
      ctx.moveTo(nx - 5, ny - 14);
      ctx.lineTo(nx - 9, ny - 2);
      ctx.lineTo(nx + 9, ny - 2);
      ctx.lineTo(nx + 5, ny - 14);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      const ng = ctx.createRadialGradient(nx + 2, ny - 3, 2, nx, ny, 14);
      ng.addColorStop(0, pal.noseHighlight);
      ng.addColorStop(0.55, pal.noseDark);
      ng.addColorStop(1, '#120806');

      ctx.fillStyle = ng;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(nx - 11, ny - 3);
      ctx.bezierCurveTo(nx - 12, ny - 10, nx + 12, ny - 10, nx + 11, ny - 3);
      ctx.bezierCurveTo(nx + 10, ny + 4, nx + 4, ny + 7, nx, ny + 7);
      ctx.bezierCurveTo(nx - 4, ny + 7, nx - 10, ny + 4, nx - 11, ny - 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0A0403';
      ctx.beginPath();
      ctx.ellipse(nx - 5.5, ny + 0.8, 2.5, 1.5, 0.3, 0, Math.PI * 2);
      ctx.ellipse(nx + 5.5, ny + 0.8, 2.5, 1.5, -0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 240, 225, 0.36)';
      ctx.beginPath();
      ctx.ellipse(nx + 2.2, ny - 4.2, 4.8, 1.8, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(nx, ny + 7); ctx.lineTo(nx, ny + 12);
      ctx.stroke();
      ctx.restore();
    }

    _drawWiseElderEyesAndBrows(ctx, pal, t, devotionalEyes = 0) {
      let blinkFactor = 0;
      if (this.blinkOverride !== null) {
        blinkFactor = MathUtils.clamp(this.blinkOverride, 0, 1);
      } else {
        const cycle = t % 4.9;
        if (cycle > 4.70) blinkFactor = Math.sin(((cycle - 4.70) / 0.20) * Math.PI);
      }

      const softClose = Math.max(blinkFactor, devotionalEyes * 0.60);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - softClose), 0.0, 0.96);
      const fire = Math.max(this._curExpr.fireGlow, this.auraIntensity * 0.9);

      const eyes = [
        { cx: -14.5, cy: -42.5, side: -1, browAng: this._curExpr.browL },
        { cx: 18.0,  cy: -42.5, side: 1,  browAng: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save();
        ctx.translate(E.cx, E.cy);
        ctx.scale(E.side, 1);

        const ew = 8.8;
        const eh = 4.4 * openFinal;

        ctx.fillStyle = pal.furDeep;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.ellipse(0, -1, ew + 3.2, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-ew, 0.5);
          ctx.bezierCurveTo(-ew * 0.4, -eh * 1.25, ew * 0.5, -eh * 1.22, ew, -0.4);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.05, -ew * 0.4, eh * 1.05, -ew, 0.5);
          ctx.closePath();

          const scG = ctx.createLinearGradient(0, -eh, 0, eh);
          scG.addColorStop(0, '#D4C2B0');
          scG.addColorStop(0.42, '#FAF2E6');
          scG.addColorStop(1, '#EADCC9');
          ctx.fillStyle = scG;
          ctx.fill();
          ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.6;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.35;
          const irisR = 4.4;

          const irisG = ctx.createRadialGradient(px, py + 0.5, 0.6, px, py, irisR);
          if (fire > 0.45) {
            irisG.addColorStop(0, '#FFF8C4');
            irisG.addColorStop(0.48, '#F5A623');
            irisG.addColorStop(0.86, '#9E4506');
            irisG.addColorStop(1, '#3A1402');
          } else {
            irisG.addColorStop(0, '#D98E2B');
            irisG.addColorStop(0.55, '#8A4812');
            irisG.addColorStop(0.88, '#3D1A06');
            irisG.addColorStop(1, '#1A0A03');
          }
          ctx.fillStyle = irisG;
          ctx.beginPath();
          ctx.arc(px, py, irisR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#0D0603';
          ctx.beginPath();
          ctx.arc(px, py, 2.0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px + 1.4 * E.side, py - 1.2, 1.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.strokeStyle = '#180B07';
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew - 0.4, 0.5);
          ctx.bezierCurveTo(-ew * 0.4, -eh * 1.28, ew * 0.5, -eh * 1.24, ew + 0.6, -0.5);
          ctx.stroke();

          ctx.strokeStyle = pal.furDeep;
          ctx.globalAlpha = 0.52;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(ew + 1.5, -1.2); ctx.lineTo(ew + 5.5, -3.2);
          ctx.moveTo(ew + 1.8, 1.0);  ctx.lineTo(ew + 5.8, 1.8);
          ctx.moveTo(-ew * 0.5, eh + 2.6); ctx.quadraticCurveTo(0, eh + 4.4, ew * 0.65, eh + 2.2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = '#180B07';
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew, 0.5);
          ctx.quadraticCurveTo(0, 3.2, ew, 0.0);
          ctx.stroke();
        }

        const raise = -this._curExpr.browRaise * 3.2;
        const innerDip = E.browAng * 4.2;
        ctx.fillStyle = pal.silverLight;
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-8.5, -9.2 + raise + innerDip);
        ctx.quadraticCurveTo(1.5, -15.5 + raise - E.browAng * 1.2, 13.5, -9.8 + raise - innerDip * 0.4);
        ctx.lineTo(15.5, -5.8 + raise - innerDip * 0.3);
        ctx.quadraticCurveTo(2.0, -7.2 + raise - E.browAng * 0.6, -8.8, -3.8 + raise + innerDip);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = pal.silverShadow;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(-4, -7 + raise + innerDip * 0.6); ctx.lineTo(4, -10.5 + raise);
        ctx.moveTo(3, -8 + raise); ctx.lineTo(11, -8 + raise);
        ctx.stroke();
        ctx.restore();
      }
    }

    _drawElderTilak(ctx, pal) {
      ctx.save();
      const tx = 1.8, ty = -58.5;
      ctx.strokeStyle = '#F5F0E4';
      ctx.globalAlpha = 0.86;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      for (const dy of [-4.5, 0, 4.5]) {
        ctx.beginPath();
        ctx.moveTo(tx - 11, ty + dy);
        ctx.quadraticCurveTo(tx, ty + dy - 1.5, tx + 11, ty + dy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#D92218';
      ctx.beginPath();
      ctx.arc(tx, ty, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE47A';
      ctx.beginPath();
      ctx.arc(tx, ty, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. HEAVY BEAR HANDS (ABHAYA BLESSING PALM) & 3-LAYER RAJ-DAND STAFF
    // ------------------------------------------------------------------------
    _drawStaffGripFingersOverlay(ctx, wrist, staffAng, pal) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-staffAng);

      const fill = this._makeFurGrad(ctx, 0, 0, 32, pal, false);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';

      for (let i = 0; i < 4; i++) {
        const fy = -12 + i * 6.8;
        ctx.beginPath();
        ctx.roundRect(-13, fy, 26, 6.8, 3.2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = pal.furWarm;
      ctx.beginPath();
      ctx.roundRect(-9, -18, 22, 9.5, 4.5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawAncientRajDandStaff(ctx, wrist, worldAng, pal, t) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-worldAng);

      const woodG = ctx.createLinearGradient(-8, 0, 8, 0);
      woodG.addColorStop(0, '#2B160B');
      woodG.addColorStop(0.35, '#6B3E22');
      woodG.addColorStop(0.65, '#8A5430');
      woodG.addColorStop(1, '#261208');

      ctx.fillStyle = woodG;
      ctx.strokeStyle = '#1A0C05';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-7.5, -206);
      ctx.bezierCurveTo(-10, -140, -6.5, -40, -7, 80);
      ctx.lineTo(-6, 224);
      ctx.lineTo(6, 224);
      ctx.lineTo(7, 80);
      ctx.bezierCurveTo(6.5, -40, 10, -140, 7.5, -206);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#3B1E0E';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2, -180); ctx.quadraticCurveTo(2, -90, -2, 40);
      ctx.moveTo(2, -120);  ctx.quadraticCurveTo(-2, 20, 1, 180);
      ctx.stroke();

      this._drawAntiqueBronzeBand(ctx, 0, 218, 15, 14, false);
      this._drawAntiqueBronzeBand(ctx, 0, -28, 17, 9, false);
      this._drawAntiqueBronzeBand(ctx, 0, 28, 17, 9, false);
      this._drawAntiqueBronzeBand(ctx, 0, -182, 19, 12, true);

      const rw = Math.sin(t * 4.2) * 10 * Math.max(0.35, this.windStrength);
      const rDir = this.windDirection;
      ctx.fillStyle = pal.shawlLight;
      ctx.strokeStyle = pal.shawlDark;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(rDir * 8, -180);
      ctx.quadraticCurveTo(rDir * 28, -166 + rw * 0.4, rDir * 44, -148 + rw);
      ctx.lineTo(rDir * 36, -138 + rw);
      ctx.quadraticCurveTo(rDir * 20, -156 + rw * 0.4, rDir * 6, -172);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const bg = ctx.createRadialGradient(4, -224, 3, 0, -222, 24);
      bg.addColorStop(0, '#FFF5C2');
      bg.addColorStop(0.38, '#E3AE3F');
      bg.addColorStop(0.78, '#966014');
      bg.addColorStop(1, '#4A2B04');

      ctx.fillStyle = bg;
      ctx.strokeStyle = '#3B2003';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, -218, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-8, -228);
      ctx.quadraticCurveTo(0, -250, 0, -252);
      ctx.quadraticCurveTo(0, -250, 8, -228);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#C71818';
      ctx.beginPath();
      ctx.arc(0, -218, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawUnifiedElderNamaskar(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.4 + 0.04);

      const backFill = this._makeFurGrad(ctx, 6, -22, 46, pal, true);
      const frontFill = this._makeFurGrad(ctx, -6, -22, 46, pal, false);

      ctx.fillStyle = backFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, 10);
      ctx.quadraticCurveTo(14, 8, 18, -6);
      ctx.bezierCurveTo(21, -24, 17, -44, 9, -56);
      ctx.quadraticCurveTo(3, -58, 0, -48);
      ctx.lineTo(-5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.moveTo(-14, 8);
      ctx.bezierCurveTo(-19, -5, -15, -26, -6, -46);
      ctx.quadraticCurveTo(1, -58, 7, -54);
      ctx.bezierCurveTo(12, -38, 12, -16, 7, 6);
      ctx.quadraticCurveTo(-2, 15, -14, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.furWarm;
      ctx.beginPath();
      ctx.moveTo(-12, 4);
      ctx.quadraticCurveTo(-19, -10, -14, -28);
      ctx.quadraticCurveTo(-8, -31, -4, -18);
      ctx.quadraticCurveTo(-4, -2, -12, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawElderBearHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);

      if (pose === 'bless_palm') {
        ctx.rotate(0.14);
        const fill = this._makeFurGrad(ctx, 0, -16, 38, pal, false);
        ctx.fillStyle = fill;
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 2.0;
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(-11, 2);
        ctx.quadraticCurveTo(-17, -10, -15, -22);
        ctx.lineTo(-14, -40);
        ctx.quadraticCurveTo(-10, -45, -6, -39);
        ctx.lineTo(-4, -44);
        ctx.quadraticCurveTo(0, -47, 3, -40);
        ctx.lineTo(6, -42);
        ctx.quadraticCurveTo(10, -43, 11, -34);
        ctx.lineTo(13, -34);
        ctx.quadraticCurveTo(17, -30, 14, -12);
        ctx.quadraticCurveTo(21, -16, 20, -23);
        ctx.quadraticCurveTo(15, -25, 11, -14);
        ctx.lineTo(10, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = pal.muzzleBase;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.ellipse(0, -16, 9, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      ctx.rotate(-handAng);
      const fill = this._makeFurGrad(ctx, 0, 12, 38, pal, isBack);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';

      if (pose === 'grip_staff_back') {
        ctx.beginPath();
        ctx.roundRect(-15, -14, 30, 28, 9);
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'namaskar_prep') {
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath();
        ctx.moveTo(-11, -2);
        ctx.bezierCurveTo(-15, 11, -11, 28, -1, 38);
        ctx.quadraticCurveTo(7, 40, 11, 28);
        ctx.bezierCurveTo(14, 15, 13, 2, 11, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'point_forward') {
        ctx.beginPath();
        ctx.moveTo(-12, -2);
        ctx.lineTo(-14, 18);
        ctx.quadraticCurveTo(-4, 24, 3, 20);
        ctx.lineTo(5, 42);
        ctx.quadraticCurveTo(11, 44, 12, 36);
        ctx.lineTo(13, 14);
        ctx.lineTo(12, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath();
        ctx.moveTo(-13, -2);
        ctx.quadraticCurveTo(-18, 12, -14, 25);
        ctx.quadraticCurveTo(-1, 32, 14, 27);
        ctx.quadraticCurveTo(18, 12, 13, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-12, -2);
        ctx.lineTo(-16, 12);
        ctx.quadraticCurveTo(-25, 17, -21, 25);
        ctx.quadraticCurveTo(-14, 27, -9, 19);
        ctx.lineTo(-8, 36);
        ctx.quadraticCurveTo(-2, 40, 1, 31);
        ctx.lineTo(4, 38);
        ctx.quadraticCurveTo(10, 39, 11, 29);
        ctx.lineTo(15, 31);
        ctx.quadraticCurveTo(19, 26, 15, 11);
        ctx.lineTo(12, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 12. GROUND SHADOW, EXACT-IMPACT SHOCKWAVE + DUST SPARKS & BRONZE HELPERS
    // ------------------------------------------------------------------------
    _drawGroundShadow(ctx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 16, p.hipX, 0, 158 * p.shadowScale);
      grad.addColorStop(0, `rgba(14, 6, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(14, 6, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(14, 6, 4, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(p.hipX, 2, 158 * p.shadowScale, 26 * p.shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawStaffGroundShockwave(ctx, gx, progress) {
      const alpha = Math.pow(1 - progress, 1.35);
      const r = 18 + progress * 125;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Initial Impact Flash at Grounded Brass Tip
      if (progress < 0.25) {
        const flash = 1 - progress / 0.25;
        const fg = ctx.createRadialGradient(gx, 0, 2, gx, 0, 42 * flash);
        fg.addColorStop(0, `rgba(255, 250, 210, ${0.95 * flash})`);
        fg.addColorStop(1, 'rgba(255, 180, 60, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(gx, 0, 42 * flash, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expanding Resonance Rings
      ctx.strokeStyle = `rgba(255, 228, 145, ${0.90 * alpha})`;
      ctx.lineWidth = Math.max(1.2, 4.5 * alpha);
      ctx.beginPath();
      ctx.ellipse(gx, 0, r, r * 0.22, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 188, 92, ${0.52 * alpha})`;
      ctx.lineWidth = Math.max(0.8, 2.2 * alpha);
      ctx.beginPath();
      ctx.ellipse(gx, 0, r * 0.65, r * 0.14, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle Golden Dust Motes & Rock Sparks Rising from Exact Impact Point!
      for (let i = 0; i < 8; i++) {
        const dirX = (i % 2 === 0 ? 1 : -1) * (0.4 + MathUtils.hash(i + 1) * 0.9);
        const px = gx + dirX * progress * 85;
        const py = -(Math.sin(progress * Math.PI) * (24 + MathUtils.hash(i + 9) * 26));
        const pr = (2.2 + MathUtils.hash(i + 5) * 2.2) * alpha;
        ctx.fillStyle = `rgba(255, 232, 165, ${0.85 * alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawWisdomAuraBack(ctx, chest, intensity, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.8) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 24, 24, chest.x, chest.y - 24, 310 * pulse);
      g.addColorStop(0, `rgba(255, 236, 168, ${0.52 * intensity})`);
      g.addColorStop(0.45, `rgba(245, 158, 42, ${0.28 * intensity})`);
      g.addColorStop(1, 'rgba(220, 100, 15, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(chest.x, chest.y - 24, 310 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawAntiqueBronzeBand(ctx, cx, cy, width, height, withStuds) {
      ctx.save();
      const hw = width * 0.5, hh = height * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#4F2D08');
      g.addColorStop(0.26, '#C48D35');
      g.addColorStop(0.52, '#F7DF9C');
      g.addColorStop(0.78, '#966318');
      g.addColorStop(1, '#3D2105');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx - hw, cy - hh, width, height, 4);
      ctx.fill();
      ctx.strokeStyle = '#331A04';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (withStuds) {
        ctx.fillStyle = '#FFE9A3';
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(hh * 0.55, 3.6), 0, Math.PI * 2);
        ctx.fill();
        if (width > 80) {
          ctx.fillStyle = '#A81C18';
          ctx.beginPath();
          ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 13. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharJambavan = CharJambavan;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Jambavan = CharJambavan;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharJambavan;
  }
})(typeof window !== 'undefined' ? window : globalThis);