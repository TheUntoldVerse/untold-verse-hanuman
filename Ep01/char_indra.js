/**
 * ============================================================================
 * FILE 7C: char_indra.js — DEVRAJ INDRA (DEDICATED SWARGLOK SOVEREIGN RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Part 7 Cliffhanger Exact Fidelity:
 *   "जिसने स्वयं स्वर्ग के राजा देवराज इंद्र को भी सिंहासन से हिला दिया था...
 *    क्यों देवराज इंद्र को एक छोटे शिशु पर अपना अमोघ वज्र चलाना पड़ा?"
 *
 * Zero-Compromise Studio Detailing:
 *   - Imperial Towering Swarglok King Build (~590u) + Warm Luminous Complexion
 *   - Anatomically Contoured Carved Golden & Sapphire Chest Kavach Armor,
 *     Winged Golden Shoulder Pauldrons, Kantha Collar & Pearl-Ruby Haar!
 *   - Sculpted Aristocratic Face: Mirrored Piercing Thunderlord Eyes, Sleek
 *     Royal Mustache, Sculpted 8-Viseme Lips, Horizontal Sovereign Tilak,
 *     Swinging Makara-Kundals, Layered Dark Royal Hair & Multi-Tier Faceted
 *     Ruby-Sapphire Indra-Mukut + Rotating Thunder-Chakra Halo!
 *   - BOTH Seamless Muscular Arms + Full 5-Fingered Hands + Carved Bracers
 *   - Full Seamless Grounded Legs + Golden Nupurs + Sculpted Bare Feet
 *   - Layered Royal Indigo-Gold Pleated Brocade Dhoti + Visible Ratna-Mekhala
 *     + 16-Point Billowing Crimson-Gold Swarglok Cape with Pearl Jhalar!
 *   - 3-Layer Physically Gripped Crackling Golden AMOGH VAJRA + True Overhead
 *     Thunderbolt Hurl Strike with Jagged Electric Blast Beam!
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
  // 2. SWARGLOK & THUNDERSTORM LIGHTING PALETTES
  // --------------------------------------------------------------------------
  const LIGHTING_PRESETS = {
    storm_tempest: {
      skinBase: '#E5B88E',
      skinWarm: '#FFE3C2',
      skinCelShadow: '#B27C54',
      skinDeepShadow: '#75482A',
      outline: '#361B0D',
      lipUpper: '#994E40',
      lipLower: '#C26E5E',
      hairDark: '#0F0D18',
      hairMid: '#211D33',
      hairHighlight: '#5F669E',
      dhotiLight: '#4C6ED6',
      dhotiBase: '#22368C',
      dhotiShadow: '#121E59',
      dhotiDeep: '#091036',
      capeLight: '#DE2B34',
      capeBase: '#99121E',
      capeDark: '#520710',
      borderDeep: '#520710',
      zariGold: '#FFE373',
      rimColor: '#9CE8FF',      // Electric Thunder Backlight!
      rimAlpha: 0.92,
      hairRim: '#7AD9FF',
      rubyMain: '#D91824', rubyLight: '#FFA8AE', rubyDark: '#5E040A',
      saphMain: '#00B4E8', saphLight: '#C2FAFF', saphDark: '#064466'
    },
    swarglok_divine: {
      skinBase: '#EDC298',
      skinWarm: '#FFECD4',
      skinCelShadow: '#BD865A',
      skinDeepShadow: '#7D4E2E',
      outline: '#3B1E0E',
      lipUpper: '#A35444',
      lipLower: '#CC7866',
      hairDark: '#120E16',
      hairMid: '#261E30',
      hairHighlight: '#73658A',
      dhotiLight: '#5478E0',
      dhotiBase: '#263D99',
      dhotiShadow: '#142263',
      dhotiDeep: '#0B123B',
      capeLight: '#EB343B',
      capeBase: '#A61622',
      capeDark: '#590812',
      borderDeep: '#590812',
      zariGold: '#FFEB82',
      rimColor: '#FFF2A8',
      rimAlpha: 0.90,
      hairRim: '#FFE07A',
      rubyMain: '#E31B26', rubyLight: '#FFB5BA', rubyDark: '#66050A',
      saphMain: '#00C2F5', saphLight: '#D4FCFF', saphDark: '#064B70'
    },
    golden_glory: {
      skinBase: '#EBBF92',
      skinWarm: '#FFE8C7',
      skinCelShadow: '#B88255',
      skinDeepShadow: '#784A28',
      outline: '#381C0C',
      lipUpper: '#9E5242',
      lipLower: '#C77462',
      hairDark: '#120E14',
      hairMid: '#261D29',
      hairHighlight: '#7A6466',
      dhotiLight: '#4E72DB',
      dhotiBase: '#243A94',
      dhotiShadow: '#13205E',
      dhotiDeep: '#0A1138',
      capeLight: '#E63038',
      capeBase: '#A11420',
      capeDark: '#570710',
      borderDeep: '#570710',
      zariGold: '#FFE678',
      rimColor: '#FFE88A',
      rimAlpha: 0.92,
      hairRim: '#FFD468',
      rubyMain: '#DE1924', rubyLight: '#FFAEB3', rubyDark: '#610409',
      saphMain: '#00B8EB', saphLight: '#C7FAFF', saphDark: '#064769'
    }
  };

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0 },
    A:    { open: 0.88, width: 1.06, round: 0.22, teeth: 0.74 },
    E:    { open: 0.45, width: 1.18, round: 0.0,  teeth: 0.82 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66 },
    O:    { open: 0.70, width: 0.62, round: 0.95, teeth: 0.25 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10 },
    F:    { open: 0.16, width: 1.00, round: 0.0,  teeth: 0.90 }
  };

  const EXPRESSIONS = {
    thunder_wrath: { browL: 0.76,  browR: 0.76,  browRaise: -0.22, eyeOpen: 0.92, smile: -0.28, elecGlow: 0.95 },
    throne_shock:  { browL: -0.22, browR: -0.22, browRaise: 0.46,  eyeOpen: 1.08, smile: -0.20, elecGlow: 0.45 },
    regal_command: { browL: 0.22,  browR: 0.22,  browRaise: -0.04, eyeOpen: 0.84, smile: 0.08,  elecGlow: 0.25 },
    sovereign_calm:{ browL: 0.06,  browR: 0.06,  browRaise: 0.04,  eyeOpen: 0.82, smile: 0.22,  elecGlow: 0.15 }
  };

  // --------------------------------------------------------------------------
  // 3. MAIN CHARACTER CLASS: CharIndra (Dedicated Swarglok Masterpiece)
  // --------------------------------------------------------------------------
  class CharIndra {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'storm_tempest';
      this.showVajra = options.showVajra !== undefined ? options.showVajra : true;
      this.showCape = options.showCape !== undefined ? options.showCape : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : true;
      this.showKavach = options.showKavach !== undefined ? options.showKavach : true;

      this.action = options.action || 'vajra_windup';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'thunder_wrath';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.85;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.55;
      this.breathRate = options.breathRate || 1.8;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '⚡ Devraj Indra (Vajra)',
        standingHeight: 590,
        faceLocalY: -474,
        seatedFaceLocalY: -474,
        actions: ['vajra_windup', 'vajra_hurl_strike', 'throne_shock', 'sovereign_idle', 'command_speak', 'royal_walk'],
        expressions: ['thunder_wrath', 'throne_shock', 'regal_command', 'sovereign_calm'],
        lightings: ['storm_tempest', 'swarglok_divine', 'golden_glory'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showVajra', label: 'Show Crackling Amogh Vajra' },
          { key: 'showCape', label: 'Show Royal Swarglok Crimson Cape' },
          { key: 'showHalo', label: 'Show Thunder-Chakra Halo' },
          { key: 'showKavach', label: 'Show Carved Golden Chest Kavach' }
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
        if (name === 'throne_shock') this.expression = 'throne_shock';
        else if (name === 'vajra_windup' || name === 'vajra_hurl_strike') this.expression = 'thunder_wrath';
        else if (name === 'command_speak') this.expression = 'regal_command';
        else this.expression = 'sovereign_calm';
      }
    }
    setExpression(e) { if (EXPRESSIONS[e]) this.expression = e; }
    setViseme(v) { if (VISEMES[v]) this.viseme = v; }
    setLighting(l) { if (LIGHTING_PRESETS[l]) this.lightingMode = l; }

    update(dt = 1 / 60, absTime = null) {
      if (absTime !== null) this.time = absTime; else this.time += dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.thunder_wrath;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);

      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lsm = MathUtils.clamp(dt * 18.0, 0.05, 1.0);
      for (const k in this._curViseme) this._curViseme[k] = MathUtils.lerp(this._curViseme[k], tv[k], lsm);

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
    // 4. POSE & OVERHEAD THUNDERBOLT HURL STATE MACHINE (6 ACTIONS!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0, hipY: -254, torsoTilt: 0.0, chestLift: 0, headTilt: 0.0, headNodY: 0,

        rUseFK: 0.0, rUpperArm: -0.30, rLowerArm: -0.05, rTargetX: -104, rTargetY: -278, rBendDir: -1, rHandPose: 'grip_vajra',
        lUseFK: 1.0, lUpperArm: 0.22,  lLowerArm: 0.10,  lTargetX: 168,  lTargetY: -346, lBendDir: -1, lHandPose: 'fist',

        rThigh: -0.22, rShin: -0.07, rFoot: 0.04,
        lThigh: 0.24,  lShin: 0.11,  lFoot: 0.05,

        vajraWorldAng: -0.22,
        vajraCharge: 0.45,
        lightningBlast: 0.0,
        stormSurge: 0.0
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
      const breath = Math.sin(t * this.breathRate);
      const sway = Math.sin(t * 0.85);

      switch (actionName) {
        // 1. VAJRA WINDUP (PART 7 CLIFFHANGER — Towering Thunderlord Ready to Strike!)
        case 'vajra_windup': {
          const pulse = Math.sin(t * 4.2) * 0.04;
          p.hipY = -246 + breath * 2.0;
          p.torsoTilt = -0.15;
          p.chestLift = 6;
          p.headTilt = 0.08; // Chin focused sharply forward-right on Bal Hanuman!
          p.vajraCharge = 1.0;
          p.stormSurge = 0.85;

          // Wide Braced Thunderbolt Stance
          p.rThigh = -0.34; p.rShin = -0.22;
          p.lThigh = 0.42;  p.lShin = 0.06;

          // Right Arm Cocked High-Back Holding Crackling Amogh Vajra (100% Clear of Crown!)
          p.rUseFK = 1.0;
          p.rUpperArm = -1.94 + pulse;
          p.rLowerArm = -2.42 + pulse;
          p.rHandPose = 'grip_vajra';
          p.vajraWorldAng = 1.28; // Aimed fiercely forward-right!

          // Left Arm Pointing Fiercely Forward (lBendDir = -1 -> Natural Downward Elbow!)
          p.lUseFK = 0.0;
          p.lTargetX = 182;
          p.lTargetY = -346 + breath * 3;
          p.lBendDir = -1;
          p.lHandPose = 'point_command';
          break;
        }

        // 2. VAJRA HURL STRIKE (TRUE OVERHEAD JAVELIN THROW ARC + JAGGED LIGHTNING BLAST!)
        case 'vajra_hurl_strike': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.48) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.rUseFK = 1.0;
          p.rHandPose = 'grip_vajra';
          p.lUseFK = 0.0;
          p.lBendDir = -1;
          p.lHandPose = 'point_command';
          p.stormSurge = 1.0;

          if (prog < 0.40) {
            // Phase 1: Coil High-Back Overhead Charging Crackling Vajra!
            const q = MathUtils.smoothstep(0, 0.40, prog);
            p.hipY = MathUtils.lerp(-254, -244, q);
            p.torsoTilt = MathUtils.lerp(0.0, -0.18, q);
            p.headTilt = 0.08 * q;
            p.rUpperArm = MathUtils.lerp(-0.95, -1.96, q);
            p.rLowerArm = MathUtils.lerp(-0.45, -2.46, q);
            p.vajraWorldAng = MathUtils.lerp(-0.2, 1.32, q);
            p.vajraCharge = 0.5 + q * 0.5;
            p.lTargetX = 182; p.lTargetY = -346;
            p.rThigh = -0.34; p.rShin = -0.22; p.lThigh = 0.42; p.lShin = 0.06;
          } else if (prog < 0.58) {
            // Phase 2: EXPLOSIVE OVERHEAD THROW ARC (-1.96 -> -4.82 goes OVERHEAD through -PI!)
            const q = MathUtils.smoothstep(0.40, 0.58, prog);
            p.hipY = MathUtils.lerp(-244, -234, q);
            p.torsoTilt = MathUtils.lerp(-0.18, 0.28, q);
            p.headTilt = MathUtils.lerp(0.08, -0.18, q);
            p.rUpperArm = MathUtils.lerp(-1.96, -4.84, q); // Swings OVERHEAD straight forward!
            p.rLowerArm = MathUtils.lerp(-2.46, -4.76, q);
            p.vajraWorldAng = 1.54;
            p.vajraCharge = 1.0;
            p.lightningBlast = Math.sin(q * Math.PI);
            p.lTargetX = MathUtils.lerp(182, 118, q); p.lTargetY = MathUtils.lerp(-346, -296, q);
            p.lHandPose = 'fist';
            p.rThigh = -0.44; p.rShin = -0.42; p.lThigh = 0.54; p.lShin = 0.02;
          } else if (prog < 0.84) {
            // Phase 3: Dramatic Blazing Follow-Through Hold!
            const q = MathUtils.smoothstep(0.58, 0.84, prog);
            p.hipY = -236;
            p.torsoTilt = MathUtils.lerp(0.28, 0.16, q);
            p.headTilt = -0.10;
            p.rUpperArm = -4.84;
            p.rLowerArm = -4.76;
            p.vajraWorldAng = 1.54;
            p.vajraCharge = 1.0 - q * 0.4;
            p.lightningBlast = Math.max(0, 1 - q * 2.2);
            p.lTargetX = 118; p.lTargetY = -296; p.lHandPose = 'fist';
            p.rThigh = -0.40; p.rShin = -0.34; p.lThigh = 0.48; p.lShin = 0.04;
          } else {
            // Phase 4: Smooth Reset to Ready Stance
            const q = MathUtils.smoothstep(0.84, 1.0, prog);
            p.hipY = MathUtils.lerp(-236, -254, q);
            p.torsoTilt = MathUtils.lerp(0.16, 0.0, q);
            p.rUpperArm = MathUtils.lerp(1.44, -0.95, q); // Clean equivalent angle (+1.44 = -4.84 + 2PI)
            p.rLowerArm = MathUtils.lerp(1.52, -0.45, q);
            p.vajraWorldAng = MathUtils.lerp(1.54, -0.2, q);
            p.vajraCharge = 0.5;
            p.lTargetX = MathUtils.lerp(118, 182, q); p.lTargetY = MathUtils.lerp(-296, -346, q);
            p.rThigh = MathUtils.lerp(-0.40, -0.22, q); p.rShin = MathUtils.lerp(-0.34, -0.07, q);
            p.lThigh = MathUtils.lerp(0.48, 0.24, q);  p.lShin = MathUtils.lerp(0.04, 0.11, q);
          }
          break;
        }

        // 3. THRONE SHOCK (PART 7 — "स्वर्ग के राजा देवराज इंद्र को भी सिंहासन से हिला दिया था!")
        case 'throne_shock': {
          const jolt = Math.sin(t * 12) * 1.6;
          p.hipY = -248 + Math.abs(Math.sin(t * 2.2)) * 3;
          p.hipX = jolt;
          p.torsoTilt = -0.11;
          p.headTilt = 0.04;
          p.vajraCharge = 0.8;
          p.stormSurge = 0.55;

          p.rUseFK = 0.0; p.rTargetX = -122; p.rTargetY = -316; p.rBendDir = -1;
          p.rHandPose = 'grip_vajra'; p.vajraWorldAng = -0.36;

          p.lUseFK = 0.0; p.lTargetX = 164; p.lTargetY = -362; p.lBendDir = -1;
          p.lHandPose = 'open_command';
          break;
        }

        // 4. SOVEREIGN IDLE (Majestic Calm King of Swarglok!)
        case 'sovereign_idle': {
          p.hipY = -254 + breath * 2.0;
          p.torsoTilt = -0.02 + sway * 0.012;
          p.chestLift = 4 + breath * 2.5;
          p.vajraCharge = 0.4;

          p.rUseFK = 0.0; p.rTargetX = -104 + sway * 1.5; p.rTargetY = -278 - breath * 1.5; p.rBendDir = -1;
          p.rHandPose = 'grip_vajra'; p.vajraWorldAng = -0.22;

          p.lUseFK = 1.0; p.lUpperArm = 0.22 + breath * 0.015; p.lLowerArm = p.lUpperArm - 0.12;
          p.lHandPose = 'fist';
          break;
        }

        // 5. COMMAND SPEAK (Authoritative Deva Sabha Dialogue + 8-Viseme Lip-Sync!)
        case 'command_speak': {
          const g = Math.sin(t * 2.4);
          p.hipY = -254 + breath * 1.8; p.torsoTilt = 0.02 + g * 0.014;
          p.rUseFK = 0.0; p.rTargetX = -104; p.rTargetY = -278; p.rBendDir = -1;
          p.rHandPose = 'grip_vajra'; p.vajraWorldAng = -0.20;

          p.lUseFK = 0.0; p.lTargetX = 166 + g * 12; p.lTargetY = -336 + Math.cos(t * 2.0) * 10; p.lBendDir = -1;
          p.lHandPose = 'open_command';
          break;
        }

        // 6. ROYAL WALK (Stately Pendulum Kingly Stride!)
        case 'royal_walk': {
          const cyc = t * 4.2, s = Math.sin(cyc), c = Math.cos(cyc), bob = Math.abs(c) * 8;
          p.hipY = -248 - bob; p.torsoTilt = 0.05 + s * 0.018;
          p.rThigh = s * 0.38 - 0.03; p.rShin = p.rThigh - Math.max(0.05, -c * 0.46 + 0.08); p.rFoot = p.rShin * 0.45;
          p.lThigh = -s * 0.38 + 0.03; p.lShin = p.lThigh - Math.max(0.05, c * 0.46 + 0.08); p.lFoot = p.lShin * 0.45;

          p.lUseFK = 1.0; p.lUpperArm = s * 0.36 + 0.05; p.lLowerArm = p.lUpperArm + 0.22 + Math.max(0, s) * 0.16; p.lHandPose = 'open_command';
          p.rUseFK = 1.0; p.rUpperArm = -s * 0.32 - 0.14; p.rLowerArm = p.rUpperArm + 0.24;
          p.rHandPose = this.showVajra ? 'grip_vajra' : 'open_command';
          p.vajraWorldAng = p.rLowerArm - 0.15;
          break;
        }
      }
      return p;
    }

    // ------------------------------------------------------------------------
    // 5. MASTER Z-ORDERED RENDER PIPELINE (ZERO COMPROMISE SWARGLOK DETAIL!)
    // ------------------------------------------------------------------------
    draw(ctx) {
      const pal = LIGHTING_PRESETS[this.lightingMode] || LIGHTING_PRESETS.storm_tempest;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 156;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const chest = { x: hip.x + sinT * 108, y: hip.y - cosT * 108 - p.chestLift * 0.4 };
      const neckBase = { x: hip.x + sinT * (torsoLen + 2), y: hip.y - cosT * (torsoLen + 2) - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };
      const rShoulder = { x: neckBase.x - cosT * 60 - sinT * 16, y: neckBase.y - sinT * 60 + cosT * 16 };
      const lShoulder = { x: neckBase.x + cosT * 58 - sinT * 18, y: neckBase.y + sinT * 58 + cosT * 18 };

      const L1 = 88, L2 = 82;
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

      // 1. ELECTRIC SWARGLOK THUNDER AURA & ROTATING THUNDER-CHAKRA HALO!
      this._drawThunderAuraBack(ctx, chest, Math.max(this.auraIntensity, p.stormSurge * 0.8), t);
      if (this.showHalo) {
        this._drawThunderHalo(ctx, { x: headPivot.x, y: headPivot.y - 46 }, p.stormSurge, t);
      }

      // 2. GROUND SHADOW & 16-POINT BILLOWING CRIMSON-GOLD SWARGLOK CAPE!
      this._drawGroundShadow(ctx, hip.x);
      if (this.showCape) {
        this._drawBillowingSwarglokCape(ctx, rShoulder, pal, t, p.stormSurge);
      }

      // 3. LUSH LAYERED DARK ROYAL BACK HAIR
      this._drawRoyalBackHair(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.stormSurge);

      // 4. FAR/LEFT MUSCULAR ARM + WINGED PAULDRON + FULL SCULPTED 5-FINGERED HAND!
      this._drawSeamlessIndraArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true);

      // 5. FULL SEAMLESS GROUNDED LEGS + GOLDEN NUPURS + SCULPTED BARE FEET!
      const rHip = { x: hip.x - 30, y: hip.y + 8 }, lHip = { x: hip.x + 28, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 116, y: rHip.y + Math.cos(p.rThigh) * 116 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 114, y: rK.y + Math.cos(p.rShin) * 114 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 116, y: lHip.y + Math.cos(p.lThigh) * 116 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 114, y: lK.y + Math.cos(p.lShin) * 114 };
      this._drawSeamlessLegAndFoot(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, true);
      this._drawSeamlessLegAndFoot(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, false);

      // 6. UNIFIED TORSO + ANATOMICALLY CARVED GOLDEN-SAPPHIRE CHEST KAVACH ARMOR!
      this._drawIndraTorsoAndKavach(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 7. ROYAL DEEP-INDIGO PLEATED BROCADE DHOTI & RATNA-MEKHALA BELT ON TOP!
      this._drawIndraDhotiAndMekhala(ctx, hip, rK, lK, pal, t);

      // 8. SCULPTED ARISTOCRATIC DEVRAJ INDRA HEAD & MULTI-TIER FACETED INDRA-MUKUT!
      this._drawIndraHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      // 9. NEAR/RIGHT MUSCULAR ARM + WINGED PAULDRON + 3-LAYER CRACKLING AMOGH VAJRA!
      const rHand = this.showVajra ? 'grip_vajra_back' : p.rHandPose;
      this._drawSeamlessIndraArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHand, hip.x, pal, false);

      if (this.showVajra) {
        this._drawAmoghVajra(ctx, armR.end, p.vajraWorldAng, pal, p.vajraCharge, p.lightningBlast, t);
        this._drawVajraGripFingersOverlay(ctx, armR.end, p.vajraWorldAng, pal);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 6. SEAMLESS ARMS, WINGED GOLDEN PAULDRONS & FULL 5-FINGERED HANDS!
    // ------------------------------------------------------------------------
    _buildSeg(ctx, p0, p1, w0, w1, w2, w3, bulge = 1) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy) || 1;
      ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-w0, 0);
      ctx.bezierCurveTo(-w1 * (bulge < 0 ? 1.12 : 0.95), len * 0.28, -w2 * (bulge < 0 ? 1.06 : 0.96), len * 0.68, -w3, len);
      ctx.lineTo(w3, len);
      ctx.bezierCurveTo(w2 * (bulge > 0 ? 1.08 : 0.96), len * 0.68, w1 * (bulge > 0 ? 1.12 : 0.95), len * 0.28, w0, 0);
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

    _drawWingedPauldron(ctx, sh, ua, pal, isBack) {
      if (!this.showKavach) return;
      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(-ua * 0.25);
      const g = ctx.createLinearGradient(-30, -24, 30, 24);
      g.addColorStop(0, '#6E3E05'); g.addColorStop(0.32, '#F8C94E'); g.addColorStop(0.55, '#FFF8D4'); g.addColorStop(1, '#5E3203');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.6;
      const sx = isBack ? 1 : -1;
      // Layered Sculpted Imperial Swarglok Winged Shoulder Armor!
      ctx.beginPath();
      ctx.moveTo(sx * 32, 10);
      ctx.bezierCurveTo(sx * 40, -18, sx * 8, -32, -sx * 22, -10);
      ctx.quadraticCurveTo(0, 14, sx * 32, 10);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Secondary Lower Overlapping Gold Trim Plate
      ctx.beginPath();
      ctx.moveTo(sx * 28, 12); ctx.quadraticCurveTo(sx * 6, 24, -sx * 16, 8);
      ctx.quadraticCurveTo(sx * 6, 14, sx * 28, 12); ctx.closePath(); ctx.fill(); ctx.stroke();

      this._drawJewel(ctx, sx * 8, -8, 4.5, 5.2, pal.saphMain, pal.saphLight, pal.saphDark);
      ctx.restore();
    }

    _drawSeamlessIndraArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack) {
      const shR = 22, elR = 16, wrR = 10.5;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._buildSeg(ctx, sh, el, shR, 24, 20, elR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 19.5, 15, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 98, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR + 0.2, 24.2, 20.2, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 19.7, 15.2, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      // Clipped Forearm Contour Cel Shading + Electric Rim-Light!
      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, 19.5, 15, wrR, 1); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-24, -6); ctx.lineTo(-7, -6);
      ctx.bezierCurveTo(-11, fLen * 0.35, -9, fLen * 0.72, -5, fLen + 6); ctx.lineTo(-24, fLen + 6); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.52; ctx.lineWidth = 2.1;
        ctx.beginPath(); ctx.moveTo(14, 10); ctx.quadraticCurveTo(16, fLen * 0.45, 9, fLen - 10); ctx.stroke();
      }
      ctx.restore();

      // Winged Golden Pauldron + Golden Keyur Armlet + Carved Golden Wrist Bracer!
      this._drawWingedPauldron(ctx, sh, ua, pal, isBack);
      const kx = MathUtils.lerp(sh.x, el.x, 0.50), ky = MathUtils.lerp(sh.y, el.y, 0.50);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      this._drawGoldBand(ctx, 0, 0, 45, 11, pal.rubyMain, pal.rubyLight, pal.rubyDark); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.80), cy = MathUtils.lerp(el.y, wr.y, 0.80);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      this._drawGoldBand(ctx, 0, 0, 26, 20, pal.saphMain, pal.saphLight, pal.saphDark); ctx.restore();

      // FULL SCULPTED 5-FINGERED ROYAL HAND (ZERO CHOPPED WRIST STUMPS!)
      if (pose && pose !== 'none') this._drawIndraHand(ctx, wr, la, pose, pal, isBack);
    }

    _drawIndraHand(ctx, wrist, handAng, pose, pal, isBack) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-handAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 32, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';

      if (pose === 'grip_vajra_back') {
        ctx.beginPath(); ctx.roundRect(-12, -12, 24, 24, 7); ctx.fill(); ctx.stroke();
      } else if (pose === 'point_command') {
        // Imperious Commanding Pointing Finger of Devraj Indra!
        ctx.beginPath();
        ctx.moveTo(-10, -2); ctx.lineTo(-12, 16); ctx.quadraticCurveTo(-4, 22, 2, 18);
        ctx.lineTo(4, 38); ctx.quadraticCurveTo(9, 40, 10, 33); ctx.lineTo(11, 12); ctx.lineTo(10, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath();
        ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-15, 10, -12, 21);
        ctx.quadraticCurveTo(-1, 27, 12, 22); ctx.quadraticCurveTo(15, 11, 11, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 11); ctx.lineTo(-4, 22); ctx.moveTo(2, 11); ctx.lineTo(2, 23); ctx.moveTo(7, 10); ctx.lineTo(7, 21); ctx.stroke();
      } else {
        // Authoritative Open Sculpted 5-Fingered Sovereign Hand!
        ctx.beginPath();
        ctx.moveTo(-9, -2); ctx.lineTo(-12, 10);
        ctx.quadraticCurveTo(-20, 14, -17, 21); ctx.quadraticCurveTo(-11, 23, -7, 16);
        ctx.lineTo(-6, 32); ctx.quadraticCurveTo(-1.5, 35, 0.5, 28);
        ctx.lineTo(3, 34); ctx.quadraticCurveTo(7.5, 35, 8, 26);
        ctx.lineTo(12, 27); ctx.quadraticCurveTo(15, 22, 11, 9);
        ctx.lineTo(9, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawVajraGripFingersOverlay(ctx, wrist, vajraAng, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-vajraAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 0, 28, pal, false);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-10.5, -10.5 + i * 5.6, 21, 5.6, 2.6); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-7, -15, 18, 8.2, 3.8); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. FULL SEAMLESS LEGS + GOLDEN NUPURS + SCULPTED BARE FEET!
    // ------------------------------------------------------------------------
    _drawSeamlessLegAndFoot(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, isBack) {
      const kneeR = 17.5, ankleR = 11;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 30, 31, 22, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, 23, 15.5, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, 30.2, 31.2, 22.2, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, 23.2, 15.7, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y, sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save(); this._buildSeg(ctx, kneePt, anklePt, kneeR, 23, 15.5, ankleR, -1); ctx.clip();
      ctx.translate(kneePt.x, kneePt.y); ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.28 : 0.19;
      ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(-8, -8);
      ctx.bezierCurveTo(-14, sLen * 0.28, -12, sLen * 0.62, -5, sLen + 8); ctx.lineTo(-34, sLen + 8); ctx.closePath(); ctx.fill();
      if (!isBack) {
        ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.52; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(15, 10); ctx.quadraticCurveTo(17, sLen * 0.48, 9, sLen - 10); ctx.stroke();
      }
      ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89), ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, 27, 11, pal.saphMain, pal.saphLight, pal.saphDark); ctx.restore();

      // Full Sculpted Bare Sovereign Foot (Heel -> Arch -> Sculpted Toes — ZERO Chopped Ankles!)
      ctx.save(); ctx.translate(anklePt.x, anklePt.y); ctx.rotate(-footAng * 0.35);
      ctx.fillStyle = this._makeSkinGrad(ctx, 12, 10, 44, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-11, -3); ctx.bezierCurveTo(-15, 7, -17, 16, -10, 23);
      ctx.quadraticCurveTo(4, 21.5, 18, 23.5); ctx.quadraticCurveTo(32, 24.5, 42, 21.5);
      ctx.quadraticCurveTo(46, 17.5, 38, 13.5); ctx.bezierCurveTo(26, 9, 17, 4, 11, -3);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.globalAlpha = 0.58; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(33, 15.0); ctx.lineTo(35.8, 21.8); ctx.moveTo(28, 16.4); ctx.lineTo(30, 22.2); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. TORSO, ANATOMICAL CARVED CHEST KAVACH, INDIGO BROCADE DHOTI & CAPE!
    // ------------------------------------------------------------------------
    _drawIndraTorsoAndKavach(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24, waistW = 45, chestW = 68, neckW = 21;

      const sg = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      sg.addColorStop(0, pal.skinCelShadow); sg.addColorStop(0.32, pal.skinBase); sg.addColorStop(0.84, pal.skinWarm); sg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = sg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 14);
      ctx.bezierCurveTo(-waistW - 6, -38, -chestW - 6, -90, -chestW, topY + 18);
      ctx.bezierCurveTo(-48, topY - 4, -28, topY - 8, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(28, topY - 8, 48, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -90, waistW + 5, -38, waistW - 2, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Cast Chin Shadow on Neck
      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.36;
      ctx.beginPath(); ctx.ellipse(1, headY + 5, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // ANATOMICALLY CONTOURED CARVED SWARGLOK GOLDEN CHEST KAVACH (NO Sticky-Note Box!)
      if (this.showKavach) {
        const kg = ctx.createLinearGradient(-62, topY + 10, 62, -16);
        kg.addColorStop(0, '#6B3A05'); kg.addColorStop(0.28, '#F5C445'); kg.addColorStop(0.54, '#FFF8D4'); kg.addColorStop(0.82, '#C98216'); kg.addColorStop(1, '#5A3003');

        // Crimson Velvet Armor Under-Tunic Trim
        ctx.fillStyle = pal.capeBase; ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-chestW + 2, topY + 20); ctx.quadraticCurveTo(0, topY + 46, chestW - 2, topY + 20);
        ctx.lineTo(waistW + 1, 2); ctx.quadraticCurveTo(0, 14, -waistW - 1, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Sculpted Curvilinear Golden Pectoral & Abdominal Armor Plates!
        ctx.fillStyle = kg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-chestW + 4, topY + 22);
        // Sculpted Collarbone Curve Dip
        ctx.quadraticCurveTo(-24, topY + 38, 0, topY + 42);
        ctx.quadraticCurveTo(24, topY + 38, chestW - 4, topY + 22);
        // Curved Tapered Ribcage Armor Side
        ctx.bezierCurveTo(chestW - 2, -88, waistW + 6, -42, waistW - 2, -6);
        // Pointed Sovereign V-Bottom Armor Skirt!
        ctx.quadraticCurveTo(18, 4, 0, 8);
        ctx.quadraticCurveTo(-18, 4, -waistW + 2, -6);
        ctx.bezierCurveTo(-waistW - 6, -42, -chestW + 2, -88, -chestW + 4, topY + 22);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Carved Sculpted Pectoral Armor Engraving Lines & Layered Waist Lames!
        ctx.strokeStyle = '#784406'; ctx.lineWidth = 1.7; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-48, topY + 60); ctx.quadraticCurveTo(-22, topY + 74, -3, topY + 62);
        ctx.moveTo(48, topY + 60);  ctx.quadraticCurveTo(22, topY + 74, 3, topY + 62);
        ctx.moveTo(0, topY + 46);   ctx.lineTo(0, 4);
        ctx.moveTo(-36, -44); ctx.quadraticCurveTo(0, -34, 36, -44);
        ctx.moveTo(-34, -22); ctx.quadraticCurveTo(0, -12, 34, -22);
        ctx.stroke();

        // Central Glowing Indra-Neela Sapphire & Sunburst Crest on Armor Chest!
        this._drawJewel(ctx, 0, topY + 64, 8.2, 10.2, pal.saphMain, pal.saphLight, pal.saphDark);
        this._drawJewel(ctx, -26, topY + 52, 3.6, 3.6, pal.rubyMain, pal.rubyLight, pal.rubyDark);
        this._drawJewel(ctx,  26, topY + 52, 3.6, 3.6, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      }

      // Layered Imperial Kantha Collar & Swarglok Pearl-Ruby Necklace!
      const goldG = ctx.createLinearGradient(-34, topY, 34, topY + 42);
      goldG.addColorStop(0, '#784406'); goldG.addColorStop(0.32, '#F8C94E'); goldG.addColorStop(0.55, '#FFF8D4'); goldG.addColorStop(1, '#6E3E05');
      ctx.strokeStyle = goldG; ctx.lineWidth = 8.0; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(1, topY + 8, 30, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
      ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.2; ctx.stroke();
      this._drawJewel(ctx, 1, topY + 40, 5.2, 6.2, pal.rubyMain, pal.rubyLight, pal.rubyDark);

      ctx.restore();
    }

    _drawIndraDhotiAndMekhala(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.6) * 10 * this.windStrength * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 70, hip.y, hip.x + 70, hip.y + 125);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 4, hip.y - 5); ctx.lineTo(hip.x + 54, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 72, hip.y + 38, lK.x + 32, lK.y - 10, lK.x + 24, lK.y + 22);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 26, hip.x + 2, hip.y + 68); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 56, hip.y - 5); ctx.lineTo(hip.x + 12, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 56, rK.x + 18, rK.y + 20);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 28, rK.x - 28, rK.y + 12);
      ctx.bezierCurveTo(hip.x - 74, hip.y + 40, hip.x - 66, hip.y + 12, hip.x - 56, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // Central Royal Indigo-Gold Brocade Pleated Kachha with Golden Diamonds!
      ctx.fillStyle = pal.dhotiBase;
      ctx.beginPath(); ctx.moveTo(hip.x - 17, hip.y + 2); ctx.lineTo(hip.x + 18, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 24 + wave * 0.45, hip.y + 80, hip.x + 18 + wave, hip.y + 162);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 174, hip.x - 17 + wave * 0.9, hip.y + 158);
      ctx.quadraticCurveTo(hip.x - 22 + wave * 0.4, hip.y + 80, hip.x - 17, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      ctx.fillStyle = pal.zariGold;
      for (const dy of [44, 82, 120]) {
        const dx = hip.x + wave * (dy / 160);
        ctx.beginPath(); ctx.moveTo(dx, hip.y + dy - 5); ctx.lineTo(dx + 5, hip.y + dy); ctx.lineTo(dx, hip.y + dy + 5); ctx.lineTo(dx - 5, hip.y + dy); ctx.closePath(); ctx.fill();
      }

      // Ornate Jewel-Studded Golden Ratna-Mekhala Belt ON TOP!
      this._drawGoldBand(ctx, hip.x, hip.y - 4, 112, 16, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      ctx.restore();
    }

    _drawBillowingSwarglokCape(ctx, rSh, pal, t, surge) {
      ctx.save();
      const wind = Math.max(0.45, this.windStrength) + surge * 0.9;
      const dir = this.windDirection;
      const sx = rSh.x - 8, sy = rSh.y - 4;
      const steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (175 + wind * 68), dropY = 262 - surge * 38;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.55) * 30 * dir;
        const rippleY = Math.sin(u * 5.0 - t * (3.4 + surge * 2.2)) * (13 + wind * 12) * Math.pow(u, 0.85);
        const px = sx + reachX * Math.pow(u, 0.92) + sCurveX;
        const py = sy + dropY * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 28 + rippleY;
        const hw = MathUtils.lerp(20, 42, u) * (0.82 + 0.18 * Math.cos(u * 4.8 - t * 1.8));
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
      cg.addColorStop(0, pal.capeDark); cg.addColorStop(0.38, pal.capeBase); cg.addColorStop(0.72, pal.capeLight); cg.addColorStop(1, pal.capeDark);
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y); ctx.lineTo(botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.0; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const f = (k + 0.5) / 6;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        ctx.fillStyle = '#FFF3B8'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(bx + dir * 5, by + 4, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. ARISTOCRATIC DEVRAJ INDRA HEAD, ROYAL HAIR & MULTI-TIER INDRA-MUKUT!
    // ------------------------------------------------------------------------
    _drawRoyalBackHair(ctx, headPivot, ang, pal, t, surge) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(ang * 0.45);
      const dir = this.windDirection, wind = this.windStrength + surge;
      for (const L of [{ ox: -16, w: 24, len: 68, ph: 0.0, c: pal.hairDark }, { ox: 0, w: 30, len: 76, ph: 0.8, c: pal.hairMid }, { ox: 16, w: 22, len: 64, ph: 1.6, c: pal.hairDark }]) {
        const s = Math.sin(t * 3.8 + L.ph) * (5 + wind * 6), p = dir * (10 + wind * 18);
        ctx.fillStyle = L.c;
        ctx.beginPath(); ctx.moveTo(L.ox - L.w * 0.5, -40);
        ctx.bezierCurveTo(L.ox - L.w * 0.55 + p * 0.3, -12, L.ox - L.w * 0.25 + p * 0.8 + s * 0.5, -40 + L.len * 0.8, L.ox + p + s, -40 + L.len);
        ctx.quadraticCurveTo(L.ox + L.w * 0.35 + p * 0.85 + s * 0.7, -36 + L.len, L.ox + L.w * 0.5, -40); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    _drawIndraHead(ctx, headPivot, headAng, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // Sculpted Ears & Ornate Swinging Makara-Kundals with Faceted Rubies!
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 29, -32);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.65;
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.bezierCurveTo(side * 9, -13, side * 10, -2, side * 7, 8);
        ctx.quadraticCurveTo(side * 3, 13, -side * 1, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
        const sw = -headAng * 0.5 + Math.sin(t * 3.4 + side) * 0.06;
        ctx.save(); ctx.translate(side * 3.5, 11); ctx.rotate(sw);
        ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.arc(0, 7, 7.2, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.0; ctx.stroke();
        this._drawJewel(ctx, 0, 15.5, 3.0, 3.4, pal.rubyMain, pal.rubyLight, pal.rubyDark);
        ctx.restore(); ctx.restore();
      }

      // Chiseled Aristocratic Thunderlord Face Silhouette!
      const fg = ctx.createLinearGradient(-30, -58, 32, -10);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.32, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.95;
      ctx.beginPath();
      ctx.moveTo(0, -72); ctx.bezierCurveTo(25, -72, 31, -54, 30, -34);
      ctx.bezierCurveTo(29, -18, 22, -4, 12, 4); ctx.quadraticCurveTo(1, 9, -10, 4);
      ctx.bezierCurveTo(-21, -4, -29, -18, -29, -34); ctx.bezierCurveTo(-30, -54, -24, -72, 0, -72);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(-14, -74); ctx.bezierCurveTo(-21, -42, -20, -14, -6, 12); ctx.lineTo(-34, 12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(27, -46); ctx.bezierCurveTo(30, -32, 28, -12, 12, 4); ctx.stroke();
      ctx.restore();

      // Sculpted Straight Regal Nose
      const nx = 1.5, ny = -24;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.42;
      ctx.beginPath(); ctx.moveTo(nx - 2.0, ny - 15); ctx.lineTo(nx - 5.6, ny + 0.5); ctx.quadraticCurveTo(nx - 1.5, ny + 3.6, nx + 1.5, ny + 1.4); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.skinWarm; ctx.lineWidth = 1.85; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(nx + 0.4, ny - 14); ctx.lineTo(nx + 1.5, ny); ctx.stroke();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(nx - 6.0, ny + 0.4); ctx.quadraticCurveTo(nx - 2.8, ny + 3.6, nx + 0.8, ny + 2.4); ctx.quadraticCurveTo(nx + 4.6, ny + 3.4, nx + 6.4, ny + 0.2); ctx.stroke();

      // Sculpted Lips (8-Viseme Lip-Sync!) + Sleek Aristocratic Royal Mustache!
      const vis = this._curViseme, mx = 1.5, my = -9.6;
      const halfW = 12.2 * vis.width, openH = 8.8 * vis.open;
      const cy = my - this._curExpr.smile * 2.8;
      if (openH > 0.7) {
        ctx.fillStyle = '#300E12';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.85, cy); ctx.quadraticCurveTo(mx, my - 0.5, mx + halfW * 0.85, cy);
        ctx.quadraticCurveTo(mx, my + 2.8 + openH, mx - halfW * 0.85, cy); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15) { ctx.fillStyle = '#FFFDF8'; ctx.fillRect(mx - halfW * 0.58, my - 0.6, halfW * 1.16, 3.6); }
      }
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.ellipse(mx, my + 3.4 + openH, halfW * 0.50, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.35;
      ctx.beginPath(); ctx.moveTo(mx - halfW, cy); ctx.quadraticCurveTo(mx, my + 0.4, mx + halfW, cy); ctx.stroke();

      // Sleek Sculpted Imperial Royal Mustache
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath();
      ctx.moveTo(mx, my - 5.2); ctx.bezierCurveTo(mx - 10, my - 7.0, mx - 20, my - 2.2, mx - 24, my - 5.0);
      ctx.quadraticCurveTo(mx - 18, my + 2.0, mx - 8, my - 0.2); ctx.quadraticCurveTo(mx - 2, my + 0.4, mx, my - 1.8);
      ctx.quadraticCurveTo(mx + 2, my + 0.4, mx + 8, my - 0.2); ctx.quadraticCurveTo(mx + 18, my + 2.0, mx + 24, my - 5.0);
      ctx.bezierCurveTo(mx + 20, my - 2.2, mx + 10, my - 7.0, mx, my - 5.2); ctx.closePath(); ctx.fill();

      // 100% MIRRORED SYMMETRIC PIERCING THUNDERLORD EYES & STRONG REGAL BROWS!
      let blink = 0;
      const bCyc = t % 4.7;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (bCyc > 4.54) blink = Math.sin(((bCyc - 4.54) / 0.16) * Math.PI);
      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink), 0, 1.08);
      const elec = this._curExpr.elecGlow;

      for (const E of [{ cx: -11.8, cy: -40.5, side: -1, b: this._curExpr.browL }, { cx: 14.5, cy: -40.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.4, eh = 4.6 * openF;
        if (openF > 0.12) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.4); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.24, ew * 0.52, -eh * 1.24, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.46, eh * 1.06, -ew * 0.40, eh * 1.06, -ew, 0.4); ctx.closePath();
          ctx.fillStyle = elec > 0.85 ? '#E8FAFF' : '#FFFDF8'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.6, py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.35;
          const ig = ctx.createRadialGradient(px, py, 0.7, px, py, 4.5);
          if (elec > 0.7) {
            ig.addColorStop(0, '#FFFFFF'); ig.addColorStop(0.5, '#4CE2FF'); ig.addColorStop(1, '#09446B');
          } else {
            ig.addColorStop(0, '#C98422'); ig.addColorStop(0.55, '#6B360E'); ig.addColorStop(1, '#1E0C04');
          }
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0A0810'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.4 * E.side, py - 1.2, 1.3, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          if (elec > 0.5) {
            ctx.save(); ctx.globalCompositeOperation = 'lighter';
            const eg = ctx.createRadialGradient(0, 0, 1, 0, 0, 16);
            eg.addColorStop(0, `rgba(155, 240, 255, ${0.55 * elec})`); eg.addColorStop(1, 'rgba(60, 190, 255, 0)');
            ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          }

          ctx.strokeStyle = '#120D14'; ctx.lineWidth = 2.3; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew - 0.4, 0.4); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.28, ew * 0.52, -eh * 1.26, ew + 0.6, -0.7); ctx.stroke();
        } else {
          ctx.strokeStyle = '#120D14'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.3); ctx.quadraticCurveTo(0, 4.0, ew, -0.2); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 3.2, dip = E.b * 4.4;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-8.8, -8.8 + r + dip); ctx.lineTo(2.0, -11.6 + r); ctx.lineTo(11.8, -7.8 + r - dip * 0.35);
        ctx.lineTo(2.0, -7.8 + r); ctx.lineTo(-8.8, -4.8 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Iconic Horizontal Sovereign Third-Eye Tilak of Devraj Indra!
      ctx.strokeStyle = '#FFF5D0'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-7.5, -51); ctx.quadraticCurveTo(1.5, -53, 10.5, -51); ctx.stroke();
      ctx.fillStyle = '#D91822';
      ctx.beginPath(); ctx.ellipse(1.5, -51, 3.6, 2.2, 0, 0, Math.PI * 2); ctx.fill();

      // Sealed Masculine Royal Hairline + TOWERING ARCHITECTURAL MULTI-TIER INDRA-MUKUT!
      ctx.fillStyle = pal.hairDark;
      ctx.beginPath(); ctx.moveTo(-32, -32); ctx.bezierCurveTo(-36, -54, -24, -76, 0, -76);
      ctx.bezierCurveTo(25, -76, 37, -54, 33, -32); ctx.lineTo(28, -32); ctx.quadraticCurveTo(26, -55, 14, -60);
      ctx.quadraticCurveTo(1, -63, -13, -60); ctx.quadraticCurveTo(-25, -55, -27, -32); ctx.closePath(); ctx.fill();

      const cg = ctx.createLinearGradient(-36, -158, 36, -54);
      cg.addColorStop(0, '#6B3A05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5A3003');
      ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.6;

      // Sweeping Thunder-Wing Side Filigree Crests
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx * 26, -64); ctx.quadraticCurveTo(sx * 48, -76, sx * 44, -104);
        ctx.quadraticCurveTo(sx * 32, -92, sx * 24, -84); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Tier 1 Diadem + Tier 2 Temple Body + Tier 3 Carved Lotus Spire!
      ctx.beginPath(); ctx.moveTo(-35, -55); ctx.quadraticCurveTo(0, -65, 35, -55); ctx.lineTo(32, -76); ctx.quadraticCurveTo(0, -86, -32, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-27, -76); ctx.bezierCurveTo(-30, -102, -18, -120, -13, -124); ctx.lineTo(14, -124); ctx.bezierCurveTo(19, -120, 31, -102, 28, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-13, -124); ctx.quadraticCurveTo(-6, -144, 0.5, -158); ctx.quadraticCurveTo(7, -144, 14, -124); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Filigree Carved Crown Ribs
      ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-24, -92); ctx.quadraticCurveTo(0, -100, 24, -92); ctx.moveTo(-18, -108); ctx.quadraticCurveTo(0, -114, 18, -108); ctx.stroke();

      // Individual Faceted Crown Rubies & Sapphires (Separate beginPath each!)
      this._drawJewel(ctx, 0.5, -69, 5.8, 7.2, pal.rubyMain, pal.rubyLight, pal.rubyDark);
      this._drawJewel(ctx, 0.5, -100, 4.6, 5.6, pal.saphMain, pal.saphLight, pal.saphDark);
      this._drawJewel(ctx, -17, -68, 3.0, 3.4, pal.saphMain, pal.saphLight, pal.saphDark);
      this._drawJewel(ctx,  18, -68, 3.0, 3.4, pal.saphMain, pal.saphLight, pal.saphDark);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#6E3F05'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(0.5, -159, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. LEGENDARY CRACKLING AMOGH VAJRA + EXPLOSIVE THUNDERBOLT BLAST BEAM!
    // ------------------------------------------------------------------------
    _drawAmoghVajra(ctx, wrist, worldAng, pal, charge, blast, t) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);

      // Electric Plasma Aura around Vajra
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const pulse = 1 + Math.sin(t * 14) * 0.08;
      const vg = ctx.createRadialGradient(0, 0, 8, 0, 0, (105 + charge * 42) * pulse);
      vg.addColorStop(0, `rgba(235, 252, 255, ${0.85 * Math.max(0.45, charge)})`);
      vg.addColorStop(0.45, `rgba(80, 205, 255, ${0.46 * Math.max(0.45, charge)})`);
      vg.addColorStop(1, 'rgba(30, 120, 255, 0)');
      ctx.fillStyle = vg; ctx.beginPath(); ctx.arc(0, 0, (105 + charge * 42) * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const g = ctx.createLinearGradient(-18, -125, 18, 125);
      g.addColorStop(0, '#FFFAD8'); g.addColorStop(0.45, '#F8C94E'); g.addColorStop(0.85, '#C98216'); g.addColorStop(1, '#6E3E05');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.8;

      // Central Fluted Lotus Grip Core
      ctx.beginPath(); ctx.roundRect(-7, -26, 14, 52, 4); ctx.fill(); ctx.stroke();
      this._drawGoldBand(ctx, 0, -24, 22, 8, null);
      this._drawGoldBand(ctx, 0,  24, 22, 8, null);

      // Symmetrical Double-Ended 3-Pronged Sculpted Thunderbolt Blades!
      for (const dir of [-1, 1]) {
        // Central Razor Core Spike
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-6, dir * 26); ctx.lineTo(0, dir * 126); ctx.lineTo(6, dir * 26); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Curved Outer Lotus-Lightning Prongs
        for (const sx of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(sx * 5, dir * 26);
          ctx.bezierCurveTo(sx * 36, dir * 52, sx * 32, dir * 94, sx * 6, dir * 114);
          ctx.bezierCurveTo(sx * 21, dir * 88, sx * 21, dir * 56, sx * 5, dir * 36);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }

      // Deterministic Crackling Blue-White Lightning Arcs Dancing Between Prongs!
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = '#E5FBFF'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      const tick = Math.floor(t * 16);
      for (let i = 0; i < 4; i++) {
        const y0 = -95 + i * 62;
        ctx.beginPath();
        ctx.moveTo(-28, y0);
        ctx.lineTo((MathUtils.hash(tick * 3 + i) - 0.5) * 34, y0 + 14);
        ctx.lineTo((MathUtils.hash(tick * 7 + i) - 0.5) * 30, y0 + 26);
        ctx.lineTo(28, y0 + 20);
        ctx.stroke();
      }

      // Blinding Jagged Thunderbolt Strike Beam on 'vajra_hurl_strike'!
      if (blast > 0.05) {
        ctx.strokeStyle = `rgba(185, 245, 255, ${0.95 * blast})`; ctx.lineWidth = 9 * blast;
        ctx.beginPath();
        ctx.moveTo(0, 124); ctx.lineTo(24, 210); ctx.lineTo(-22, 310); ctx.lineTo(28, 430); ctx.lineTo(-14, 560);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.98 * blast})`; ctx.lineWidth = 3.5 * blast;
        ctx.stroke();

        // Impact Shockwave Ring at Vajra Tip
        ctx.strokeStyle = `rgba(210, 250, 255, ${0.85 * blast})`; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.ellipse(0, 128, 44 * blast, 14 * blast, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 11. THUNDER HALO, AURA, SHADOW & FACETED JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawThunderHalo(ctx, center, surge, t) {
      ctx.save(); ctx.translate(center.x, center.y); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(0, 0, 18, 0, 0, 108);
      g.addColorStop(0, 'rgba(220, 248, 255, 0.78)'); g.addColorStop(0.5, 'rgba(255, 212, 92, 0.36)'); g.addColorStop(1, 'rgba(80, 165, 255, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 108, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(t * (0.35 + surge * 0.8));
      ctx.strokeStyle = 'rgba(255, 236, 155, 0.80)'; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 12; i++) {
        ctx.save(); ctx.rotate((i / 12) * Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(0, -74); ctx.lineTo(6, -86); ctx.lineTo(0, -96); ctx.lineTo(-6, -86); ctx.closePath(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawThunderAuraBack(ctx, chest, level, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 4.5) * 0.06;
      const g = ctx.createRadialGradient(chest.x, chest.y - 20, 24, chest.x, chest.y - 20, 325 * pulse);
      g.addColorStop(0, `rgba(195, 240, 255, ${0.52 * level})`);
      g.addColorStop(0.48, `rgba(255, 198, 72, ${0.26 * level})`);
      g.addColorStop(1, 'rgba(60, 130, 255, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(chest.x, chest.y - 20, 325 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawGroundShadow(ctx, cx) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, 0, 14, cx, 0, 140);
      grad.addColorStop(0, 'rgba(12, 8, 20, 0.42)'); grad.addColorStop(0.65, 'rgba(12, 8, 20, 0.18)'); grad.addColorStop(1, 'rgba(12, 8, 20, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(cx, 2, 140, 23, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.5, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }

    _drawGoldBand(ctx, cx, cy, w, h, gemCol, gemLight, gemDark) {
      ctx.save();
      const hw = w * 0.5, hh = h * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#6B3A05'); g.addColorStop(0.28, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.5); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.4), Math.min(hh * 0.62, 3.4), gemCol, gemLight, gemDark);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 4. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  global.CharIndra = CharIndra;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Indra = CharIndra;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharIndra;
  }
})(typeof window !== 'undefined' ? window : globalThis);