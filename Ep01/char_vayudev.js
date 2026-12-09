/**
 * ============================================================================
 * FILE 4 (v2 CINEMA OVERHAUL): char_vayudev.js — PAVANDEV / VAYUDEV
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v2 Complete Overhaul Fixes:
 *   - Option A Grand Lower Body: Royal Sapphire-Gold Draped Celestial Dhoti +
 *     Hovering Sculpted Seamless Divine Legs, Golden Nupur Anklets & Bare Feet
 *     floating effortlessly over Layered Billowing Clouds & Wind Rings!
 *   - 2x Supersampled Offscreen Canvas Compositing for 'wind_spirit' &
 *     'materialize_wind' (ZERO X-ray overlap / ZERO back-hair bleeding through!)
 *   - Fixed Crown Giant Cyan Triangle Bug (Individual Faceted Sapphire Jewels!)
 *   - Fixed Waist Z-Order (Ornate Golden Ratna-Mekhala Belt cleanly ON TOP!)
 *   - Living Radiant Vedic Devta Ivory-Pearl Complexion + Seamless Shoulders
 *   - Graceful Classical Double-Loop S-Wave Uttariya + Lush Masculine Back Hair
 *   - Open Serene Reach in 'materialize_wind' + Locked-Branch Zero-Snap 2-Bone IK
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
  // 2. THREE SCRIPT-AUTHENTIC CELESTIAL FORMS (LIVING RADIANT DEVTA TONES!)
  // --------------------------------------------------------------------------
  const FORM_PALETTES = {
    // PARTS 5 & 6: Living Radiant Vedic Devta Ivory-Pearl + Ethereal Aqua Shading
    celestial_manifest: {
      bodyAlpha: 1.0,
      skinBase: '#EAD8C9',
      skinWarm: '#FFF4E8',
      skinCelShadow: '#BDA6B0',
      skinDeepShadow: '#7A8FA6',
      outline: '#2A3342',
      lipUpper: '#946266',
      lipLower: '#B88386',
      hairDark: '#111829',
      hairMid: '#212F4D',
      hairHighlight: '#6E99CC',
      dhotiLight: '#38B8D1',
      dhotiBase: '#147091',
      dhotiShadow: '#0A4461',
      dhotiDeep: '#052336',
      scarfLight: '#FFFFFF',
      scarfBase: '#DCF5FF',
      scarfShadow: '#8BC7E0',
      goldBright: '#FFF8D4',
      goldMid: '#F5C445',
      goldDark: '#8F580A',
      gemColor: '#00C4E8',
      gemLight: '#B8FAFF',
      irisCore: '#E0FFFF',
      irisMid: '#1EB3D6',
      irisEdge: '#093B54',
      cloudLight: 'rgba(245, 252, 255, 0.90)',
      cloudMid: 'rgba(182, 224, 245, 0.72)',
      cloudShadow: 'rgba(98, 152, 192, 0.55)',
      isStorm: false
    },

    // PART 5 ARRIVAL: Ethereal Semi-Translucent Pure-Wind Manifestation (Zero X-Ray!)
    wind_spirit: {
      bodyAlpha: 0.64,
      skinBase: '#D6F0FA',
      skinWarm: '#FFFFFF',
      skinCelShadow: '#8EC9E3',
      skinDeepShadow: '#4E94B8',
      outline: '#2F7A9E',
      lipUpper: '#609EB8',
      lipLower: '#89C4DB',
      hairDark: '#194966',
      hairMid: '#31769C',
      hairHighlight: '#B8EEFF',
      dhotiLight: '#9EEBFF',
      dhotiBase: '#42B4DB',
      dhotiShadow: '#1A769E',
      dhotiDeep: '#0C4666',
      scarfLight: '#FFFFFF',
      scarfBase: '#E0FAFF',
      scarfShadow: '#9EE3F7',
      goldBright: '#FFFCE0',
      goldMid: '#FFE082',
      goldDark: '#B88928',
      gemColor: '#78F6FF',
      gemLight: '#FFFFFF',
      irisCore: '#FFFFFF',
      irisMid: '#68F0FF',
      irisEdge: '#147A9E',
      cloudLight: 'rgba(235, 254, 255, 0.92)',
      cloudMid: 'rgba(140, 226, 250, 0.72)',
      cloudShadow: 'rgba(65, 162, 204, 0.50)',
      isStorm: false
    },

    // PART 7 CLIFFHANGER: Furious Stormy Vayudev Holding the World's Breath!
    storm_wrath: {
      bodyAlpha: 1.0,
      skinBase: '#99AFC4',
      skinWarm: '#D0E4F5',
      skinCelShadow: '#5D7491',
      skinDeepShadow: '#30435E',
      outline: '#121B2B',
      lipUpper: '#4B6078',
      lipLower: '#6E859E',
      hairDark: '#090E1A',
      hairMid: '#182845',
      hairHighlight: '#66B5FF',
      dhotiLight: '#3685B8',
      dhotiBase: '#184878',
      dhotiShadow: '#0C2547',
      dhotiDeep: '#051226',
      scarfLight: '#C7ECFF',
      scarfBase: '#69A8D6',
      scarfShadow: '#2B5B87',
      goldBright: '#FFF7CC',
      goldMid: '#E3B03B',
      goldDark: '#6E4206',
      gemColor: '#5EE8FF',
      gemLight: '#FFFFFF',
      irisCore: '#FFFFFF',
      irisMid: '#8CF4FF',
      irisEdge: '#00A6E0',
      cloudLight: 'rgba(135, 175, 212, 0.85)',
      cloudMid: 'rgba(54, 88, 128, 0.78)',
      cloudShadow: 'rgba(22, 38, 66, 0.72)',
      isStorm: true
    }
  };

  const LIGHTING_MODES = {
    meghshikhar_mist: { rimColor: '#CCF2FF', rimAlpha: 0.86, hairRim: '#9EE4FF' },
    celestial_cyan:   { rimColor: '#E5FBFF', rimAlpha: 0.94, hairRim: '#B5F0FF' },
    golden_boon:      { rimColor: '#FFF0A8', rimAlpha: 0.95, hairRim: '#FFE07A' },
    storm_tempest:    { rimColor: '#8AE8FF', rimAlpha: 0.98, hairRim: '#68D9FF' }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0,  upperLift: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0,  upperLift: -0.04 },
    A:    { open: 0.88, width: 1.04, round: 0.22, teeth: 0.72, upperLift: 0.28 },
    E:    { open: 0.44, width: 1.16, round: 0.0,  teeth: 0.82, upperLift: 0.22 },
    I:    { open: 0.26, width: 1.12, round: 0.0,  teeth: 0.65, upperLift: 0.14 },
    O:    { open: 0.70, width: 0.62, round: 0.95, teeth: 0.25, upperLift: 0.18 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10, upperLift: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.90, upperLift: 0.20 }
  };

  const EXPRESSIONS = {
    serene_majesty:      { browL: 0.02,  browR: 0.02,  browRaise: 0.04,  eyeOpen: 0.80, smile: 0.16, eyeGlow: 0.45 },
    compassionate_smile: { browL: -0.04, browR: -0.04, browRaise: 0.14,  eyeOpen: 0.76, smile: 0.52, eyeGlow: 0.55 },
    reverent_respect:    { browL: -0.06, browR: -0.06, browRaise: 0.08,  eyeOpen: 0.56, smile: 0.18, eyeGlow: 0.35 },
    cosmic_blessing:     { browL: 0.04,  browR: 0.04,  browRaise: 0.16,  eyeOpen: 0.88, smile: 0.34, eyeGlow: 0.92 },
    storm_fury:          { browL: 0.78,  browR: 0.78,  browRaise: -0.24, eyeOpen: 0.92, smile: -0.28,eyeGlow: 1.0 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharVayudev (v2 Cinema Overhaul)
  // --------------------------------------------------------------------------
  class CharVayudev {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.form = options.form || 'celestial_manifest';
      this.lightingMode = options.lightingMode || 'celestial_cyan';

      this.showDhwaja = options.showDhwaja !== undefined ? options.showDhwaja : true;
      this.showUttariya = options.showUttariya !== undefined ? options.showUttariya : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : true;
      this.showClouds = options.showClouds !== undefined ? options.showClouds : true;

      this.action = options.action || 'celestial_hover';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 3.8;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'serene_majesty';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.95;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.45;
      this.breathRate = options.breathRate || 1.5;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePoseForAction(this.action, 0, 0);

      // Reusable 2x Supersampled Offscreen Compositor (Eliminates X-Ray Transparency Artifacts!)
      this._bufCanvas = null;
      this._bufCtx = null;
    }

    static get STUDIO_META() {
      return {
        label: '🌬️ Pavandev (Vayudev)',
        standingHeight: 605,
        faceLocalY: -502,
        seatedFaceLocalY: -502,
        forms: [
          { id: 'celestial_manifest', label: '✨ Celestial Devta (Part 5 & 6)' },
          { id: 'wind_spirit', label: '🌬️ Ethereal Wind Spirit' },
          { id: 'storm_wrath', label: '⚡ Krodhit Storm Wrath (Part 7)' }
        ],
        actions: [
          'celestial_hover', 'materialize_wind', 'speak_reassure',
          'bestow_vardaan', 'respectful_namaskar', 'wind_embrace_swirl',
          'cosmic_wrath', 'sky_glide'
        ],
        expressions: [
          'serene_majesty', 'compassionate_smile', 'reverent_respect',
          'cosmic_blessing', 'storm_fury'
        ],
        lightings: ['meghshikhar_mist', 'celestial_cyan', 'golden_boon', 'storm_tempest'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showDhwaja', label: 'Show Vayu-Dhwaja (Wind Banner)' },
          { key: 'showUttariya', label: 'Show Floating Celestial Uttariya' },
          { key: 'showHalo', label: 'Show Prana-Chakra Divine Halo' },
          { key: 'showClouds', label: 'Show Billowing Cloud Pedestal' }
        ]
      };
    }

    // ------------------------------------------------------------------------
    // DIRECTOR CONTROLS
    // ------------------------------------------------------------------------
    setForm(formId) {
      if (FORM_PALETTES[formId]) {
        this.form = formId;
        if (formId === 'storm_wrath') {
          this.lightingMode = 'storm_tempest';
          this.expression = 'storm_fury';
        } else if (this.lightingMode === 'storm_tempest') {
          this.lightingMode = 'celestial_cyan';
          this.expression = 'serene_majesty';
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

      const smooth = MathUtils.clamp(dt * 8.0, 0.01, 1.0);
      if (this.actionBlend < 1.0) {
        this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);
      }

      const targetExpr = EXPRESSIONS[this.expression] || EXPRESSIONS.serene_majesty;
      for (const k in this._curExpr) {
        this._curExpr[k] = MathUtils.lerp(this._curExpr[k], targetExpr[k], smooth);
      }

      const lipSmooth = MathUtils.clamp(dt * 18.5, 0.05, 1.0);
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
    // 4. POSE & ACTION STATE MACHINE (HOVERING LEGS + LOCKED-BRANCH IK!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -286,             // Hovering gracefully above Billowing Cloud Pedestal!
        torsoTilt: 0.01,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,

        rUseFK: 0.0,
        rUpperArm: -0.20,
        rLowerArm: -0.04,
        rTargetX: -94,
        rTargetY: -316,
        rBendDir: -1,
        rHandPose: 'grip_dhwaja',

        lUseFK: 1.0,
        lUpperArm: 0.16,
        lLowerArm: 0.28,
        lTargetX: 152,
        lTargetY: -362,
        lBendDir: -1,
        lHandPose: 'open_serene',
        lForearmFront: false,

        // Classical Weightless Levitating Vedic Devta Legs (Hovering over Clouds!)
        rThigh: -0.14,
        rShin: -0.22,
        rFootPoint: 0.85,

        lThigh: 0.28,
        lShin: -0.16,
        lFootPoint: 0.90,

        dhwajaVisible: true,
        dhwajaWorldAng: -0.06,

        manifestAlpha: 1.0,
        boonEnergy: 0.0,
        wrathStorm: 0.0,
        windBoost: 0.0,

        namaskarFactor: 0.0,
        devotionalEyes: 0.0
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
      const hover = Math.sin(t * 1.65) * 9;
      const breath = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 0.9);
      const legDrift = Math.sin(t * 1.65 - 0.6) * 0.05;

      // Subtle weightless drift on hovering legs in all default airborne actions
      p.rThigh = -0.14 + legDrift;
      p.rShin  = -0.22 + legDrift * 1.4;
      p.lThigh = 0.28 - legDrift;
      p.lShin  = -0.16 - legDrift * 1.2;

      switch (actionName) {
        // 1. CELESTIAL HOVER — Grand Floating Devta over Billowing Clouds
        case 'celestial_hover': {
          p.hipY = -286 + hover;
          p.torsoTilt = -0.01 + sway * 0.014;
          p.chestLift = 3 + breath * 2.2;
          p.headTilt = 0.01 + Math.sin(t * 1.05) * 0.015;

          if (this.showDhwaja) {
            p.rUseFK = 0.0;
            p.rTargetX = -94 + sway * 2;
            p.rTargetY = -316 + hover * 0.85;
            p.rBendDir = -1;
            p.rHandPose = 'grip_dhwaja';
            p.dhwajaWorldAng = -0.06 + sway * 0.014;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.20;
            p.rLowerArm = -0.04;
            p.rHandPose = 'open_serene';
          }

          p.lUseFK = 1.0;
          p.lUpperArm = 0.16 + breath * 0.016;
          p.lLowerArm = p.lUpperArm + 0.14;
          p.lHandPose = 'open_serene';
          break;
        }

        // 2. MATERIALIZE FROM WIND (v2 FIXED: Clean Unified Offscreen Fade + Open Reach!)
        case 'materialize_wind': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? MathUtils.smoothstep(0, 1, (Math.sin(t * 0.62 - Math.PI / 2) + 1) * 0.5)
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.manifestAlpha = MathUtils.lerp(0.16, 1.0, prog);
          p.hipY = MathUtils.lerp(-318, -286, prog) + hover * 0.65;
          p.torsoTilt = MathUtils.lerp(-0.06, 0.0, prog);
          p.windBoost = (1.0 - prog) * 1.4 + 0.4;

          if (this.showDhwaja) {
            p.rUseFK = 0.0;
            p.rTargetX = -94;
            p.rTargetY = p.hipY - 30;
            p.rBendDir = -1;
            p.rHandPose = 'grip_dhwaja';
          }

          // Open Graceful Celestial Gesture (NO cramped jogging elbow!)
          p.lUseFK = 0.0;
          p.lTargetX = MathUtils.lerp(168, 152, prog);
          p.lTargetY = p.hipY - 78;
          p.lBendDir = -1;
          p.lHandPose = 'calm_palm';
          break;
        }

        // 3. SPEAK REASSURE (Part 5 Dialogue — "हे देवी, तुम तनिक भी भयभीत मत हो...")
        case 'speak_reassure': {
          const gest = Math.sin(t * 2.1);
          p.hipY = -286 + hover * 0.8;
          p.torsoTilt = 0.03 + gest * 0.012;
          p.chestLift = 3 + breath * 2.0;
          p.headTilt = 0.04 + Math.cos(t * 1.6) * 0.02;

          if (this.showDhwaja) {
            p.rUseFK = 0.0;
            p.rTargetX = -96;
            p.rTargetY = -316 + hover * 0.7;
            p.rBendDir = -1;
            p.rHandPose = 'grip_dhwaja';
            p.dhwajaWorldAng = -0.06;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 158 + gest * 10;
          p.lTargetY = -362 + hover * 0.6 + Math.cos(t * 2.1) * 8;
          p.lBendDir = -1;
          p.lHandPose = 'calm_palm';
          break;
        }

        // 4. BESTOW COSMIC VARDAAN (Part 6 Climax — Glowing Abhaya-Varada Boon!)
        case 'bestow_vardaan': {
          const pulse = Math.sin(t * 2.8) * 0.5 + 0.5;
          p.hipY = -296 + hover * 0.75;
          p.torsoTilt = -0.03;
          p.chestLift = 6 + breath * 2.4;
          p.headTilt = 0.02;
          p.boonEnergy = 0.85 + pulse * 0.15;
          p.windBoost = 0.55;

          if (this.showDhwaja) {
            p.rUseFK = 0.0;
            p.rTargetX = -102;
            p.rTargetY = -326 + hover * 0.7;
            p.rBendDir = -1;
            p.rHandPose = 'grip_dhwaja';
            p.dhwajaWorldAng = -0.09;
          }

          p.lUseFK = 0.0;
          p.lForearmFront = false;
          p.lTargetX = 158 + pulse * 6;
          p.lTargetY = -420 + hover * 0.5 - pulse * 6;
          p.lBendDir = -1;
          p.lHandPose = 'vardaan_palm';
          break;
        }

        // 5. RESPECTFUL NAMASKAR (Part 5 — Maryadit Adar for Mata Anjana!)
        case 'respectful_namaskar': {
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
          p.dhwajaVisible = false;
          p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.55;
          p.lForearmFront = f > 0.08;

          p.hipY = -286 + hover * 0.6;
          p.torsoTilt = MathUtils.lerp(0.0, 0.08, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.14, bow);
          p.headNodY = bow * 3.0;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.lUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f);
          p.rUpperArm = -0.18; p.rLowerArm = -0.02;
          p.lUpperArm = 0.16;  p.lLowerArm = 0.30;

          const arcOut = Math.sin(f * Math.PI) * 20;
          const heartX = 8 + bow * 3;
          const heartY = -368 + hover * 0.6 + bow * 5;

          p.rTargetX = MathUtils.lerp(-80, heartX - 3, f) - arcOut * 0.55;
          p.rTargetY = MathUtils.lerp(-276, heartY, f) + arcOut * 0.20;
          p.rBendDir = -1;
          p.rHandPose = f > 0.78 ? 'namaskar_joined' : (f > 0.35 ? 'namaskar_prep' : 'open_serene');

          p.lTargetX = MathUtils.lerp(80, heartX + 3, f) + arcOut * 0.55;
          p.lTargetY = MathUtils.lerp(-276, heartY, f) + arcOut * 0.20;
          p.lBendDir = 1;
          p.lHandPose = f > 0.78 ? 'namaskar_hidden' : (f > 0.35 ? 'namaskar_prep' : 'open_serene');
          break;
        }

        // 6. WIND EMBRACE SWIRL (Part 5 — Elemental Prana Harmony!)
        case 'wind_embrace_swirl': {
          const wave = Math.sin(t * 2.2);
          p.dhwajaVisible = false;
          p.hipY = -294 + hover;
          p.torsoTilt = -0.04;
          p.windBoost = 1.05;

          p.rUseFK = 0.0;
          p.rTargetX = -166 + wave * 8;
          p.rTargetY = -402 + hover * 0.7 - wave * 10;
          p.rBendDir = 1;
          p.rHandPose = 'open_serene';

          p.lUseFK = 0.0;
          p.lTargetX = 166 - wave * 8;
          p.lTargetY = -402 + hover * 0.7 + wave * 10;
          p.lBendDir = -1;
          p.lHandPose = 'open_serene';
          break;
        }

        // 7. COSMIC WRATH (Part 7 Cliffhanger — Halting the Breath of the Three Worlds!)
        case 'cosmic_wrath': {
          const tremor = Math.sin(t * 24) * 1.8;
          p.dhwajaVisible = false;
          p.hipY = -300 + Math.sin(t * 3.5) * 6;
          p.hipX = tremor;
          p.torsoTilt = -0.06;
          p.chestLift = 8;
          p.headTilt = -0.06;
          p.wrathStorm = 1.0;
          p.windBoost = 1.7;

          // Braced Powerful Hovering Wrath Stance Legs
          p.rThigh = -0.26; p.rShin = -0.18;
          p.lThigh = 0.32;  p.lShin = -0.08;

          p.rUseFK = 0.0;
          p.rTargetX = -104;
          p.rTargetY = -338;
          p.rBendDir = -1;
          p.rHandPose = 'fist_wrath';

          p.lUseFK = 0.0;
          p.lTargetX = 144;
          p.lTargetY = -388;
          p.lBendDir = -1;
          p.lHandPose = 'fist_wrath';
          break;
        }

        // 8. SKY GLIDE (Majestic High-Altitude Flight!)
        case 'sky_glide': {
          p.hipY = -308 + Math.sin(t * 2.8) * 10;
          p.torsoTilt = 0.18;
          p.headTilt = -0.10;
          p.windBoost = 1.3;

          // Sleek trailing levitation flight legs
          p.rThigh = -0.34; p.rShin = -0.68; p.rFootPoint = 1.0;
          p.lThigh = -0.14; p.lShin = -0.52; p.lFootPoint = 1.0;

          if (this.showDhwaja) {
            p.rUseFK = 0.0;
            p.rTargetX = -98;
            p.rTargetY = -336;
            p.rBendDir = -1;
            p.rHandPose = 'grip_dhwaja';
            p.dhwajaWorldAng = -0.22;
          }
          p.lUseFK = 1.0;
          p.lUpperArm = -0.14;
          p.lLowerArm = 0.16;
          p.lHandPose = 'open_serene';
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER DRAW WITH 2x OFFSCREEN COMPOSITING (ZERO X-RAY ARTIFACTS!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const formPal = FORM_PALETTES[this.form] || FORM_PALETTES.celestial_manifest;
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.celestial_cyan;
      const pal = { ...formPal, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const finalAlpha = MathUtils.clamp(pal.bodyAlpha * p.manifestAlpha, 0.08, 1.0);
      const isStormNow = pal.isStorm || p.wrathStorm > 0.5;
      const totalWind = Math.max(0.45, this.windStrength) + p.windBoost + (isStormNow ? 0.9 : 0);

      // Compute Core Skeleton Landmarks
      const torsoLen = 158;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt);
      const cosT = Math.cos(p.torsoTilt);

      const chestCenter = {
        x: hip.x + sinT * (torsoLen * 0.70),
        y: hip.y - cosT * (torsoLen * 0.70) - p.chestLift * 0.4
      };
      const neckBase = {
        x: hip.x + sinT * torsoLen,
        y: hip.y - cosT * torsoLen - p.chestLift
      };
      const headPivot = {
        x: neckBase.x + sinT * 26,
        y: neckBase.y - cosT * 26 + p.headNodY
      };
      const lShoulder = {
        x: neckBase.x + cosT * 54 - sinT * 16,
        y: neckBase.y + sinT * 54 + cosT * 16
      };
      const rShoulder = {
        x: neckBase.x - cosT * 58 - sinT * 14,
        y: neckBase.y - sinT * 58 + cosT * 14
      };

      const upperArmLen = 88;
      const lowerArmLen = 82;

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

      const rig = {
        torsoLen, hip, chestCenter, neckBase, headPivot,
        lShoulder, rShoulder, armL, armR, totalWind, isStormNow
      };

      const auraLevel = Math.max(this.auraIntensity, p.boonEnergy * 0.9, isStormNow ? 0.9 : 0.35);

      // 1. COSMIC WIND AURA & PRANA-CHAKRA MANDALA HALO (Always Luminous!)
      this._drawCelestialWindAuraBack(ctx, hip, chestCenter, pal, auraLevel, isStormNow, t);
      if (this.showHalo) {
        this._drawPranaChakraHalo(ctx, { x: headPivot.x, y: headPivot.y - 44 }, pal, isStormNow, t);
      }

      // 2. BACK LAYER OF BILLOWING CELESTIAL CLOUD PEDESTAL (Behind Hovering Feet!)
      if (this.showClouds) {
        this._drawCloudPedestalBack(ctx, hip.x, pal, isStormNow, t);
      }

      // 3. UNIFIED CHARACTER BODY RENDERING
      //    PRO STUDIO FIX: Whenever finalAlpha < 0.99 ('wind_spirit' / 'materialize_wind'),
      //    render 100% solid onto 2x Supersampled Offscreen Canvas -> blit cleanly at finalAlpha!
      //    ELIMINATES 100% of X-ray overlap & dark hair bleeding through face!
      if (finalAlpha < 0.99 && typeof document !== 'undefined') {
        const bw = 1100, bh = 900;
        const ox = 550, oy = 760;
        const dpr = 2; // 2x supersampling keeps 4.6x face close-ups razor sharp!
        if (!this._bufCanvas) {
          this._bufCanvas = document.createElement('canvas');
          this._bufCanvas.width = bw * dpr;
          this._bufCanvas.height = bh * dpr;
          this._bufCtx = this._bufCanvas.getContext('2d');
        }
        const bctx = this._bufCtx;
        bctx.setTransform(1, 0, 0, 1, 0, 0);
        bctx.clearRect(0, 0, bw * dpr, bh * dpr);
        bctx.save();
        bctx.scale(dpr, dpr);
        bctx.translate(ox, oy);
        this._renderCompleteBodySolid(bctx, rig, pal, p, t);
        bctx.restore();

        ctx.save();
        ctx.globalAlpha = finalAlpha;
        ctx.drawImage(this._bufCanvas, -ox, -oy, bw, bh);
        ctx.restore();
      } else {
        this._renderCompleteBodySolid(ctx, rig, pal, p, t);
      }

      // 4. FRONT BILLOWING CLOUD WISPS & SWIRLING WIND RINGS AROUND HOVERING ANKLES!
      if (this.showClouds) {
        this._drawCloudPedestalFront(ctx, hip.x, pal, isStormNow, t);
      }

      // 5. FOREGROUND ELEMENTAL VFX: SWIRLING WIND RIBBONS, VARDAAN BOON WAVES OR WRATH LIGHTNING!
      this._drawForegroundWindVFX(ctx, hip, chestCenter, armL.end, pal, totalWind, p.boonEnergy, isStormNow, t);

      ctx.restore();
    }

    // Renders the Complete Solid Character Hierarchy (Cleanly Z-Ordered: Torso -> Dhoti + Mekhala ON TOP!)
    _renderCompleteBodySolid(ctx, rig, pal, p, t) {
      const { torsoLen, hip, chestCenter, headPivot, lShoulder, rShoulder, armL, armR, totalWind, isStormNow } = rig;
      const dhwajaActive = this.showDhwaja && p.dhwajaVisible;

      // A. FLOATING GRACEFUL CLASSICAL DOUBLE-LOOP UTTARIYA (Behind Shoulders & Flowing Smoothly!)
      if (this.showUttariya) {
        this._drawGracefulCelestialUttariya(ctx, rShoulder, lShoulder, hip, pal, totalWind, t);
      }

      // B. LUSH LAYERED MASCULINE WIND-SWEPT CELESTIAL BACK HAIR (Zero Sharp Spikes!)
      this._drawCelestialHairBack(ctx, headPivot, p.torsoTilt + p.headTilt, pal, totalWind, t);

      // C. FAR/LEFT ARM (Split only during Respectful Namaskar!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        this._drawSeamlessDevtaArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.namaskarFactor);
      }

      // D. OPTION A: HOVERING SCULPTED SEAMLESS DIVINE LEGS, GOLDEN NUPUR ANKLETS & CELESTIAL FEET!
      this._drawHoveringDevtaLegs(ctx, hip, p, pal);

      // E. UNIFIED LEAN-STATUESQUE VEDIC DEVTA NECK & TORSO (Drawn BEFORE Dhoti/Mekhala!)
      this._drawUnifiedDevtaTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // F. ROYAL SAPPHIRE-TEAL PLEATED DHOTI + ORNATE GOLDEN RATNA-MEKHALA BELT ON TOP OF WAIST!
      this._drawCelestialDhotiAndMekhala(ctx, hip, p, pal, totalWind, t);

      // G. AGELESS CHISELED VEDIC DEVTA HEAD (Individual Faceted Sapphire Crown Gems!)
      this._drawCelestialDevtaHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, isStormNow, totalWind, t, p.devotionalEyes);

      // H. LEFT FOREARM IN FRONT OF CHEST (Respectful Namaskar ONLY!)
      if (p.lForearmFront) {
        const lHandNow = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, lHandNow, hip.x, pal, true, p.namaskarFactor);
      }

      // I. NEAR/RIGHT ARM (Matched Body-Space Skin Gradient -> Seamless Chest Merge!)
      const rHandDuringArm = p.namaskarFactor > 0.78
        ? 'none'
        : (dhwajaActive ? 'grip_dhwaja_back' : p.rHandPose);
      this._drawSeamlessDevtaArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHandDuringArm, hip.x, pal, false, p.namaskarFactor);

      // J. 3-LAYER PHYSICALLY GRIPPED VAYU-DHWAJA (SACRED WIND BANNER STAFF!)
      if (dhwajaActive) {
        this._drawVayuDhwajaStaff(ctx, armR.end, p.dhwajaWorldAng, pal, totalWind, t);
        this._drawDhwajaGripFingersOverlay(ctx, armR.end, p.dhwajaWorldAng, pal);
      }

      // K. UNIFIED JOINED RESPECTFUL DEVTA NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        const jx = (armR.end.x + armL.end.x) * 0.5;
        const jy = (armR.end.y + armL.end.y) * 0.5;
        this._drawUnifiedDevtaNamaskar(ctx, jx, jy, p.torsoTilt, pal);
      }
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS LEAN-ATHLETIC DEVTA ARM ENGINE (BODY-SPACE SEAMLESS SHADING!)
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
        -wMid1 * (bulgeDir < 0 ? 1.10 : 0.95), len * 0.28,
        -wMid2 * (bulgeDir < 0 ? 1.05 : 0.95), len * 0.68,
        -wEnd, len
      );
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(
        wMid2 * (bulgeDir > 0 ? 1.06 : 0.95), len * 0.68,
        wMid1 * (bulgeDir > 0 ? 1.12 : 0.95), len * 0.28,
        wStart, 0
      );
      ctx.closePath();
      ctx.restore();
    }

    // Anchored in Character Torso-Space so Front Shoulder matches Torso Skin 100% seamlessly!
    _makeDevtaSkinGrad(ctx, bodyCenterX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyCenterX - span, refY - 22, bodyCenterX + span, refY + 26);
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

    _strokeShoulderOuterOnly(ctx, shoulder, elbow, deltoidR, isBack) {
      const uDx = elbow.x - shoulder.x, uDy = elbow.y - shoulder.y;
      const uAng = Math.atan2(uDy, uDx);
      ctx.beginPath();
      if (!isBack) ctx.arc(shoulder.x, shoulder.y, deltoidR, Math.PI * 0.55, Math.PI * 1.56);
      else ctx.arc(shoulder.x, shoulder.y, deltoidR, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();

      const len = Math.hypot(uDx, uDy) || 1;
      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(uAng - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-20.5, 4);
      ctx.bezierCurveTo(-22, len * 0.28, -18, len * 0.68, -14.5, len);
      ctx.moveTo(19, 20);
      ctx.bezierCurveTo(23.5, len * 0.36, 19.5, len * 0.68, 14.5, len);
      ctx.stroke();
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, shoulder, elbow, upperAng, bodyX, pal, isBack) {
      const shR = 20, elR = 14.5;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeDevtaSkinGrad(ctx, bodyX, shoulder.y, 85, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, shoulder, elbow, shR, 21.5, 18, elR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const kx = MathUtils.lerp(shoulder.x, elbow.x, 0.44);
      const ky = MathUtils.lerp(shoulder.y, elbow.y, 0.44);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(-upperAng);
      this._drawVedicKeyur(ctx, 0, 0, 42, pal);
      ctx.restore();
    }

    _drawArmForearmOnly(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, bodyX, pal, isBack, namaskarFactor = 0) {
      const elR = 14.5, wrR = 9.8;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, elbow, wrist, elR, 17.5, 13.5, wrR, 1);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeDevtaSkinGrad(ctx, bodyX, shoulder.y, 85, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.2, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.2, 17.7, 13.7, wrR + 0.2, 1);
      ctx.fill();
      ctx.restore();

      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.86);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.86);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-lowerAng);
      this._drawCelestialGoldBand(ctx, 0, 0, 23, 10, true, pal);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawDevtaHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    _drawSeamlessDevtaArm(ctx, shoulder, elbow, wrist, upperAng, lowerAng, handPose, bodyX, pal, isBack, namaskarFactor = 0) {
      const shR = isBack ? 19.5 : 21;
      const elR = 14.5;
      const wrR = 9.8;

      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      this._strokeShoulderOuterOnly(ctx, shoulder, elbow, shR, isBack);
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 17.5, 13.5, wrR, 1);
      ctx.stroke();
      ctx.restore();

      const fill = this._makeDevtaSkinGrad(ctx, bodyX, shoulder.y, 85, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(shoulder.x, shoulder.y, shR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, shoulder, elbow, shR - 0.2, 21.8, 18.2, elR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(elbow.x, elbow.y, elR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, elbow, wrist, elR + 0.2, 17.7, 13.7, wrR + 0.2, 1);
      ctx.fill();
      ctx.restore();

      // Subtle Natural Delto-Pectoral Groove on Front Shoulder
      if (!isBack) {
        ctx.save();
        ctx.strokeStyle = pal.skinDeepShadow;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(shoulder.x + 14, shoulder.y - 10);
        ctx.quadraticCurveTo(shoulder.x + 20, shoulder.y + 4, shoulder.x + 15, shoulder.y + 19);
        ctx.stroke();
        ctx.restore();
      }

      const fDx = wrist.x - elbow.x, fDy = wrist.y - elbow.y;
      const fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, elbow, wrist, elR, 17.5, 13.5, wrR, 1);
      ctx.clip();
      ctx.translate(elbow.x, elbow.y);
      ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.24 : 0.16;
      ctx.beginPath();
      ctx.moveTo(-22, -6); ctx.lineTo(-6, -6);
      ctx.bezierCurveTo(-10, fLen * 0.35, -8, fLen * 0.72, -5, fLen + 6);
      ctx.lineTo(-22, fLen + 6); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.55;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(13, 10);
        ctx.quadraticCurveTo(15, fLen * 0.45, 9, fLen - 10);
        ctx.stroke();
      }
      ctx.restore();

      const kx = MathUtils.lerp(shoulder.x, elbow.x, 0.44);
      const ky = MathUtils.lerp(shoulder.y, elbow.y, 0.44);
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(-upperAng);
      this._drawVedicKeyur(ctx, 0, 0, 43, pal);
      ctx.restore();

      const cx = MathUtils.lerp(elbow.x, wrist.x, 0.86);
      const cy = MathUtils.lerp(elbow.y, wrist.y, 0.86);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-lowerAng);
      this._drawCelestialGoldBand(ctx, 0, 0, 23, 10, true, pal);
      ctx.restore();

      if (handPose && handPose !== 'none') {
        this._drawDevtaHand(ctx, wrist, lowerAng, handPose, pal, isBack, namaskarFactor);
      }
    }

    // ------------------------------------------------------------------------
    // 7. OPTION A: HOVERING SCULPTED SEAMLESS DEVTA LEGS, GOLDEN ANKLETS & FEET
    // ------------------------------------------------------------------------
    _drawHoveringDevtaLegs(ctx, hip, p, pal) {
      const thighLen = 114;
      const shinLen = 112;

      const rHip = { x: hip.x - 24, y: hip.y + 8 };
      const lHip = { x: hip.x + 24, y: hip.y + 8 };

      const rKnee = { x: rHip.x + Math.sin(p.rThigh) * thighLen, y: rHip.y + Math.cos(p.rThigh) * thighLen };
      const rAnkle = { x: rKnee.x + Math.sin(p.rShin) * shinLen, y: rKnee.y + Math.cos(p.rShin) * shinLen };

      const lKnee = { x: lHip.x + Math.sin(p.lThigh) * thighLen, y: lHip.y + Math.cos(p.lThigh) * thighLen };
      const lAnkle = { x: lKnee.x + Math.sin(p.lShin) * shinLen, y: lKnee.y + Math.cos(p.lShin) * shinLen };

      this._drawSeamlessDevtaLeg(ctx, lHip, lKnee, lAnkle, p.lThigh, p.lShin, p.lFootPoint, hip.x, pal, true);
      this._drawSeamlessDevtaLeg(ctx, rHip, rKnee, rAnkle, p.rThigh, p.rShin, p.rFootPoint, hip.x, pal, false);
    }

    _drawSeamlessDevtaLeg(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footPoint, bodyX, pal, isBack) {
      const kneeR = 16.5;
      const ankleR = 10.2;

      // PASS 1: Sleek Outer Contour
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 3.8;
      ctx.lineJoin = 'round';
      this._buildSegmentPath(ctx, hipPt, kneePt, 27, 28, 20, kneeR, 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2);
      ctx.stroke();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 21.5, 14.5, ankleR, -1);
      ctx.stroke();
      ctx.restore();

      // PASS 2: Seamless Continuous Skin Fill (Zero knee cuts!)
      const fill = this._makeDevtaSkinGrad(ctx, bodyX, kneePt.y, 85, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      this._buildSegmentPath(ctx, hipPt, kneePt, 27.2, 28.2, 20.2, kneeR + 0.4, 1);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2);
      ctx.fill();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR + 0.3, 21.7, 14.7, ankleR + 0.2, -1);
      ctx.fill();
      ctx.restore();

      // PASS 3: Clipped Contour-Following Calf Shading + Subtle Sun Rim
      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y;
      const sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save();
      this._buildSegmentPath(ctx, kneePt, anklePt, kneeR, 21.5, 14.5, ankleR, -1);
      ctx.clip();
      ctx.translate(kneePt.x, kneePt.y);
      ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath();
      ctx.moveTo(-30, -6); ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-13, sLen * 0.28, -11, sLen * 0.62, -5, sLen + 6);
      ctx.lineTo(-30, sLen + 6); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.55;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(14, 10);
        ctx.quadraticCurveTo(16, sLen * 0.48, 9, sLen - 10);
        ctx.stroke();
      }
      ctx.restore();

      // Ornate Golden Nupur (Celestial Anklet with Aqua-Sapphire Jewel!)
      const ankX = MathUtils.lerp(kneePt.x, anklePt.x, 0.89);
      const ankY = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save();
      ctx.translate(ankX, ankY);
      ctx.rotate(-shinAng);
      this._drawCelestialGoldBand(ctx, 0, 0, 24, 10, true, pal);
      ctx.restore();

      // Graceful Hovering Weightless Bare Celestial Foot (Gently Pointed over Clouds!)
      ctx.save();
      ctx.translate(anklePt.x, anklePt.y);
      ctx.rotate(-shinAng + 0.55 * footPoint);

      const footFill = this._makeDevtaSkinGrad(ctx, 10, 10, 42, pal, isBack);
      ctx.fillStyle = footFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-9.5, -2);
      ctx.quadraticCurveTo(-13, 10, -7, 19);
      ctx.quadraticCurveTo(7, 25, 34, 27);
      ctx.quadraticCurveTo(38, 21, 27, 13);
      ctx.quadraticCurveTo(16, 4, 9.5, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.outline;
      ctx.globalAlpha = 0.52;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(27, 17.5); ctx.lineTo(31, 24);
      ctx.moveTo(22, 18.5); ctx.lineTo(25.5, 24.5);
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. ROYAL SAPPHIRE-TEAL PLEATED DHOTI + VISIBLE RATNA-MEKHALA BELT ON TOP!
    // ------------------------------------------------------------------------
    _drawCelestialDhotiAndMekhala(ctx, hip, p, pal, wind, t) {
      ctx.save();
      const wave = Math.sin(t * 3.4) * (9 + wind * 5) * this.windDirection;
      const thighLen = 114;
      const rKneeX = (hip.x - 24) + Math.sin(p.rThigh) * thighLen;
      const rKneeY = (hip.y + 8) + Math.cos(p.rThigh) * thighLen;
      const lKneeX = (hip.x + 24) + Math.sin(p.lThigh) * thighLen;
      const lKneeY = (hip.y + 8) + Math.cos(p.lThigh) * thighLen;

      const dg = ctx.createLinearGradient(hip.x - 62, hip.y, hip.x + 62, hip.y + 135);
      dg.addColorStop(0, pal.dhotiDeep);
      dg.addColorStop(0.32, pal.dhotiShadow);
      dg.addColorStop(0.72, pal.dhotiBase);
      dg.addColorStop(1, pal.dhotiLight);

      // Far/Left Royal Sapphire Thigh Wrap
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 4, hip.y - 4);
      ctx.lineTo(hip.x + 48, hip.y - 4);
      ctx.bezierCurveTo(hip.x + 66, hip.y + 38, lKneeX + 30, lKneeY - 10, lKneeX + 22, lKneeY + 28);
      ctx.quadraticCurveTo(lKneeX - 6, lKneeY + 34, hip.x + 2, hip.y + 72);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Near/Right Royal Sapphire Thigh Wrap (Seals outer hip completely!)
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 50, hip.y - 4);
      ctx.lineTo(hip.x + 12, hip.y - 4);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 58, rKneeX + 18, rKneeY + 26);
      ctx.quadraticCurveTo(rKneeX - 12, rKneeY + 34, rKneeX - 28, rKneeY + 18);
      ctx.bezierCurveTo(hip.x - 68, hip.y + 44, hip.x - 60, hip.y + 14, hip.x - 50, hip.y - 4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 3.8;
      ctx.stroke();
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Hip-Hugging Draped Celestial Waist Collar
      const waistG = ctx.createLinearGradient(hip.x - 50, hip.y, hip.x + 48, hip.y + 36);
      waistG.addColorStop(0, pal.dhotiShadow);
      waistG.addColorStop(0.5, pal.dhotiBase);
      waistG.addColorStop(1, pal.dhotiLight);
      ctx.fillStyle = waistG;
      ctx.beginPath();
      ctx.moveTo(hip.x - 50, hip.y - 2);
      ctx.lineTo(hip.x + 48, hip.y - 2);
      ctx.quadraticCurveTo(hip.x + 45, hip.y + 28, hip.x, hip.y + 40);
      ctx.quadraticCurveTo(hip.x - 46, hip.y + 28, hip.x - 50, hip.y - 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.dhotiDeep;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hip.x - 42, hip.y + 8);  ctx.quadraticCurveTo(hip.x, hip.y + 22, hip.x + 42, hip.y + 8);
      ctx.moveTo(hip.x - 38, hip.y + 18); ctx.quadraticCurveTo(hip.x, hip.y + 34, hip.x + 38, hip.y + 18);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Billowing Central Pleated Celestial Kachha (Waving smoothly in mountain sky breeze!)
      const kg = ctx.createLinearGradient(hip.x - 16, hip.y, hip.x + 20 + wave, hip.y + 168);
      kg.addColorStop(0, pal.scarfLight);
      kg.addColorStop(0.42, pal.dhotiLight);
      kg.addColorStop(0.82, pal.dhotiBase);
      kg.addColorStop(1, pal.dhotiShadow);

      ctx.fillStyle = kg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 15, hip.y + 2);
      ctx.lineTo(hip.x + 16, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 78, hip.x + 16 + wave, hip.y + 160);
      ctx.quadraticCurveTo(hip.x + wave * 1.05, hip.y + 174, hip.x - 14 + wave * 0.9, hip.y + 156);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.35, hip.y + 78, hip.x - 15, hip.y + 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep;
      ctx.lineWidth = 3.6;
      ctx.stroke();
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // ORNATE GOLDEN RATNA-MEKHALA WAISTBAND — 100% VISIBLE ON TOP OF WAIST!
      this._drawCelestialMekhala(ctx, hip.x, hip.y - 4, 98, pal, t);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. UNIFIED LIVING-IVORY SCULPTED VEDIC DEVTA TORSO & NECK
    // ------------------------------------------------------------------------
    _drawUnifiedDevtaTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save();
      ctx.translate(hip.x, hip.y);
      ctx.rotate(tilt);

      const topY = -(torsoLen + chestLift);
      const headY = topY - 26;
      const waistW = 40;
      const chestW = 62;
      const neckW = 19.5;

      const skinGrad = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      skinGrad.addColorStop(0, pal.skinCelShadow);
      skinGrad.addColorStop(0.32, pal.skinBase);
      skinGrad.addColorStop(0.84, pal.skinWarm);
      skinGrad.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 12);
      ctx.bezierCurveTo(-waistW - 5, -42, -chestW - 6, -98, -chestW, topY + 18);
      ctx.bezierCurveTo(-46, topY - 2, -26, topY - 6, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(26, topY - 6, 44, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -96, waistW + 4, -40, waistW - 2, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();

      // Cast Chin Shadow on Neck
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.36;
      ctx.beginPath();
      ctx.ellipse(1, headY + 5, 24, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Left-Side Sculptural Ribcage Cel-Shadow (Gives true 3D living depth — NO flat paper white!)
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.50;
      ctx.beginPath();
      ctx.moveTo(-chestW - 10, topY - 10); ctx.lineTo(-22, topY - 10);
      ctx.bezierCurveTo(-40, topY + 36, -42, -78, -22, 16);
      ctx.lineTo(-chestW - 10, 16); ctx.closePath();
      ctx.fill();

      // Sculpted Pectoral Underside Shadows & Lean Athletic Core Shading!
      const pecY = topY + 58;
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.moveTo(-48, pecY - 8); ctx.quadraticCurveTo(-22, pecY + 12, -2, pecY + 2); ctx.quadraticCurveTo(-22, pecY + 4, -48, pecY - 8);
      ctx.moveTo(50, pecY - 8);  ctx.quadraticCurveTo(24, pecY + 12, 4, pecY + 2);   ctx.quadraticCurveTo(24, pecY + 4, 50, pecY - 8);
      ctx.fill();

      ctx.strokeStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.34;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-42, pecY - 4); ctx.quadraticCurveTo(-20, pecY + 10, -2, pecY + 1);
      ctx.moveTo(44, pecY - 4);  ctx.quadraticCurveTo(22, pecY + 10, 4, pecY + 1);
      ctx.moveTo(1, topY + 26);  ctx.lineTo(1, -14);
      ctx.moveTo(-20, -68); ctx.quadraticCurveTo(-21, -42, -16, -14);
      ctx.moveTo(22, -68);  ctx.quadraticCurveTo(23, -42, 18, -14);
      ctx.moveTo(-5, topY + 14); ctx.quadraticCurveTo(-22, topY + 10, -44, topY + 18);
      ctx.moveTo(6, topY + 14);  ctx.quadraticCurveTo(22, topY + 10, 42, topY + 18);
      ctx.stroke();

      // Luminous Celestial Rim-Light along Lit Right Edge
      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.80;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(19, headY + 4);
      ctx.bezierCurveTo(28, topY - 4, 46, topY + 2, chestW - 3, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -94, waistW + 2, -40, waistW - 2, 6);
      ctx.stroke();
      ctx.restore();

      // Golden-Pearl Sacred Yajnopavita (Divine Janeu)
      ctx.save();
      ctx.strokeStyle = '#FFF6CF';
      ctx.lineWidth = 2.1;
      ctx.shadowColor = 'rgba(0, 165, 220, 0.32)';
      ctx.shadowBlur = 4;
      for (let s = 0; s < 3; s++) {
        const off = s * 1.9;
        ctx.beginPath();
        ctx.moveTo(-26 + off, topY + 1);
        ctx.bezierCurveTo(-14 + off, topY + 46, 16 + off, -78, waistW - 5, 2 + off);
        ctx.stroke();
      }
      ctx.restore();

      this._drawCelestialNecklaces(ctx, 1, topY + 10, pal, t);
      ctx.restore();
    }

    _drawCelestialNecklaces(ctx, cx, cy, pal, t) {
      ctx.save();
      const goldG = ctx.createLinearGradient(cx - 34, cy, cx + 34, cy + 36);
      goldG.addColorStop(0, pal.goldDark);
      goldG.addColorStop(0.28, pal.goldMid);
      goldG.addColorStop(0.54, pal.goldBright);
      goldG.addColorStop(0.82, pal.goldMid);
      goldG.addColorStop(1, pal.goldDark);

      const count = 15;
      for (let i = 0; i < count; i++) {
        const f = i / (count - 1);
        const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, f);
        const bx = cx + Math.cos(a) * 38;
        const by = cy + 6 + Math.sin(a) * 52;
        ctx.fillStyle = i % 3 === 1 ? pal.gemColor : '#FFFDF8';
        ctx.strokeStyle = pal.goldDark;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(bx, by, i % 3 === 1 ? 3.8 : 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.strokeStyle = goldG;
      ctx.lineWidth = 7.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cx, cy, 29, Math.PI * 0.14, Math.PI * 0.86);
      ctx.stroke();
      ctx.strokeStyle = pal.goldDark;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      const px = cx, py = cy + 30;
      ctx.fillStyle = goldG;
      ctx.beginPath();
      ctx.moveTo(px, py - 8); ctx.lineTo(px + 9.5, py + 3);
      ctx.lineTo(px, py + 14); ctx.lineTo(px - 9.5, py + 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.gemColor;
      ctx.beginPath();
      ctx.arc(px, py + 3, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. GRACEFUL CLASSICAL DOUBLE-LOOP S-WAVE CELESTIAL UTTARIYA (NO 45° STRAPS!)
    // ------------------------------------------------------------------------
    _drawGracefulCelestialUttariya(ctx, rShoulder, lShoulder, hip, pal, wind, t) {
      ctx.save();

      // Upper Angelic Sky-Silk Arch Behind Neck & Shoulders
      const archLift = Math.sin(t * 2.2) * 8;
      const archG = ctx.createLinearGradient(rShoulder.x - 40, rShoulder.y - 40, lShoulder.x + 40, lShoulder.y + 40);
      archG.addColorStop(0, pal.scarfShadow);
      archG.addColorStop(0.5, pal.scarfLight);
      archG.addColorStop(1, pal.scarfShadow);

      ctx.strokeStyle = archG;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rShoulder.x - 20, rShoulder.y + 18);
      ctx.bezierCurveTo(
        rShoulder.x - 42, rShoulder.y - 52 + archLift,
        lShoulder.x + 42, lShoulder.y - 52 - archLift,
        lShoulder.x + 20, lShoulder.y + 18
      );
      ctx.stroke();
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Graceful Classical S-Loop Flowing Silk Ribbons (Dropping softly around elbows -> undulating outward!)
      const drawGracefulSilkRibbon = (sx, sy, sideDir, phase) => {
        const steps = 16;
        const spine = [], topPts = [], botPts = [];
        const reachX = sideDir * (142 + Math.min(wind, 2.0) * 44);

        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          // Deep graceful classical Devta drape: dips down like a velvet loop, then billows gently upward-outward!
          const dipCurve = Math.sin(u * Math.PI * 0.92) * 108 + u * 68;
          const waveY = Math.sin(u * 5.0 - t * (3.0 + wind * 0.9) + phase) * (10 + wind * 8) * Math.pow(u, 0.85);
          const px = sx + reachX * Math.pow(u, 0.95) + sideDir * Math.sin(u * Math.PI * 1.4) * 18;
          const py = sy + dipCurve + waveY;
          const hw = MathUtils.lerp(12, 23, u) * (0.82 + 0.18 * Math.cos(u * 4.8 - t * 1.8));
          spine.push({ x: px, y: py, hw });
        }
        for (let i = 0; i <= steps; i++) {
          const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(steps, i + 1)];
          const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
          const nx = -ty / mag, ny = tx / mag;
          topPts.push({ x: spine[i].x + nx * spine[i].hw, y: spine[i].y + ny * spine[i].hw });
          botPts.push({ x: spine[i].x - nx * spine[i].hw, y: spine[i].y - ny * spine[i].hw });
        }

        const tg = ctx.createLinearGradient(sx, sy, spine[steps].x, spine[steps].y);
        tg.addColorStop(0, pal.scarfBase);
        tg.addColorStop(0.50, pal.scarfLight);
        tg.addColorStop(1, pal.scarfShadow);

        ctx.fillStyle = tg;
        ctx.beginPath();
        ctx.moveTo(topPts[0].x, topPts[0].y);
        for (let i = 1; i <= steps; i++) {
          ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
        }
        ctx.lineTo(topPts[steps].x, topPts[steps].y);
        ctx.quadraticCurveTo(spine[steps].x + sideDir * 8, spine[steps].y + 4, botPts[steps].x, botPts[steps].y);
        for (let i = steps - 1; i >= 0; i--) {
          ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.goldMid;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Delicate Golden Pearl Jhalar at Uttariya Silk Hem
        for (let k = 0; k < 4; k++) {
          const f = (k + 0.5) / 4;
          const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f);
          const by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
          ctx.fillStyle = pal.goldBright;
          ctx.strokeStyle = pal.goldDark;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(bx + sideDir * 4, by + 3, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      };

      drawGracefulSilkRibbon(rShoulder.x - 16, rShoulder.y + 18, -1, 0.0);
      drawGracefulSilkRibbon(lShoulder.x + 16, lShoulder.y + 18, 1, 1.8);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. LUSH LAYERED MASCULINE BACK HAIR (ZERO SHARP SPIKES BEHIND EAR!)
    // ------------------------------------------------------------------------
    _drawCelestialHairBack(ctx, headPivot, headAng, pal, wind, t) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng * 0.45);

      const dir = this.windDirection;
      // Smooth Soft-Tapered Masculine Waves Tucked Cleanly Behind Neck & Shoulders!
      const drawSoftLock = (ox, oy, w, len, phase, col) => {
        const sway = Math.sin(t * (3.2 + wind) + phase) * (5 + wind * 6);
        const push = dir * (10 + Math.min(wind, 2.0) * 18);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(ox - w * 0.5, oy);
        ctx.bezierCurveTo(ox - w * 0.6 + push * 0.35, oy + len * 0.4, ox - w * 0.3 + push * 0.8 + sway * 0.5, oy + len * 0.78, ox + push + sway, oy + len);
        ctx.quadraticCurveTo(ox + w * 0.35 + push * 0.9 + sway * 0.8, oy + len + 4, ox + w * 0.45 + push * 0.65, oy + len * 0.7);
        ctx.bezierCurveTo(ox + w * 0.55 + push * 0.3, oy + len * 0.38, ox + w * 0.5, oy, ox + w * 0.5, oy);
        ctx.closePath();
        ctx.fill();
      };

      drawSoftLock(-14, -40, 26, 66, 0.0, pal.hairDark);
      drawSoftLock(0,   -42, 32, 74, 0.8, pal.hairMid);
      drawSoftLock(14,  -40, 24, 62, 1.6, pal.hairDark);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 12. AGELESS CHISELED VEDIC DEVTA HEAD + FIXED FACETED SAPPHIRE CROWN!
    // ------------------------------------------------------------------------
    _drawCelestialDevtaHead(ctx, headPivot, headAng, pal, isStorm, wind, t, devotionalEyes = 0) {
      ctx.save();
      ctx.translate(headPivot.x, headPivot.y);
      ctx.rotate(headAng);

      this._drawDevtaEarAndKundal(ctx, -29, -32, -1, headAng, pal, t);
      this._drawDevtaEarAndKundal(ctx, 29, -32, 1, headAng, pal, t);

      const faceG = ctx.createLinearGradient(-30, -58, 32, -10);
      faceG.addColorStop(0, pal.skinCelShadow);
      faceG.addColorStop(0.30, pal.skinBase);
      faceG.addColorStop(0.84, pal.skinWarm);
      faceG.addColorStop(1, pal.skinWarm);

      ctx.fillStyle = faceG;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.95;

      ctx.beginPath();
      ctx.moveTo(0, -72);
      ctx.bezierCurveTo(25, -72, 31, -54, 30, -34);
      ctx.bezierCurveTo(29, -18, 22, -4, 12, 4);
      ctx.quadraticCurveTo(1, 9, -10, 4);
      ctx.bezierCurveTo(-21, -4, -29, -18, -29, -34);
      ctx.bezierCurveTo(-30, -54, -24, -72, 0, -72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.clip();
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(-34, -74); ctx.lineTo(-14, -74);
      ctx.bezierCurveTo(-21, -42, -20, -14, -6, 12);
      ctx.lineTo(-34, 12); ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.rimColor;
      ctx.globalAlpha = pal.rimAlpha * 0.80;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(27, -46);
      ctx.bezierCurveTo(30, -32, 28, -12, 12, 4);
      ctx.stroke();
      ctx.restore();

      this._drawVedicNose(ctx, pal);
      this._drawDevtaLips(ctx, pal, devotionalEyes);
      this._drawCelestialEyesAndBrows(ctx, pal, isStorm, t, devotionalEyes);
      this._drawVayuTilak(ctx, pal, isStorm);
      this._drawHairlineAndRatnaMukut(ctx, pal, t);

      ctx.restore();
    }

    _drawDevtaEarAndKundal(ctx, ex, ey, side, headAng, pal, t) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.bezierCurveTo(side * 9, -13, side * 10, -2, side * 7, 8);
      ctx.quadraticCurveTo(side * 3, 13, -side * 1, 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const swing = -headAng * 0.55 + Math.sin(t * 3.4 + side) * 0.06;
      ctx.save();
      ctx.translate(side * 3.5, 11);
      ctx.rotate(swing);
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.arc(0, 7, 7.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = pal.goldDark;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.fillStyle = pal.gemColor;
      ctx.beginPath();
      ctx.arc(0, 15.5, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    _drawVedicNose(ctx, pal) {
      ctx.save();
      const nx = 1.5, ny = -24;
      ctx.fillStyle = pal.skinCelShadow;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.moveTo(nx - 2.0, ny - 15);
      ctx.lineTo(nx - 5.8, ny + 0.5);
      ctx.quadraticCurveTo(nx - 1.5, ny + 3.8, nx + 1.5, ny + 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = pal.skinWarm;
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(nx + 0.4, ny - 14); ctx.lineTo(nx + 1.5, ny);
      ctx.stroke();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.55;
      ctx.beginPath();
      ctx.moveTo(nx - 6.2, ny + 0.4);
      ctx.quadraticCurveTo(nx - 3.0, ny + 3.8, nx + 0.8, ny + 2.5);
      ctx.quadraticCurveTo(nx + 4.8, ny + 3.6, nx + 6.8, ny + 0.2);
      ctx.stroke();
      ctx.restore();
    }

    _drawDevtaLips(ctx, pal, devotionalBoost = 0) {
      ctx.save();
      const mx = 1.5, my = -10.0;
      const vis = this._curViseme;
      const smile = this._curExpr.smile + devotionalBoost * 0.20;

      const halfW = 12.2 * vis.width;
      const openH = 9.0 * vis.open;
      const cornerY = my - smile * 3.0 + (vis.round * 1.0);
      const upperArchY = my - 2.2 - vis.upperLift * 2.0;
      const lowerDropY = my + 3.2 + openH;

      if (openH > 0.7) {
        ctx.fillStyle = '#2B1822';
        ctx.beginPath();
        ctx.moveTo(mx - halfW * 0.86, cornerY);
        ctx.quadraticCurveTo(mx, upperArchY + 1.8, mx + halfW * 0.86, cornerY);
        ctx.quadraticCurveTo(mx, lowerDropY - 1.2, mx - halfW * 0.86, cornerY);
        ctx.closePath();
        ctx.fill();

        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FFFDF8';
          ctx.beginPath();
          ctx.moveTo(mx - halfW * 0.68, cornerY - 0.1);
          ctx.quadraticCurveTo(mx, upperArchY + 1.8, mx + halfW * 0.68, cornerY - 0.1);
          ctx.lineTo(mx + halfW * 0.62, upperArchY + 4.0);
          ctx.quadraticCurveTo(mx, upperArchY + 4.6, mx - halfW * 0.62, upperArchY + 4.0);
          ctx.closePath();
          ctx.fill();
        }
      }

      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath();
      ctx.moveTo(mx - halfW, cornerY);
      ctx.bezierCurveTo(mx - halfW * 0.42, upperArchY - 0.9, mx - 2.8, upperArchY - 1.6, mx, upperArchY - 0.4);
      ctx.bezierCurveTo(mx + 2.8, upperArchY - 1.6, mx + halfW * 0.42, upperArchY - 0.9, mx + halfW, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.3, mx - halfW, cornerY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = pal.lipLower;
      ctx.beginPath();
      ctx.moveTo(mx - halfW * 0.84, cornerY + 0.3);
      ctx.quadraticCurveTo(mx, lowerDropY - 1.6, mx + halfW * 0.84, cornerY + 0.3);
      ctx.bezierCurveTo(mx + halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.50, lowerDropY + 2.2, mx - halfW * 0.84, cornerY + 0.3);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - halfW - 0.8, cornerY);
      ctx.quadraticCurveTo(mx, upperArchY + 2.2, mx + halfW + 0.8, cornerY);
      ctx.stroke();

      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.ellipse(mx, lowerDropY + 4.0, halfW * 0.42, 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawCelestialEyesAndBrows(ctx, pal, isStorm, t, devotionalEyes = 0) {
      let blinkFactor = 0;
      if (this.blinkOverride !== null) {
        blinkFactor = MathUtils.clamp(this.blinkOverride, 0, 1);
      } else {
        const cycle = t % 5.2;
        if (cycle > 5.02) blinkFactor = Math.sin(((cycle - 5.02) / 0.18) * Math.PI);
      }

      const softClose = Math.max(blinkFactor, devotionalEyes * 0.62);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - softClose), 0.0, 0.96);
      const glow = isStorm ? 1.0 : Math.max(this._curExpr.eyeGlow, this.auraIntensity * 0.8);

      const eyes = [
        { cx: -11.8, cy: -40.5, side: -1, browAng: this._curExpr.browL },
        { cx: 14.5,  cy: -40.5, side: 1,  browAng: this._curExpr.browR }
      ];

      for (const E of eyes) {
        ctx.save();
        ctx.translate(E.cx, E.cy);
        ctx.scale(E.side, 1);

        const ew = 9.4;
        const eh = 4.4 * openFinal;

        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(-ew, 0.4);
          ctx.bezierCurveTo(-ew * 0.40, -eh * 1.24, ew * 0.52, -eh * 1.24, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.46, eh * 1.06, -ew * 0.40, eh * 1.06, -ew, 0.4);
          ctx.closePath();

          if (isStorm) {
            ctx.fillStyle = '#E0FAFF';
          } else {
            const scG = ctx.createLinearGradient(0, -eh, 0, eh);
            scG.addColorStop(0, '#D4DCE6');
            scG.addColorStop(0.36, '#FFFFFF');
            scG.addColorStop(1, '#F2F7FC');
            ctx.fillStyle = scG;
          }
          ctx.fill();
          ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.8;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.45;
          const irisR = 4.5;

          const irisG = ctx.createRadialGradient(px, py + 0.4, 0.7, px, py, irisR);
          irisG.addColorStop(0, pal.irisCore);
          irisG.addColorStop(0.55, pal.irisMid);
          irisG.addColorStop(1, pal.irisEdge);
          ctx.fillStyle = irisG;
          ctx.beginPath();
          ctx.arc(px, py, irisR, 0, Math.PI * 2);
          ctx.fill();

          if (!isStorm) {
            ctx.fillStyle = '#071B26';
            ctx.beginPath();
            ctx.arc(px, py, 2.0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px + 1.4 * E.side, py - 1.2, 1.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (glow > 0.35) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, isStorm ? 22 : 14);
            fg.addColorStop(0, `rgba(165, 245, 255, ${(isStorm ? 0.85 : 0.42) * glow})`);
            fg.addColorStop(1, 'rgba(60, 200, 255, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(0, 0, isStorm ? 22 : 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          ctx.strokeStyle = pal.outline;
          ctx.lineWidth = 2.3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew - 0.4, 0.4);
          ctx.bezierCurveTo(-ew * 0.40, -eh * 1.28, ew * 0.52, -eh * 1.26, ew + 0.6, -0.7);
          ctx.stroke();

          ctx.strokeStyle = pal.skinDeepShadow;
          ctx.lineWidth = 1.0;
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.moveTo(-ew * 0.65, -eh - 1.4);
          ctx.quadraticCurveTo(0, -eh - 3.2, ew * 0.74, -eh - 1.6);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = pal.outline;
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-ew, 0.4);
          ctx.quadraticCurveTo(0, 3.2, ew, 0.0);
          ctx.stroke();
        }

        const raise = -this._curExpr.browRaise * 3.0;
        const innerDip = E.browAng * 4.2;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath();
        ctx.moveTo(-8.4, -8.4 + raise + innerDip);
        ctx.lineTo(2.0, -11.2 + raise - E.browAng * 1.0);
        ctx.lineTo(11.4, -7.6 + raise - innerDip * 0.35);
        ctx.lineTo(2.0, -7.8 + raise - E.browAng * 0.6);
        ctx.lineTo(-8.4, -5.0 + raise + innerDip);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    _drawVayuTilak(ctx, pal, isStorm) {
      ctx.save();
      const tx = 1.4, ty = -49.5;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 3.6, ty - 8.2);
      ctx.quadraticCurveTo(tx - 3.2, ty + 1.5, tx, ty + 3.2);
      ctx.quadraticCurveTo(tx + 3.2, ty + 1.5, tx + 3.6, ty - 8.2);
      ctx.stroke();

      ctx.fillStyle = isStorm ? '#8CF6FF' : pal.gemColor;
      ctx.beginPath();
      ctx.moveTo(tx, ty - 10.5);
      ctx.quadraticCurveTo(tx + 2.4, ty - 3.5, tx, ty + 1.5);
      ctx.quadraticCurveTo(tx - 2.4, ty - 3.5, tx, ty - 10.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // FIXED: Individual Faceted Sapphire Jewels (ZERO Giant Cyan Triangle Blob!)
    _drawHairlineAndRatnaMukut(ctx, pal, t) {
      ctx.save();

      // Sealed Masculine Temple Hairline & Sideburns
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(-32, -32);
      ctx.bezierCurveTo(-36, -54, -24, -76, 0, -76);
      ctx.bezierCurveTo(25, -76, 37, -54, 33, -32);
      ctx.lineTo(28, -32);
      ctx.quadraticCurveTo(26, -55, 14, -60);
      ctx.quadraticCurveTo(1, -63, -13, -60);
      ctx.quadraticCurveTo(-25, -55, -27, -32);
      ctx.closePath();
      ctx.fill();

      const crownG = ctx.createLinearGradient(-34, -148, 34, -56);
      crownG.addColorStop(0, pal.goldDark);
      crownG.addColorStop(0.28, pal.goldMid);
      crownG.addColorStop(0.54, pal.goldBright);
      crownG.addColorStop(0.80, pal.goldMid);
      crownG.addColorStop(1, pal.goldDark);

      ctx.fillStyle = crownG;
      ctx.strokeStyle = '#4F2D04';
      ctx.lineWidth = 1.5;

      // Sweeping Wind-Wing Crown Side Filigree
      for (const sx of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(sx * 24, -66);
        ctx.quadraticCurveTo(sx * 44, -78, sx * 42, -98);
        ctx.quadraticCurveTo(sx * 32, -88, sx * 22, -84);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Tier 1: Diadem Band
      ctx.beginPath();
      ctx.moveTo(-33, -55);
      ctx.quadraticCurveTo(0, -65, 34, -55);
      ctx.lineTo(31, -72);
      ctx.quadraticCurveTo(0, -82, -30, -72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tier 2: Sculpted Crown Body
      ctx.beginPath();
      ctx.moveTo(-26, -72);
      ctx.bezierCurveTo(-28, -96, -18, -112, -13, -118);
      ctx.quadraticCurveTo(0, -124, 14, -118);
      ctx.bezierCurveTo(19, -112, 29, -96, 27, -72);
      ctx.quadraticCurveTo(0, -80, -26, -72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tier 3: Towering Kalash Crown Spire
      ctx.beginPath();
      ctx.moveTo(-13, -116);
      ctx.quadraticCurveTo(-8, -136, 0.5, -150);
      ctx.quadraticCurveTo(9, -136, 14, -116);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Filigree Horizontal Carvings
      ctx.strokeStyle = '#6E3F05';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-22, -88); ctx.quadraticCurveTo(0, -96, 22, -88);
      ctx.moveTo(-17, -104); ctx.quadraticCurveTo(0, -110, 17, -104);
      ctx.stroke();

      // Clean Helper: Draws Individual Faceted Aqua-Sapphire Jewel (Separate beginPath each!)
      const drawSapphire = (gx, gy, rx, ry) => {
        const jg = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.6, gx, gy, Math.max(rx, ry));
        jg.addColorStop(0, pal.gemLight);
        jg.addColorStop(0.5, pal.gemColor);
        jg.addColorStop(1, '#064B66');
        ctx.fillStyle = jg;
        ctx.strokeStyle = '#4F2D04';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp Jewel Specular Glint
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.9, rx * 0.25), 0, Math.PI * 2);
        ctx.fill();
      };

      drawSapphire(0.5, -67, 5.2, 6.8);  // Central Diadem Sapphire
      drawSapphire(0.5, -96, 4.0, 4.8);  // Upper Tier Sapphire
      drawSapphire(-16, -66, 2.8, 3.2);  // Left Flanking Sapphire
      drawSapphire(17,  -66, 2.8, 3.2);  // Right Flanking Sapphire

      // Crown Spire Pearl Tip
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#6E3F05';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0.5, -151, 3.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 13. 3-LAYER VAYU-DHWAJA & CELESTIAL HANDS
    // ------------------------------------------------------------------------
    _drawDhwajaGripFingersOverlay(ctx, wrist, staffAng, pal) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-staffAng);

      const fill = this._makeDevtaSkinGrad(ctx, 0, 0, 26, pal, false);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.8;
      ctx.lineJoin = 'round';

      for (let i = 0; i < 4; i++) {
        const fy = -9.5 + i * 5.2;
        ctx.beginPath();
        ctx.roundRect(-10, fy, 20, 5.2, 2.5);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.roundRect(-7, -14, 17, 7.5, 3.6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawVayuDhwajaStaff(ctx, wrist, worldAng, pal, wind, t) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);
      ctx.rotate(-worldAng);

      const shaftG = ctx.createLinearGradient(-5, 0, 5, 0);
      shaftG.addColorStop(0, pal.goldDark);
      shaftG.addColorStop(0.32, pal.goldMid);
      shaftG.addColorStop(0.55, pal.goldBright);
      shaftG.addColorStop(0.84, pal.goldMid);
      shaftG.addColorStop(1, pal.goldDark);

      ctx.fillStyle = shaftG;
      ctx.strokeStyle = '#4A2B04';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-4.5, -225, 9, 415, 3);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-6, 186); ctx.quadraticCurveTo(0, 212, 0, 212); ctx.quadraticCurveTo(0, 212, 6, 186);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const dir = this.windDirection;
      const steps = 14;
      const flagLen = dir * (138 + Math.min(wind, 2.0) * 32);
      const topPts = [], botPts = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = flagLen * u;
        const wave = Math.sin(u * 5.2 - t * (4.2 + wind * 1.5)) * (11 + wind * 6) * u;
        const halfH = MathUtils.lerp(42, 4, Math.pow(u, 0.85));
        topPts.push({ x, y: -170 - halfH + wave });
        botPts.push({ x, y: -170 + halfH + wave });
      }

      const fg = ctx.createLinearGradient(0, -170, flagLen, -170);
      fg.addColorStop(0, pal.scarfLight);
      fg.addColorStop(0.55, pal.scarfBase);
      fg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(0, -212);
      for (let i = 1; i <= steps; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      for (let i = steps; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.strokeStyle = pal.goldMid;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      const ex = flagLen * 0.28;
      ctx.beginPath();
      ctx.arc(ex, -170, 12, 0.4, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex, -170, 6, 0.8, Math.PI * 2.1);
      ctx.stroke();

      ctx.fillStyle = shaftG;
      ctx.strokeStyle = '#4A2B04';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -234, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -242, 18, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-6, -244); ctx.quadraticCurveTo(0, -276, 0, -278); ctx.quadraticCurveTo(0, -276, 6, -244);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.gemColor;
      ctx.beginPath();
      ctx.arc(0, -234, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawUnifiedDevtaNamaskar(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.4 + 0.04);

      const backFill = this._makeDevtaSkinGrad(ctx, 5, -20, 38, pal, true);
      const frontFill = this._makeDevtaSkinGrad(ctx, -5, -20, 38, pal, false);

      ctx.fillStyle = backFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.8;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-2, 8);
      ctx.quadraticCurveTo(10, 6, 14, -6);
      ctx.bezierCurveTo(16, -22, 13, -40, 6, -49);
      ctx.quadraticCurveTo(2, -51, 0, -42);
      ctx.lineTo(-4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.moveTo(-10, 6);
      ctx.bezierCurveTo(-15, -5, -11, -24, -4, -42);
      ctx.quadraticCurveTo(1, -51, 5, -48);
      ctx.bezierCurveTo(9, -34, 9, -14, 5, 5);
      ctx.quadraticCurveTo(-2, 12, -10, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.moveTo(-9, 3);
      ctx.quadraticCurveTo(-15, -9, -11, -24);
      ctx.quadraticCurveTo(-6, -27, -3, -15);
      ctx.quadraticCurveTo(-3, -1, -9, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawDevtaHand(ctx, wrist, handAng, pose, pal, isBack, namaskarFactor = 0) {
      ctx.save();
      ctx.translate(wrist.x, wrist.y);

      if (pose === 'vardaan_palm' || pose === 'calm_palm') {
        ctx.rotate(pose === 'vardaan_palm' ? 0.10 : 0.22);
        const fill = this._makeDevtaSkinGrad(ctx, 0, -16, 34, pal, false);
        ctx.fillStyle = fill;
        ctx.strokeStyle = pal.outline;
        ctx.lineWidth = 1.8;
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(-8.5, 2);
        ctx.quadraticCurveTo(-13, -9, -11, -20);
        ctx.lineTo(-10, -37);
        ctx.quadraticCurveTo(-7, -41, -4, -36);
        ctx.lineTo(-2.5, -40);
        ctx.quadraticCurveTo(0.5, -43, 3, -36);
        ctx.lineTo(5.5, -38);
        ctx.quadraticCurveTo(8.5, -39, 9, -31);
        ctx.lineTo(11, -30);
        ctx.quadraticCurveTo(14, -26, 11, -10);
        ctx.quadraticCurveTo(17, -14, 16, -20);
        ctx.quadraticCurveTo(12, -22, 9, -12);
        ctx.lineTo(8, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (pose === 'vardaan_palm') {
          ctx.fillStyle = '#FFF5B8';
          ctx.beginPath();
          ctx.arc(0, -15, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      ctx.rotate(-handAng);
      const fill = this._makeDevtaSkinGrad(ctx, 0, 10, 30, pal, isBack);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.85;
      ctx.lineJoin = 'round';

      if (pose === 'grip_dhwaja_back') {
        ctx.beginPath();
        ctx.roundRect(-11, -11, 22, 22, 7);
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'namaskar_prep') {
        const tilt = MathUtils.smoothstep(0.35, 0.80, namaskarFactor);
        ctx.rotate(isBack ? -0.35 * tilt : 0.35 * tilt);
        ctx.beginPath();
        ctx.moveTo(-8, -2);
        ctx.bezierCurveTo(-12, 10, -8, 24, -1, 34);
        ctx.quadraticCurveTo(6, 35, 9, 24);
        ctx.bezierCurveTo(11, 13, 10, 2, 8, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (pose === 'fist_wrath') {
        ctx.beginPath();
        ctx.moveTo(-10, -2);
        ctx.quadraticCurveTo(-14, 10, -11, 21);
        ctx.quadraticCurveTo(-1, 26, 11, 22);
        ctx.quadraticCurveTo(14, 10, 10, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-8, -2);
        ctx.lineTo(-11, 10);
        ctx.quadraticCurveTo(-18, 14, -15, 20);
        ctx.quadraticCurveTo(-10, 22, -6, 15);
        ctx.lineTo(-6, 31);
        ctx.quadraticCurveTo(-1.5, 34, 0.5, 27);
        ctx.lineTo(3, 33);
        ctx.quadraticCurveTo(7.5, 34, 8, 25);
        ctx.lineTo(11, 26);
        ctx.quadraticCurveTo(14, 22, 10, 9);
        ctx.lineTo(8, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 14. BILLOWING LUMINOUS CLOUD PEDESTAL (BACK + FRONT), HALO, VFX & GOLD
    // ------------------------------------------------------------------------
    _drawCloudPedestalBack(ctx, cx, pal, isStorm, t) {
      ctx.save();
      const drift = Math.sin(t * 1.4) * 10;

      // Soft Radiant Base Mist Glow Underneath Clouds
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(cx, -12, 20, cx, -12, 210);
      glow.addColorStop(0, isStorm ? 'rgba(95, 190, 255, 0.42)' : 'rgba(215, 248, 255, 0.52)');
      glow.addColorStop(1, 'rgba(100, 180, 240, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(cx, -12, 210, 56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Layered Classical Vedic Billowing Cloud Bank (Behind Hovering Feet!)
      const puffs = [
        { x: -115 + drift * 0.6, y: -12, rx: 68, ry: 26 },
        { x: 112 - drift * 0.6,  y: -14, rx: 66, ry: 25 },
        { x: -45 + drift * 0.4,  y: -26, rx: 78, ry: 32 },
        { x: 48 - drift * 0.4,   y: -24, rx: 76, ry: 30 },
        { x: 0,                  y: -18, rx: 95, ry: 34 }
      ];

      for (const P of puffs) {
        const cg = ctx.createLinearGradient(cx + P.x, P.y - P.ry, cx + P.x, P.y + P.ry);
        cg.addColorStop(0, pal.cloudLight);
        cg.addColorStop(0.55, pal.cloudMid);
        cg.addColorStop(1, pal.cloudShadow);
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx + P.x, P.y, P.rx, P.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawCloudPedestalFront(ctx, cx, pal, isStorm, t) {
      ctx.save();
      const drift = Math.cos(t * 1.6) * 12;

      // Soft Foreground Cloud Wisps Gently Kissing Beneath Hovering Ankles
      const frontPuffs = [
        { x: -78 + drift * 0.7, y: 2,  rx: 64, ry: 18 },
        { x: 76 - drift * 0.7,  y: 0,  rx: 62, ry: 18 },
        { x: drift * 0.3,       y: 6,  rx: 84, ry: 21 }
      ];
      for (const P of frontPuffs) {
        const cg = ctx.createLinearGradient(cx + P.x, P.y - P.ry, cx + P.x, P.y + P.ry);
        cg.addColorStop(0, pal.cloudLight);
        cg.addColorStop(0.65, pal.cloudMid);
        cg.addColorStop(1, 'rgba(120, 175, 220, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx + P.x, P.y, P.rx, P.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Swirling Luminous Wind Rings Orbiting Right Around Hovering Feet & Clouds!
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 3; i++) {
        const ry = -42 + i * 22;
        const rx = 128 + i * 24 + Math.sin(t * 3.0 + i) * 10;
        ctx.strokeStyle = i === 1 ? 'rgba(255, 240, 175, 0.52)' : 'rgba(210, 248, 255, 0.65)';
        ctx.lineWidth = 2.4 - i * 0.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.ellipse(cx, ry, rx, rx * 0.16, 0, 0.15 + Math.sin(t * 2 + i) * 0.2, Math.PI - 0.15);
        ctx.stroke();
      }
      ctx.restore();
    }

    _drawPranaChakraHalo(ctx, center, pal, isStorm, t) {
      ctx.save();
      ctx.translate(center.x, center.y);
      ctx.globalCompositeOperation = 'screen';

      const g = ctx.createRadialGradient(0, 0, 18, 0, 0, 108);
      g.addColorStop(0, isStorm ? 'rgba(140, 235, 255, 0.72)' : 'rgba(235, 252, 255, 0.78)');
      g.addColorStop(0.45, isStorm ? 'rgba(40, 145, 220, 0.36)' : 'rgba(110, 222, 250, 0.34)');
      g.addColorStop(1, 'rgba(50, 180, 240, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 108, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(t * (isStorm ? 1.4 : 0.32));
      ctx.strokeStyle = isStorm ? 'rgba(130, 235, 255, 0.85)' : 'rgba(255, 236, 160, 0.78)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, 86, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 12; i++) {
        ctx.save();
        ctx.rotate((i / 12) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -74);
        ctx.quadraticCurveTo(8, -82, 0, -94);
        ctx.quadraticCurveTo(-8, -82, 0, -74);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawCelestialWindAuraBack(ctx, hip, chest, pal, level, isStorm, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * (isStorm ? 7.0 : 2.8)) * 0.06;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 25, chest.x, chest.y - 20, 325 * pulse);
      g.addColorStop(0, isStorm ? `rgba(110, 220, 255, ${0.58 * level})` : `rgba(215, 250, 255, ${0.50 * level})`);
      g.addColorStop(0.50, isStorm ? `rgba(28, 98, 178, ${0.38 * level})` : `rgba(85, 205, 240, ${0.24 * level})`);
      g.addColorStop(1, 'rgba(30, 120, 200, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(chest.x, chest.y - 20, 325 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawForegroundWindVFX(ctx, hip, chest, leftHandPos, pal, wind, boonEnergy, isStorm, t) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const ribbonCount = isStorm ? 7 : 4;
      for (let i = 0; i < ribbonCount; i++) {
        const yBase = hip.y + 85 - i * 82;
        const prog = (t * (isStorm ? 2.4 : 1.05) + i * 0.27) % 1.0;
        const dir = isStorm ? (i % 2 === 0 ? 1 : -1) : this.windDirection;
        const x0 = dir * (-240 + prog * 480);
        const len = 140 + (i % 3) * 45;

        const rg = ctx.createLinearGradient(x0, yBase, x0 - dir * len, yBase - 18);
        rg.addColorStop(0, 'rgba(220, 250, 255, 0)');
        rg.addColorStop(0.5, isStorm ? 'rgba(130, 232, 255, 0.52)' : 'rgba(225, 252, 255, 0.36)');
        rg.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = rg;
        ctx.lineWidth = isStorm ? 2.6 : 1.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, yBase);
        ctx.quadraticCurveTo(x0 - dir * len * 0.5, yBase - 24 * Math.sin(t * 3.5 + i), x0 - dir * len, yBase - 8);
        ctx.stroke();
      }

      // Cosmic Vardaan Blessing Waves (Part 6!)
      if (boonEnergy > 0.08) {
        const px = leftHandPos.x + 4;
        const py = leftHandPos.y - 18;
        const fg = ctx.createRadialGradient(px, py, 4, px, py, 92 * boonEnergy);
        fg.addColorStop(0, `rgba(255, 252, 210, ${0.88 * boonEnergy})`);
        fg.addColorStop(0.45, `rgba(120, 240, 255, ${0.46 * boonEnergy})`);
        fg.addColorStop(1, 'rgba(255, 220, 90, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(px, py, 92 * boonEnergy, 0, Math.PI * 2);
        ctx.fill();

        for (let r = 0; r < 3; r++) {
          const phase = (t * 0.95 + r * 0.33) % 1.0;
          const rad = 16 + phase * 115;
          const a = (1 - phase) * boonEnergy * 0.85;
          ctx.strokeStyle = r % 2 === 0 ? `rgba(255, 238, 155, ${a})` : `rgba(145, 245, 255, ${a})`;
          ctx.lineWidth = 2.6 * (1 - phase) + 0.8;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Part 7 Cliffhanger Tempest Lightning
      if (isStorm) {
        ctx.strokeStyle = 'rgba(185, 248, 255, 0.88)';
        ctx.lineWidth = 2.2;
        for (let b = 0; b < 4; b++) {
          const tick = Math.floor(t * 14 + b * 3);
          const bx = chest.x + (MathUtils.hash(tick * 7 + b) - 0.5) * 260;
          const by = chest.y + (MathUtils.hash(tick * 13 + b) - 0.5) * 260;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + (MathUtils.hash(tick * 3 + b) - 0.5) * 44, by + 26);
          ctx.lineTo(bx + (MathUtils.hash(tick * 5 + b) - 0.5) * 52, by + 56);
          ctx.stroke();
        }
      }

      // Floating Prana Motes
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) {
        const s = i + 2;
        const life = (t * (0.45 + MathUtils.hash(s * 3) * 0.55) + MathUtils.hash(s * 9)) % 1.0;
        const mx = chest.x + (MathUtils.hash(s * 11) - 0.5) * 270 + Math.sin(t * 2.6 + i) * 18;
        const my = hip.y + 180 - life * 540;
        const alpha = Math.sin(life * Math.PI) * 0.78;
        ctx.fillStyle = i % 2 === 0 ? `rgba(210, 250, 255, ${alpha})` : `rgba(255, 242, 180, ${alpha})`;
        ctx.beginPath();
        ctx.arc(mx, my, 1.5 + MathUtils.hash(s * 17) * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawCelestialGoldBand(ctx, cx, cy, width, height, withGem, pal) {
      ctx.save();
      const hw = width * 0.5, hh = height * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, pal.goldDark);
      g.addColorStop(0.28, pal.goldMid);
      g.addColorStop(0.54, pal.goldBright);
      g.addColorStop(0.82, pal.goldMid);
      g.addColorStop(1, pal.goldDark);

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx - hw, cy - hh, width, height, 3.5);
      ctx.fill();
      ctx.strokeStyle = '#4A2B04';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (withGem) {
        ctx.fillStyle = pal.gemColor;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(hh * 0.62, 3.0), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawVedicKeyur(ctx, cx, cy, width, pal) {
      this._drawCelestialGoldBand(ctx, cx, cy, width, 10, false, pal);
      ctx.save();
      ctx.fillStyle = pal.goldMid;
      ctx.strokeStyle = '#4A2B04';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 14); ctx.lineTo(cx + 9, cy - 2);
      ctx.lineTo(cx, cy + 5);  ctx.lineTo(cx - 9, cy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.gemColor;
      ctx.beginPath();
      ctx.arc(cx, cy - 3, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawCelestialMekhala(ctx, cx, cy, width, pal, t) {
      this._drawCelestialGoldBand(ctx, cx, cy, width, 15, false, pal);
      ctx.save();
      ctx.fillStyle = pal.goldBright;
      for (let i = 0; i < 9; i++) {
        const bx = cx - width * 0.40 + (i / 8) * (width * 0.80);
        ctx.beginPath();
        ctx.arc(bx, cy + 7.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = pal.goldMid;
      ctx.strokeStyle = '#4A2B04';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.gemColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 15. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharVayudev = CharVayudev;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Vayudev = CharVayudev;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharVayudev;
  }
})(typeof window !== 'undefined' ? window : globalThis);