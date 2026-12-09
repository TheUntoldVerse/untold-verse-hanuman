/**
 * ============================================================================
 * FILE 8: char_sugriva.js — VANARRAJ SUGRIVA (KISHKINDHA SOVEREIGN STUDIO RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 2 Exact Script Fidelity:
 *   "हे महाबलशाली, तुम्हारा तेज और तुम्हारा बल वानरराज सुग्रीव से कम नहीं है...
 *    तुम तो शक्ति और पराक्रम में स्वयं प्रभु श्रीराम और लक्ष्मण के समतुल्य हो!"
 *
 * Distinct Sovereign Identity (Zero Visual Overlap with Hanuman/Kesari/Kunjar):
 *   - Mighty Surya-Putra Prime-Age King Build (~585u) + Radiant Golden-Tawny
 *     Sun-Kissed Complexion & Flowing Dark Lion-Mane Royal Hair Locks!
 *   - Signature Valmiki Ramayana Detail: Sacred Woven Gajapushpi / Divya
 *     Pushpa-Mala Garland + Carved Golden Surya-Kantha + Triple-Strand Janeu!
 *   - Royal Kishkindha Forest-Emerald Silk Brocade Dhoti + Crimson-Gold Zari
 *     Borders + Visible Ruby-Emerald Ratna-Mekhala Belt ON TOP of Waist!
 *   - 16-Point Billowing Surya-Amber & Gold Sovereign Cape with Pearl Jhalar!
 *   - Anatomically Curved Golden Sunburst Shoulder Pauldrons (Surya-Kavach)!
 *   - Sculpted Royal Vanar Face: Warm Honey-Gold Muzzle Blend, Mirrored Blazing
 *     Solar-Amber Eyes, 8-Viseme Masculine Lip-Sync, Radiant Surya-Tilak,
 *     Swinging Surya-Chakra Kundals & Towering 3-Tier Sunburst Ratna-Mukut!
 *   - 3-Layer Physically Gripped Heavy Kishkindha Surya-Gada (Planted Regally
 *     Head-Down at Exact y=0 in Sovereign Stance + Full 4-Phase Overhead
 *     'solar_smash' Slam with Exact Ground Shockwave & Flying Rock Sparks!)
 *
 * Built with ALL 12 Locked Studio Rules (Zero Regressions):
 *   - Locked-Branch Deterministic 2-Bone IK (ZERO elbow snaps!)
 *   - Pure Pendulum FK Walk & Combat Swings (ZERO reverse elbows!)
 *   - 2-Pass Seamless Continuous Limb Skinning + Outer-Only Shoulder Contours
 *   - Split-Layer Front Namaskar + Serene Open Eyes (ZERO flat black slits!)
 *   - Separate beginPath() for EVERY Faceted Crown/Jewelry Gem!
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
  // 2. SURYA-PUTRA KISHKINDHA LIGHTING PALETTES
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    ocean_sunset: {
      skinBase: '#DC9A52',      // Sun-kissed Surya-Putra golden-tawny bronze
      skinWarm: '#F7C47C',
      skinCelShadow: '#AD6728',
      skinDeepShadow: '#733D12',
      outline: '#381A08',
      muzzleBase: '#F7CE94',
      muzzleShadow: '#D4985B',
      lipUpper: '#874325',
      lipLower: '#B3623D',
      hairDark: '#140D0E',
      hairMid: '#2D1C1A',
      hairHighlight: '#734E3C',
      hairRim: '#FFC966',
      dhotiLight: '#28A87C',    // Kishkindha Forest-Emerald Silk Brocade!
      dhotiBase: '#117556',
      dhotiShadow: '#084A36',
      dhotiDeep: '#04291E',
      capeLight: '#FFD257',     // Blazing Surya-Amber Royal Cape!
      capeBase: '#E89217',
      capeDark: '#964906',
      borderDeep: '#6B0D18',
      zariGold: '#FFE87A',
      rimColor: '#FFE285',
      rimAlpha: 0.90,
      rubyMain: '#DB1A24', rubyLight: '#FFADB2', rubyDark: '#5E040A',
      emMain: '#12B56A', emLight: '#AEFFD8', emDark: '#064728'
    },
    kishkindha_gold: {
      skinBase: '#E3A456',
      skinWarm: '#FFD288',
      skinCelShadow: '#B56E28',
      skinDeepShadow: '#784110',
      outline: '#3B1C07',
      muzzleBase: '#FCD89C',
      muzzleShadow: '#DB9E5C',
      lipUpper: '#8C4626',
      lipLower: '#BA6740',
      hairDark: '#140E0E',
      hairMid: '#301E1B',
      hairHighlight: '#7D573F',
      hairRim: '#FFDC73',
      dhotiLight: '#2EB887',
      dhotiBase: '#14825F',
      dhotiShadow: '#0A543C',
      dhotiDeep: '#042E21',
      capeLight: '#FFDC66',
      capeBase: '#F29C1A',
      capeDark: '#A14F06',
      borderDeep: '#750F1A',
      zariGold: '#FFED85',
      rimColor: '#FFF2A0',
      rimAlpha: 0.94,
      rubyMain: '#E31C26', rubyLight: '#FFB8BC', rubyDark: '#63050A',
      emMain: '#15C472', emLight: '#B8FFDC', emDark: '#064F2C'
    },
    golden_glory: {
      skinBase: '#E8A854',
      skinWarm: '#FFDC94',
      skinCelShadow: '#BA7024',
      skinDeepShadow: '#7D420D',
      outline: '#3D1D06',
      muzzleBase: '#FFE0A6',
      muzzleShadow: '#E0A35A',
      lipUpper: '#914824',
      lipLower: '#C26C40',
      hairDark: '#140E0D',
      hairMid: '#33201B',
      hairHighlight: '#8C6242',
      hairRim: '#FFE880',
      dhotiLight: '#34C28E',
      dhotiBase: '#178A64',
      dhotiShadow: '#0B5940',
      dhotiDeep: '#053022',
      capeLight: '#FFE473',
      capeBase: '#FA9F1B',
      capeDark: '#A65205',
      borderDeep: '#7A101B',
      zariGold: '#FFF28F',
      rimColor: '#FFF8B5',
      rimAlpha: 0.96,
      rubyMain: '#EB2028', rubyLight: '#FFC2C4', rubyDark: '#69050A',
      emMain: '#18CC78', emLight: '#C2FFE0', emDark: '#07542F'
    },
    twilight_shore: {
      skinBase: '#BD844D',
      skinWarm: '#DBA674',
      skinCelShadow: '#8C5324',
      skinDeepShadow: '#572E10',
      outline: '#261207',
      muzzleBase: '#DEC098',
      muzzleShadow: '#B38054',
      lipUpper: '#703922',
      lipLower: '#995538',
      hairDark: '#0D0C14',
      hairMid: '#1E1B2B',
      hairHighlight: '#4E5C78',
      hairRim: '#99D6FF',
      dhotiLight: '#228F72',
      dhotiBase: '#0E5E4B',
      dhotiShadow: '#063B30',
      dhotiDeep: '#031F1A',
      capeLight: '#E8B84F',
      capeBase: '#C47716',
      capeDark: '#753906',
      borderDeep: '#520A14',
      zariGold: '#E8CE6B',
      rimColor: '#9CD8FF',
      rimAlpha: 0.78,
      rubyMain: '#BF1722', rubyLight: '#F29CA2', rubyDark: '#4F0409',
      emMain: '#0E995C', emLight: '#8CF0C4', emDark: '#043820'
    }
  };

  // Sculpted Masculine 8-Viseme Lip-Sync Targets
  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.90, width: 1.06, round: 0.24, teeth: 0.76, upperLift: 0.28 },
    E:    { open: 0.46, width: 1.18, round: 0.0,  teeth: 0.84, upperLift: 0.22 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66, upperLift: 0.14 },
    O:    { open: 0.72, width: 0.62, round: 0.95, teeth: 0.26, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.90, upperLift: 0.20 }
  };

  // Expressive Royal Surya-Putra Emotions
  const EXPRESSIONS = {
    solar_majesty:   { browL: 0.12,  browR: 0.12,  browRaise: 0.02,  eyeOpen: 0.84, smile: 0.24, eyeGlow: 0.35 },
    fierce_command:  { browL: 0.54,  browR: 0.54,  browRaise: -0.14, eyeOpen: 0.88, smile: -0.10,eyeGlow: 0.72 },
    surya_wrath:     { browL: 0.82,  browR: 0.82,  browRaise: -0.26, eyeOpen: 0.92, smile: -0.28,eyeGlow: 1.00 },
    heroic_smile:    { browL: -0.04, browR: -0.04, browRaise: 0.14,  eyeOpen: 0.86, smile: 0.58, eyeGlow: 0.45 },
    solemn_resolve:  { browL: 0.28,  browR: 0.28,  browRaise: -0.08, eyeOpen: 0.78, smile: -0.06,eyeGlow: 0.25 },
    reverent_bhakti: { browL: -0.04, browR: -0.04, browRaise: 0.08,  eyeOpen: 0.78, smile: 0.32, eyeGlow: 0.30 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharSugriva (Kishkindha Sovereign Masterpiece)
  // --------------------------------------------------------------------------
  class CharSugriva {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'ocean_sunset';
      this.showRajGada = options.showRajGada !== undefined ? options.showRajGada : true;
      this.showCape = options.showCape !== undefined ? options.showCape : true;
      this.showGajapushpiMala = options.showGajapushpiMala !== undefined ? options.showGajapushpiMala : true;
      this.showSuryaArmor = options.showSuryaArmor !== undefined ? options.showSuryaArmor : true;
      this.showSolarHalo = options.showSolarHalo !== undefined ? options.showSolarHalo : false;

      this.action = options.action || 'sovereign_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'solar_majesty';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.72;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.30;
      this.breathRate = options.breathRate || 1.70;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '👑 Vanarraj Sugriva',
        standingHeight: 585,
        faceLocalY: -476,
        seatedFaceLocalY: -476,
        actions: [
          'sovereign_idle', 'command_sena', 'surya_tejas_roar',
          'solar_smash', 'royal_walk', 'speak_council',
          'warrior_guard', 'namaskar'
        ],
        expressions: [
          'solar_majesty', 'fierce_command', 'surya_wrath',
          'heroic_smile', 'solemn_resolve', 'reverent_bhakti'
        ],
        lightings: ['ocean_sunset', 'kishkindha_gold', 'golden_glory', 'twilight_shore'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showRajGada', label: 'Show Surya-Gada (Royal Mace)' },
          { key: 'showCape', label: 'Show Billowing Surya-Gold Cape' },
          { key: 'showGajapushpiMala', label: 'Show Sacred Gajapushpi Garland' },
          { key: 'showSuryaArmor', label: 'Show Solar Shoulder Pauldrons' },
          { key: 'showSolarHalo', label: 'Show Surya-Putra Solar Halo' }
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

      if (!options.keepExpression && options.expression === undefined) {
        if (actionName === 'surya_tejas_roar' || actionName === 'solar_smash') this.expression = 'surya_wrath';
        else if (actionName === 'command_sena' || actionName === 'warrior_guard') this.expression = 'fierce_command';
        else if (actionName === 'namaskar') this.expression = 'reverent_bhakti';
        else if (actionName === 'speak_council') this.expression = 'solemn_resolve';
        else this.expression = 'solar_majesty';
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

      const smooth = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.solar_majesty;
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
    // 4. POSE & ACTION STATE MACHINE (8 CINEMATIC SOVEREIGN ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -254,
        torsoTilt: -0.02,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,

        // Right Arm (Locked-Branch IK OR Pure FK!)
        rUseFK: 0.0,
        rUpperArm: -0.22,
        rLowerArm: -0.04,
        rTargetX: -94,
        rTargetY: -238,
        rBendDir: -1,
        rHandPose: 'grip_gada',

        // Left Arm
        lUseFK: 1.0,
        lUpperArm: 0.22,
        lLowerArm: 0.08,
        lTargetX: 168,
        lTargetY: -348,
        lBendDir: -1,
        lHandPose: 'fist',
        lForearmFront: false,

        // Grounded Warrior Legs (Feet cleanly at y = 0!)
        rThigh: -0.21,
        rShin: -0.06,
        rFoot: 0.04,

        lThigh: 0.24,
        lShin: 0.11,
        lFoot: 0.05,

        // Heavy Kishkindha Surya-Gada (Head at +184, Ground Base at +238!)
        gadaVisible: true,
        gadaWorldAng: -0.05,
        strikeTrail: 0.0,
        smashShock: 0.0,
        smashImpactX: 180,

        // Royal Expressive Tail & Surya Energy
        tailBaseAngle: -0.84,
        tailCurl: 0.50,
        tailEnergy: 0.40,
        solarBoost: 0.0,
        capeSurge: 0.0,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0,

        shadowScale: 1.08,
        shadowAlpha: 0.42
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
      const sway = Math.sin(t * 0.82);

      switch (actionName) {
        // 1. SOVEREIGN IDLE — Regally Resting Right Hand atop Planted Heavy Surya-Gada!
        case 'sovereign_idle': {
          p.hipY = -254 + breath * 2.0;
          p.torsoTilt = -0.02 + sway * 0.012;
          p.chestLift = 4 + breath * 2.8;
          p.headTilt = -0.02 + Math.sin(t * 1.0) * 0.014;

          if (this.showRajGada) {
            p.rUseFK = 0.0;
            p.rTargetX = -94 + sway * 1.4;
            p.rTargetY = -238 - breath * 1.0;
            p.rBendDir = -1;
            p.rHandPose = 'grip_gada';
            p.gadaWorldAng = -0.05 + sway * 0.008;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.22 - breath * 0.014;
            p.rLowerArm = -0.02;
            p.rHandPose = 'fist';
          }

          p.lUseFK = 1.0;
          p.lUpperArm = 0.22 + breath * 0.016;
          p.lLowerArm = p.lUpperArm - 0.12;
          p.lHandPose = 'fist';
          p.tailBaseAngle = -0.82;
          p.tailEnergy = 0.42;
          break;
        }

        // 2. COMMAND SENA — Authoritative Kishkindha King Dispatching Vanar Sena (Part 2!)
        case 'command_sena': {
          const pulse = Math.sin(t * 2.6) * 0.5 + 0.5;
          p.hipY = -252 + breath * 1.8;
          p.torsoTilt = 0.06;
          p.chestLift = 5 + breath * 2.2;
          p.headTilt = -0.04;
          p.capeSurge = 0.45;
          p.solarBoost = 0.35;

          if (this.showRajGada) {
            p.rUseFK = 0.0;
            p.rTargetX = -96;
            p.rTargetY = -238;
            p.rBendDir = -1;
            p.rHandPose = 'grip_gada';
            p.gadaWorldAng = -0.06;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.26;
            p.rLowerArm = 0.04;
            p.rHandPose = 'fist';
          }

          // Left Arm Pointing Commandingly Toward Southern Ocean / Lanka!
          p.lUseFK = 0.0;
          p.lTargetX = 204 + pulse * 8;
          p.lTargetY = -362 - pulse * 5;
          p.lBendDir = -1;
          p.lHandPose = 'point_command';

          p.rThigh = -0.26; p.rShin = -0.10;
          p.lThigh = 0.30;  p.lShin = 0.10;
          p.tailBaseAngle = -0.68;
          p.tailEnergy = 0.72;
          break;
        }

        // 3. SURYA TEJAS ROAR — Blazing Surya-Putra Strength Showcase (Part 2 Comparison!)
        case 'surya_tejas_roar': {
          const surge = Math.sin(t * 3.4) * 0.5 + 0.5;
          p.hipY = -248 + breath * 2.4;
          p.torsoTilt = -0.08;
          p.chestLift = 8 + breath * 3.0;
          p.headTilt = -0.10;
          p.solarBoost = 1.0;
          p.capeSurge = 0.95;

          // Braced Heroic Kingly Stance
          p.rThigh = -0.32; p.rShin = -0.18;
          p.lThigh = 0.38;  p.lShin = 0.06;

          // Right Arm Raising Heavy Golden Surya-Gada Aloft (100% Clear of Crown & Frame!)
          p.rUseFK = 1.0;
          p.rUpperArm = -1.08 - surge * 0.08;
          p.rLowerArm = -1.96 - surge * 0.08;
          p.rHandPose = this.showRajGada ? 'grip_gada' : 'fist';
          p.gadaWorldAng = -2.42 - surge * 0.06;

          // Left Fist Raised in Roaring Surya-Vanshi Triumph!
          p.lUseFK = 0.0;
          p.lTargetX = 166 + surge * 8;
          p.lTargetY = -418 - surge * 10;
          p.lBendDir = -1;
          p.lHandPose = 'fist';

          p.tailBaseAngle = -0.52;
          p.tailCurl = 0.42;
          p.tailEnergy = 1.25;
          break;
        }

        // 4. SOLAR SMASH — Full 4-Phase Choreographed Overhead Surya-Gada Ground Slam!
        case 'solar_smash': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.48) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          this.showRajGada = true;
          p.rUseFK = 1.0;
          p.lUseFK = 1.0;
          p.rHandPose = 'grip_gada';
          p.lHandPose = 'fist';
          p.solarBoost = 0.85;
          p.capeSurge = 0.80;

          if (prog < 0.36) {
            // Phase 1: Deep Coiled Overhead Windup (Mace Sweeps Smoothly Up-Back!)
            const q = MathUtils.smoothstep(0, 0.36, prog);
            p.hipY = MathUtils.lerp(-254, -240, q);
            p.torsoTilt = MathUtils.lerp(-0.02, -0.24, q);
            p.headTilt = MathUtils.lerp(0.0, 0.06, q);
            p.rUpperArm = MathUtils.lerp(-0.22, -2.42, q);
            p.rLowerArm = MathUtils.lerp(-0.04, -2.02, q);
            p.gadaWorldAng = MathUtils.lerp(-0.05, -2.45, q);

            p.lUpperArm = MathUtils.lerp(0.22, 0.94, q);
            p.lLowerArm = MathUtils.lerp(0.08, 1.48, q);

            p.rThigh = MathUtils.lerp(-0.21, -0.40, q);
            p.rShin  = MathUtils.lerp(-0.06, -0.44, q);
            p.lThigh = MathUtils.lerp(0.24, 0.46, q);
            p.lShin  = MathUtils.lerp(0.11, 0.14, q);
          } else if (prog < 0.56) {
            // Phase 2: EXPLOSIVE OVERHEAD SLAM ARC (-2.42 -> -5.42 swings OVERHEAD through -PI!)
            const q = MathUtils.smoothstep(0.36, 0.56, prog);
            const ease = q * q;
            p.hipY = MathUtils.lerp(-240, -194, ease);
            p.torsoTilt = MathUtils.lerp(-0.24, 0.34, ease);
            p.headTilt = MathUtils.lerp(0.06, -0.18, ease);
            p.rUpperArm = MathUtils.lerp(-2.42, -5.42, ease); // = +0.863 rad forward-down!
            p.rLowerArm = MathUtils.lerp(-2.02, -5.78, ease); // = +0.503 rad!
            p.gadaWorldAng = MathUtils.lerp(-2.45, -5.94, ease); // = +0.343 rad -> exact y=0 impact!
            p.strikeTrail = Math.sin(q * Math.PI);

            p.lUpperArm = MathUtils.lerp(0.94, -0.74, ease);
            p.lLowerArm = MathUtils.lerp(1.48, -0.34, ease);

            // Grounded Lunge Legs (Both ankles remain strictly at y = -18 -> feet on y=0!)
            p.rThigh = MathUtils.lerp(-0.40, -0.62, ease);
            p.rShin  = MathUtils.lerp(-0.44, -0.88, ease);
            p.lThigh = MathUtils.lerp(0.46, 0.94, ease);
            p.lShin  = MathUtils.lerp(0.14, 0.44, ease);
          } else if (prog < 0.84) {
            // Phase 3: EXACT GROUND IMPACT HOLD + EXPANDING GOLDEN SOLAR SHOCKWAVE!
            const q = MathUtils.smoothstep(0.56, 0.84, prog);
            const settle = MathUtils.smoothstep(0.0, 0.25, q);
            p.hipY = MathUtils.lerp(-194, -198, settle);
            p.torsoTilt = MathUtils.lerp(0.34, 0.30, settle);
            p.headTilt = -0.16;
            p.rUpperArm = 0.863;
            p.rLowerArm = 0.503;
            p.gadaWorldAng = 0.343;
            p.smashShock = q;
            p.smashImpactX = 180;

            p.lUpperArm = -0.74;
            p.lLowerArm = -0.34;

            p.rThigh = -0.62; p.rShin = -0.88;
            p.lThigh = 0.94;  p.lShin = 0.44;
          } else {
            // Phase 4: Smooth Authoritative Recovery Back to Planted Idle
            const q = MathUtils.smoothstep(0.84, 1.0, prog);
            p.hipY = MathUtils.lerp(-198, -254, q);
            p.torsoTilt = MathUtils.lerp(0.30, -0.02, q);
            p.headTilt = MathUtils.lerp(-0.16, 0.0, q);
            p.rUpperArm = MathUtils.lerp(0.863, -0.22, q);
            p.rLowerArm = MathUtils.lerp(0.503, -0.04, q);
            p.gadaWorldAng = MathUtils.lerp(0.343, -0.05, q);

            p.lUpperArm = MathUtils.lerp(-0.74, 0.22, q);
            p.lLowerArm = MathUtils.lerp(-0.34, 0.08, q);

            p.rThigh = MathUtils.lerp(-0.62, -0.21, q);
            p.rShin  = MathUtils.lerp(-0.88, -0.06, q);
            p.lThigh = MathUtils.lerp(0.94, 0.24, q);
            p.lShin  = MathUtils.lerp(0.44, 0.11, q);
          }

          p.tailBaseAngle = -0.65;
          p.tailEnergy = 1.3;
          break;
        }

        // 5. ROYAL WALK — Pure Pendulum FK Stride (Zero Reverse Elbows, Zero Floor Clip!)
        case 'royal_walk': {
          const cyc = t * 4.5;
          const s = Math.sin(cyc);
          const c = Math.cos(cyc);
          const bob = Math.abs(c) * 8;

          p.hipY = -248 - bob;
          p.torsoTilt = 0.06 + s * 0.02;
          p.chestLift = 3 + Math.abs(s) * 1.6;
          p.headTilt = -0.02 - s * 0.015;
          p.capeSurge = 0.35;

          p.rThigh = s * 0.42 - 0.04;
          p.rShin  = p.rThigh - Math.max(0.05, -c * 0.50 + 0.09);
          p.rFoot  = p.rShin * 0.45;

          p.lThigh = -s * 0.42 + 0.04;
          p.lShin  = p.lThigh - Math.max(0.05, c * 0.50 + 0.09);
          p.lFoot  = p.lShin * 0.45;

          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.38 + 0.05;
          p.lLowerArm = p.lUpperArm + 0.24 + Math.max(0, s) * 0.18;
          p.lHandPose = 'open_royal';

          if (this.showRajGada) {
            // Carried Heroically Forward-Diagonal at Hip Height (Clears ground cleanly!)
            p.rUseFK = 1.0;
            p.rUpperArm = -0.34 - s * 0.14;
            p.rLowerArm = 0.62 - s * 0.14;
            p.rHandPose = 'grip_gada';
            p.gadaWorldAng = 1.24 - s * 0.12;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -s * 0.38 - 0.05;
            p.rLowerArm = p.rUpperArm + 0.24 + Math.max(0, -s) * 0.18;
            p.rHandPose = 'open_royal';
          }

          p.tailBaseAngle = -0.92 + s * 0.14;
          p.tailEnergy = 0.62;
          break;
        }

        // 6. SPEAK COUNCIL — Dignified Diplomacy / War Council Dialogue + 8-Viseme Sync!
        case 'speak_council': {
          const g = Math.sin(t * 2.3);
          p.hipY = -254 + breath * 1.8;
          p.torsoTilt = 0.02 + g * 0.014;
          p.chestLift = 3 + breath * 2.0;
          p.headTilt = 0.02 + Math.cos(t * 1.6) * 0.02;

          if (this.showRajGada) {
            p.rUseFK = 0.0;
            p.rTargetX = -94;
            p.rTargetY = -238;
            p.rBendDir = -1;
            p.rHandPose = 'grip_gada';
            p.gadaWorldAng = -0.05;
          }

          p.lUseFK = 0.0;
          p.lTargetX = 166 + g * 14;
          p.lTargetY = -336 + Math.cos(t * 2.0) * 12;
          p.lBendDir = -1;
          p.lHandPose = 'open_royal';
          break;
        }

        // 7. WARRIOR GUARD — Braced Kishkindha Battle Readiness!
        case 'warrior_guard': {
          const ready = Math.sin(t * 2.8) * 3;
          p.hipY = -238 + breath * 2.0;
          p.torsoTilt = 0.10;
          p.chestLift = 5;
          p.headTilt = -0.06;
          p.capeSurge = 0.55;

          // Braced Grounded Combat Legs
          p.rThigh = -0.44; p.rShin = -0.42;
          p.lThigh = 0.52;  p.lShin = 0.16;

          if (this.showRajGada) {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.62;
            p.rLowerArm = -1.24;
            p.rHandPose = 'grip_gada';
            p.gadaWorldAng = -2.28 + Math.sin(t * 2.8) * 0.04;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.58;
            p.rLowerArm = 0.52;
            p.rHandPose = 'fist';
          }

          p.lUseFK = 0.0;
          p.lTargetX = 166;
          p.lTargetY = -342 + ready;
          p.lBendDir = -1;
          p.lHandPose = 'fist';
          p.tailBaseAngle = -0.65;
          p.tailEnergy = 0.90;
          break;
        }

        // 8. CHOREOGRAPHED REVERENT NAMASKAR (True Split-Layer Front + Serene Open Eyes!)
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
          p.gadaVisible = false;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.16; // Keeps eyes gracefully open & reverent!
          p.lForearmFront = f > 0.08;

          p.hipY = -254 + breath * 1.6;
          p.torsoTilt = MathUtils.lerp(-0.02, 0.08, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.13, bow);
          p.headNodY = bow * 3.0;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.20; p.rLowerArm = 0.0;
          p.lUpperArm = 0.18;  p.lLowerArm = 0.30;

          const arcOut = Math.sin(f * Math.PI) * 22;
          const hx = 10 + bow * 3, hy = -332 + bow * 5;

          p.rTargetX = MathUtils.lerp(-84, hx - 3, f) - arcOut * 0.55;
          p.rTargetY = MathUtils.lerp(-238, hy, f) + arcOut * 0.2;
          p.rBendDir = -1;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'open_royal');

          p.lTargetX = MathUtils.lerp(84, hx + 3, f) + arcOut * 0.55;
          p.lTargetY = MathUtils.lerp(-238, hy, f) + arcOut * 0.2;
          p.lBendDir = 1;
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'open_royal');

          p.rThigh = MathUtils.lerp(-0.21, -0.15, f);
          p.lThigh = MathUtils.lerp(0.24, 0.17, f);
          p.tailBaseAngle = MathUtils.lerp(-0.84, -1.16, f);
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

      const torsoLen = 156;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const chest = {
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
      const rShoulder = {
        x: neckBase.x - cosT * 62 - sinT * 16,
        y: neckBase.y - sinT * 62 + cosT * 16
      };
      const lShoulder = {
        x: neckBase.x + cosT * 60 - sinT * 18,
        y: neckBase.y + sinT * 60 + cosT * 18
      };

      const L1 = 90, L2 = 82;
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

      const gadaActive = this.showRajGada && p.gadaVisible;
      const activeAura = Math.max(this.auraIntensity, p.solarBoost * 0.85, this.showSolarHalo ? 0.55 : 0);

      // 1. SURYA-PUTRA SOLAR RADIANCE & ROTATING SUNBURST HALO
      if (activeAura > 0.03) {
        this._drawSolarAuraBack(ctx, chest, activeAura, t);
      }
      if (this.showSolarHalo || p.solarBoost > 0.7) {
        this._drawSuryaPutraHalo(ctx, { x: headPivot.x, y: headPivot.y - 44 }, Math.max(this.showSolarHalo ? 0.85 : 0, p.solarBoost), t);
      }

      // 2. GROUND CONTACT SHADOW & EXACT-IMPACT SOLAR SMASH SHOCKWAVE
      this._drawGroundShadow(ctx, p);
      if (p.smashShock > 0.005 && p.smashShock < 0.995) {
        this._drawSmashGroundShockwave(ctx, p.smashImpactX, p.smashShock);
      }

      // 3. 16-POINT BILLOWING SURYA-GOLD ROYAL CAPE + PEARL JHALAR
      if (this.showCape) {
        this._drawBillowingSuryaCape(ctx, rShoulder, pal, t, p.capeSurge);
      }

      // 4. EXPRESSIVE 9-SEGMENT PREHENSILE VANARRAJ TAIL WITH GOLDEN KINKINI RING
      this._drawRoyalTail(ctx, hip, p, pal, t);

      // 5. FLOWING LION-MANE DARK ROYAL BACK HAIR
      this._drawBackManeHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.capeSurge);

      // 6. FAR/LEFT ARM (Upper only behind chest during Namaskar!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessSugrivaArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.namaskarFactor);
      }

      // 7. SEAMLESS STANDING MUSCULAR LEGS, GOLDEN NUPURS & SCULPTED FEET
      const rHip = { x: hip.x - 31, y: hip.y + 8 }, lHip = { x: hip.x + 29, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 116, y: rHip.y + Math.cos(p.rThigh) * 116 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 114, y: rK.y + Math.cos(p.rShin) * 114 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 116, y: lHip.y + Math.cos(p.lThigh) * 116 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 114, y: lK.y + Math.cos(p.lShin) * 114 };
      this._drawSeamlessLegAndFoot(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, true);
      this._drawSeamlessLegAndFoot(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, false);

      // 8. UNIFIED BROAD SURYA-PUTRA TORSO, NECK, SURYA-KANTHA & GAJAPUSHPI GARLAND!
      this._drawSugrivaTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 9. ROYAL KISHKINDHA EMERALD-TEAL BROCADE DHOTI & RATNA-MEKHALA ON TOP!
      this._drawKishkindhaDhotiAndMekhala(ctx, hip, rK, lK, pal, t, p.capeSurge);

      // 10. NOBLE SURYA-PUTRA VANARRAJ HEAD & TOWERING SUNBURST RATNA-MUKUT!
      this._drawSugrivaHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 11. LEFT FOREARM IN FRONT OF CHEST (Namaskar ONLY!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true, p.namaskarFactor);
      }

      // 12. NEAR/RIGHT MUSCULAR ARM + SOLAR PAULDRON
      const rh = p.namaskarFactor > 0.78 ? 'none' : (gadaActive ? 'grip_gada_back' : p.rHandPose);
      this._drawSeamlessSugrivaArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false, p.namaskarFactor);

      // 13. 3-LAYER PHYSICALLY GRIPPED ROYAL KISHKINDHA SURYA-GADA + FOREGROUND FINGERS!
      if (gadaActive) {
        this._drawRoyalSuryaGada(ctx, armR.end, p.gadaWorldAng, pal, p.strikeTrail, t);
        this._drawGadaGripFingersOverlay(ctx, armR.end, p.gadaWorldAng, pal);
      }

      // 14. UNIFIED JOINED REVERENT NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        this._drawUnifiedNamaskarPalms(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      // 15. FOREGROUND SOLAR TEJAS SPARKS
      if (activeAura > 0.25) {
        this._drawForegroundSolarSparks(ctx, chest, activeAura, t);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS MUSCULAR ARMS, SOLAR SHOULDER PAULDRONS & 5-FINGERED HANDS
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3, bulge = 1) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0);
      ctx.bezierCurveTo(-w1 * (bulge < 0 ? 1.13 : 0.95), len * 0.28, -w2 * (bulge < 0 ? 1.07 : 0.96), len * 0.68, -w3, len);
      ctx.lineTo(w3, len);
      ctx.bezierCurveTo(w2 * (bulge > 0 ? 1.08 : 0.96), len * 0.68, w1 * (bulge > 0 ? 1.14 : 0.95), len * 0.28, w0, 0);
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
      ctx.moveTo(-23.5, 4); ctx.bezierCurveTo(-24.5, len * 0.28, -20.5, len * 0.68, -16.8, len);
      ctx.moveTo(22.0, 22); ctx.bezierCurveTo(27.5, len * 0.36, 22.8, len * 0.68, 16.8, len);
      ctx.stroke(); ctx.restore();
    }

    _drawSolarShoulderPauldron(ctx, sh, ua, pal, isBack) {
      if (!this.showSuryaArmor) return;
      ctx.save();
      ctx.translate(sh.x, sh.y);
      ctx.rotate(-ua * 0.24);
      const sx = isBack ? 1 : -1;

      const g = ctx.createLinearGradient(-30, -24, 30, 24);
      g.addColorStop(0, '#6B3A05'); g.addColorStop(0.30, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.65;

      // Sculpted Sunburst-Flared Kishkindha Royal Shoulder Plate!
      ctx.beginPath();
      ctx.moveTo(sx * 31, 10);
      ctx.bezierCurveTo(sx * 38, -20, sx * 8, -32, -sx * 22, -8);
      ctx.quadraticCurveTo(0, 14, sx * 31, 10);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Secondary Emerald-Trimmed Overlapping Plate & Sunburst Engraving
      ctx.beginPath();
      ctx.moveTo(sx * 28, 12); ctx.quadraticCurveTo(sx * 6, 24, -sx * 16, 8);
      ctx.quadraticCurveTo(sx * 6, 15, sx * 28, 12); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#7A4606'; ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sx * 8, -8); ctx.lineTo(sx * 24, -10);
      ctx.moveTo(sx * 8, -8); ctx.lineTo(sx * 22, 4);
      ctx.moveTo(sx * 8, -8); ctx.lineTo(sx * 12, -22);
      ctx.stroke();

      this._drawJewel(ctx, sx * 7, -7, 4.4, 5.0, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      const shR = 22.5, elR = 16.8;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR, 25.5, 21.0, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      this._drawSolarShoulderPauldron(ctx, sh, ua, pal, isBack);
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack, namaskarFactor = 0) {
      const elR = 16.8, wrR = 11.0;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, elR, 20.5, 15.5, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.2, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.3, 20.7, 15.7, wrR + 0.3, 1); ctx.fill(); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.84), cy = MathUtils.lerp(el.y, wr.y, 0.84);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      this._drawGoldBand(ctx, 0, 0, 26, 13.5, pal.emMain, pal.emLight, pal.emDark); ctx.restore();

      if (pose && pose !== 'none') this._drawSugrivaHand(ctx, wr, la, pose, pal, isBack, namaskarFactor);
    }

    _drawSeamlessSugrivaArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, namaskarFactor = 0) {
      const shR = isBack ? 22 : 24, elR = 16.8, wrR = 11.0;

      // PASS 1: Outer Contour Only (ZERO inner balloon chest cut!)
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 20.5, 15.5, wrR, 1); ctx.stroke(); ctx.restore();

      // PASS 2: Unified Character-Space Skin Fill
      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.2, 25.8, 21.2, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.3, 20.7, 15.7, wrR + 0.3, 1); ctx.fill(); ctx.restore();

      // PASS 3: Clipped Contour-Following Cel-Shading & Solar Rim
      const uDx = el.x - sh.x, uDy = el.y - sh.y, uLen = Math.hypot(uDx, uDy) || 1;
      ctx.save(); this._buildSeg(ctx, sh, el, shR - 0.5, 25.5, 21.0, elR, 1); ctx.clip();
      ctx.translate(sh.x, sh.y); ctx.rotate(Math.atan2(uDy, uDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.28 : 0.19;
      ctx.beginPath(); ctx.moveTo(-34, -10); ctx.lineTo(-10, -10);
      ctx.bezierCurveTo(-16, uLen * 0.35, -14, uLen * 0.72, -8, uLen + 8); ctx.lineTo(-34, uLen + 8); ctx.closePath(); ctx.fill();
      ctx.restore();

      if (!isBack && !this.showSuryaArmor) {
        ctx.save(); ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.32; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sh.x + 16, sh.y - 12); ctx.quadraticCurveTo(sh.x + 23, sh.y + 4, sh.x + 18, sh.y + 22); ctx.stroke();
        ctx.restore();
      }

      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, 20.5, 15.5, wrR, 1); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-12, fLen * 0.35, -10, fLen * 0.75, -6, fLen + 6); ctx.lineTo(-26, fLen + 6); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.55; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(15, 10); ctx.quadraticCurveTo(18, fLen * 0.44, 10, fLen - 10); ctx.stroke();
      }
      ctx.restore();

      // Natural Inner Elbow Crease
      const u1x = uDx / uLen, u1y = uDy / uLen, u2x = fDx / fLen, u2y = fDy / fLen;
      if (u1x * u2x + u1y * u2y < 0.85) {
        const sign = (u1x * u2y - u1y * u2x) >= 0 ? -1 : 1;
        const nx = -u1y * sign, ny = u1x * sign;
        ctx.save(); ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(el.x + nx * 12, el.y + ny * 12);
        ctx.quadraticCurveTo(el.x + nx * 3, el.y + ny * 3, el.x - u1x * 7 + nx * 4, el.y - u1y * 7 + ny * 4); ctx.stroke();
        ctx.restore();
      }

      // PASS 4: Solar Shoulder Pauldron + Royal Keyur Armlet + Emerald-Gold Wrist Bracer!
      this._drawSolarShoulderPauldron(ctx, sh, ua, pal, isBack);
      const kx = MathUtils.lerp(sh.x, el.x, 0.48), ky = MathUtils.lerp(sh.y, el.y, 0.48);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      this._drawKeyurArmlet(ctx, 0, 0, 47, pal); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.84), cy = MathUtils.lerp(el.y, wr.y, 0.84);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      this._drawGoldBand(ctx, 0, 0, 26, 13.5, pal.emMain, pal.emLight, pal.emDark); ctx.restore();

      // PASS 5: Full Sculpted 5-Fingered Hand!
      if (pose && pose !== 'none') this._drawSugrivaHand(ctx, wr, la, pose, pal, isBack, namaskarFactor);
    }

    _drawSugrivaHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-handAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 32, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95; ctx.lineJoin = 'round';

      if (pose === 'grip_gada_back') {
        ctx.beginPath(); ctx.roundRect(-13, -12, 26, 24, 8); ctx.fill(); ctx.stroke();
      } else if (pose === 'namaskar_prep') {
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath(); ctx.moveTo(-10, -2); ctx.bezierCurveTo(-13, 10, -9, 26, -1, 36);
        ctx.quadraticCurveTo(6, 38, 9, 26); ctx.bezierCurveTo(12, 14, 11, 2, 10, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (pose === 'point_command') {
        // Imperious Commanding Pointing Finger of Kishkindha Sovereign!
        ctx.beginPath();
        ctx.moveTo(-10, -2); ctx.lineTo(-13, 16); ctx.quadraticCurveTo(-4, 22, 2, 18);
        ctx.lineTo(4, 39); ctx.quadraticCurveTo(10, 41, 11, 33); ctx.lineTo(12, 12); ctx.lineTo(10, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath();
        ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-15, 10, -12, 21);
        ctx.quadraticCurveTo(-1, 28, 12, 23); ctx.quadraticCurveTo(15, 11, 11, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-5, 12); ctx.lineTo(-4, 24); ctx.moveTo(1, 12); ctx.lineTo(2, 25); ctx.moveTo(7, 11); ctx.lineTo(8, 23); ctx.stroke();
        ctx.fillStyle = isBack ? pal.skinBase : pal.skinWarm;
        ctx.beginPath(); ctx.moveTo(-12, 4); ctx.quadraticCurveTo(2, 3, 8, 9); ctx.quadraticCurveTo(7, 15, -8, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-10, -2); ctx.lineTo(-13, 11);
        ctx.quadraticCurveTo(-21, 15, -18, 22); ctx.quadraticCurveTo(-12, 24, -8, 17);
        ctx.lineTo(-7, 33); ctx.quadraticCurveTo(-2, 36, 0, 28);
        ctx.lineTo(3, 34); ctx.quadraticCurveTo(8, 35, 9, 26);
        ctx.lineTo(13, 27); ctx.quadraticCurveTo(16, 23, 12, 10);
        ctx.lineTo(10, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawGadaGripFingersOverlay(ctx, wrist, gadaAng, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-gadaAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 0, 28, pal, false);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95; ctx.lineJoin = 'round';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-11.5, -11 + i * 6.0, 23, 6.0, 2.9); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-8, -16, 19.5, 8.6, 4.0); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawUnifiedNamaskarPalms(ctx, cx, cy, torsoTilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(torsoTilt * 0.45 + 0.04);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95; ctx.lineJoin = 'round';

      ctx.fillStyle = this._makeSkinGrad(ctx, 5, -20, 40, pal, true);
      ctx.beginPath(); ctx.moveTo(-2, 9); ctx.quadraticCurveTo(12, 7, 16, -6);
      ctx.bezierCurveTo(18, -22, 15, -40, 8, -51); ctx.quadraticCurveTo(3, -53, 0, -44); ctx.lineTo(-4, 5);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = this._makeSkinGrad(ctx, -5, -20, 40, pal, false);
      ctx.beginPath(); ctx.moveTo(-12, 7); ctx.bezierCurveTo(-17, -5, -13, -24, -5, -42);
      ctx.quadraticCurveTo(1, -53, 6, -50); ctx.bezierCurveTo(10, -35, 10, -15, 6, 5);
      ctx.quadraticCurveTo(-2, 13, -12, 7); ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.moveTo(-10, 4); ctx.quadraticCurveTo(-17, -9, -12, -25);
      ctx.quadraticCurveTo(-7, -28, -4, -16); ctx.quadraticCurveTo(-4, -2, -10, 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. SEAMLESS STANDING MUSCULAR LEGS, GOLDEN NUPURS & SCULPTED FEET
    // ------------------------------------------------------------------------
    _drawSeamlessLegAndFoot(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, isBack) {
      const kneeR = 18.5, ankleR = 11.4;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.1; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 32.5, 33.5, 23.5, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, 24.0, 16.2, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 96, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, 32.8, 33.8, 23.8, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, 24.2, 16.4, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y, sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save(); this._buildSeg(ctx, kneePt, anklePt, kneeR, 24.0, 16.2, ankleR, -1); ctx.clip();
      ctx.translate(kneePt.x, kneePt.y); ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.28 : 0.20;
      ctx.beginPath(); ctx.moveTo(-36, -8); ctx.lineTo(-9, -8);
      ctx.bezierCurveTo(-14, sLen * 0.26, -12, sLen * 0.58, -5, sLen + 8); ctx.lineTo(-36, sLen + 8); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.58; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(16, 10); ctx.quadraticCurveTo(18, sLen * 0.48, 10, sLen - 10); ctx.stroke();
      }
      ctx.restore();

      ctx.save(); ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.32; ctx.lineWidth = 1.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(kneePt.x + 5, kneePt.y + 1, 8.8, -0.45, 1.25); ctx.stroke(); ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89), ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, 28, 11.5, pal.emMain, pal.emLight, pal.emDark); ctx.restore();

      // Full Sculpted Grounded Warrior Foot
      ctx.save(); ctx.translate(anklePt.x, anklePt.y); ctx.rotate(-footAng * 0.32);
      ctx.fillStyle = this._makeSkinGrad(ctx, 12, 10, 44, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.05; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-11, -3); ctx.bezierCurveTo(-15, 7, -17, 16, -10, 22.5);
      ctx.quadraticCurveTo(4, 21, 18, 23); ctx.quadraticCurveTo(32, 24, 42, 21);
      ctx.quadraticCurveTo(46, 17, 38, 13); ctx.bezierCurveTo(26, 8.5, 17, 4, 11, -3);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.globalAlpha = 0.62; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(33, 14.8); ctx.quadraticCurveTo(36.2, 17.2, 35.6, 21.4);
      ctx.moveTo(28, 16.2); ctx.quadraticCurveTo(30.6, 18.4, 29.8, 22.0);
      ctx.moveTo(23, 17.5); ctx.quadraticCurveTo(25.0, 19.2, 24.4, 22.1);
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. BROAD SURYA-PUTRA TORSO, STRONG NECK, SURYA-KANTHA & GAJAPUSHPI MALA!
    // ------------------------------------------------------------------------
    _drawSugrivaTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 26, waistW = 47, chestW = 74, neckW = 24.5;

      const skinG = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      skinG.addColorStop(0, pal.skinCelShadow); skinG.addColorStop(0.30, pal.skinBase); skinG.addColorStop(0.84, pal.skinWarm); skinG.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = skinG; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.2;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 16);
      ctx.bezierCurveTo(-waistW - 8, -36, -chestW - 10, -88, -chestW, topY + 18);
      ctx.bezierCurveTo(-56, topY - 5, -34, topY - 10, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(34, topY - 10, 56, topY - 2, chestW - 4, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -86, waistW + 6, -34, waistW - 2, 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.42;
      ctx.beginPath(); ctx.ellipse(2, headY + 6, 30, 14, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.50;
      ctx.beginPath(); ctx.moveTo(-chestW - 12, topY - 10); ctx.lineTo(-26, topY - 10);
      ctx.bezierCurveTo(-48, topY + 34, -52, -78, -28, 18); ctx.lineTo(-chestW - 12, 18); ctx.closePath(); ctx.fill();

      // Sculpted Pectorals, Strong Abs & Clavicle Relief
      const pecY = topY + 64;
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.30;
      ctx.beginPath();
      ctx.moveTo(-58, pecY - 10); ctx.bezierCurveTo(-44, pecY + 14, -14, pecY + 14, -3, pecY + 2); ctx.bezierCurveTo(-18, pecY + 6, -42, pecY + 2, -58, pecY - 10);
      ctx.moveTo(60, pecY - 10);  ctx.bezierCurveTo(46, pecY + 14, 16, pecY + 14, 5, pecY + 2);   ctx.bezierCurveTo(20, pecY + 6, 44, pecY + 2, 60, pecY - 10);
      ctx.fill();

      ctx.fillStyle = pal.skinWarm; ctx.globalAlpha = 0.38;
      ctx.beginPath(); ctx.ellipse(30, pecY - 18, 22, 10, -0.18, 0, Math.PI * 2); ctx.ellipse(-24, pecY - 20, 17, 9, 0.16, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.85; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, pecY - 6); ctx.quadraticCurveTo(-24, pecY + 12, -3, pecY + 1);
      ctx.moveTo(52, pecY - 6);  ctx.quadraticCurveTo(26, pecY + 12, 5, pecY + 1);
      ctx.moveTo(1, topY + 28);  ctx.lineTo(1, -12);
      ctx.moveTo(-25, -76); ctx.quadraticCurveTo(-27, -46, -20, -14);
      ctx.moveTo(27, -76);  ctx.quadraticCurveTo(29, -46, 22, -14);
      ctx.moveTo(-21, -56); ctx.quadraticCurveTo(-10, -53, -3, -56);
      ctx.moveTo(23, -56);  ctx.quadraticCurveTo(12, -53, 5, -56);
      ctx.moveTo(-16, headY + 12); ctx.quadraticCurveTo(-8, topY + 6, -3, topY + 16);
      ctx.moveTo(18, headY + 12);  ctx.quadraticCurveTo(10, topY + 6, 4, topY + 16);
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.80; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(23, headY + 4); ctx.bezierCurveTo(36, topY - 6, 56, topY + 2, chestW - 5, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -84, waistW + 4, -34, waistW - 3, 6); ctx.stroke();
      ctx.restore();

      // Sacred White Triple-Strand Janeu
      ctx.save(); ctx.strokeStyle = '#FFF9E8'; ctx.lineWidth = 2.2;
      for (let s = 0; s < 3; s++) {
        const off = s * 2.0;
        ctx.beginPath(); ctx.moveTo(-30 + off, topY - 1); ctx.bezierCurveTo(-17 + off, topY + 44, 18 + off, -76, waistW - 6, 2 + off); ctx.stroke();
      }
      ctx.restore();

      // Ornate Kishkindha Golden Surya-Kantha Collar & Blazing Solar Crest Pendant!
      const goldG = ctx.createLinearGradient(-38, topY, 38, topY + 52);
      goldG.addColorStop(0, '#784406'); goldG.addColorStop(0.30, '#F8C94E'); goldG.addColorStop(0.55, '#FFF8D4'); goldG.addColorStop(1, '#6E3E05');
      ctx.strokeStyle = goldG; ctx.lineWidth = 8.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(1, topY + 10, 35, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
      ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.25; ctx.stroke();

      // Central Solar Medallion Pendant with Radiant Rays!
      const py = topY + 47;
      ctx.fillStyle = goldG; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(1, py, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, 1, py, 5.4, 5.4, pal.rubyMain, pal.rubyLight, pal.rubyDark);

      // ICONIC VALMIKI RAMAYANA DETAIL: Sacred Gajapushpi / Divya Pushpa-Mala Garland!
      if (this.showGajapushpiMala) {
        this._drawGajapushpiGarland(ctx, 1, topY + 14, pal, t);
      }
      ctx.restore();
    }

    _drawGajapushpiGarland(ctx, cx, cy, pal, t) {
      // Lush Fragrant Ivory-Jasmine & Golden-Saffron Kishkindha Garland (Shri Ram's Gift!)
      ctx.save();
      const sway = Math.sin(t * 2.2) * 1.6 * this.windStrength;
      const count = 17;

      // Fresh Emerald Creeper Leaves Backing Garland
      ctx.fillStyle = '#18854C'; ctx.strokeStyle = '#093D22'; ctx.lineWidth = 0.9;
      for (let i = 1; i < count - 1; i += 2) {
        const f = i / (count - 1);
        const a = MathUtils.lerp(Math.PI * 0.08, Math.PI * 0.92, f);
        const lx = cx + Math.cos(a) * 51 + sway * Math.sin(a);
        const ly = cy + Math.sin(a) * 86;
        ctx.save(); ctx.translate(lx, ly); ctx.rotate(a - Math.PI * 0.5);
        ctx.beginPath(); ctx.ellipse(0, 6, 4.2, 8.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(0, -6, 4.2, 8.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Alternating Lush Gajapushpi Ivory-White & Golden-Marigold Blossoms!
      for (let i = 0; i < count; i++) {
        const f = i / (count - 1);
        const a = MathUtils.lerp(Math.PI * 0.08, Math.PI * 0.92, f);
        const bx = cx + Math.cos(a) * 48 + sway * Math.sin(a);
        const by = cy + Math.sin(a) * 84;
        const isCenter = i === Math.floor(count / 2);
        const isGold = i % 3 === 1;
        const r = isCenter ? 8.2 : (isGold ? 6.0 : 5.4);

        const fg = ctx.createRadialGradient(bx - 1.5, by - 1.5, 0.8, bx, by, r);
        if (isCenter) {
          fg.addColorStop(0, '#FFF8CC'); fg.addColorStop(0.55, '#FF6B2B'); fg.addColorStop(1, '#A61C14');
        } else if (isGold) {
          fg.addColorStop(0, '#FFFCE0'); fg.addColorStop(0.55, '#FFBA33'); fg.addColorStop(1, '#B85E08');
        } else {
          fg.addColorStop(0, '#FFFFFF'); fg.addColorStop(0.65, '#FFF5E0'); fg.addColorStop(1, '#C9B89A');
        }
        ctx.fillStyle = fg; ctx.strokeStyle = '#59330E'; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Blossom Center Stamen Dot
        ctx.fillStyle = isCenter ? '#FFF088' : (isGold ? '#C72214' : '#F5B524');
        ctx.beginPath(); ctx.arc(bx, by, r * 0.34, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. ROYAL KISHKINDHA EMERALD-TEAL DHOTI, MEKHALA & BILLOWING SURYA CAPE!
    // ------------------------------------------------------------------------
    _drawKishkindhaDhotiAndMekhala(ctx, hip, rK, lK, pal, t, surge) {
      ctx.save();
      const wave = Math.sin(t * (3.4 + surge * 3.0)) * (8 + surge * 8) * Math.max(0.35, this.windStrength) * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 72, hip.y, hip.x + 72, hip.y + 120);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      // 1. Far/Left Thigh Wrap
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 6, hip.y - 5); ctx.lineTo(hip.x + 56, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 74, hip.y + 34, lK.x + 34, lK.y - 14, lK.x + 24, lK.y + 14);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 20, hip.x + 2, hip.y + 64); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // 2. Near/Right Thigh Wrap (Sealed cleanly around outer hip!)
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 58, hip.y - 5); ctx.lineTo(hip.x + 14, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 14, hip.y + 54, rK.x + 20, rK.y + 14);
      ctx.quadraticCurveTo(rK.x - 12, rK.y + 24, rK.x - 30, rK.y + 6);
      ctx.bezierCurveTo(hip.x - 76, hip.y + 38, hip.x - 68, hip.y + 12, hip.x - 58, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // 3. Hip-Hugging Draped Waist Collar
      const wg = ctx.createLinearGradient(hip.x - 58, hip.y, hip.x + 56, hip.y + 38);
      wg.addColorStop(0, pal.dhotiShadow); wg.addColorStop(0.5, pal.dhotiBase); wg.addColorStop(1, pal.dhotiLight);
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.moveTo(hip.x - 58, hip.y - 3); ctx.lineTo(hip.x + 56, hip.y - 3);
      ctx.quadraticCurveTo(hip.x + 53, hip.y + 30, hip.x, hip.y + 42);
      ctx.quadraticCurveTo(hip.x - 55, hip.y + 30, hip.x - 58, hip.y - 3); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.dhotiDeep; ctx.globalAlpha = 0.46; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(hip.x - 50, hip.y + 9);  ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 50, hip.y + 9);
      ctx.moveTo(hip.x - 44, hip.y + 20); ctx.quadraticCurveTo(hip.x, hip.y + 36, hip.x + 44, hip.y + 20);
      ctx.stroke(); ctx.globalAlpha = 1;

      // 4. Flowing Central Pleated Brocade Kachha with Golden Surya Diamond Motifs!
      const kg = ctx.createLinearGradient(hip.x - 18, hip.y, hip.x + 22 + wave, hip.y + 158);
      kg.addColorStop(0, pal.dhotiLight); kg.addColorStop(0.55, pal.dhotiBase); kg.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = kg;
      ctx.beginPath(); ctx.moveTo(hip.x - 17, hip.y + 2); ctx.lineTo(hip.x + 18, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 24 + wave * 0.45, hip.y + 78, hip.x + 18 + wave, hip.y + 154);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 166, hip.x - 17 + wave * 0.9, hip.y + 150);
      ctx.quadraticCurveTo(hip.x - 22 + wave * 0.4, hip.y + 78, hip.x - 17, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.0; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (const dy of [42, 80, 118]) {
        const dx = hip.x + wave * (dy / 154);
        ctx.beginPath(); ctx.moveTo(dx, hip.y + dy - 5.5); ctx.lineTo(dx + 5.5, hip.y + dy); ctx.lineTo(dx, hip.y + dy + 5.5); ctx.lineTo(dx - 5.5, hip.y + dy); ctx.closePath(); ctx.fill();
      }

      // 5. ORNATE GOLDEN RATNA-MEKHALA WAISTBAND ON TOP OF WAIST!
      this._drawRoyalMekhalaBelt(ctx, hip.x, hip.y - 4, 114, pal, t);
      ctx.restore();
    }

    _drawBillowingSuryaCape(ctx, rSh, pal, t, surge) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.40, this.windStrength) + surge * 0.85, 0.40, 2.4);
      const dir = this.windDirection;
      const sx = rSh.x - 8, sy = rSh.y - 4;
      const steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (172 + wind * 66);
      const dropY = 256 - surge * 34;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.55) * 30 * dir;
        const rippleY = Math.sin(u * 5.0 - t * (3.2 + surge * 2.4)) * (13 + wind * 12) * Math.pow(u, 0.85);
        const px = sx + reachX * Math.pow(u, 0.92) + sCurveX;
        const py = sy + dropY * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 28 + rippleY;
        const hw = MathUtils.lerp(20, 40, u) * (0.82 + 0.18 * Math.cos(u * 4.8 - t * 1.8));
        spine.push({ x: px, y: py, hw });
      }
      for (let i = 0; i <= steps; i++) {
        const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(steps, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
        botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
      }

      const cg = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
      cg.addColorStop(0, pal.capeDark); cg.addColorStop(0.32, pal.capeBase); cg.addColorStop(0.68, pal.capeLight); cg.addColorStop(1, pal.capeDark);
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y); ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // Inner Billowing Silk Fold Shadow
      ctx.strokeStyle = pal.capeDark; ctx.globalAlpha = 0.32; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < steps; i++) ctx.lineTo(spine[i].x, spine[i].y + Math.sin(i * 0.85) * 4);
      ctx.stroke(); ctx.globalAlpha = 1;

      // Woven Zari Hem Band + Swaying Golden Pearl Jhalar Droplets!
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const f = (k + 0.5) / 6;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        const sw = Math.sin(t * 5.0 + k * 0.9) * 2.2;
        const px = bx + dir * 6 + sw * 0.4, py = by + 5 + sw * 0.4;
        ctx.strokeStyle = '#C98216'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = '#FFF3B8'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. FLOWING LION-MANE BACK HAIR & NOBLE SURYA-PUTRA VANARRAJ HEAD!
    // ------------------------------------------------------------------------
    _drawBackManeHair(ctx, headPivot, headAng, pal, t, surge) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng * 0.48);
      const wind = Math.max(0.35, this.windStrength) + surge * 0.9;
      const dir = this.windDirection;

      const locks = [
        { ox: -24, oy: -44, dx: -34, dy: 52, w: 26, ph: 0.2, col: pal.hairDark },
        { ox: -16, oy: -34, dx: -44, dy: 68, w: 28, ph: 1.0, col: pal.hairMid },
        { ox: -4,  oy: -30, dx: -24, dy: 74, w: 30, ph: 1.8, col: pal.hairDark },
        { ox: 16,  oy: -38, dx: 24,  dy: 56, w: 22, ph: 2.4, col: pal.hairDark }
      ];

      for (const L of locks) {
        const sway = Math.sin(t * 3.8 + L.ph) * (5 + wind * 7);
        const push = dir * (10 + wind * 18);
        ctx.fillStyle = L.col;
        ctx.beginPath();
        ctx.moveTo(L.ox - L.w * 0.45, L.oy);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.65 + push * 0.5 + sway * 0.4, L.oy + L.dy * 0.55, L.ox + L.dx + push + sway, L.oy + L.dy);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.25 + L.w * 0.5 + push * 0.35, L.oy + L.dy * 0.55, L.ox + L.w * 0.45, L.oy);
        ctx.closePath(); ctx.fill();

        ctx.strokeStyle = pal.hairRim; ctx.globalAlpha = pal.rimAlpha * 0.38; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(L.ox - L.w * 0.4, L.oy + 8);
        ctx.quadraticCurveTo(L.ox + L.dx * 0.65 + push * 0.5 + sway * 0.4, L.oy + L.dy * 0.55, L.ox + L.dx + push + sway, L.oy + L.dy); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    _drawSugrivaHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // 1. Sculpted Vanar Ears & Heavy Swinging Surya-Chakra Kundals!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 33, -34);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -11); ctx.bezierCurveTo(side * 12, -17, side * 14, -4, side * 9, 9);
        ctx.quadraticCurveTo(side * 4, 16, -side * 1, 10); ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = pal.skinDeepShadow; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(side * 4, 0, 4.4, side > 0 ? -1.2 : 1.8, side > 0 ? 1.2 : 4.4); ctx.stroke();

        const swing = -headAng * 0.55 + Math.sin(t * 3.4 + side) * 0.06 * this.windStrength;
        ctx.save(); ctx.translate(side * 4, 13); ctx.rotate(swing);
        const kg = ctx.createLinearGradient(-8, 0, 8, 17);
        kg.addColorStop(0, '#FFF8D4'); kg.addColorStop(0.38, '#F8C94E'); kg.addColorStop(0.8, '#B87314'); kg.addColorStop(1, '#6E3E05');
        ctx.strokeStyle = kg; ctx.lineWidth = 4.6;
        ctx.beginPath(); ctx.arc(0, 8, 8.2, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.05; ctx.stroke();
        this._drawJewel(ctx, 0, 17.5, 3.0, 3.4, pal.emMain, pal.emLight, pal.emDark);
        ctx.restore(); ctx.restore();
      }

      // 2. Sculpted Regal Prime-Age Vanarraj Cranium & Jaw Silhouette
      const fg = ctx.createLinearGradient(-34, -58, 36, -10);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.30, pal.skinBase); fg.addColorStop(0.86, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1;

      ctx.beginPath();
      ctx.moveTo(0, -76);
      ctx.bezierCurveTo(28, -76, 35, -56, 34, -36);
      ctx.bezierCurveTo(36, -21, 31, -4, 18, 6);
      ctx.quadraticCurveTo(2, 12, -16, 6);
      ctx.bezierCurveTo(-30, -4, -35, -21, -33, -36);
      ctx.bezierCurveTo(-34, -56, -27, -76, 0, -76);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.moveTo(-38, -78); ctx.lineTo(-16, -78);
      ctx.bezierCurveTo(-24, -46, -22, -16, -8, 12); ctx.lineTo(-38, 12); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;

      // Softly Blended Golden-Honey Vanar Lower-Face Plane (Zero hard sticker edge!)
      const mzG = ctx.createRadialGradient(4, -16, 5, 2, -14, 33);
      mzG.addColorStop(0, pal.muzzleBase);
      mzG.addColorStop(0.55, pal.muzzleBase);
      mzG.addColorStop(0.82, 'rgba(230, 174, 108, 0.45)');
      mzG.addColorStop(1, 'rgba(220, 154, 82, 0)');
      ctx.fillStyle = mzG;
      ctx.beginPath();
      ctx.moveTo(-24, -22); ctx.bezierCurveTo(-29, -5, -21, 9, 2, 11);
      ctx.bezierCurveTo(25, 9, 31, -5, 25, -22); ctx.quadraticCurveTo(2, -33, -24, -22); ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.24; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-18, -22); ctx.quadraticCurveTo(-22, -10, -14, -2);
      ctx.moveTo(22, -22);  ctx.quadraticCurveTo(25, -10, 17, -2); ctx.stroke();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(31, -46); ctx.bezierCurveTo(35, -34, 34, -14, 17, 6); ctx.stroke();
      ctx.restore();

      // 3. Distinctive Leonine Regal Vanarraj Cheek Sideburns (Cleaner than Kunjar, Distinct from Kesari's mustache!)
      ctx.fillStyle = pal.hairDark;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 36, -56); ctx.lineTo(s * 36, -24);
        ctx.lineTo(s * 40, -18); ctx.lineTo(s * 32, -15);
        ctx.lineTo(s * 35, -9);  ctx.lineTo(s * 24, -10);
        ctx.lineTo(s * 28, -24); ctx.lineTo(s * 27, -54);
        ctx.closePath(); ctx.fill();
      }

      // 4. Sculpted Royal Nose
      const nx = 2.2, ny = -25;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.50;
      ctx.beginPath(); ctx.moveTo(nx - 2.4, ny - 16); ctx.lineTo(nx - 7.2, ny + 1);
      ctx.quadraticCurveTo(nx - 2, ny + 5.2, nx + 2, ny + 2); ctx.lineTo(nx + 0.5, ny - 15); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.muzzleBase; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(nx + 0.5, ny - 15); ctx.lineTo(nx + 1.8, ny + 0.5); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85;
      ctx.beginPath();
      ctx.moveTo(nx - 8.2, ny + 0.5); ctx.quadraticCurveTo(nx - 4.2, ny + 5.0, nx + 1, ny + 3.5);
      ctx.quadraticCurveTo(nx + 6.2, ny + 4.8, nx + 8.8, ny + 0.2); ctx.stroke();

      ctx.fillStyle = pal.outline;
      ctx.beginPath();
      ctx.ellipse(nx - 4.4, ny + 2.0, 2.2, 1.15, -0.22, 0, Math.PI * 2);
      ctx.ellipse(nx + 5.6, ny + 1.8, 2.1, 1.10, 0.22, 0, Math.PI * 2); ctx.fill();

      // 5. Full 8-Viseme Masculine Lip-Sync Mouth (Clean Charismatic Warrior Jaw!)
      this._drawSugrivaLips(ctx, pal, devotionalEyes);

      // 6. 100% Mirrored Symmetric Blazing Solar-Amber Eyes & Regal Brows!
      this._drawSolarEyesAndBrows(ctx, pal, t, devotionalEyes);

      // 7. Radiant Surya-Putra Forehead Tilak (Golden Crescent + Crimson Sun-Flame!)
      this._drawSuryaTilak(ctx, t);

      // 8. Sealed Hairline + TOWERING 3-TIER KISHKINDHA SUNBURST RATNA-MUKUT!
      this._drawKishkindhaSunburstMukut(ctx, pal, t);

      ctx.restore();
    }

    _drawSugrivaLips(ctx, pal, devotionalBoost = 0) {
      ctx.save();
      const mx = 2.2, my = -9.4;
      const vis = this._curViseme;
      const smile = this._curExpr.smile + devotionalBoost * 0.20;

      const halfW = 14.0 * vis.width;
      const openH = 10.0 * vis.open;
      const cornerY = my - smile * 3.2 + (vis.round * 1.1);
      const upperArchY = my - 2.4 - vis.upperLift * 2.0;
      const lowerDropY = my + 3.5 + openH;

      if (openH > 0.8) {
        ctx.fillStyle = '#360D0C';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.88, cornerY);
        ctx.quadraticCurveTo(mx, lowerDropY - 1.2, mx - halfW * 0.88, cornerY);
        ctx.closePath(); ctx.fill();

        if (openH > 3.0) {
          ctx.fillStyle = '#8E3832';
          ctx.beginPath(); ctx.ellipse(mx, lowerDropY - 3.0, halfW * 0.46, Math.min(openH * 0.35, 3.6), 0, Math.PI, Math.PI * 2); ctx.fill();
        }
        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FCF5E8';
          ctx.beginPath();
          ctx.moveTo(mx - halfW * 0.68, cornerY - 0.1);
          ctx.quadraticCurveTo(mx, upperArchY + 2.0, mx + halfW * 0.68, cornerY - 0.1);
          ctx.lineTo(mx + halfW * 0.62, upperArchY + 4.2);
          ctx.quadraticCurveTo(mx, upperArchY + 4.9, mx - halfW * 0.62, upperArchY + 4.2);
          ctx.closePath(); ctx.fill();
        }
      }

      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath();
      ctx.moveTo(mx - halfW, cornerY);
      ctx.bezierCurveTo(mx - halfW * 0.45, upperArchY - 0.8, mx - 3.2, upperArchY - 1.5, mx, upperArchY - 0.4);
      ctx.bezierCurveTo(mx + 3.2, upperArchY - 1.5, mx + halfW * 0.45, upperArchY - 0.8, mx + halfW, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.5, mx - halfW, cornerY);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = pal.lipLower;
      ctx.beginPath();
      ctx.moveTo(mx - halfW * 0.84, cornerY + 0.4);
      ctx.quadraticCurveTo(mx, lowerDropY - 1.8, mx + halfW * 0.84, cornerY + 0.4);
      ctx.bezierCurveTo(mx + halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.84, cornerY + 0.4);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.55; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(mx - halfW - 1.0, cornerY); ctx.quadraticCurveTo(mx, upperArchY + 2.4, mx + halfW + 1.0, cornerY); ctx.stroke();

      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.ellipse(mx, lowerDropY + 4.2, halfW * 0.44, 1.9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawSolarEyesAndBrows(ctx, pal, t, devotionalEyes = 0) {
      let blink = 0;
      const bCyc = t % 4.5;
      if (this.blinkOverride !== null) blink = MathUtils.clamp(this.blinkOverride, 0, 1);
      else if (bCyc > 4.33) blink = Math.sin(((bCyc - 4.33) / 0.17) * Math.PI);

      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - devotionalEyes), 0.0, 0.96);
      const glow = Math.max(this._curExpr.eyeGlow, this.auraIntensity * 0.9);

      const eyes = [
        { cx: -12.5, cy: -42.0, side: -1, b: this._curExpr.browL },
        { cx: 15.8,  cy: -42.0, side: 1,  b: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 10.0, eh = 4.6 * openF;

        ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.36;
        ctx.beginPath(); ctx.ellipse(0, -1.2, ew + 3.0, 6.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;

        if (openF > 0.14) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-ew, 0.5);
          ctx.bezierCurveTo(-ew * 0.42, -eh * 1.24, ew * 0.54, -eh * 1.22, ew, -0.7);
          ctx.bezierCurveTo(ew * 0.48, eh * 1.06, -ew * 0.42, eh * 1.04, -ew, 0.5);
          ctx.closePath();

          const scG = ctx.createLinearGradient(0, -eh, 0, eh);
          if (glow > 0.78) { scG.addColorStop(0, '#FFF5B0'); scG.addColorStop(1, '#FFD966'); }
          else { scG.addColorStop(0, '#DFCCB8'); scG.addColorStop(0.38, '#FFFBF2'); scG.addColorStop(1, '#F2E5D5'); }
          ctx.fillStyle = scG; ctx.fill(); ctx.clip();

          // Blazing Surya-Putra Golden-Amber Iris!
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.8 + 0.4;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.4;
          const ig = ctx.createRadialGradient(px, py + 0.4, 0.7, px, py, 4.7);
          if (glow > 0.55) {
            ig.addColorStop(0, '#FFFCE0'); ig.addColorStop(0.45, '#FFB824'); ig.addColorStop(0.86, '#B84B04'); ig.addColorStop(1, '#401402');
          } else {
            ig.addColorStop(0, '#F0A429'); ig.addColorStop(0.52, '#9E4B0C'); ig.addColorStop(0.88, '#3B1604'); ig.addColorStop(1, '#140602');
          }
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.7, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = '#0D0603'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.5 * E.side, py - 1.3, 1.3, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 0.65; ctx.beginPath(); ctx.arc(px - 1.4 * E.side, py + 1.2, 0.65, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
          ctx.restore();

          if (glow > 0.45) {
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, 16);
            fg.addColorStop(0, `rgba(255, 236, 130, ${0.60 * glow})`); fg.addColorStop(1, 'rgba(255, 150, 20, 0)');
            ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          }

          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew - 0.4, 0.5); ctx.bezierCurveTo(-ew * 0.42, -eh * 1.28, ew * 0.54, -eh * 1.26, ew + 0.8, -0.8); ctx.stroke();

          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(-ew * 0.72, -eh - 1.4); ctx.quadraticCurveTo(0, -eh - 3.3, ew * 0.76, -eh - 1.5); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          // Graceful Curved Eyelid Blink Arc (ZERO flat horizontal slit!)
          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.2); ctx.quadraticCurveTo(0, 4.2, ew + 0.4, -0.3); ctx.stroke();
        }

        const r = -this._curExpr.browRaise * 3.0, dip = E.b * 4.4;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath();
        ctx.moveTo(-9.0, -8.8 + r + dip); ctx.lineTo(2.0, -11.6 + r - E.b * 1.0); ctx.lineTo(12.2, -7.8 + r - dip * 0.35);
        ctx.lineTo(2.0, -7.4 + r - E.b * 0.5); ctx.lineTo(-9.0, -4.4 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    _drawSuryaTilak(ctx, t) {
      ctx.save();
      const tx = 1.6, ty = -51.5;
      // Golden Surya-Vanshi Urdhva-Pundra Crescent + Blazing Crimson Flame!
      ctx.strokeStyle = '#FFE88A'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 4.4, ty - 7.8); ctx.quadraticCurveTo(tx - 3.8, ty + 1.8, tx, ty + 3.4);
      ctx.quadraticCurveTo(tx + 3.8, ty + 1.8, tx + 4.4, ty - 7.8); ctx.stroke();

      ctx.fillStyle = '#E62212';
      ctx.beginPath(); ctx.moveTo(tx, ty - 11.2); ctx.quadraticCurveTo(tx + 2.8, ty - 3.8, tx, ty + 1.6);
      ctx.quadraticCurveTo(tx - 2.8, ty - 3.8, tx, ty - 11.2); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#FFF9C4';
      ctx.beginPath(); ctx.arc(tx, ty - 4.2, 1.35, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawKishkindhaSunburstMukut(ctx, pal, t) {
      ctx.save();

      // Sealed Masculine Royal Hairline
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-34, -34); ctx.bezierCurveTo(-39, -56, -26, -78, 0, -78);
      ctx.bezierCurveTo(26, -78, 39, -56, 35, -34); ctx.lineTo(30, -34);
      ctx.quadraticCurveTo(27, -56, 14, -62); ctx.quadraticCurveTo(1, -65, -13, -62);
      ctx.quadraticCurveTo(-26, -56, -29, -34); ctx.closePath(); ctx.fill();

      // Towering 3-Tier Carved Gold Kishkindha Sunburst Ratna-Mukut!
      const cg = ctx.createLinearGradient(-38, -158, 38, -54);
      cg.addColorStop(0, '#6B3A05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5A3003');
      ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.6;

      // Iconic Radiating Golden Solar-Ray Side Wings (Surya-Putra Signature Crown!)
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sx * 26, -64); ctx.quadraticCurveTo(sx * 50, -78, sx * 48, -108);
        ctx.quadraticCurveTo(sx * 36, -94, sx * 24, -84); ctx.closePath(); ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(sx * 24, -84); ctx.lineTo(sx * 38, -124); ctx.lineTo(sx * 18, -102); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Tier 1 Carved Golden Diadem Band
      ctx.beginPath();
      ctx.moveTo(-36, -55); ctx.quadraticCurveTo(0, -65, 36, -55);
      ctx.lineTo(33, -76); ctx.quadraticCurveTo(0, -86, -33, -76); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Tier 2 Sculpted Fluted Royal Crown Body
      ctx.beginPath();
      ctx.moveTo(-27, -76); ctx.bezierCurveTo(-30, -102, -18, -120, -13, -124);
      ctx.lineTo(14, -124); ctx.bezierCurveTo(19, -120, 31, -102, 28, -76); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Tier 3 Towering Lotus-Sun Kalash Spire!
      ctx.beginPath();
      ctx.moveTo(-13, -124); ctx.quadraticCurveTo(-6, -144, 0.5, -158);
      ctx.quadraticCurveTo(7, -144, 14, -124); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Carved Filigree Ribs
      ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-24, -92); ctx.quadraticCurveTo(0, -100, 24, -92);
      ctx.moveTo(-18, -108); ctx.quadraticCurveTo(0, -114, 18, -108); ctx.stroke();

      // Individual Faceted Crown Jewels (Strictly separate beginPath() per gem!)
      this._drawJewel(ctx, 0.5, -69, 6.0, 7.4, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      this._drawJewel(ctx, 0.5, -100, 4.6, 5.6, pal.emMain, pal.emLight, pal.emDark);
      this._drawJewel(ctx, -18, -68, 3.1, 3.5, pal.emMain, pal.emLight, pal.emDark);
      this._drawJewel(ctx,  19, -68, 3.1, 3.5, pal.emMain, pal.emLight, pal.emDark);

      // Golden Solar Finial Pearl Tip
      ctx.fillStyle = '#FFFCE0'; ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(0.5, -159, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.1 + 0.4)), 14);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 235, ${glint * 0.92})`;
        ctx.beginPath(); ctx.arc(-2, -71, 3.0 * glint + 0.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. HEAVY KISHKINDHA SURYA-GADA (PLANTED HEAD-DOWN AT EXACT y = 0!)
    // ------------------------------------------------------------------------
    _drawRoyalSuryaGada(ctx, wrist, worldAng, pal, strikeTrail, t) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);

      // Blazing Solar Strike Trail Glow during 'solar_smash'!
      if (strikeTrail > 0.05) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const ag = ctx.createRadialGradient(0, 184, 12, 0, 184, 136);
        ag.addColorStop(0, `rgba(255, 248, 178, ${0.88 * strikeTrail})`);
        ag.addColorStop(0.52, `rgba(255, 152, 24, ${0.50 * strikeTrail})`);
        ag.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(0, 184, 136, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const shaftG = ctx.createLinearGradient(-7.5, 0, 7.5, 0);
      shaftG.addColorStop(0, '#6B3A05'); shaftG.addColorStop(0.28, '#F7C644'); shaftG.addColorStop(0.54, '#FFF8D4'); shaftG.addColorStop(0.84, '#B87412'); shaftG.addColorStop(1, '#5C3103');

      // Heavy Fluted Royal Shaft (-54 to +156)
      ctx.fillStyle = shaftG; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.85;
      ctx.beginPath(); ctx.roundRect(-6.5, -54, 13, 210, 4); ctx.fill(); ctx.stroke();

      // Ornate Royal Pommel Lotus Finial (-62) + Swaying Emerald-Gold Silk Tassel!
      const rw = Math.sin(t * 4.2) * 8 * Math.max(0.35, this.windStrength);
      ctx.fillStyle = pal.dhotiLight; ctx.strokeStyle = pal.dhotiDeep; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-4, -56); ctx.quadraticCurveTo(-24, -40 + rw * 0.4, -36, -18 + rw);
      ctx.lineTo(-27, -12 + rw); ctx.quadraticCurveTo(-16, -32 + rw * 0.4, -2, -48);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = shaftG; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -60, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, 0, -60, 4.4, 4.4, pal.emMain, pal.emLight, pal.emDark);

      // Emerald-Crimson Cross-Laced Royal Grip centered at y = 0 inside Fist!
      ctx.fillStyle = pal.dhotiShadow; ctx.fillRect(-7, -26, 14, 52);
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.45;
      for (let g = -22; g <= 22; g += 8) {
        ctx.beginPath(); ctx.moveTo(-7, g); ctx.lineTo(7, g + 4); ctx.stroke();
      }
      this._drawGoldBand(ctx, 0, -28, 18, 7.5, null);
      this._drawGoldBand(ctx, 0,  28, 18, 7.5, null);

      // MASSIVE KISHKINDHA SUNBURST MACE HEAD (Centered at +184, Ground Base at +238!)
      const headY = 184;
      const headG = ctx.createRadialGradient(11, headY - 12, 6, 0, headY, 48);
      headG.addColorStop(0, '#FFFCE0'); headG.addColorStop(0.28, '#FAD055'); headG.addColorStop(0.70, '#C47E14'); headG.addColorStop(1, '#663804');

      // Sculpted Golden Sunburst Side Collar Wings Above Mace Head
      ctx.fillStyle = headG; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.8;
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sx * 8, 138); ctx.quadraticCurveTo(sx * 36, 142, sx * 38, 166);
        ctx.quadraticCurveTo(sx * 24, 158, sx * 8, 152); ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Massive Fluted Sunburst Mace Globe
      ctx.fillStyle = headG;
      ctx.beginPath(); ctx.ellipse(0, headY, 39, 43, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 2.3; ctx.stroke();

      // Deep Carved Fluted Meridians
      ctx.strokeStyle = '#7D4808'; ctx.lineWidth = 1.9;
      for (const rx of [-22, -11, 0, 11, 22]) {
        ctx.beginPath(); ctx.moveTo(rx * 0.55, headY - 39); ctx.quadraticCurveTo(rx * 1.48, headY, rx * 0.55, headY + 39); ctx.stroke();
      }

      // Mid-Head Ruby-Studded Royal Girdle Band + Faceted Solar Gems
      this._drawGoldBand(ctx, 0, headY, 78, 12, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      this._drawJewel(ctx, -22, headY, 3.6, 3.6, pal.emMain, pal.emLight, pal.emDark);
      this._drawJewel(ctx,  22, headY, 3.6, 3.6, pal.emMain, pal.emLight, pal.emDark);

      // Reinforced Golden Ground-Resting Kalash Crown Tip (Touches EXACT y = +238!)
      ctx.fillStyle = headG; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.85;
      ctx.beginPath();
      ctx.moveTo(-14, headY + 39);
      ctx.quadraticCurveTo(-8, headY + 52, 0, headY + 54);
      ctx.quadraticCurveTo(8, headY + 52, 14, headY + 39);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.2 + 1.0)), 16);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 230, ${glint * 0.92})`;
        ctx.beginPath(); ctx.arc(13, headY - 16, 4.6 * glint + 1.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 12. EXPRESSIVE ROYAL VANARRAJ TAIL WITH GOLDEN KINKINI TAIL-RING!
    // ------------------------------------------------------------------------
    _drawRoyalTail(ctx, hip, p, pal, t) {
      ctx.save();
      const segs = 9, segLen = 28, pts = [];
      let cx = hip.x - 16, cy = hip.y + 10, ang = p.tailBaseAngle;
      pts.push({ x: cx, y: cy, w: 11.0 });

      for (let i = 1; i <= segs; i++) {
        const f = i / segs;
        const wave = Math.sin(t * (2.5 + p.tailEnergy * 2.2) - i * 0.62) * (0.11 + p.tailEnergy * 0.13) * f;
        ang += p.tailCurl * (f * 0.36) + wave;
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(10.6, 4.6, f) });
      }

      const lp = [], rp = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rp.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      ctx.fillStyle = this._makeSkinGrad(ctx, pts[3].x, pts[3].y, 90, pal, true);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.05;
      ctx.beginPath(); ctx.moveTo(lp[0].x, lp[0].y);
      for (let i = 1; i < lp.length; i++) {
        ctx.quadraticCurveTo(lp[i - 1].x, lp[i - 1].y, (lp[i - 1].x + lp[i].x) * 0.5, (lp[i - 1].y + lp[i].y) * 0.5);
      }
      const tip = pts[segs];
      ctx.lineTo(tip.x, tip.y);
      for (let i = rp.length - 1; i >= 0; i--) ctx.lineTo(rp[i].x, rp[i].y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.48; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(lp[1].x, lp[1].y);
      for (let i = 2; i < lp.length; i++) ctx.lineTo(lp[i].x, lp[i].y);
      ctx.stroke(); ctx.globalAlpha = 1;

      // Royal Golden Kishkindha Tail-Ring (Kinkini) Near Fluffy Tip!
      const ringPt = pts[segs - 2], prevPt = pts[segs - 3];
      ctx.save(); ctx.translate(ringPt.x, ringPt.y);
      ctx.rotate(Math.atan2(ringPt.y - prevPt.y, ringPt.x - prevPt.x) - Math.PI / 2);
      this._drawGoldBand(ctx, 0, 0, 15, 7, pal.emMain, pal.emLight, pal.emDark);
      ctx.restore();

      const tipPrev = pts[segs - 1];
      ctx.save(); ctx.translate(tip.x, tip.y);
      ctx.rotate(Math.atan2(tip.y - tipPrev.y, tip.x - tipPrev.x));
      ctx.fillStyle = pal.hairMid; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.moveTo(-4, -5); ctx.quadraticCurveTo(10, -10.5, 24, -1); ctx.quadraticCurveTo(10, 10.5, -4, 5);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 13. SURYA-PUTRA SOLAR HALO, AURA, SMASH SHOCKWAVE & GOLD JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawSuryaPutraHalo(ctx, center, intensity, t) {
      ctx.save(); ctx.translate(center.x, center.y); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(0, 0, 16, 0, 0, 110);
      g.addColorStop(0, `rgba(255, 248, 190, ${0.78 * intensity})`);
      g.addColorStop(0.50, `rgba(255, 185, 55, ${0.36 * intensity})`);
      g.addColorStop(1, 'rgba(255, 120, 15, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 110, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(t * 0.30);
      ctx.strokeStyle = `rgba(255, 232, 145, ${0.80 * intensity})`; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 16; i++) {
        ctx.save(); ctx.rotate((i / 16) * Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(5.5, -86); ctx.lineTo(0, -98); ctx.lineTo(-5.5, -86); ctx.closePath(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawSolarAuraBack(ctx, chest, intensity, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 4.2) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 24, chest.x, chest.y - 20, 325 * pulse);
      g.addColorStop(0, `rgba(255, 242, 172, ${0.56 * intensity})`);
      g.addColorStop(0.45, `rgba(255, 162, 38, ${0.32 * intensity})`);
      g.addColorStop(1, 'rgba(235, 85, 10, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(chest.x, chest.y - 20, 325 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawForegroundSolarSparks(ctx, chest, intensity, t) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 18; i++) {
        const s = i + 3;
        const life = (t * (0.58 + MathUtils.hash(s * 3) * 0.65) + MathUtils.hash(s * 7)) % 1.0;
        const sx = chest.x + (MathUtils.hash(s * 11) - 0.5) * 270 + Math.sin(t * 3.6 + i) * 14;
        const sy = chest.y + 190 - life * 510;
        const a = Math.sin(life * Math.PI) * intensity * 0.88;
        ctx.fillStyle = `rgba(255, 238, 155, ${a})`;
        ctx.beginPath(); ctx.arc(sx, sy, 1.6 + MathUtils.hash(s * 17) * 2.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawSmashGroundShockwave(ctx, gx, progress) {
      const alpha = Math.pow(1 - progress, 1.3);
      const r = 24 + progress * 175;
      ctx.save(); ctx.globalCompositeOperation = 'screen';

      if (progress < 0.28) {
        const fl = 1 - progress / 0.28;
        const fg = ctx.createRadialGradient(gx, 0, 4, gx, 0, 72 * fl);
        fg.addColorStop(0, `rgba(255, 252, 215, ${0.98 * fl})`);
        fg.addColorStop(0.5, `rgba(255, 185, 52, ${0.55 * fl})`);
        fg.addColorStop(1, 'rgba(255, 110, 10, 0)');
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(gx, 0, 72 * fl, 0, Math.PI * 2); ctx.fill();
      }

      ctx.strokeStyle = `rgba(255, 235, 150, ${0.92 * alpha})`;
      ctx.lineWidth = Math.max(1.4, 5.4 * alpha);
      ctx.beginPath(); ctx.ellipse(gx, 0, r, r * 0.23, 0, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = `rgba(255, 165, 42, ${0.58 * alpha})`;
      ctx.lineWidth = Math.max(1.0, 2.6 * alpha);
      ctx.beginPath(); ctx.ellipse(gx, 0, r * 0.62, r * 0.14, 0, 0, Math.PI * 2); ctx.stroke();

      for (let i = 0; i < 12; i++) {
        const dirX = (i % 2 === 0 ? 1 : -1) * (0.35 + MathUtils.hash(i + 2) * 1.15);
        const px = gx + dirX * progress * 118;
        const py = -(Math.sin(progress * Math.PI) * (30 + MathUtils.hash(i + 8) * 44));
        const pr = (2.4 + MathUtils.hash(i + 5) * 2.6) * alpha;
        ctx.fillStyle = `rgba(255, 238, 165, ${0.90 * alpha})`;
        ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawGroundShadow(ctx, p) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 14, p.hipX, 0, 142 * p.shadowScale);
      grad.addColorStop(0, `rgba(18, 8, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, `rgba(18, 8, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 4, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(p.hipX, 2, 142 * p.shadowScale, 24 * p.shadowScale, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      // Strictly separate beginPath() per jewel (ZERO connected-triangle artifacts!)
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.48, mainC); g.addColorStop(1, darkC);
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
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.8); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.6), Math.min(hh * 0.62, 3.6), gemCol, gemLight, gemDark);
      ctx.restore();
    }

    _drawKeyurArmlet(ctx, cx, cy, width, pal) {
      this._drawGoldBand(ctx, cx, cy, width, 11.5, null);
      ctx.save();
      const g = ctx.createLinearGradient(cx - 11, cy - 16, cx + 11, cy + 5);
      g.addColorStop(0, '#FFF8D4'); g.addColorStop(0.5, '#F5C13D'); g.addColorStop(1, '#9E610B');
      ctx.fillStyle = g; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.moveTo(cx, cy - 16); ctx.lineTo(cx + 10.5, cy - 2); ctx.lineTo(cx, cy + 6.5); ctx.lineTo(cx - 10.5, cy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, cy - 3, 3.5, 4.0, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      ctx.restore();
    }

    _drawRoyalMekhalaBelt(ctx, cx, cy, width, pal, t) {
      this._drawGoldBand(ctx, cx, cy, width, 16, null);
      ctx.save();
      ctx.fillStyle = '#FFE88A';
      for (let i = 0; i < 9; i++) {
        const bx = cx - width * 0.40 + (i / 8) * (width * 0.80);
        ctx.beginPath(); ctx.arc(bx, cy + 8, 2.7, 0, Math.PI * 2); ctx.fill();
      }
      const mg = ctx.createRadialGradient(cx - 2, cy - 2, 2, cx, cy, 13);
      mg.addColorStop(0, '#FFF8D4'); mg.addColorStop(0.5, '#F5BE38'); mg.addColorStop(1, '#8C5208');
      ctx.fillStyle = mg; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.55;
      ctx.beginPath(); ctx.arc(cx, cy, 12.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      this._drawJewel(ctx, cx, cy, 5.8, 5.8, pal.rubyMain, pal.rubyLight, pal.rubyDark);

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.3 + 0.5)), 16);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 235, ${glint * 0.92})`;
        ctx.beginPath(); ctx.arc(cx - 2.5, cy - 2.5, 2.8 * glint + 0.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 14. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharSugriva = CharSugriva;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Sugriva = CharSugriva;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharSugriva;
  }
})(typeof window !== 'undefined' ? window : globalThis);