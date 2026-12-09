/**
 * ============================================================================
 * FILE 10: char_rishi_muni.js — MAHARISHI VALMIKI, AGASTYA & SHRAAP RISHI
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Parts 1, 3, 4 & 7 Exact Script Fidelity:
 *   - Part 1 & 7: "आज हम श्रीमद् वाल्मीकि रामायण के किष्किंधा कांड और उत्तर कांड..."
 *                 "महर्षि वाल्मीकि वर्णन करते हैं कि उस नवजात बालक की आभा..."
 *   - Part 3:     "परंतु ग्रंथ यह रहस्य छोड़ देता है कि उन्हें यह श्राप किस ऋषि
 *                  या देवता ने दिया था और उसका कारण क्या था।"
 *   - Part 4:     "वाल्मीकि रामायण के उत्तर कांड में महर्षि अगस्त्य बताते हैं..."
 *
 * Three Completely Distinct Studio-Grade Forms:
 *   1. valmiki        (📜 Maharishi Valmiki — Radiant Adikavi: Snow-White Braided
 *                      Jata-Joot, Long Flowing Jaw-Synced White Beard, Gerua-
 *                      Saffron Dhoti & Uttariya, Sacred Janeu, Rudraksha Mala,
 *                      Brahma-Dand, Golden Peacock-Feather Lekhani Stylus &
 *                      Glowing Valmiki Ramayana Bhojpatra Manuscript!)
 *   2. agastya        (🔥 Maharishi Agastya — Powerful Uttara Kanda Saptarishi:
 *                      Compact Strong Sun-Bronzed Tapasvi Build, Silver-Streaked
 *                      Short Beard, Vibhuti Bhasma Chest Stripes, Ochre-Maroon
 *                      Ascetic Wrap, Rudraksha Armbands & Sacred Kamandalu!)
 *   3. shraap_mystery (⚡ Rahasyamayi Shraap Rishi — Part 3 Unnamed Curse Entity:
 *                      2x Supersampled Offscreen Composited Shadow-Mist Silhouette,
 *                      Blazing Piercing Eyes, Cosmic Curse Aura & Full 4-Phase
 *                      'cast_shraap' Crimson-Gold Curse Beam & Karmic Rings!)
 *
 * Built with ALL 12 Locked Studio Rules (Zero Regressions):
 *   - Locked-Branch Deterministic 2-Bone IK + Pure Pendulum FK Pilgrim Walk
 *   - 2-Pass Seamless Continuous Limb Skinning + Outer-Only Shoulders
 *   - Authentic Padmasana Lotus Sit ('sit_compose_ramayana' & 'sit_meditate'
 *     — Auto-Matches character_studio.html Seated Camera!)
 *   - Split-Layer Front Namaskar + 3-Layer Physically Gripped Brahma-Dand
 *   - 100% Mirrored Symmetric Eyes + Jaw-Synced 8-Viseme Beard Lip-Sync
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
  // 2. THREE DISTINCT RISHI FORM PALETTES & ANATOMY PROFILES
  // --------------------------------------------------------------------------
  const FORM_PROFILES = {
    // 1. MAHARISHI VALMIKI (Adikavi — Radiant Ancient Sage-Poet)
    valmiki: {
      id: 'valmiki',
      bodyAlpha: 1.0,
      isMystery: false,
      heightScale: 1.00,
      chestW: 61,
      waistW: 44,
      beardLen: 84,
      beardStyle: 'long_white',
      hasBhasmaStripes: false,
      skinBase: '#E5B48A',
      skinWarm: '#FFE0C2',
      skinCelShadow: '#BA8056',
      skinDeepShadow: '#824E2E',
      outline: '#3B1D0D',
      lipLower: '#B86E58',
      hairLight: '#FFFFFF',
      hairMid: '#E6E1D8',
      hairShadow: '#A69F95',
      hairDark: '#736C64',
      dhotiLight: '#FF9E42',    // Pure Gerua-Saffron Vedic Ascetic Silk!
      dhotiBase: '#DF6518',
      dhotiShadow: '#9E3A08',
      dhotiDeep: '#611F03',
      shawlLight: '#FFB65C',
      shawlBase: '#E6731C',
      shawlDark: '#8F3606',
      borderDeep: '#6B1C06',
      zariGold: '#FFE078',
      irisInner: '#A66324',
      irisOuter: '#2E1405',
      haloDefault: true
    },

    // 2. MAHARISHI AGASTYA (Saptarishi — Compact Fiery Uttara Kanda Sage)
    agastya: {
      id: 'agastya',
      bodyAlpha: 1.0,
      isMystery: false,
      heightScale: 0.94,
      chestW: 68,
      waistW: 52,
      beardLen: 48,
      beardStyle: 'dense_salt_pepper',
      hasBhasmaStripes: true,
      skinBase: '#C77F4C',      // Sun-bronzed deep Tapasvi complexion
      skinWarm: '#E6A470',
      skinCelShadow: '#96542B',
      skinDeepShadow: '#633114',
      outline: '#331508',
      lipLower: '#9E5940',
      hairLight: '#EBE6DC',
      hairMid: '#9E968D',
      hairShadow: '#544B46',
      hairDark: '#261E1C',
      dhotiLight: '#D95D2B',    // Deep Ochre-Maroon Tapasvi Dhoti!
      dhotiBase: '#A63616',
      dhotiShadow: '#6E1C0A',
      dhotiDeep: '#400D04',
      shawlLight: '#E88A38',
      shawlBase: '#B84A14',
      shawlDark: '#692206',
      borderDeep: '#4A0E06',
      zariGold: '#F2C555',
      irisInner: '#C9781E',
      irisOuter: '#361504',
      haloDefault: false
    },

    // 3. RAHASYAMAYI SHRAAP RISHI (Part 3 Unnamed Mystery Curse-Giver!)
    shraap_mystery: {
      id: 'shraap_mystery',
      bodyAlpha: 0.88,          // 2x Offscreen Composited -> ZERO X-ray overlap!
      isMystery: true,
      heightScale: 1.03,
      chestW: 64,
      waistW: 45,
      beardLen: 76,
      beardStyle: 'mystic_shadow',
      hasBhasmaStripes: true,
      skinBase: '#2A1D3D',      // Dramatic Obsidian-Indigo Shadow Silhouette!
      skinWarm: '#4B326B',
      skinCelShadow: '#1A1029',
      skinDeepShadow: '#0C0617',
      outline: '#0A0412',
      lipLower: '#4A2B5C',
      hairLight: '#9C82BA',
      hairMid: '#4A3666',
      hairShadow: '#26183D',
      hairDark: '#120A21',
      dhotiLight: '#5E2448',    // Shadowy Crimson-Violet Ascetic Robes!
      dhotiBase: '#33122E',
      dhotiShadow: '#1C081E',
      dhotiDeep: '#0D0312',
      shawlLight: '#852B4A',
      shawlBase: '#47142E',
      shawlDark: '#1F071A',
      borderDeep: '#36081A',
      zariGold: '#FF8442',
      irisInner: '#FFF8B8',
      irisOuter: '#FF451C',
      haloDefault: true
    }
  };

  const LIGHTING_MODES = {
    ashram_gold:     { rimColor: '#FFE894', rimAlpha: 0.90, auraRgb: '255, 212, 105' },
    swarglok_divine: { rimColor: '#FFF3BA', rimAlpha: 0.94, auraRgb: '255, 226, 138' },
    shraap_crimson:  { rimColor: '#FF7038', rimAlpha: 0.98, auraRgb: '255, 72, 48' },
    cave_warmth:     { rimColor: '#FFC978', rimAlpha: 0.84, auraRgb: '255, 178, 72' },
    twilight_shore:  { rimColor: '#9CD6FF', rimAlpha: 0.78, auraRgb: '140, 210, 255' }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0 },
    A:    { open: 0.90, width: 1.06, round: 0.24, teeth: 0.74 },
    E:    { open: 0.46, width: 1.18, round: 0.0,  teeth: 0.82 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66 },
    O:    { open: 0.72, width: 0.62, round: 0.95, teeth: 0.25 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.88 }
  };

  const EXPRESSIONS = {
    serene_wisdom:  { browL: -0.02, browR: -0.02, browRaise: 0.08,  eyeOpen: 0.80, smile: 0.26, tapasGlow: 0.25 },
    deep_dhyana:    { browL: 0.0,   browR: 0.0,   browRaise: 0.04,  eyeOpen: 0.05, smile: 0.20, tapasGlow: 0.55 },
    narrate_grace:  { browL: -0.06, browR: -0.06, browRaise: 0.16,  eyeOpen: 0.86, smile: 0.36, tapasGlow: 0.30 },
    shraap_wrath:   { browL: 0.82,  browR: 0.82,  browRaise: -0.24, eyeOpen: 0.96, smile: -0.32,tapasGlow: 1.00 },
    compassionate:  { browL: -0.08, browR: -0.08, browRaise: 0.18,  eyeOpen: 0.82, smile: 0.52, tapasGlow: 0.40 },
    reverent_calm:  { browL: -0.02, browR: -0.02, browRaise: 0.06,  eyeOpen: 0.76, smile: 0.24, tapasGlow: 0.30 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharRishi (3-Form Dedicated Studio Rig)
  // --------------------------------------------------------------------------
  class CharRishi {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.form = options.form || 'valmiki';
      this.lightingMode = options.lightingMode || 'ashram_gold';

      this.showStaff = options.showStaff !== undefined ? options.showStaff : true;
      this.showKamandalu = options.showKamandalu !== undefined ? options.showKamandalu : true;
      this.showShawl = options.showShawl !== undefined ? options.showShawl : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : true;
      this.showPadukas = options.showPadukas !== undefined ? options.showPadukas : true;

      this.action = options.action || 'sit_compose_ramayana';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.0;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'serene_wisdom';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.60;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.45;
      this.breathRate = options.breathRate || 1.45;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);

      // Reusable 2x Supersampled Offscreen Canvas (ZERO X-Ray Artifacts in Mystery Form!)
      this._bufCanvas = null;
      this._bufCtx = null;
    }

    static get STUDIO_META() {
      return {
        label: '📜 Maharishi / Rishi-Muni',
        standingHeight: 562,
        faceLocalY: -468,
        seatedFaceLocalY: -288,
        forms: [
          { id: 'valmiki', label: '📜 Maharishi Valmiki' },
          { id: 'agastya', label: '🔥 Maharishi Agastya' },
          { id: 'shraap_mystery', label: '⚡ Rahasyamayi Shraap Rishi' }
        ],
        actions: [
          'sit_compose_ramayana', 'sage_idle', 'narrate_katha',
          'cast_shraap', 'bestow_ashirwad', 'sit_meditate',
          'walk_pilgrim', 'namaskar'
        ],
        expressions: [
          'serene_wisdom', 'deep_dhyana', 'narrate_grace',
          'shraap_wrath', 'compassionate', 'reverent_calm'
        ],
        lightings: ['ashram_gold', 'swarglok_divine', 'shraap_crimson', 'cave_warmth', 'twilight_shore'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showStaff', label: 'Show Brahma-Dand Staff' },
          { key: 'showKamandalu', label: 'Show Sacred Kamandalu Pot' },
          { key: 'showShawl', label: 'Show Saffron Ascetic Shawl' },
          { key: 'showHalo', label: 'Show Tapasya Brahma-Tej Halo' },
          { key: 'showPadukas', label: 'Show Wooden Khadau Padukas' }
        ]
      };
    }

    // ------------------------------------------------------------------------
    // DIRECTOR CONTROLS
    // ------------------------------------------------------------------------
    setForm(formId) {
      if (FORM_PROFILES[formId]) {
        this.form = formId;
        if (formId === 'shraap_mystery') {
          this.lightingMode = 'shraap_crimson';
          this.expression = 'shraap_wrath';
        } else if (this.lightingMode === 'shraap_crimson') {
          this.lightingMode = 'ashram_gold';
          this.expression = 'serene_wisdom';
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

      if (!options.keepExpression && options.expression === undefined) {
        if (actionName === 'cast_shraap') this.expression = 'shraap_wrath';
        else if (actionName === 'sit_meditate') this.expression = 'deep_dhyana';
        else if (actionName === 'narrate_katha') this.expression = 'narrate_grace';
        else if (actionName === 'bestow_ashirwad') this.expression = 'compassionate';
        else if (actionName === 'namaskar') this.expression = 'reverent_calm';
        else this.expression = 'serene_wisdom';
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

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.serene_wisdom;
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
    // 4. POSE & ACTION STATE MACHINE (8 VEDIC SAGE & PART 3 SHRAAP ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0,
        hipY: -250,
        torsoTilt: 0.01,
        chestLift: 0,
        headTilt: 0.0,
        headNodY: 0,
        seatedFactor: 0.0,

        rUseFK: 0.0,
        rUpperArm: -0.18,
        rLowerArm: 0.04,
        rTargetX: -88,
        rTargetY: -238,
        rBendDir: -1,
        rHandPose: 'grip_staff',

        lUseFK: 1.0,
        lUpperArm: 0.16,
        lLowerArm: 0.28,
        lTargetX: 152,
        lTargetY: -332,
        lBendDir: -1,
        lHandPose: 'open_wise',
        lForearmFront: false,

        rThigh: -0.17,
        rShin: -0.05,
        rFoot: 0.03,

        lThigh: 0.19,
        lShin: 0.08,
        lFoot: 0.04,

        staffVisible: true,
        staffWorldAng: -0.05,
        kamandaluVisible: false,
        granthVisible: false,
        lekhaniVisible: false,

        shraapCharge: 0.0,
        shraapBeam: 0.0,
        blessGlow: 0.0,
        namaskarFactor: 0.0,
        devotionalEyes: 0.0,

        shadowScale: 1.02,
        shadowAlpha: 0.38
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
      const sway = Math.sin(t * 0.78);

      switch (actionName) {
        // 1. SIT & COMPOSE VALMIKI RAMAYANA (PART 1, 3, 7 — Auto-Seated Padmasana!)
        case 'sit_compose_ramayana': {
          const writeX = Math.sin(t * 3.8) * 10 + Math.cos(t * 7.6) * 3;
          const writeY = Math.sin(t * 7.6) * 3.5;

          p.seatedFactor = 1.0;
          p.staffVisible = false;
          p.kamandaluVisible = false;
          p.granthVisible = true;
          p.lekhaniVisible = true;
          p.lForearmFront = true;

          p.hipY = -74 + breath * 1.4;
          p.torsoTilt = 0.05 + breath * 0.008;
          p.headTilt = 0.16 + Math.sin(t * 1.1) * 0.016;
          p.headNodY = 3.0;

          // Left Hand Holding Glowing Palm-Leaf Valmiki Ramayana Granth!
          p.lUseFK = 0.0;
          p.lTargetX = 56;
          p.lTargetY = -118 + breath * 1.2;
          p.lBendDir = 1;
          p.lHandPose = 'hold_granth';

          // Right Hand Writing Gracefully with Golden Peacock-Feather Stylus!
          p.rUseFK = 0.0;
          p.rTargetX = -4 + writeX;
          p.rTargetY = -124 + writeY;
          p.rBendDir = -1;
          p.rHandPose = 'hold_lekhani';

          p.shadowScale = 1.38;
          p.shadowAlpha = 0.44;
          break;
        }

        // 2. SERENE SAGE IDLE (Standing with Brahma-Dand & Sacred Kamandalu!)
        case 'sage_idle': {
          p.hipY = -250 + breath * 1.6;
          p.torsoTilt = 0.01 + sway * 0.01;
          p.chestLift = 2 + breath * 1.8;
          p.headTilt = Math.sin(t * 0.9) * 0.015;
          p.kamandaluVisible = this.showKamandalu;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -88 + sway * 1.2;
            p.rTargetY = -238 - breath * 1.2;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.05;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -0.16;
            p.rLowerArm = 0.06;
            p.rHandPose = 'open_wise';
          }

          p.lUseFK = 1.0;
          p.lUpperArm = 0.16 + breath * 0.012;
          p.lLowerArm = p.lUpperArm + 0.14;
          p.lHandPose = this.showKamandalu ? 'hold_kamandalu' : 'open_wise';
          break;
        }

        // 3. NARRATE KATHA (PART 4 MAHARISHI AGASTYA / PART 1-7 VALMIKI!)
        case 'narrate_katha': {
          const gest = Math.sin(t * 2.2);
          p.hipY = -250 + breath * 1.6;
          p.torsoTilt = 0.04 + gest * 0.014;
          p.chestLift = 3 + breath * 2.0;
          p.headTilt = 0.02 + Math.cos(t * 1.7) * 0.025;

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -88;
            p.rTargetY = -238;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
          } else {
            p.rUseFK = 1.0; p.rUpperArm = -0.18; p.rLowerArm = 0.10; p.rHandPose = 'open_wise';
          }

          p.lUseFK = 0.0;
          p.lTargetX = 158 + gest * 14;
          p.lTargetY = -316 + Math.cos(t * 2.0) * 12;
          p.lBendDir = -1;
          p.lHandPose = 'open_wise';
          break;
        }

        // 4. CAST SHRAAP — FULL 4-PHASE PART 3 CURSE SHOWSTOPPER!
        case 'cast_shraap': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.36) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.staffVisible = false;
          p.kamandaluVisible = this.showKamandalu;
          p.rUseFK = 1.0; // Pure FK guarantees smooth zero-snap under-up curse fling!

          // Left Hand Holds Sacred Kamandalu Steadily at Waist-Right!
          p.lUseFK = 0.0;
          p.lTargetX = 112;
          p.lTargetY = -282 + breath * 2;
          p.lBendDir = -1;
          p.lHandPose = this.showKamandalu ? 'hold_kamandalu' : 'open_wise';

          if (prog < 0.34) {
            // Phase 1: Gather Blazing Crimson-Gold Tapasya Wrath Energy!
            const q = MathUtils.smoothstep(0, 0.34, prog);
            p.hipY = MathUtils.lerp(-250, -244, q);
            p.torsoTilt = MathUtils.lerp(0.01, -0.12, q);
            p.headTilt = MathUtils.lerp(0.0, -0.06, q);
            p.rUpperArm = MathUtils.lerp(-0.35, -1.16, q);
            p.rLowerArm = MathUtils.lerp(0.10, -0.32, q);
            p.rHandPose = 'curse_cup';
            p.shraapCharge = q;
          } else if (prog < 0.54) {
            // Phase 2: FIERCE SHRAAP WATER-FIRE FLING STRAIGHT FORWARD-RIGHT!
            const q = MathUtils.smoothstep(0.34, 0.54, prog);
            const ease = MathUtils.smoothstep(0, 1, q);
            p.hipY = MathUtils.lerp(-244, -238, ease);
            p.torsoTilt = MathUtils.lerp(-0.12, 0.16, ease);
            p.headTilt = MathUtils.lerp(-0.06, -0.08, ease);
            p.rUpperArm = MathUtils.lerp(-1.16, 1.42, ease);
            p.rLowerArm = MathUtils.lerp(-0.32, 1.54, ease);
            p.rHandPose = 'curse_thrust';
            p.shraapCharge = 1.0;
            p.shraapBeam = Math.sin(q * Math.PI * 0.85);
            p.rThigh = -0.32; p.rShin = -0.18;
            p.lThigh = 0.36;  p.lShin = 0.06;
          } else if (prog < 0.84) {
            // Phase 3: Dramatic Blazing Karmic Curse Beam Hold!
            const q = MathUtils.smoothstep(0.54, 0.84, prog);
            p.hipX = Math.sin(t * 22) * 1.4 * (1 - q * 0.5);
            p.hipY = -238;
            p.torsoTilt = 0.16;
            p.headTilt = -0.08;
            p.rUpperArm = 1.42;
            p.rLowerArm = 1.54;
            p.rHandPose = 'curse_thrust';
            p.shraapCharge = 1.0 - q * 0.35;
            p.shraapBeam = 1.0 - q * 0.45;
            p.rThigh = -0.32; p.rShin = -0.18;
            p.lThigh = 0.36;  p.lShin = 0.06;
          } else {
            // Phase 4: Solemn Smooth Recovery
            const q = MathUtils.smoothstep(0.84, 1.0, prog);
            p.hipY = MathUtils.lerp(-238, -250, q);
            p.torsoTilt = MathUtils.lerp(0.16, 0.01, q);
            p.headTilt = MathUtils.lerp(-0.08, 0.0, q);
            p.rUpperArm = MathUtils.lerp(1.42, -0.35, q);
            p.rLowerArm = MathUtils.lerp(1.54, 0.10, q);
            p.rHandPose = 'open_wise';
            p.shraapCharge = Math.max(0, 0.65 * (1 - q));
            p.shraapBeam = 0;
            p.rThigh = MathUtils.lerp(-0.32, -0.17, q); p.rShin = MathUtils.lerp(-0.18, -0.05, q);
            p.lThigh = MathUtils.lerp(0.36, 0.19, q);   p.lShin = MathUtils.lerp(0.06, 0.08, q);
          }
          break;
        }

        // 5. BESTOW ASHIRWAD (Serene Upright Vedic Blessing Palm!)
        case 'bestow_ashirwad': {
          p.hipY = -250 + breath * 1.6;
          p.torsoTilt = 0.03;
          p.headTilt = 0.03;
          p.blessGlow = 0.85;

          if (this.showStaff) {
            p.rUseFK = 0.0; p.rTargetX = -88; p.rTargetY = -238; p.rBendDir = -1; p.rHandPose = 'grip_staff';
          }
          p.lUseFK = 0.0;
          p.lTargetX = 156;
          p.lTargetY = -362 + breath * 3.5;
          p.lBendDir = -1;
          p.lHandPose = 'bless_palm';
          break;
        }

        // 6. DEEP PADMASANA TAPASYA MEDITATION (Auto-Seated Camera!)
        case 'sit_meditate': {
          p.seatedFactor = 1.0;
          p.staffVisible = false;
          p.kamandaluVisible = false;
          p.hipY = -74 + breath * 1.2;
          p.torsoTilt = 0.0 + breath * 0.006;
          p.headTilt = 0.04;

          p.rUseFK = 0.0; p.rTargetX = -82; p.rTargetY = -58; p.rBendDir = -1; p.rHandPose = 'dhyana_mudra';
          p.lUseFK = 0.0; p.lTargetX = 82;  p.lTargetY = -58; p.lBendDir = 1;  p.lHandPose = 'dhyana_mudra';
          p.shadowScale = 1.38;
          p.shadowAlpha = 0.44;
          break;
        }

        // 7. WALK PILGRIM (Dignified Pendulum FK Sage Stride!)
        case 'walk_pilgrim': {
          const cyc = t * 3.4, s = Math.sin(cyc), c = Math.cos(cyc), bob = Math.abs(c) * 6;
          p.hipY = -246 - bob;
          p.torsoTilt = 0.05 + s * 0.016;
          p.kamandaluVisible = this.showKamandalu;

          p.rThigh = s * 0.34 - 0.03; p.rShin = p.rThigh - Math.max(0.05, -c * 0.40 + 0.08); p.rFoot = p.rShin * 0.45;
          p.lThigh = -s * 0.34 + 0.03; p.lShin = p.lThigh - Math.max(0.05, c * 0.40 + 0.08); p.lFoot = p.lShin * 0.45;

          p.lUseFK = 1.0;
          p.lUpperArm = s * 0.28 + 0.05;
          p.lLowerArm = p.lUpperArm + 0.22 + Math.max(0, s) * 0.14;
          p.lHandPose = this.showKamandalu ? 'hold_kamandalu' : 'open_wise';

          if (this.showStaff) {
            p.rUseFK = 0.0;
            p.rTargetX = -84 - s * 20;
            p.rTargetY = -238 - Math.max(0, -s) * 18;
            p.rBendDir = -1;
            p.rHandPose = 'grip_staff';
            p.staffWorldAng = -0.04 - s * 0.09;
          } else {
            p.rUseFK = 1.0;
            p.rUpperArm = -s * 0.28 - 0.05;
            p.rLowerArm = p.rUpperArm + 0.22;
            p.rHandPose = 'open_wise';
          }
          break;
        }

        // 8. REVERENT VEDIC NAMASKAR (Split-Layer Front Forearms + Open Serene Eyes!)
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
          p.staffVisible = false; p.kamandaluVisible = false;
          p.namaskarFactor = f; p.devotionalEyes = bow * 0.16; p.lForearmFront = f > 0.08;

          p.hipY = -250 + breath * 1.4;
          p.torsoTilt = MathUtils.lerp(0.01, 0.09, bow);
          p.headTilt = MathUtils.lerp(0.0, 0.14, bow);
          p.headNodY = bow * 3.0;

          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f); p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.16; p.rLowerArm = 0.06; p.lUpperArm = 0.16; p.lLowerArm = 0.28;

          const arcOut = Math.sin(f * Math.PI) * 20;
          const hx = 8 + bow * 3, hy = -326 + bow * 5;
          p.rTargetX = MathUtils.lerp(-80, hx - 3, f) - arcOut * 0.55; p.rTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.rBendDir = -1; p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_wise';
          p.lTargetX = MathUtils.lerp(80, hx + 3, f) + arcOut * 0.55; p.lTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.lBendDir = 1; p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_wise';
          break;
        }
      }

      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER RENDER PIPELINE (2x OFFSCREEN COMPOSITING FOR MYSTERY FORM!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const prof = FORM_PROFILES[this.form] || FORM_PROFILES.valmiki;
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.ashram_gold;
      const pal = { ...prof, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing * pal.heightScale, this.scale * pal.heightScale);

      const torsoLen = 152;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const chest = { x: hip.x + sinT * 105, y: hip.y - cosT * 105 - p.chestLift * 0.4 };
      const neckBase = { x: hip.x + sinT * (torsoLen + 2), y: hip.y - cosT * (torsoLen + 2) - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };
      const rShoulder = { x: neckBase.x - cosT * (pal.chestW - 8) - sinT * 15, y: neckBase.y - sinT * (pal.chestW - 8) + cosT * 15 };
      const lShoulder = { x: neckBase.x + cosT * (pal.chestW - 10) - sinT * 17, y: neckBase.y + sinT * (pal.chestW - 10) + cosT * 17 };

      const L1 = 86, L2 = 80;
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
      const rig = { torsoLen, hip, chest, neckBase, headPivot, rShoulder, lShoulder, armL, armR };

      const activeAura = Math.max(this.auraIntensity, p.shraapCharge * 0.9, this._curExpr.tapasGlow * 0.65);

      // 1. TAPASYA BRAHMA-TEJ AURA & ROTATING VEDIC MANDALA HALO
      if (activeAura > 0.03) {
        this._drawTapasyaAuraBack(ctx, chest, pal, activeAura, t);
      }
      if (this.showHalo && (pal.haloDefault || this.auraIntensity > 0.35 || p.shraapCharge > 0.1)) {
        this._drawBrahmaTejHalo(ctx, { x: headPivot.x, y: headPivot.y - 42 }, pal, p.shraapCharge, t);
      }

      // 2. GROUND CONTACT SHADOW (OR MYSTERY SHADOW-MIST PEDESTAL!)
      this._drawGroundShadow(ctx, p, pal, t);

      // 3. COMPLETE SOLID BODY (2x Offscreen Composited for 'shraap_mystery' -> ZERO X-Ray!)
      if (pal.bodyAlpha < 0.99 && typeof document !== 'undefined') {
        const bw = 1100, bh = 880, ox = 550, oy = 740, dpr = 2;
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
        ctx.globalAlpha = pal.bodyAlpha;
        ctx.drawImage(this._bufCanvas, -ox, -oy, bw, bh);
        ctx.restore();
      } else {
        this._renderCompleteBodySolid(ctx, rig, pal, p, t);
      }

      // 4. FOREGROUND VFX: PART 3 BLAZING SHRAAP CURSE BEAM / GOLDEN AKSHARA WRITING SPARKS!
      if (p.shraapCharge > 0.05 || p.shraapBeam > 0.02) {
        this._drawShraapCurseVFX(ctx, armR.end, p.shraapCharge, p.shraapBeam, t);
      }
      if (p.granthVisible || activeAura > 0.35) {
        this._drawForegroundTapasSparks(ctx, chest, armL.end, p.granthVisible, pal, activeAura, t);
      }

      ctx.restore();
    }

    _renderCompleteBodySolid(ctx, rig, pal, p, t) {
      const { torsoLen, hip, chest, headPivot, rShoulder, lShoulder, armL, armR } = rig;
      const staffActive = this.showStaff && p.staffVisible;

      // A. 16-POINT BILLOWING SAFFRON ASCETIC SHAWL BACK
      if (this.showShawl) {
        this._drawBillowingAsceticShawl(ctx, rShoulder, pal, t, p.shraapCharge);
      }

      // B. FLOWING SAGE BACK HAIR LOCKS
      this._drawSageBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      // C. FAR/LEFT ARM (Upper only behind chest during Namaskar OR Seated Ramayana Writing!)
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        if (p.kamandaluVisible) this._drawSacredKamandalu(ctx, armL.end, armL.lowerAng, pal, t);
        this._drawSeamlessSageArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.blessGlow);
      }

      // D. STANDING LEGS + WOODEN KHADAU PADUKAS (When Standing!)
      const rHip = { x: hip.x - 27, y: hip.y + 8 }, lHip = { x: hip.x + 26, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 114, y: rHip.y + Math.cos(p.rThigh) * 114 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 112, y: rK.y + Math.cos(p.rShin) * 112 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 114, y: lHip.y + Math.cos(p.lThigh) * 114 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 112, y: lK.y + Math.cos(p.lShin) * 112 };
      if (p.seatedFactor <= 0.5) {
        this._drawSeamlessLegAndKhadau(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, true);
        this._drawSeamlessLegAndKhadau(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, false);
      }

      // E. UNIFIED ASCETIC TORSO, BHASMA STRIPES, JANEU & RUDRAKSHA MALA!
      this._drawSageTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // F. ASCETIC GERUA DHOTI & CLOTH KNOTTED WAISTBAND ON TOP (Standing OR Padmasana Sit!)
      if (p.seatedFactor > 0.5) {
        this._drawPadmasanaLowerBody(ctx, hip, pal, t);
      } else {
        this._drawSageStandingDhoti(ctx, hip, rK, lK, pal, t);
      }

      // G. DRAPED ASCETIC SHAWL ACROSS CHEST/SHOULDER
      if (this.showShawl) {
        this._drawShawlFrontDrape(ctx, rShoulder, chest, hip, pal);
      }

      // H. NOBLE VEDIC RISHI HEAD, JAW-SYNCED FLOWING BEARD & TOWERING JATA-JOOT!
      this._drawSageHead(ctx, headPivot, p.torsoTilt + p.headTilt, p, pal, t);

      // I. LEFT FOREARM IN FRONT OF TORSO (Namaskar & Seated Ramayana Granth!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true);
        if (p.granthVisible) {
          this._drawValmikiRamayanaGranth(ctx, armL.end.x - 16, armL.end.y - 6, t);
        }
      }

      // J. NEAR/RIGHT ARM + GOLDEN PEACOCK-FEATHER LEKHANI STYLUS OR BRAHMA-DAND STAFF!
      const rh = p.namaskarFactor > 0.78 ? 'none' : (staffActive ? 'grip_staff_back' : p.rHandPose);
      this._drawSeamlessSageArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false, 0);

      if (p.lekhaniVisible) {
        this._drawPeacockLekhaniStylus(ctx, armR.end, t);
      }

      if (staffActive) {
        this._drawSacredBrahmaDand(ctx, armR.end, p.staffWorldAng, pal, t);
        this._drawStaffFingersOverlay(ctx, armR.end, p.staffWorldAng, pal);
      }

      // K. UNIFIED JOINED VEDIC NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        this._drawUnifiedSageNamaskar(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS ASCETIC ARMS, RUDRAKSHA BANDS & EXPRESSIVE SAGE HANDS
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3, bulge = 1) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0);
      ctx.bezierCurveTo(-w1 * (bulge < 0 ? 1.10 : 0.95), len * 0.28, -w2 * (bulge < 0 ? 1.05 : 0.96), len * 0.68, -w3, len);
      ctx.lineTo(w3, len);
      ctx.bezierCurveTo(w2 * (bulge > 0 ? 1.06 : 0.96), len * 0.68, w1 * (bulge > 0 ? 1.10 : 0.95), len * 0.28, w0, 0);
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
      ctx.moveTo(-19.5, 4); ctx.bezierCurveTo(-20.5, len * 0.28, -17, len * 0.68, -14, len);
      ctx.moveTo(18.5, 19); ctx.bezierCurveTo(22.0, len * 0.36, 18.5, len * 0.68, 14, len);
      ctx.stroke(); ctx.restore();
    }

    _drawRudrakshaBeadBand(ctx, cx, cy, width, ang, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-ang);
      const count = width > 32 ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const bx = -width * 0.42 + (i / (count - 1)) * (width * 0.84);
        ctx.fillStyle = pal.isMystery ? '#3B1836' : '#6B3014';
        ctx.strokeStyle = pal.isMystery ? '#FF7038' : '#C98A32';
        ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(bx, 0, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      const shR = 19, elR = 14;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.7; ctx.lineJoin = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR, 20.5, 17, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      this._drawRudrakshaBeadBand(ctx, MathUtils.lerp(sh.x, el.x, 0.45), MathUtils.lerp(sh.y, el.y, 0.45), 38, ua, pal);
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      const elR = 14, wrR = 9.5;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.7; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, elR, 16.5, 13, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.2, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 16.7, 13.2, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      this._drawRudrakshaBeadBand(ctx, MathUtils.lerp(el.x, wr.x, 0.85), MathUtils.lerp(el.y, wr.y, 0.85), 22, la, pal);
      if (pose && pose !== 'none') this._drawSageHand(ctx, wr, la, pose, pal, isBack, 0);
    }

    _drawSeamlessSageArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, blessGlow) {
      const shR = isBack ? 18.5 : 20, elR = 14, wrR = 9.5;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.7; ctx.lineJoin = 'round';
      this._strokeShoulderOuterOnly(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 16.5, 13, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 92, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.2, 20.8, 17.2, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 16.7, 13.2, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      // Vibhuti Bhasma Stripes on Upper Arm for Maharishi Agastya & Shraap Rishi!
      if (pal.hasBhasmaStripes) {
        const bx = MathUtils.lerp(sh.x, el.x, 0.28), by = MathUtils.lerp(sh.y, el.y, 0.28);
        ctx.save(); ctx.translate(bx, by); ctx.rotate(-ua);
        ctx.strokeStyle = pal.isMystery ? 'rgba(255, 140, 82, 0.55)' : 'rgba(248, 244, 232, 0.78)';
        ctx.lineWidth = 2.0; ctx.lineCap = 'round';
        for (const dy of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(-12, dy); ctx.lineTo(12, dy); ctx.stroke(); }
        ctx.restore();
      }

      this._drawRudrakshaBeadBand(ctx, MathUtils.lerp(sh.x, el.x, 0.46), MathUtils.lerp(sh.y, el.y, 0.46), 38, ua, pal);
      this._drawRudrakshaBeadBand(ctx, MathUtils.lerp(el.x, wr.x, 0.85), MathUtils.lerp(el.y, wr.y, 0.85), 22, la, pal);

      if (pose && pose !== 'none') this._drawSageHand(ctx, wr, la, pose, pal, isBack, blessGlow);
    }

    _drawSageHand(ctx, wrist, handAng, pose, pal, isBack, blessGlow) {
      ctx.save(); ctx.translate(wrist.x, wrist.y);

      if (pose === 'bless_palm') {
        if (blessGlow > 0.05) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          const bg = ctx.createRadialGradient(0, -18, 4, 0, -18, 62 * blessGlow);
          bg.addColorStop(0, `rgba(255, 248, 195, ${0.84 * blessGlow})`); bg.addColorStop(1, 'rgba(255, 195, 70, 0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, -18, 62 * blessGlow, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        ctx.rotate(0.14);
        ctx.fillStyle = this._makeSkinGrad(ctx, 0, -16, 30, pal, false);
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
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

      ctx.rotate(-handAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 28, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';

      if (pose === 'grip_staff_back' || pose === 'hold_kamandalu' || pose === 'hold_lekhani' || pose === 'hold_granth') {
        ctx.beginPath(); ctx.roundRect(-10.5, -9, 21, 20, 6.5); ctx.fill(); ctx.stroke();
      } else if (pose === 'dhyana_mudra') {
        // Serene Jnana-Mudra Resting on Lotus Knee (Thumb & Index Touching!)
        ctx.beginPath(); ctx.ellipse(0, 11, 11, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(-4, 12, 4.2, 0, Math.PI * 2); ctx.stroke();
      } else if (pose === 'curse_thrust' || pose === 'curse_cup') {
        // Dramatic Outstretched Shraap Curse Hand with Spread Fingers!
        ctx.beginPath();
        ctx.moveTo(-8.5, -2); ctx.lineTo(-12, 10);
        ctx.quadraticCurveTo(-20, 15, -16, 22); ctx.quadraticCurveTo(-10, 24, -6.5, 16);
        ctx.lineTo(-7, 34); ctx.quadraticCurveTo(-2, 37, 0.5, 28);
        ctx.lineTo(3.5, 35); ctx.quadraticCurveTo(8, 36, 8.5, 26);
        ctx.lineTo(13, 27); ctx.quadraticCurveTo(16, 22, 11, 9);
        ctx.lineTo(8.5, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-8, -2); ctx.lineTo(-11, 10);
        ctx.quadraticCurveTo(-18, 14, -15, 20); ctx.quadraticCurveTo(-10, 22, -6, 15);
        ctx.lineTo(-6, 30); ctx.quadraticCurveTo(-1.5, 33, 0.5, 26);
        ctx.lineTo(3, 32); ctx.quadraticCurveTo(7.5, 33, 8, 24);
        ctx.lineTo(11, 25); ctx.quadraticCurveTo(14, 21, 10, 9);
        ctx.lineTo(8, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawStaffFingersOverlay(ctx, wrist, ang, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 0, 26, pal, false); ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.75;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-9.5, -9.5 + i * 5.2, 19, 5.2, 2.4); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-6.5, -14, 16.5, 7.2, 3.4); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawUnifiedSageNamaskar(ctx, cx, cy, tilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt * 0.42 + 0.04);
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
    // 7. STANDING LEGS + KHADAU PADUKAS & PADMASANA LOTUS-SIT LOWER BODY!
    // ------------------------------------------------------------------------
    _drawSeamlessLegAndKhadau(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, isBack) {
      const kneeR = 16, ankleR = 10.2;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.7; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 26, 27, 19.5, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, 20.5, 14, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 88, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, 26.2, 27.2, 19.7, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, 20.7, 14.2, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      ctx.save(); ctx.translate(anklePt.x, anklePt.y); ctx.rotate(-footAng * 0.3);
      ctx.fillStyle = this._makeSkinGrad(ctx, 10, 10, 40, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -2); ctx.bezierCurveTo(-14, 7, -15, 15, -9, 20.5);
      ctx.quadraticCurveTo(5, 19.5, 18, 21); ctx.quadraticCurveTo(31, 22, 40, 19);
      ctx.quadraticCurveTo(43, 15, 35, 11); ctx.bezierCurveTo(24, 7, 15, 3, 10, -2);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      if (this.showPadukas && !pal.isMystery) {
        ctx.fillStyle = '#733F16'; ctx.strokeStyle = '#331805'; ctx.lineWidth = 1.35;
        ctx.beginPath(); ctx.roundRect(-14, 20, 54, 5.2, 2.4); ctx.fill(); ctx.stroke();
        ctx.fillRect(-10, 25, 8.5, 4); ctx.fillRect(23, 25, 8.5, 4);
        ctx.fillStyle = '#C98A32'; ctx.beginPath(); ctx.arc(30, 18.5, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawSageStandingDhoti(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 2.8) * 7 * Math.max(0.3, this.windStrength) * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 66, hip.y, hip.x + 66, hip.y + 150);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      // Longer Dignified Vedic Sage Dhoti (Drakes smoothly past knees!)
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 4, hip.y - 5); ctx.lineTo(hip.x + 52, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 68, hip.y + 42, lK.x + 30, lK.y + 8, lK.x + 24, lK.y + 48);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 52, hip.x + 2, hip.y + 84); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 54, hip.y - 5); ctx.lineTo(hip.x + 12, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 68, rK.x + 18, rK.y + 44);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 54, rK.x - 26, rK.y + 36);
      ctx.bezierCurveTo(hip.x - 70, hip.y + 46, hip.x - 62, hip.y + 14, hip.x - 54, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();

      // Central Draped Ascetic Pleats
      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath(); ctx.moveTo(hip.x - 16, hip.y + 2); ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 88, hip.x + 16 + wave, hip.y + 174);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 186, hip.x - 15 + wave * 0.9, hip.y + 170);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.4, hip.y + 88, hip.x - 16, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.45; ctx.stroke();

      // Draped Saffron Cloth Waistband (Kamar-Vastra) ON TOP!
      this._drawAsceticClothWaistband(ctx, hip.x, hip.y - 4, 108, pal);
      ctx.restore();
    }

    _drawPadmasanaLowerBody(ctx, hip, pal, t) {
      ctx.save();
      const flutter = Math.sin(t * 2.6) * 3.5 * this.windStrength;

      // Woven Kusha-Grass Meditation Mat (Kushasana) Underneath Seated Sage!
      if (!pal.isMystery) {
        ctx.fillStyle = '#B88D44'; ctx.strokeStyle = '#5C3B10'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.ellipse(hip.x, 2, 148, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#E6C275'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(hip.x, 1, 134, 16, 0, 0, Math.PI * 2); ctx.stroke();
      }

      const dg = ctx.createLinearGradient(hip.x - 120, hip.y, hip.x + 120, hip.y + 72);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.35, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x + 8, hip.y - 6);
      ctx.bezierCurveTo(hip.x + 84, hip.y - 2, hip.x + 132, hip.y + 22, hip.x + 118, hip.y + 54);
      ctx.bezierCurveTo(hip.x + 92, hip.y + 74, hip.x + 18, hip.y + 72, hip.x - 14, hip.y + 58); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 52, hip.y - 8);
      ctx.bezierCurveTo(hip.x - 114, hip.y + 2, hip.x - 136, hip.y + 30, hip.x - 118, hip.y + 60);
      ctx.bezierCurveTo(hip.x - 92, hip.y + 78, hip.x - 8, hip.y + 78, hip.x + 48, hip.y + 68);
      ctx.quadraticCurveTo(hip.x + 52, hip.y + 42, hip.x + 18, hip.y + 16); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();

      // Padmasana Folded Bare Feet Peeking Calmly
      ctx.fillStyle = this._makeSkinGrad(ctx, hip.x, hip.y + 52, 90, pal, false);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(hip.x - 88, hip.y + 50); ctx.quadraticCurveTo(hip.x - 24, hip.y + 38, hip.x + 36, hip.y + 44);
      ctx.quadraticCurveTo(hip.x + 64, hip.y + 48, hip.x + 66, hip.y + 62);
      ctx.quadraticCurveTo(hip.x + 42, hip.y + 74, hip.x - 18, hip.y + 74);
      ctx.quadraticCurveTo(hip.x - 76, hip.y + 74, hip.x - 88, hip.y + 50); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath(); ctx.moveTo(hip.x - 17, hip.y + 2); ctx.lineTo(hip.x + 18, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 24 + flutter, hip.y + 46, hip.x + 13 + flutter, hip.y + 72);
      ctx.lineTo(hip.x - 19 + flutter * 0.7, hip.y + 70); ctx.quadraticCurveTo(hip.x - 23, hip.y + 40, hip.x - 17, hip.y + 2);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.4; ctx.stroke();

      this._drawAsceticClothWaistband(ctx, hip.x, hip.y - 4, 108, pal);
      ctx.restore();
    }

    _drawAsceticClothWaistband(ctx, cx, cy, w, pal) {
      ctx.save();
      const hw = w * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, pal.shawlDark); g.addColorStop(0.5, pal.shawlLight); g.addColorStop(1, pal.shawlDark);
      ctx.fillStyle = g; ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - 8, w, 16, 6); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(cx - hw + 6, cy); ctx.lineTo(cx + hw - 6, cy); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. ASCETIC TORSO, BHASMA STRIPES, RUDRAKSHA MALA & SAFFRON UTTARIYA
    // ------------------------------------------------------------------------
    _drawSageTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24;
      const waistW = pal.waistW, chestW = pal.chestW, neckW = 19.5;

      const sg = ctx.createLinearGradient(-chestW, topY, chestW, 18);
      sg.addColorStop(0, pal.skinCelShadow); sg.addColorStop(0.32, pal.skinBase); sg.addColorStop(0.84, pal.skinWarm); sg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;

      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 14);
      ctx.bezierCurveTo(-waistW - 5, -38, -chestW - 4, -90, -chestW, topY + 18);
      ctx.bezierCurveTo(-45, topY - 2, -26, topY - 6, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(26, topY - 6, 45, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -90, waistW + 5, -38, waistW - 2, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34;
      ctx.beginPath(); ctx.ellipse(1, headY + 5, 25, 12, 0, 0, Math.PI * 2); ctx.fill();

      // Sacred Vibhuti Bhasma Tripundra Stripes across Broad Chest (Agastya & Shraap Rishi!)
      if (pal.hasBhasmaStripes) {
        ctx.strokeStyle = pal.isMystery ? 'rgba(255, 130, 72, 0.45)' : 'rgba(248, 244, 232, 0.72)';
        ctx.lineWidth = 2.4; ctx.lineCap = 'round';
        for (const dy of [-10, -2, 6]) {
          ctx.beginPath(); ctx.moveTo(-42, topY + 58 + dy); ctx.quadraticCurveTo(0, topY + 64 + dy, 44, topY + 58 + dy); ctx.stroke();
        }
      }

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.80; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(19, headY + 4); ctx.bezierCurveTo(28, topY - 4, 48, topY + 2, chestW - 3, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -88, waistW + 3, -38, waistW - 2, 6); ctx.stroke();
      ctx.restore();

      // Sacred White Triple-Strand Vedic Janeu
      ctx.save(); ctx.strokeStyle = pal.isMystery ? 'rgba(255, 195, 120, 0.65)' : '#FFFDF5'; ctx.lineWidth = 2.1;
      for (let s = 0; s < 3; s++) {
        const o = s * 1.9;
        ctx.beginPath(); ctx.moveTo(-27 + o, topY + 1); ctx.bezierCurveTo(-15 + o, topY + 46, 16 + o, -72, waistW - 5, 2 + o); ctx.stroke();
      }
      ctx.restore();

      // Heavy Sacred Two-Tier Rudraksha Mala!
      for (const rad of [33, 47]) {
        const count = rad === 33 ? 13 : 17;
        for (let i = 0; i < count; i++) {
          const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / (count - 1));
          const bx = 1 + Math.cos(a) * rad, by = topY + 12 + Math.sin(a) * (rad + 10);
          ctx.fillStyle = pal.isMystery ? '#381534' : '#6B3014';
          ctx.strokeStyle = pal.isMystery ? '#FF8042' : '#D99E3B';
          ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.arc(bx, by, rad === 33 ? 4.4 : 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawBillowingAsceticShawl(ctx, rSh, pal, t, surge) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.35, this.windStrength) + surge * 0.9, 0.35, 2.2);
      const dir = this.windDirection;
      const sx = rSh.x - 6, sy = rSh.y - 4;
      const steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (155 + wind * 58), dropY = 238;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.5) * 24 * dir;
        const rippleY = Math.sin(u * 4.6 - t * (2.8 + surge * 2.2)) * (11 + wind * 10) * Math.pow(u, 0.85);
        const px = sx + reachX * Math.pow(u, 0.92) + sCurveX;
        const py = sy + dropY * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 24 + rippleY;
        const hw = MathUtils.lerp(18, 34, u) * (0.84 + 0.16 * Math.cos(u * 4.6 - t * 1.6));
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
      g.addColorStop(0, pal.shawlDark); g.addColorStop(0.4, pal.shawlBase); g.addColorStop(0.75, pal.shawlLight); g.addColorStop(1, pal.shawlDark);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y); ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.4; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }

    _drawShawlFrontDrape(ctx, rSh, chest, hip, pal) {
      ctx.save();
      const g = ctx.createLinearGradient(rSh.x - 16, rSh.y - 16, hip.x + 48, hip.y);
      g.addColorStop(0, pal.shawlLight); g.addColorStop(0.5, pal.shawlBase); g.addColorStop(1, pal.shawlDark);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rSh.x - 16, rSh.y - 10); ctx.quadraticCurveTo(rSh.x + 8, rSh.y - 24, rSh.x + 28, rSh.y - 8);
      ctx.bezierCurveTo(chest.x + 10, chest.y + 16, hip.x + 36, hip.y - 46, hip.x + 52, hip.y - 8);
      ctx.lineTo(hip.x + 26, hip.y - 2);
      ctx.bezierCurveTo(chest.x - 10, chest.y + 28, rSh.x - 20, rSh.y + 24, rSh.x - 16, rSh.y - 10);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. NOBLE VEDIC SAGE HEAD, JAW-SYNCED FLOWING BEARD & TOWERING JATA-JOOT!
    // ------------------------------------------------------------------------
    _drawSageBackHair(ctx, headPivot, ang, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(ang * 0.45);
      const dir = this.windDirection, wind = Math.max(0.3, this.windStrength);
      for (const L of [{ ox: -16, w: 22, len: 74, ph: 0.0, c: pal.hairShadow }, { ox: 0, w: 28, len: 82, ph: 0.9, c: pal.hairMid }, { ox: 16, w: 20, len: 70, ph: 1.7, c: pal.hairShadow }]) {
        const s = Math.sin(t * 2.8 + L.ph) * (4 + wind * 5), p = dir * (8 + wind * 14);
        ctx.fillStyle = L.c;
        ctx.beginPath(); ctx.moveTo(L.ox - L.w * 0.5, -40);
        ctx.bezierCurveTo(L.ox - L.w * 0.5 + p * 0.3, -10, L.ox - L.w * 0.25 + p * 0.8 + s * 0.5, -40 + L.len * 0.8, L.ox + p + s, -40 + L.len);
        ctx.quadraticCurveTo(L.ox + L.w * 0.3 + p * 0.85 + s * 0.7, -36 + L.len, L.ox + L.w * 0.5, -40); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    _drawSageHead(ctx, headPivot, headAng, p, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);
      const vis = this._curViseme, jawDrop = vis.open * 8.5;

      // Sculpted Ascetic Ears (Rudraksha Ear-Studs)
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 28, -32);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.65;
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.bezierCurveTo(side * 9, -13, side * 10, -2, side * 7, 9);
        ctx.quadraticCurveTo(side * 3, 14, -side * 1, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Noble Wise Ascetic Face Silhouette
      const fg = ctx.createLinearGradient(-30, -58, 30, -8);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.32, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95;
      ctx.beginPath();
      ctx.moveTo(0, -72); ctx.bezierCurveTo(25, -72, 30, -54, 29, -34);
      ctx.bezierCurveTo(28, -18, 22, -2, 12, 5); ctx.quadraticCurveTo(1, 10, -10, 5);
      ctx.bezierCurveTo(-21, -2, -28, -18, -28, -34); ctx.bezierCurveTo(-29, -54, -24, -72, 0, -72);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.38;
      ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(-14, -74); ctx.bezierCurveTo(-20, -40, -19, -12, -6, 12); ctx.lineTo(-34, 12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.85; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(26, -46); ctx.bezierCurveTo(29, -30, 27, -12, 12, 5); ctx.stroke();
      ctx.restore();

      // JAW-SYNCED FLOWING SAGE BEARD & 8-VISEME LIP-SYNC MOUTH!
      this._drawJawSyncedSageBeard(ctx, pal, vis, jawDrop, t);

      // Refined Wise Straight Nose
      const nx = 1.5, ny = -24;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.42;
      ctx.beginPath(); ctx.moveTo(nx - 1.8, ny - 14); ctx.lineTo(nx - 5.2, ny + 0.5); ctx.quadraticCurveTo(nx - 1.5, ny + 3.4, nx + 1.4, ny + 1.2); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.55;
      ctx.beginPath(); ctx.moveTo(nx - 5.6, ny + 0.4); ctx.quadraticCurveTo(nx - 2.6, ny + 3.6, nx + 0.8, ny + 2.4); ctx.quadraticCurveTo(nx + 4.4, ny + 3.4, nx + 6.2, ny + 0.2); ctx.stroke();

      // 100% Mirrored Symmetric Wise Sage Eyes (OR Piercing Blazing Eyes in Mystery Form!)
      this._drawSageEyesAndBrows(ctx, p, pal, t);

      // Sacred Forehead Vibhuti Tripundra & Chandan Bindu!
      ctx.strokeStyle = pal.isMystery ? 'rgba(255, 140, 72, 0.82)' : '#FAF5E8';
      ctx.lineWidth = 1.9; ctx.lineCap = 'round';
      for (const dy of [-4.0, 0, 4.0]) {
        ctx.beginPath(); ctx.moveTo(-11, -54 + dy); ctx.quadraticCurveTo(1.5, -55.5 + dy, 14, -54 + dy); ctx.stroke();
      }
      ctx.fillStyle = pal.isMystery ? '#FF381C' : '#D92218';
      ctx.beginPath(); ctx.arc(1.5, -54, 3.0, 0, Math.PI * 2); ctx.fill();

      // Towering Braided Ascetic Jata-Joot Crown Bound with Rudraksha Mala!
      this._drawSageJataJoot(ctx, pal, t);
      ctx.restore();
    }

    _drawJawSyncedSageBeard(ctx, pal, vis, jawDrop, t) {
      ctx.save();
      const mx = 1.5, my = -9.6;
      const windSway = Math.sin(t * 2.3) * 3.8 * this.windStrength * this.windDirection;
      const len = pal.beardLen;
      const bY = my + 2 + jawDrop;

      const bg = ctx.createLinearGradient(mx - 32, bY, mx + 32, bY + len);
      bg.addColorStop(0, pal.hairLight); bg.addColorStop(0.45, pal.hairMid); bg.addColorStop(1, pal.hairShadow);

      ctx.fillStyle = bg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-30, -34); ctx.lineTo(-31, -8);
      ctx.bezierCurveTo(-34, bY + len * 0.42, -24 + windSway * 0.5, bY + len * 0.82, -10 + windSway, bY + len * 0.94);
      ctx.quadraticCurveTo(mx + windSway * 1.15, bY + len + 12, 12 + windSway, bY + len * 0.94);
      ctx.bezierCurveTo(26 + windSway * 0.5, bY + len * 0.82, 34, bY + len * 0.42, 31, -8);
      ctx.lineTo(30, -34); ctx.lineTo(25, -32);
      ctx.bezierCurveTo(24, -10, 16, my + 2, mx, my + 2);
      ctx.bezierCurveTo(-16, my + 2, -24, -10, -25, -32);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Flowing Beard Strand Lines
      ctx.strokeStyle = pal.hairDark; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-18, bY + 6); ctx.quadraticCurveTo(-16, bY + len * 0.5, -6 + windSway * 0.8, bY + len * 0.88);
      ctx.moveTo(-2, bY + 10); ctx.quadraticCurveTo(0, bY + len * 0.55, windSway, bY + len + 4);
      ctx.moveTo(14, bY + 8);  ctx.quadraticCurveTo(16, bY + len * 0.5, 8 + windSway * 0.8, bY + len * 0.86);
      ctx.stroke(); ctx.globalAlpha = 1;

      // 8-Viseme Mouth Cavity & Lower Lip
      const halfW = 13.0 * vis.width, openH = 9.5 * vis.open;
      const cy = my - this._curExpr.smile * 2.8;
      if (openH > 0.7) {
        ctx.fillStyle = pal.isMystery ? '#380614' : '#320D0C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.86, cy); ctx.quadraticCurveTo(mx, my - 0.2, mx + halfW * 0.86, cy);
        ctx.quadraticCurveTo(mx, my + 2.8 + openH, mx - halfW * 0.86, cy); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15 && !pal.isMystery) {
          ctx.fillStyle = '#FFFDF5'; ctx.fillRect(mx - halfW * 0.56, my - 0.5, halfW * 1.12, 3.6);
        }
      }
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.ellipse(mx, my + 3.6 + openH, halfW * 0.48, 2.1, 0, 0, Math.PI * 2); ctx.fill();

      // Flowing Wise Sage Mustache
      ctx.fillStyle = pal.hairLight; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(mx, my - 5.2);
      ctx.bezierCurveTo(mx - 12, my - 7.5, mx - 24, my - 2, mx - 29, my + 12);
      ctx.quadraticCurveTo(mx - 17, my + 10, mx - 8, my + 1.5);
      ctx.quadraticCurveTo(mx - 2, my + 1.2, mx, my - 1.0);
      ctx.quadraticCurveTo(mx + 2, my + 1.2, mx + 8, my + 1.5);
      ctx.quadraticCurveTo(mx + 17, my + 10, mx + 29, my + 12);
      ctx.bezierCurveTo(mx + 24, my - 2, mx + 12, my - 7.5, mx, my - 5.2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawSageEyesAndBrows(ctx, p, pal, t) {
      let blink = 0;
      const bCyc = t % 4.9;
      if (this.blinkOverride !== null) blink = MathUtils.clamp(this.blinkOverride, 0, 1);
      else if (bCyc > 4.72) blink = Math.sin(((bCyc - 4.72) / 0.18) * Math.PI);

      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - p.devotionalEyes), 0, 0.98);
      const isWrath = pal.isMystery || p.shraapCharge > 0.35 || this._curExpr.tapasGlow > 0.8;

      for (const E of [{ cx: -11.6, cy: -40.0, side: -1, b: this._curExpr.browL }, { cx: 14.2, cy: -40.0, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.0, eh = 4.5 * openF;

        if (openF > 0.14) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.26, ew * 0.50, -eh * 1.26, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.46, eh * 1.08, -ew * 0.40, eh * 1.08, -ew, 0.5); ctx.closePath();
          ctx.fillStyle = isWrath ? '#FFF2B8' : '#FFFDF8'; ctx.fill(); ctx.clip();

          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5;
          const py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.3;
          const ig = ctx.createRadialGradient(px, py + 0.4, 0.6, px, py, 4.4);
          if (isWrath) {
            ig.addColorStop(0, '#FFFFFF'); ig.addColorStop(0.5, '#FFCC38'); ig.addColorStop(1, '#D9240C');
          } else {
            ig.addColorStop(0, pal.irisInner); ig.addColorStop(0.7, pal.irisOuter); ig.addColorStop(1, '#120602');
          }
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.4, 0, Math.PI * 2); ctx.fill();
          if (!pal.isMystery) {
            ctx.fillStyle = '#0D0603'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.3 * E.side, py - 1.2, 1.25, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          if (isWrath) {
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            const eg = ctx.createRadialGradient(0, 0, 1, 0, 0, 19);
            eg.addColorStop(0, 'rgba(255, 224, 120, 0.85)'); eg.addColorStop(0.55, 'rgba(255, 82, 32, 0.42)'); eg.addColorStop(1, 'rgba(255, 30, 10, 0)');
            ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(0, 0, 19, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          }

          ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.15; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew - 0.3, 0.5); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.28, ew * 0.50, -eh * 1.28, ew + 0.6, -0.7); ctx.stroke();

          // Gentle Wisdom Lines at Outer Eye Corner
          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.44; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(ew + 1.5, -0.8); ctx.lineTo(ew + 4.8, -2.4); ctx.moveTo(ew + 1.6, 1.2); ctx.lineTo(ew + 4.8, 1.8); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          // Serene Curved Meditative Eyelid Arc (Deep Dhyana!)
          ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.2); ctx.quadraticCurveTo(0, 4.4, ew + 0.5, -0.3); ctx.stroke();
        }

        const r = -this._curExpr.browRaise * 3.0, dip = E.b * 4.4;
        ctx.fillStyle = pal.hairLight; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.15;
        ctx.beginPath(); ctx.moveTo(-8.6, -8.8 + r + dip); ctx.quadraticCurveTo(1.8, -13.2 + r, 12.0, -8.4 + r - dip * 0.35);
        ctx.quadraticCurveTo(1.8, -8.0 + r, -8.6, -4.6 + r + dip); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    }

    _drawSageJataJoot(ctx, pal, t) {
      ctx.save();
      // Sealed Sage Hairline
      const hg = ctx.createLinearGradient(-32, -78, 32, -32);
      hg.addColorStop(0, pal.hairShadow); hg.addColorStop(0.5, pal.hairLight); hg.addColorStop(1, pal.hairShadow);
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.moveTo(-31, -30); ctx.bezierCurveTo(-36, -54, -24, -76, 0, -76);
      ctx.bezierCurveTo(24, -76, 36, -54, 31, -30); ctx.lineTo(27, -34);
      ctx.quadraticCurveTo(25, -56, 13, -61); ctx.quadraticCurveTo(1, -64, -12, -61); ctx.quadraticCurveTo(-24, -56, -27, -34); ctx.closePath(); ctx.fill();

      // Multi-Tier Coiled Vedic Ascetic Jata-Joot Top-Knot!
      const tiers = [
        { y: -84, rx: 24, ry: 16 },
        { y: -104, rx: 18, ry: 14 },
        { y: -120, rx: 12, ry: 10 }
      ];
      for (const T of tiers) {
        const tg = ctx.createRadialGradient(4, T.y - 4, 2, 0, T.y, T.rx);
        tg.addColorStop(0, pal.hairLight); tg.addColorStop(0.55, pal.hairMid); tg.addColorStop(1, pal.hairShadow);
        ctx.fillStyle = tg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, T.y, T.rx, T.ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = pal.hairDark; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(-T.rx * 0.6, T.y + 4); ctx.quadraticCurveTo(-T.rx * 0.2, T.y - 6, T.rx * 0.3, T.y - T.ry * 0.8);
        ctx.moveTo(0, T.y + 5); ctx.quadraticCurveTo(T.rx * 0.3, T.y - 4, T.rx * 0.65, T.y - T.ry * 0.6); ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Sacred Rudraksha Jata-Band Encircling Base of Jata-Joot!
      for (let i = -3; i <= 3; i++) {
        ctx.fillStyle = pal.isMystery ? '#3B1836' : '#6B3014';
        ctx.strokeStyle = pal.isMystery ? '#FF7838' : '#E0A842'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(i * 6.2, -71 + Math.abs(i) * 1.1, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. SACRED RISHI PROPS: BRAHMA-DAND, KAMANDALU, RAMAYANA GRANTH & LEKHANI
    // ------------------------------------------------------------------------
    _drawSacredBrahmaDand(ctx, wrist, worldAng, pal, t) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);
      const wg = ctx.createLinearGradient(-6, 0, 6, 0);
      wg.addColorStop(0, pal.isMystery ? '#14081E' : '#361C0A');
      wg.addColorStop(0.5, pal.isMystery ? '#4D2159' : '#966134');
      wg.addColorStop(1, pal.isMystery ? '#100618' : '#2E1608');
      ctx.fillStyle = wg; ctx.strokeStyle = '#1E0E05'; ctx.lineWidth = 1.75;
      ctx.beginPath(); ctx.roundRect(-5, -206, 10, 444, 4); ctx.fill(); ctx.stroke();

      // Bamboo Knots & Brass Ferrule at Ground (+234)
      ctx.strokeStyle = '#D9A13B'; ctx.lineWidth = 2.0;
      for (const ky of [-150, -78, 64, 146]) { ctx.beginPath(); ctx.moveTo(-6, ky); ctx.lineTo(6, ky); ctx.stroke(); }
      ctx.fillStyle = '#C98F32'; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-6.5, 224, 13, 14, 2); ctx.fill(); ctx.stroke();

      // Fluttering Sacred Saffron Cloth Ribbon + Rudraksha Lotus Finial (-214)
      const rw = Math.sin(t * 3.8) * 9 * Math.max(0.35, this.windStrength);
      const rDir = this.windDirection;
      ctx.fillStyle = pal.shawlLight; ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rDir * 6, -182); ctx.quadraticCurveTo(rDir * 28, -168 + rw * 0.4, rDir * 44, -148 + rw);
      ctx.lineTo(rDir * 36, -138 + rw); ctx.quadraticCurveTo(rDir * 20, -158 + rw * 0.4, rDir * 4, -174);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#F5C445'; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, -214, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = pal.isMystery ? '#FF401C' : '#6B3014';
      ctx.beginPath(); ctx.arc(0, -214, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawSacredKamandalu(ctx, wrist, handAng, pal, t) {
      // Sacred Copper-Gold Vedic Kamandalu (Water Vessel Hanging Cleanly by Handle!)
      ctx.save(); ctx.translate(wrist.x, wrist.y + 8); ctx.rotate(Math.sin(t * 2.2) * 0.04);

      // Curved Brass Carrying Handle
      ctx.strokeStyle = pal.isMystery ? '#FF8042' : '#E8B642'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, 14, 15, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();

      // Sculpted Copper-Gold Water Vessel Belly + Curved Spout!
      const kg = ctx.createRadialGradient(-6, 30, 3, 0, 34, 24);
      if (pal.isMystery) {
        kg.addColorStop(0, '#963858'); kg.addColorStop(0.55, '#421230'); kg.addColorStop(1, '#1A0618');
      } else {
        kg.addColorStop(0, '#FFE4A0'); kg.addColorStop(0.45, '#D4822A'); kg.addColorStop(0.85, '#8A420E'); kg.addColorStop(1, '#4A1F05');
      }
      ctx.fillStyle = kg; ctx.strokeStyle = '#3B1804'; ctx.lineWidth = 1.6;
      // Spout
      ctx.beginPath(); ctx.moveTo(14, 28); ctx.quadraticCurveTo(28, 22, 26, 12); ctx.lineTo(22, 12); ctx.quadraticCurveTo(22, 20, 12, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Vessel Body
      ctx.beginPath(); ctx.ellipse(0, 34, 20, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Flared Vessel Neck
      ctx.beginPath(); ctx.roundRect(-7, 11, 14, 9, 3); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawValmikiRamayanaGranth(ctx, cx, cy, t) {
      // Glowing Sacred Valmiki Ramayana Bhojpatra Palm-Leaf Manuscript!
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.14);

      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const gl = ctx.createRadialGradient(0, 0, 6, 0, 0, 64);
      gl.addColorStop(0, 'rgba(255, 242, 165, 0.72)'); gl.addColorStop(1, 'rgba(255, 175, 45, 0)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, 64, 0, Math.PI * 2); ctx.fill(); ctx.restore();

      // Crimson-Gold Wooden Manuscript Binding Cover
      ctx.fillStyle = '#8F1818'; ctx.strokeStyle = '#4A0808'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-48, -16, 96, 36, 5); ctx.fill(); ctx.stroke();

      // Golden-Cream Sacred Bhojpatra Palm Leaves Stacked Neatly!
      const pg = ctx.createLinearGradient(-44, -14, 44, 16);
      pg.addColorStop(0, '#FFF5D0'); pg.addColorStop(0.5, '#F5DFA2'); pg.addColorStop(1, '#DFBE74');
      ctx.fillStyle = pg; ctx.strokeStyle = '#7A541C'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(-44, -14, 88, 28, 3); ctx.fill(); ctx.stroke();

      // Delicate Sanskrit Shloka Script Lines Glowing on Palm-Leaf!
      ctx.strokeStyle = '#7D280C'; ctx.lineWidth = 1.25; ctx.lineCap = 'round';
      for (const ly of [-7, -1, 5, 10]) {
        ctx.beginPath(); ctx.moveTo(-36, ly); ctx.lineTo(34, ly); ctx.stroke();
      }
      ctx.restore();
    }

    _drawPeacockLekhaniStylus(ctx, wrist, t) {
      // Golden Peacock-Feather Stylus (Mayur-Pankh Lekhani) in Valmiki's Right Hand!
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-0.55);

      // Glowing Golden Writing Nib Touching Palm-Leaf
      ctx.strokeStyle = '#FFF5C2'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -48); ctx.stroke();
      ctx.fillStyle = '#FFE47A'; ctx.beginPath(); ctx.arc(0, 14, 2.8, 0, Math.PI * 2); ctx.fill();

      // Lush Iridescent Peacock Feather Eye-Plume at Top of Quill!
      ctx.fillStyle = '#128558'; ctx.strokeStyle = '#073B26'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.ellipse(0, -44, 10, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1A54B8'; ctx.beginPath(); ctx.ellipse(0, -47, 5.8, 9.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE45E'; ctx.beginPath(); ctx.arc(0, -47, 3.0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. PART 3 SHRAAP CURSE BEAM, BRAHMA-TEJ HALO, AURA & SHADOWS
    // ------------------------------------------------------------------------
    _drawShraapCurseVFX(ctx, handPos, charge, beam, t) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const hx = handPos.x + 14, hy = handPos.y;

      // Blazing Crimson-Gold Tapas-Agni Orb in Outstretched Curse Palm!
      if (charge > 0.05) {
        const pulse = 1 + Math.sin(t * 16) * 0.1;
        const cg = ctx.createRadialGradient(hx, hy, 4, hx, hy, 78 * charge * pulse);
        cg.addColorStop(0, `rgba(255, 252, 210, ${0.95 * charge})`);
        cg.addColorStop(0.42, `rgba(255, 92, 36, ${0.65 * charge})`);
        cg.addColorStop(1, 'rgba(180, 15, 45, 0)');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(hx, hy, 78 * charge * pulse, 0, Math.PI * 2); ctx.fill();
      }

      // Dramatic Part 3 Crimson-Gold Shraap Curse Beam + Expanding Karmic Rings!
      if (beam > 0.04) {
        const endX = hx + 460 * beam;
        const bg = ctx.createLinearGradient(hx, hy, endX, hy);
        bg.addColorStop(0, `rgba(255, 250, 200, ${0.96 * beam})`);
        bg.addColorStop(0.45, `rgba(255, 78, 32, ${0.78 * beam})`);
        bg.addColorStop(1, 'rgba(180, 10, 60, 0)');
        ctx.strokeStyle = bg; ctx.lineWidth = 18 * beam; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(endX, hy + Math.sin(t * 20) * 8); ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 235, ${0.95 * beam})`; ctx.lineWidth = 4.5 * beam;
        ctx.beginPath(); ctx.moveTo(hx, hy);
        ctx.lineTo(hx + 120 * beam, hy - 14); ctx.lineTo(hx + 240 * beam, hy + 16); ctx.lineTo(endX, hy - 6); ctx.stroke();

        // Concentric Karmic Curse Shockwave Rings Along Beam!
        for (let r = 0; r < 3; r++) {
          const ph = (t * 2.2 + r * 0.33) % 1.0;
          const rx = hx + 40 + ph * 340 * beam;
          const rad = 22 + ph * 48;
          ctx.strokeStyle = `rgba(255, 195, 92, ${(1 - ph) * beam * 0.9})`;
          ctx.lineWidth = 3.0 * (1 - ph) + 0.8;
          ctx.beginPath(); ctx.ellipse(rx, hy, rad * 0.35, rad, 0, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawBrahmaTejHalo(ctx, center, pal, shraapCharge, t) {
      ctx.save(); ctx.translate(center.x, center.y); ctx.globalCompositeOperation = 'screen';
      const isCurse = pal.isMystery || shraapCharge > 0.25;
      const g = ctx.createRadialGradient(0, 0, 16, 0, 0, 102);
      g.addColorStop(0, isCurse ? 'rgba(255, 175, 95, 0.78)' : 'rgba(255, 248, 200, 0.80)');
      g.addColorStop(0.5, isCurse ? 'rgba(215, 42, 32, 0.38)' : 'rgba(255, 202, 82, 0.34)');
      g.addColorStop(1, 'rgba(255, 140, 20, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 102, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(t * (isCurse ? 0.65 : 0.22));
      ctx.strokeStyle = isCurse ? 'rgba(255, 128, 72, 0.82)' : 'rgba(255, 238, 162, 0.76)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 16; i++) {
        ctx.save(); ctx.rotate((i / 16) * Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(0, -68); ctx.quadraticCurveTo(6, -77, 0, -86); ctx.quadraticCurveTo(-6, -77, 0, -68); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawTapasyaAuraBack(ctx, chest, pal, intensity, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.2) * 0.05;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 22, chest.x, chest.y - 20, 310 * pulse);
      g.addColorStop(0, `rgba(${pal.auraRgb}, ${0.52 * intensity})`);
      g.addColorStop(0.52, `rgba(${pal.auraRgb}, ${0.22 * intensity})`);
      g.addColorStop(1, `rgba(${pal.auraRgb}, 0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(chest.x, chest.y - 20, 310 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawForegroundTapasSparks(ctx, chest, granthPos, isWriting, pal, intensity, t) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const count = isWriting ? 14 : 12;
      for (let i = 0; i < count; i++) {
        const s = i + 4;
        const life = (t * (0.48 + MathUtils.hash(s * 3) * 0.55) + MathUtils.hash(s * 7)) % 1.0;
        const baseX = isWriting ? granthPos.x - 10 : chest.x;
        const baseY = isWriting ? granthPos.y : chest.y + 150;
        const sx = baseX + (MathUtils.hash(s * 11) - 0.5) * (isWriting ? 120 : 250) + Math.sin(t * 3 + i) * 14;
        const sy = baseY - life * (isWriting ? 190 : 440);
        const a = Math.sin(life * Math.PI) * Math.max(0.55, intensity) * 0.88;
        ctx.fillStyle = pal.isMystery ? `rgba(255, 118, 68, ${a})` : `rgba(255, 244, 175, ${a})`;
        ctx.beginPath(); ctx.arc(sx, sy, 1.5 + MathUtils.hash(s * 17) * 2.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawGroundShadow(ctx, p, pal, t) {
      ctx.save();
      const grad = ctx.createRadialGradient(p.hipX, 0, 12, p.hipX, 0, 136 * p.shadowScale);
      grad.addColorStop(0, pal.isMystery ? 'rgba(28, 6, 38, 0.65)' : `rgba(18, 8, 4, ${p.shadowAlpha})`);
      grad.addColorStop(0.65, pal.isMystery ? 'rgba(62, 12, 54, 0.30)' : `rgba(18, 8, 4, ${p.shadowAlpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 4, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(p.hipX, 2, 136 * p.shadowScale, 22 * p.shadowScale, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharRishi = CharRishi;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Rishi = CharRishi;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharRishi;
  }
})(typeof window !== 'undefined' ? window : globalThis);