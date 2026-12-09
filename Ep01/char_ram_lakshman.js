/**
 * ============================================================================
 * FILE 7B (v2 STUDIO-LOCKED): char_ram_lakshman.js — PRABHU SHRI RAM & LAKSHMAN
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * v2 Studio-Locked Precision Fixes:
 *   - Serene Open Rajiv-Lochan Lotus Eyes in 'namaskar' & 'reverent_calm'
 *     (ZERO awkward squinted/closed horizontal black slits!)
 *   - Fixed 'bless_serene' Right Arm (rBendDir = +1 -> Natural Downward Elbow
 *     rising cleanly into Graceful Upright Abhaya Blessing Palm!)
 *   - Fixed 'bow_draw_ready' Archery Kinematics: Clean Horizontal Pull (ZERO
 *     chest-sweeping elbow, ZERO cramped bicep overlap), Exact Fingertip
 *     String-Nock Lock & Hidden Reset Arrow (ZERO diagonal wrist-clipping arrow!)
 *   - Moved Akshaya Tarkash Quiver Cleanly Behind Outer Shoulder (Clear of Ear!)
 *   - Upgraded Straight Scarf to Graceful Double S-Wave Silk + Golden Pearl
 *     Jhalar, Under-Mala Quiver Strap & Symmetrical Duo Mode Scarf Framing!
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

  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0 },
    A:    { open: 0.86, width: 1.04, round: 0.22, teeth: 0.72 },
    E:    { open: 0.44, width: 1.16, round: 0.0,  teeth: 0.82 },
    I:    { open: 0.26, width: 1.10, round: 0.0,  teeth: 0.64 },
    O:    { open: 0.68, width: 0.62, round: 0.95, teeth: 0.24 },
    U:    { open: 0.40, width: 0.50, round: 1.0,  teeth: 0.10 },
    F:    { open: 0.15, width: 1.00, round: 0.0,  teeth: 0.88 }
  };

  const BROTHER_PROFILES = {
    ram: {
      isRam: true,
      skinBase: '#5E85B5',
      skinWarm: '#93B9E3',
      skinCelShadow: '#3A5B8A',
      skinDeepShadow: '#20385E',
      outline: '#14243D',
      lipUpper: '#4A5678',
      lipLower: '#6D7AA0',
      irisInner: '#3668A6',
      irisOuter: '#102542',
      hairDark: '#0D0C14',
      hairMid: '#1D1A2B',
      hairHighlight: '#59638A',
      dhotiLight: '#FFA838',
      dhotiBase: '#EB7414',
      dhotiShadow: '#A64204',
      dhotiDeep: '#6B2402',
      borderDeep: '#7A100C',
      zariGold: '#FFE87A',
      bowGold: '#F8C94E',
      bowBright: '#FFF8D4',
      bowDark: '#7A4606',
      gemCol: '#D91818', gemLight: '#FFA8A8', gemDark: '#5E0404',
      chestW: 65, waistW: 42, heightScale: 1.0
    },
    lakshman: {
      isRam: false,
      skinBase: '#EBB68A',
      skinWarm: '#FFE2C2',
      skinCelShadow: '#BD8154',
      skinDeepShadow: '#854D28',
      outline: '#3D1D0D',
      lipUpper: '#A65442',
      lipLower: '#CC7662',
      irisInner: '#8F4C1E',
      irisOuter: '#2B1206',
      hairDark: '#120D14',
      hairMid: '#261C29',
      hairHighlight: '#6E586B',
      dhotiLight: '#F26B2C',
      dhotiBase: '#C73816',
      dhotiShadow: '#851C08',
      dhotiDeep: '#4F0D04',
      borderDeep: '#59080A',
      zariGold: '#FFE06E',
      bowGold: '#E0C070',
      bowBright: '#FFFDF0',
      bowDark: '#6B5220',
      gemCol: '#12A862', gemLight: '#A8FFD4', gemDark: '#064725',
      chestW: 62, waistW: 41, heightScale: 0.96
    }
  };

  const LIGHTING_MODES = {
    golden_glory:     { rimColor: '#FFEB94', rimAlpha: 0.92, hairRim: '#FFD970' },
    ocean_sunset:     { rimColor: '#FFD682', rimAlpha: 0.86, hairRim: '#FFBA66' },
    divine_awakening: { rimColor: '#FFF8BD', rimAlpha: 0.98, hairRim: '#FFEE8A' }
  };

  // FIXED: 'reverent_calm' keeps serene soulful open lotus eyes (eyeOpen: 0.78) instead of weird closed slits!
  const EXPRESSIONS = {
    serene_karuna:  { browL: -0.02, browR: -0.02, browRaise: 0.08,  eyeOpen: 0.86, smile: 0.34, glow: 0.25 },
    heroic_resolve: { browL: 0.42,  browR: 0.42,  browRaise: -0.10, eyeOpen: 0.88, smile: 0.04, glow: 0.65 },
    vigilant_guard: { browL: 0.56,  browR: 0.56,  browRaise: -0.14, eyeOpen: 0.90, smile: -0.10,glow: 0.45 },
    blissful_smile: { browL: -0.06, browR: -0.06, browRaise: 0.16,  eyeOpen: 0.82, smile: 0.62, glow: 0.40 },
    reverent_calm:  { browL: -0.02, browR: -0.02, browRaise: 0.06,  eyeOpen: 0.78, smile: 0.32, glow: 0.30 }
  };

  // --------------------------------------------------------------------------
  // 2. CORE ARCHER RIG: SuryaVanshiArcher (v2 Studio-Locked)
  // --------------------------------------------------------------------------
  class SuryaVanshiArcher {
    constructor(profileKey, options = {}) {
      this._profileKey = profileKey;
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'golden_glory';
      this.showBow = options.showBow !== undefined ? options.showBow : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : (profileKey === 'ram');
      this.showAngavastram = options.showAngavastram !== undefined ? options.showAngavastram : true;
      this.showPadukas = options.showPadukas !== undefined ? options.showPadukas : true;

      this.action = options.action || 'divine_stance';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.2;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || (profileKey === 'ram' ? 'serene_karuna' : 'vigilant_guard');
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.windDirection = options.windDirection !== undefined ? options.windDirection : -1;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : (profileKey === 'ram' ? 0.55 : 0.30);
      this.breathRate = options.breathRate || 1.6;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...EXPRESSIONS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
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
        if (name === 'bow_draw_ready') this.expression = 'heroic_resolve';
        else if (name === 'namaskar') this.expression = 'reverent_calm';
        else if (name === 'bless_serene') this.expression = 'blissful_smile';
        else this.expression = this._profileKey === 'ram' ? 'serene_karuna' : 'vigilant_guard';
      }
    }
    setExpression(e) { if (EXPRESSIONS[e]) this.expression = e; }
    setViseme(v) { if (VISEMES[v]) this.viseme = v; }
    setLighting(l) { if (LIGHTING_MODES[l]) this.lightingMode = l; }

    update(dt = 1 / 60, absTime = null) {
      if (absTime !== null) this.time = absTime; else this.time += dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = EXPRESSIONS[this.expression] || EXPRESSIONS.serene_karuna;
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
    // 3. POSE & KODANDA BOW-DRAWING CHOREOGRAPHY (ALL BUGS FIXED!)
    // ------------------------------------------------------------------------
    _basePose() {
      return {
        hipX: 0, hipY: -252, torsoTilt: -0.01, chestLift: 0, headTilt: 0.0, headNodY: 0,

        rUseFK: 1.0, rUpperArm: -0.20, rLowerArm: -0.02, rTargetX: -80, rTargetY: -242, rBendDir: -1, rHandPose: 'open_grace',
        lUseFK: 1.0, lUpperArm: 0.20,  lLowerArm: 0.08,  lTargetX: 82,  lTargetY: -242, lBendDir: -1, lHandPose: 'grip_bow',
        lForearmFront: false,

        rThigh: -0.19, rShin: -0.07, rFoot: 0.03,
        lThigh: 0.21,  lShin: 0.10,  lFoot: 0.05,

        bowMode: 'stand_hold',
        bowPull: 0.0,
        arrowVisible: false,
        arrowCharge: 0.0,
        arrowFired: 0.0,
        holdLooseArrow: false,

        blessGlow: 0.0,
        namaskarFactor: 0.0,
        devotionalEyes: 0.0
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
        // 1. DIVINE STANCE
        case 'divine_stance': {
          p.hipY = -252 + breath * 1.8;
          p.torsoTilt = -0.02 + sway * 0.01;
          p.chestLift = 3 + breath * 2.2;
          p.headTilt = -0.01 + Math.sin(t * 0.95) * 0.012;

          p.lUseFK = 1.0; p.lUpperArm = 0.20 + breath * 0.012; p.lLowerArm = 0.08;
          p.lHandPose = this.showBow ? 'grip_bow' : 'open_grace';
          p.bowMode = this.showBow ? 'stand_hold' : 'hidden';

          p.rUseFK = 1.0; p.rUpperArm = -0.22 - breath * 0.012; p.rLowerArm = 0.06;
          p.rHandPose = this.showBow ? 'hold_arrow' : 'open_grace';
          p.holdLooseArrow = this.showBow;
          break;
        }

        // 2. KODANDA BOW DRAW (v2 FIXED: Clean Horizontal IK Pull, ZERO Chest-Sweep, ZERO Teleporting Arrow!)
        case 'bow_draw_ready': {
          const prog = this.autoCycleAction && this.actionProgress === 0
            ? (elapsed * 0.24) % 1.0
            : MathUtils.clamp(this.actionProgress, 0, 1);

          p.bowMode = 'draw_aim';
          p.hipY = -244 + breath * 1.4;
          p.rThigh = -0.32; p.rShin = -0.18;
          p.lThigh = 0.38;  p.lShin = 0.06;

          // Left Arm extends rock-steady holding Kodanda Bow at (+192, -374)!
          p.lUseFK = 0.0;
          p.lTargetX = 192;
          p.lTargetY = -374;
          p.lBendDir = -1;
          p.lHandPose = 'grip_bow';

          // Right Arm uses Exact Locked-Branch IK (rBendDir = -1 -> Clean open triangle, ZERO chest overlap!)
          p.rUseFK = 0.0;
          p.rBendDir = -1;
          p.rHandPose = 'draw_string';

          if (prog < 0.14) {
            // Phase 0: Right hand glides neatly to bowstring & nocks glowing arrow!
            const q = MathUtils.smoothstep(0, 0.14, prog);
            p.torsoTilt = 0.04;
            p.rTargetX = MathUtils.lerp(72, 92, q);
            p.rTargetY = -372;
            p.bowPull = 0.0;
            p.arrowVisible = q > 0.72; // Appears ONLY once fingers touch string!
            p.rHandPose = q > 0.72 ? 'draw_string' : 'open_grace';
          } else if (prog < 0.44) {
            // Phase 1: Smooth Powerful Horizontal Draw!
            const q = MathUtils.smoothstep(0.14, 0.44, prog);
            p.torsoTilt = MathUtils.lerp(0.04, -0.05, q);
            p.rTargetX = MathUtils.lerp(92, 6, q);
            p.rTargetY = MathUtils.lerp(-372, -370, q);
            p.bowPull = q;
            p.arrowVisible = true;
            p.arrowCharge = q * 0.65;
          } else if (prog < 0.74) {
            // Phase 2: Rock-Steady Full Draw Hold + Blazing Solar Divyastra Surge!
            const q = MathUtils.smoothstep(0.44, 0.74, prog);
            p.torsoTilt = -0.05;
            p.rTargetX = 6 + Math.sin(t * 4.5) * 1.2;
            p.rTargetY = -370;
            p.bowPull = 1.0;
            p.arrowVisible = true;
            p.arrowCharge = 0.65 + q * 0.35;
          } else if (prog < 0.88) {
            // Phase 3: CRISP RELEASE & BLAZING GOLDEN DIVYASTRA LAUNCH!
            const q = MathUtils.smoothstep(0.74, 0.88, prog);
            p.torsoTilt = MathUtils.lerp(-0.05, 0.03, q);
            p.rTargetX = MathUtils.lerp(6, -12, Math.sin(q * Math.PI));
            p.rTargetY = -368;
            p.bowPull = Math.max(0, 1.0 - q * 6.0);
            p.arrowVisible = false;
            p.arrowFired = q;
            p.rHandPose = 'open_grace';
          } else {
            // Phase 4: Clean Return to Reach String (Arrow Stays 100% Hidden — ZERO Diagonal Teleport!)
            const q = MathUtils.smoothstep(0.88, 1.0, prog);
            p.torsoTilt = MathUtils.lerp(0.03, 0.04, q);
            p.rTargetX = MathUtils.lerp(6, 72, q);
            p.rTargetY = -372;
            p.bowPull = 0.0;
            p.arrowVisible = false;
            p.rHandPose = 'open_grace';
          }
          break;
        }

        // 3. SERENE ABHAYA BLESSING (v2 FIXED: rBendDir = +1 -> Natural Downward Elbow + Upright Blessing Palm!)
        case 'bless_serene': {
          p.hipY = -252 + breath * 1.6;
          p.torsoTilt = 0.01; p.headTilt = 0.02; p.blessGlow = 0.85;
          p.bowMode = this.showBow ? 'stand_hold' : 'hidden';

          p.lUseFK = 1.0; p.lUpperArm = 0.20; p.lLowerArm = 0.08;
          p.lHandPose = this.showBow ? 'grip_bow' : 'open_grace';

          // CRITICAL FIX: rBendDir = +1 drops right elbow naturally DOWN at (-76, -304)
          // while forearm sweeps cleanly UPWARD to (-132, -362) into Upright Abhaya Blessing Palm!
          p.rUseFK = 0.0;
          p.rTargetX = -132;
          p.rTargetY = -362 + breath * 3;
          p.rBendDir = 1;
          p.rHandPose = 'bless_palm';
          break;
        }

        // 4. HEROIC VANVASA FOREST WALK
        case 'heroic_walk': {
          const cyc = t * 4.4, s = Math.sin(cyc), c = Math.cos(cyc), bob = Math.abs(c) * 7;
          p.hipY = -248 - bob; p.torsoTilt = 0.05 + s * 0.018;
          p.rThigh = s * 0.40 - 0.03; p.rShin = p.rThigh - Math.max(0.05, -c * 0.48 + 0.08); p.rFoot = p.rShin * 0.45;
          p.lThigh = -s * 0.40 + 0.03; p.lShin = p.lThigh - Math.max(0.05, c * 0.48 + 0.08); p.lFoot = p.lShin * 0.45;
          p.bowMode = this.showBow ? 'stand_hold' : 'hidden';

          p.rUseFK = 1.0; p.rUpperArm = -s * 0.36 - 0.04; p.rLowerArm = p.rUpperArm + 0.22 + Math.max(0, -s) * 0.16; p.rHandPose = 'open_grace';
          p.lUseFK = 1.0; p.lUpperArm = 0.22 + s * 0.10; p.lLowerArm = 0.10 + s * 0.08; p.lHandPose = this.showBow ? 'grip_bow' : 'open_grace';
          break;
        }

        // 5. CHOREOGRAPHED REVERENT NAMASKAR (v2 FIXED: Serene Open Compassionate Lotus Eyes!)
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
          p.bowMode = 'hidden'; p.namaskarFactor = f;
          p.devotionalEyes = bow * 0.14; // Gentle serene softness ONLY — eyes stay beautifully OPEN!
          p.lForearmFront = f > 0.08;
          p.torsoTilt = MathUtils.lerp(0.0, 0.07, bow); p.headTilt = MathUtils.lerp(0.0, 0.11, bow); p.headNodY = bow * 2.5;
          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f); p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.18; p.rLowerArm = 0.02; p.lUpperArm = 0.18; p.lLowerArm = 0.26;
          const arcOut = Math.sin(f * Math.PI) * 20;
          const hx = 8 + bow * 3, hy = -332 + bow * 5;
          p.rTargetX = MathUtils.lerp(-78, hx - 3, f) - arcOut * 0.55; p.rTargetY = MathUtils.lerp(-238, hy, f) + arcOut * 0.2;
          p.rBendDir = -1; p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_grace';
          p.lTargetX = MathUtils.lerp(78, hx + 3, f) + arcOut * 0.55; p.lTargetY = MathUtils.lerp(-238, hy, f) + arcOut * 0.2;
          p.lBendDir = 1; p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_grace';
          break;
        }
      }
      return p;
    }

    // ------------------------------------------------------------------------
    // 4. MASTER Z-ORDERED RENDER PIPELINE
    // ------------------------------------------------------------------------
    draw(ctx) {
      const basePal = BROTHER_PROFILES[this._profileKey] || BROTHER_PROFILES.ram;
      const light = LIGHTING_MODES[this.lightingMode] || LIGHTING_MODES.golden_glory;
      const pal = { ...basePal, ...light };
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing * pal.heightScale, this.scale * pal.heightScale);

      const torsoLen = 152;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);

      const neckBase = { x: hip.x + sinT * (torsoLen + 2), y: hip.y - cosT * (torsoLen + 2) - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };
      const rShoulder = { x: neckBase.x - cosT * 56 - sinT * 14, y: neckBase.y - sinT * 56 + cosT * 14 };
      const lShoulder = { x: neckBase.x + cosT * 54 - sinT * 16, y: neckBase.y + sinT * 54 + cosT * 16 };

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

      // Exact archer fingertip contact point for bowstring & arrow nock!
      const stringPinchPt = {
        x: armR.end.x + Math.sin(armR.lowerAng) * 14,
        y: armR.end.y + Math.cos(armR.lowerAng) * 14
      };

      // 1. DIVINE SURYA-VANSHI SOLAR HALO & RADIANCE
      if (this.auraIntensity > 0.03) {
        this._drawDivineAuraBack(ctx, { x: hip.x, y: hip.y - 110 }, pal, t);
      }
      if (this.showHalo) {
        this._drawSuryaVanshiHalo(ctx, { x: headPivot.x, y: headPivot.y - 40 }, t);
      }

      // 2. GROUND SHADOW & AKSHAYA TARKASH (SHIFTED CLEANLY BEHIND OUTER SHOULDER — CLEAR OF EAR!)
      this._drawGroundShadow(ctx, hip.x);
      this._drawAkshayaTarkash(ctx, neckBase, p.torsoTilt, pal);

      // 3. GRACEFUL DOUBLE S-WAVE BILLOWING VANVASA SILK SCARF + PEARL JHALAR!
      if (this.showAngavastram) {
        const scarfAnchor = this.windDirection > 0 ? lShoulder : rShoulder;
        this._drawBillowingVanvasaScarf(ctx, scarfAnchor, pal, t);
      }

      // 4. LAYERED FLOWING DARK ASCETIC-PRINCE BACK HAIR
      this._drawBackHairLocks(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t);

      // 5. FAR/LEFT ARM
      if (p.lForearmFront) {
        this._drawArmUpperOnly(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      } else {
        const lh = (p.bowMode !== 'hidden') ? 'grip_bow_back' : p.lHandPose;
        this._drawSeamlessArcherArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, lh, hip.x, pal, true, 0);
      }

      // 6. SEAMLESS STANDING LEGS + SCULPTED BARE FEET & CHARAN-PADUKAS
      const rHip = { x: hip.x - 27, y: hip.y + 8 }, lHip = { x: hip.x + 26, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 116, y: rHip.y + Math.cos(p.rThigh) * 116 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 114, y: rK.y + Math.cos(p.rShin) * 114 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 116, y: lHip.y + Math.cos(p.lThigh) * 116 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 114, y: lK.y + Math.cos(p.lShin) * 114 };
      this._drawSeamlessLegAndPaduka(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, true);
      this._drawSeamlessLegAndPaduka(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, false);

      // 7. UNIFIED SCULPTED TORSO (Quiver Strap Cleanly Over Shoulder & UNDER Necklace!)
      this._drawArcherTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 8. PLEATED LAYERED VANVASA DHOTI & VISIBLE MEKHALA BELT ON TOP!
      this._drawVanvasaDhotiAndMekhala(ctx, hip, rK, lK, pal, t);

      // 9. REVERENT DIVINE HEAD (Serene Open Rajiv-Lochan Lotus Eyes!)
      this._drawDivinePrinceHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 10. 3-LAYER KODANDA DHANUSH & BLAZING DIVYASTRA ARROW
      if (this.showBow && p.bowMode !== 'hidden') {
        if (p.bowMode === 'draw_aim') {
          this._drawKodandaBowDrawing(ctx, armL.end, stringPinchPt, p.bowPull, p.arrowVisible, p.arrowCharge, p.arrowFired, pal, t);
          this._drawBowHandleFingersOverlay(ctx, armL.end, 0, pal);
        } else {
          this._drawKodandaBowStanding(ctx, armL.end, pal);
          this._drawBowHandleFingersOverlay(ctx, armL.end, -0.08, pal);
        }
      }

      // 11. LEFT FOREARM IN FRONT OF CHEST (Namaskar ONLY!)
      if (p.lForearmFront) {
        const lh = p.namaskarFactor > 0.78 ? 'none' : p.lHandPose;
        this._drawArmForearmOnly(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, lh, hip.x, pal, true);
      }

      // 12. NEAR/RIGHT ARM + FULL SCULPTED HAND
      if (p.holdLooseArrow) {
        this._drawHeldGoldenArrow(ctx, armR.end, armR.lowerAng, pal);
      }
      const rh = p.namaskarFactor > 0.78 ? 'none' : p.rHandPose;
      this._drawSeamlessArcherArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rh, hip.x, pal, false, p.blessGlow);

      // 13. UNIFIED JOINED REVERENT NAMASKAR PALMS
      if (p.namaskarFactor > 0.78) {
        this._drawUnifiedNamaskar(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 5. SEAMLESS ARMS, FULL 5-FINGERED HANDS & ARCHER BRACERS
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

    _strokeShoulderOuter(ctx, sh, el, r, isBack) {
      const dx = el.x - sh.x, dy = el.y - sh.y, len = Math.hypot(dx, dy) || 1;
      ctx.beginPath();
      if (!isBack) ctx.arc(sh.x, sh.y, r, Math.PI * 0.55, Math.PI * 1.56);
      else ctx.arc(sh.x, sh.y, r, -Math.PI * 0.42, Math.PI * 0.48);
      ctx.stroke();
      ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(Math.atan2(dy, dx) - Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-20.5, 4); ctx.bezierCurveTo(-22, len * 0.28, -18, len * 0.68, -14.5, len);
      ctx.moveTo(19, 20); ctx.bezierCurveTo(23, len * 0.35, 19, len * 0.68, 14.5, len);
      ctx.stroke(); ctx.restore();
    }

    _drawArmUpperOnly(ctx, sh, el, ua, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, 20, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, 14.5, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 90, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, 20.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, 20.2, 22, 18, 14.8, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 15, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    _drawArmForearmOnly(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, el, wr, 14.5, 17.5, 13.5, 9.8, 1); ctx.stroke(); ctx.restore();
      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 90, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, 14.8, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, 14.7, 17.7, 13.7, 10.0, 1); ctx.fill(); ctx.restore();
      this._drawArcherBracer(ctx, el, wr, la, pal);
      if (pose && pose !== 'none') this._drawArcherHand(ctx, wr, la, pose, pal, isBack, 0);
    }

    _drawSeamlessArcherArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, blessGlow) {
      const shR = isBack ? 19.5 : 20.5, elR = 14.5, wrR = 9.8;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._strokeShoulderOuter(ctx, sh, el, shR, isBack);
      ctx.beginPath(); ctx.arc(el.x, el.y, elR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, el, wr, elR, 17.5, 13.5, wrR, 1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, sh.y, 90, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, shR + 0.4, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, sh, el, shR - 0.2, 22, 18, elR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, elR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, el, wr, elR + 0.2, 17.7, 13.7, wrR + 0.2, 1); ctx.fill(); ctx.restore();

      const fDx = wr.x - el.x, fDy = wr.y - el.y, fLen = Math.hypot(fDx, fDy) || 1;
      ctx.save(); this._buildSeg(ctx, el, wr, elR, 17.5, 13.5, wrR, 1); ctx.clip();
      ctx.translate(el.x, el.y); ctx.rotate(Math.atan2(fDy, fDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.17;
      ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-6, -6);
      ctx.bezierCurveTo(-10, fLen * 0.35, -8, fLen * 0.72, -5, fLen + 6); ctx.lineTo(-22, fLen + 6); ctx.closePath(); ctx.fill();
      ctx.restore();

      const kx = MathUtils.lerp(sh.x, el.x, 0.44), ky = MathUtils.lerp(sh.y, el.y, 0.44);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      this._drawGoldBand(ctx, 0, 0, 42, 9.5, pal.gemCol, pal.gemLight, pal.gemDark); ctx.restore();

      this._drawArcherBracer(ctx, el, wr, la, pal);

      if (pose && pose !== 'none') this._drawArcherHand(ctx, wr, la, pose, pal, isBack, blessGlow);
    }

    _drawArcherBracer(ctx, el, wr, la, pal) {
      const cx = MathUtils.lerp(el.x, wr.x, 0.78), cy = MathUtils.lerp(el.y, wr.y, 0.78);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      const bg = ctx.createLinearGradient(-13, 0, 13, 0);
      bg.addColorStop(0, '#4A1F08'); bg.addColorStop(0.5, pal.isRam ? '#A84812' : '#9E6A18'); bg.addColorStop(1, '#3B1605');
      ctx.fillStyle = bg; ctx.strokeStyle = '#381604'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(-12, -11, 24, 22, 4); ctx.fill(); ctx.stroke();
      this._drawGoldBand(ctx, 0, 10, 24, 7.5, pal.gemCol, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawArcherHand(ctx, wrist, handAng, pose, pal, isBack, blessGlow) {
      ctx.save(); ctx.translate(wrist.x, wrist.y);

      if (pose === 'bless_palm') {
        if (blessGlow > 0.05) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          const bg = ctx.createRadialGradient(0, -18, 4, 0, -18, 66 * blessGlow);
          bg.addColorStop(0, `rgba(255, 248, 195, ${0.84 * blessGlow})`); bg.addColorStop(1, 'rgba(255, 200, 70, 0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, -18, 66 * blessGlow, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        // Clean Upright Abhaya Blessing Palm Rising Naturally Off Upward Forearm!
        ctx.rotate(-0.14);
        ctx.fillStyle = this._makeSkinGrad(ctx, 0, -16, 32, pal, false);
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-8.5, 2); ctx.quadraticCurveTo(-13, -9, -11, -20); ctx.lineTo(-10, -38);
        ctx.quadraticCurveTo(-7, -42, -4, -37); ctx.lineTo(-2.5, -41); ctx.quadraticCurveTo(0.5, -44, 3, -37);
        ctx.lineTo(5.5, -39); ctx.quadraticCurveTo(8.5, -40, 9, -32); ctx.lineTo(11, -31);
        ctx.quadraticCurveTo(14, -27, 11, -10); ctx.quadraticCurveTo(17, -14, 16, -21);
        ctx.quadraticCurveTo(12, -23, 9, -12); ctx.lineTo(8, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

        // Sacred Golden Swastika/Lotus Light Mark in Blessing Palm Center!
        ctx.fillStyle = '#FFF5B8';
        ctx.beginPath(); ctx.arc(0, -16, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return;
      }

      ctx.rotate(-handAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 10, 30, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85; ctx.lineJoin = 'round';

      if (pose === 'grip_bow_back') {
        ctx.beginPath(); ctx.roundRect(-10, -10, 20, 20, 6); ctx.fill(); ctx.stroke();
      } else if (pose === 'draw_string' || pose === 'hold_arrow') {
        ctx.beginPath();
        ctx.moveTo(-9, -2); ctx.quadraticCurveTo(-13, 8, -10, 18);
        ctx.quadraticCurveTo(-2, 24, 9, 20); ctx.quadraticCurveTo(13, 10, 9, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 9); ctx.lineTo(-4, 19); ctx.moveTo(2, 9); ctx.lineTo(2, 20); ctx.stroke();
        ctx.fillStyle = pal.skinWarm;
        ctx.beginPath(); ctx.roundRect(-10, 3, 15, 7.5, 3.5); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-8, -2); ctx.lineTo(-11, 10);
        ctx.quadraticCurveTo(-18, 14, -15, 20); ctx.quadraticCurveTo(-10, 22, -6, 15);
        ctx.lineTo(-6, 31); ctx.quadraticCurveTo(-1.5, 34, 0.5, 27);
        ctx.lineTo(3, 33); ctx.quadraticCurveTo(7.5, 34, 8, 25);
        ctx.lineTo(11, 26); ctx.quadraticCurveTo(14, 22, 10, 9);
        ctx.lineTo(8, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawBowHandleFingersOverlay(ctx, wrist, bowAng, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-bowAng);
      ctx.fillStyle = this._makeSkinGrad(ctx, 0, 0, 26, pal, false); ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.75;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-9.5, -9.5 + i * 5.0, 19, 5.0, 2.4); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-6, -13.5, 16, 7.2, 3.4); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawUnifiedNamaskar(ctx, cx, cy, tilt, pal) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt * 0.4 + 0.04);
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
    // 6. SEAMLESS LEGS + SCULPTED FEET & CHARAN-PADUKAS
    // ------------------------------------------------------------------------
    _drawSeamlessLegAndPaduka(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, isBack) {
      const kneeR = 16.5, ankleR = 10.5;
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      this._buildSeg(ctx, hipPt, kneePt, 27, 28, 20, kneeR, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      this._buildSeg(ctx, kneePt, anklePt, kneeR, 21.5, 14.5, ankleR, -1); ctx.stroke(); ctx.restore();

      const fill = this._makeSkinGrad(ctx, bodyX, kneePt.y, 90, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      this._buildSeg(ctx, hipPt, kneePt, 27.2, 28.2, 20.2, kneeR + 0.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      this._buildSeg(ctx, kneePt, anklePt, kneeR + 0.3, 21.7, 14.7, ankleR + 0.2, -1); ctx.fill(); ctx.restore();

      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y, sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save(); this._buildSeg(ctx, kneePt, anklePt, kneeR, 21.5, 14.5, ankleR, -1); ctx.clip();
      ctx.translate(kneePt.x, kneePt.y); ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = isBack ? 0.26 : 0.18;
      ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(-8, -6);
      ctx.bezierCurveTo(-13, sLen * 0.28, -11, sLen * 0.62, -5, sLen + 6); ctx.lineTo(-30, sLen + 6); ctx.closePath(); ctx.fill();
      ctx.restore();

      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89), ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      this._drawGoldBand(ctx, 0, 0, 24, 9.5, null); ctx.restore();

      ctx.save(); ctx.translate(anklePt.x, anklePt.y); ctx.rotate(-footAng * 0.3);
      ctx.fillStyle = this._makeSkinGrad(ctx, 10, 10, 42, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, -2); ctx.bezierCurveTo(-14, 7, -15, 15, -9, 21);
      ctx.quadraticCurveTo(5, 19.5, 18, 21.5); ctx.quadraticCurveTo(32, 22.5, 41, 19.5);
      ctx.quadraticCurveTo(44, 15.5, 36, 11.5); ctx.bezierCurveTo(25, 7, 16, 3, 10, -2);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.strokeStyle = pal.outline; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.15;
      ctx.beginPath(); ctx.moveTo(32, 13.5); ctx.lineTo(35, 19.5); ctx.moveTo(27, 14.8); ctx.lineTo(29.5, 20); ctx.stroke();
      ctx.globalAlpha = 1;

      if (this.showPadukas) {
        ctx.fillStyle = '#7A4218'; ctx.strokeStyle = '#381B06'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(-14, 21, 56, 5.5, 2.5); ctx.fill(); ctx.stroke();
        ctx.fillRect(-10, 26, 9, 4); ctx.fillRect(24, 26, 9, 4);
        ctx.fillStyle = '#F8C94E'; ctx.beginPath(); ctx.arc(31, 19, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 7. TORSO (UNDER-MALA QUIVER STRAP!), PLEATED DHOTI & S-WAVE SILK SCARF!
    // ------------------------------------------------------------------------
    _drawArcherTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24, waistW = pal.waistW, chestW = pal.chestW, neckW = 19;

      const g = ctx.createLinearGradient(-chestW, topY, chestW, 18);
      g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = g; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;

      const torsoPath = () => {
        ctx.beginPath();
        ctx.moveTo(-waistW + 2, 14);
        ctx.bezierCurveTo(-waistW - 5, -38, -chestW - 5, -90, -chestW, topY + 18);
        ctx.bezierCurveTo(-46, topY - 2, -26, topY - 6, -neckW, headY);
        ctx.lineTo(neckW, headY);
        ctx.bezierCurveTo(26, topY - 6, 46, topY - 2, chestW - 2, topY + 18);
        ctx.bezierCurveTo(chestW + 4, -90, waistW + 4, -38, waistW - 2, 14);
        ctx.closePath();
      };

      torsoPath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      torsoPath();
      ctx.clip();

      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34;
      ctx.beginPath(); ctx.ellipse(1, headY + 5, 24, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(-chestW - 10, topY - 10); ctx.lineTo(-22, topY - 10);
      ctx.bezierCurveTo(-40, topY + 34, -42, -74, -22, 16); ctx.lineTo(-chestW - 10, 16); ctx.closePath(); ctx.fill();

      const pecY = topY + 58;
      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-44, pecY - 4); ctx.quadraticCurveTo(-20, pecY + 10, -2, pecY + 1);
      ctx.moveTo(46, pecY - 4);  ctx.quadraticCurveTo(22, pecY + 10, 4, pecY + 1);
      ctx.moveTo(1, topY + 26);  ctx.lineTo(1, -14);
      ctx.moveTo(-5, topY + 14); ctx.quadraticCurveTo(-22, topY + 10, -44, topY + 18);
      ctx.moveTo(6, topY + 14);  ctx.quadraticCurveTo(22, topY + 10, 42, topY + 18);
      ctx.stroke();

      // FIXED: Quiver Strap Clipped Cleanly Over Right/Far Shoulder Slope & UNDER Necklace!
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#7D410A'; ctx.lineWidth = 6.2;
      ctx.beginPath(); ctx.moveTo(-44, topY + 2); ctx.bezierCurveTo(-18, topY + 56, 16, -64, waistW + 2, 4); ctx.stroke();
      ctx.strokeStyle = '#FFE47A'; ctx.lineWidth = 1.6; ctx.stroke();

      // Sacred White Triple-Strand Janeu
      ctx.strokeStyle = '#FFFDF5'; ctx.lineWidth = 2.0;
      for (let s = 0; s < 3; s++) {
        const o = s * 1.8;
        ctx.beginPath(); ctx.moveTo(30 - o, topY + 1); ctx.bezierCurveTo(14 - o, topY + 46, -16 - o, -70, -waistW + 5, 2 + o); ctx.stroke();
      }

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(19, headY + 4); ctx.bezierCurveTo(28, topY - 4, 48, topY + 2, chestW - 3, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -90, waistW + 2, -38, waistW - 2, 6); ctx.stroke();
      ctx.restore();

      // Sacred Rudraksha & Temple-Gold Kantha Mala ON TOP of Straps!
      const beads = 15;
      for (let i = 0; i < beads; i++) {
        const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / (beads - 1));
        const bx = 1 + Math.cos(a) * 35, by = topY + 10 + Math.sin(a) * 42;
        ctx.fillStyle = '#6E3214'; ctx.strokeStyle = '#F7C948'; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.arc(bx, by, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 6.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(1, topY + 8, 26, Math.PI * 0.16, Math.PI * 0.84); ctx.stroke();
      this._drawJewel(ctx, 1, topY + 36, 4.5, 5.5, pal.gemCol, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawVanvasaDhotiAndMekhala(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.2) * 8 * this.windStrength * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 66, hip.y, hip.x + 66, hip.y + 125);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.72, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 4, hip.y - 5); ctx.lineTo(hip.x + 50, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 66, hip.y + 36, lK.x + 30, lK.y - 8, lK.x + 22, lK.y + 24);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 28, hip.x + 2, hip.y + 68); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 52, hip.y - 5); ctx.lineTo(hip.x + 12, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 56, rK.x + 18, rK.y + 22);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 30, rK.x - 26, rK.y + 14);
      ctx.bezierCurveTo(hip.x - 68, hip.y + 40, hip.x - 62, hip.y + 12, hip.x - 52, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.moveTo(hip.x - 52, hip.y - 3); ctx.lineTo(hip.x + 50, hip.y - 3);
      ctx.quadraticCurveTo(hip.x + 48, hip.y + 28, hip.x, hip.y + 40); ctx.quadraticCurveTo(hip.x - 48, hip.y + 28, hip.x - 52, hip.y - 3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.dhotiDeep; ctx.globalAlpha = 0.42; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hip.x - 44, hip.y + 9); ctx.quadraticCurveTo(hip.x, hip.y + 24, hip.x + 44, hip.y + 9); ctx.stroke();
      ctx.globalAlpha = 1;

      const kg = ctx.createLinearGradient(hip.x - 16, hip.y, hip.x + 20 + wave, hip.y + 160);
      kg.addColorStop(0, pal.dhotiLight); kg.addColorStop(0.55, pal.dhotiBase); kg.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = kg;
      ctx.beginPath(); ctx.moveTo(hip.x - 16, hip.y + 2); ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 78, hip.x + 16 + wave, hip.y + 158);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 170, hip.x - 15 + wave * 0.9, hip.y + 154);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.4, hip.y + 78, hip.x - 16, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();

      this._drawGoldBand(ctx, hip.x, hip.y - 4, 102, 14, pal.gemCol, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    // FIXED: Graceful Double S-Wave Billowing Silk Scarf + Pearl Jhalar (NO Stiff Ruler Plank!)
    _drawBillowingVanvasaScarf(ctx, anchorSh, pal, t) {
      ctx.save();
      const wind = MathUtils.clamp(Math.max(0.35, this.windStrength), 0.35, 2.2);
      const dir = this.windDirection >= 0 ? 1 : -1;
      const sx = anchorSh.x + dir * 4, sy = anchorSh.y;
      const steps = 16, spine = [], topPts = [], botPts = [];
      const reachX = dir * (152 + wind * 62);
      const dropY = 235;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const sCurveX = Math.sin(u * Math.PI * 1.6) * 28 * dir;
        const rippleY = Math.sin(u * 5.2 - t * 3.0) * (13 + wind * 12) * Math.pow(u, 0.85);
        const px = sx + reachX * Math.pow(u, 0.92) + sCurveX;
        const py = sy + dropY * Math.pow(u, 0.88) + Math.sin(u * Math.PI) * 28 + rippleY;
        const twist = 0.74 + 0.30 * Math.cos(u * Math.PI * 2.1 - t * 1.8);
        const hw = MathUtils.lerp(15, 26, u) * twist;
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
      g.addColorStop(0, pal.dhotiShadow); g.addColorStop(0.35, pal.dhotiBase); g.addColorStop(0.65, pal.dhotiLight); g.addColorStop(1, pal.dhotiShadow);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i <= steps; i++) ctx.quadraticCurveTo(topPts[i - 1].x, topPts[i - 1].y, (topPts[i - 1].x + topPts[i].x) * 0.5, (topPts[i - 1].y + topPts[i].y) * 0.5);
      ctx.lineTo(topPts[steps].x, topPts[steps].y);
      ctx.quadraticCurveTo(spine[steps].x + dir * 8, spine[steps].y + 6, botPts[steps].x, botPts[steps].y);
      for (let i = steps - 1; i >= 0; i--) ctx.quadraticCurveTo(botPts[i + 1].x, botPts[i + 1].y, (botPts[i + 1].x + botPts[i].x) * 0.5, (botPts[i + 1].y + botPts[i].y) * 0.5);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.6; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.65; ctx.stroke();

      // Woven Gold Hem Band + Delicate Golden Pearl Jhalar Droplets!
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y); ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y); ctx.stroke();
      for (let k = 0; k < 5; k++) {
        const f = (k + 0.5) / 5;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f), by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        ctx.fillStyle = '#FFF3B8'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(bx + dir * 5, by + 4, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    // FIXED: Shifted Cleanly Behind Outer Shoulder (35+px Clear of Right Ear & Kundal!)
    _drawAkshayaTarkash(ctx, neck, tilt, pal) {
      ctx.save();
      ctx.translate(neck.x - 42, neck.y + 18);
      ctx.rotate(tilt - 0.52);
      const qg = ctx.createLinearGradient(-12, 0, 12, 0);
      qg.addColorStop(0, '#6E3E05'); qg.addColorStop(0.45, '#F5C445'); qg.addColorStop(1, '#5C3103');
      ctx.fillStyle = qg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-12, -26, 24, 98, 5); ctx.fill(); ctx.stroke();

      for (const fx of [-8, -2.5, 3, 8.5]) {
        ctx.strokeStyle = '#FFF8D4'; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(fx, -26); ctx.lineTo(fx, -58); ctx.stroke();
        ctx.fillStyle = pal.isRam ? '#F54B1A' : '#FFFFFF';
        ctx.strokeStyle = '#521006'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.ellipse(fx, -54, 3.3, 9.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      this._drawGoldBand(ctx, 0, -22, 27, 7, pal.gemCol, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 8. REVERENT DIVINE HEAD (FIXED SERENE OPEN LOTUS EYES IN NAMASKAR!)
    // ------------------------------------------------------------------------
    _drawBackHairLocks(ctx, headPivot, ang, pal, t) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(ang * 0.45);
      const dir = this.windDirection, wind = this.windStrength;
      const drawLock = (ox, oy, w, len, ph, col) => {
        const s = Math.sin(t * 3.0 + ph) * (4 + wind * 5);
        const p = dir * (8 + wind * 14);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(ox - w * 0.5, oy);
        ctx.bezierCurveTo(ox - w * 0.55 + p * 0.3, oy + len * 0.4, ox - w * 0.25 + p * 0.8 + s * 0.5, oy + len * 0.8, ox + p + s, oy + len);
        ctx.quadraticCurveTo(ox + w * 0.3 + p * 0.85 + s * 0.7, oy + len + 4, ox + w * 0.45 + p * 0.5, oy + len * 0.65);
        ctx.bezierCurveTo(ox + w * 0.55 + p * 0.25, oy + len * 0.35, ox + w * 0.5, oy, ox + w * 0.5, oy);
        ctx.closePath(); ctx.fill();
      };
      drawLock(-15, -38, 22, 62, 0.0, pal.hairDark);
      drawLock(0,   -40, 28, 70, 0.9, pal.hairMid);
      drawLock(15,  -38, 20, 58, 1.7, pal.hairDark);
      ctx.restore();
    }

    _drawDivinePrinceHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 28, -32);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.bezierCurveTo(side * 9, -13, side * 10, -2, side * 7, 8);
        ctx.quadraticCurveTo(side * 3, 13, -side * 1, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(side * 3, 16, 6.2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#6E3214'; ctx.beginPath(); ctx.arc(side * 3, 23, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const fg = ctx.createLinearGradient(-30, -58, 30, -10);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.32, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(0, -70); ctx.bezierCurveTo(25, -70, 30, -52, 29, -32);
      ctx.bezierCurveTo(28, -16, 21, -3, 11, 4); ctx.quadraticCurveTo(1, 9, -10, 4);
      ctx.bezierCurveTo(-20, -3, -28, -16, -28, -32); ctx.bezierCurveTo(-29, -52, -24, -70, 0, -70);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.38;
      ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(-14, -74); ctx.bezierCurveTo(-20, -40, -19, -12, -6, 12); ctx.lineTo(-34, 12); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 2.3;
      ctx.beginPath(); ctx.moveTo(26, -46); ctx.bezierCurveTo(29, -30, 27, -12, 11, 4); ctx.stroke();
      ctx.restore();

      // Sculpted Straight Noble Nose
      const nx = 1.5, ny = -24;
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.42;
      ctx.beginPath(); ctx.moveTo(nx - 1.8, ny - 14); ctx.lineTo(nx - 5.2, ny + 0.5); ctx.quadraticCurveTo(nx - 1.5, ny + 3.4, nx + 1.4, ny + 1.2); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = pal.skinWarm; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(nx + 0.3, ny - 13); ctx.lineTo(nx + 1.4, ny); ctx.stroke();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.45;
      ctx.beginPath(); ctx.moveTo(nx - 5.5, ny + 0.4); ctx.quadraticCurveTo(nx - 2.6, ny + 3.4, nx + 0.8, ny + 2.2); ctx.quadraticCurveTo(nx + 4.2, ny + 3.2, nx + 6.0, ny + 0.2); ctx.stroke();

      // Sculpted Lips + 8-Viseme Lip-Sync
      const vis = this._curViseme, mx = 1.5, my = -10.2;
      const halfW = 11.4 * vis.width, openH = 8.4 * vis.open;
      const cy = my - this._curExpr.smile * 3.0;
      if (openH > 0.7) {
        ctx.fillStyle = '#2B141C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.85, cy); ctx.quadraticCurveTo(mx, my - 0.5, mx + halfW * 0.85, cy);
        ctx.quadraticCurveTo(mx, my + 2.5 + openH, mx - halfW * 0.85, cy); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15) { ctx.fillStyle = '#FFFDF8'; ctx.fillRect(mx - halfW * 0.55, my - 0.6, halfW * 1.1, 3.6); }
      }
      ctx.fillStyle = pal.lipUpper;
      ctx.beginPath(); ctx.moveTo(mx - halfW, cy); ctx.bezierCurveTo(mx - 4, my - 3.2, mx - 2, my - 3.6, mx, my - 2.4);
      ctx.bezierCurveTo(mx + 2, my - 3.6, mx + 4, my - 3.2, mx + halfW, cy); ctx.quadraticCurveTo(mx, my + 0.4, mx - halfW, cy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.moveTo(mx - halfW * 0.82, cy + 0.3); ctx.quadraticCurveTo(mx, my + 1.6 + openH, mx + halfW * 0.82, cy + 0.3);
      ctx.bezierCurveTo(mx + halfW * 0.45, my + 4.8 + openH, mx - halfW * 0.45, my + 4.8 + openH, mx - halfW * 0.82, cy + 0.3); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(mx - halfW - 0.6, cy); ctx.quadraticCurveTo(mx, my + 0.3, mx + halfW + 0.6, cy); ctx.stroke();

      // FIXED: SERENE OPEN RAJIV-LOCHAN LOTUS EYES IN ALL POSES INCLUDING NAMASKAR!
      let blink = 0;
      const bCyc = t % 4.8;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (bCyc > 4.64) blink = Math.sin(((bCyc - 4.64) / 0.16) * Math.PI);
      const openF = MathUtils.clamp(this._curExpr.eyeOpen * (1 - blink) * (1 - devotionalEyes), 0, 0.96);

      for (const E of [{ cx: -11.5, cy: -39.5, side: -1, b: this._curExpr.browL }, { cx: 14.0, cy: -39.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.0, eh = 4.6 * openF;
        if (openF > 0.16) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.28, ew * 0.50, -eh * 1.28, ew, -0.7);
          ctx.bezierCurveTo(ew * 0.46, eh * 1.08, -ew * 0.40, eh * 1.08, -ew, 0.5); ctx.closePath();
          ctx.fillStyle = '#FFFDF8'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5, py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.2 - 0.3;
          const ig = ctx.createRadialGradient(px, py + 0.5, 0.7, px, py, 4.5);
          ig.addColorStop(0, pal.irisInner); ig.addColorStop(0.65, pal.irisOuter); ig.addColorStop(1, '#080D1A');
          ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#090910'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.4 * E.side, py - 1.3, 1.35, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          ctx.strokeStyle = '#120D14'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew - 0.3, 0.5); ctx.bezierCurveTo(-ew * 0.40, -eh * 1.30, ew * 0.50, -eh * 1.30, ew + 0.8, -0.8); ctx.stroke();
          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.42; ctx.lineWidth = 0.95;
          ctx.beginPath(); ctx.moveTo(-ew * 0.65, -eh - 1.4); ctx.quadraticCurveTo(0, -eh - 3.2, ew * 0.72, -eh - 1.6); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          // Graceful Soft Curved Blinking Eyelid Arc (Never a flat horizontal dash!)
          ctx.strokeStyle = '#120D14'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-ew, 0.2); ctx.quadraticCurveTo(0, 4.4, ew + 0.6, -0.4); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 3.0, dip = E.b * 4.0;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-8.2, -8.4 + r + dip); ctx.quadraticCurveTo(1.8, -11.4 + r, 11.0, -7.6 + r - dip * 0.35);
        ctx.quadraticCurveTo(1.8, -8.0 + r, -8.2, -5.2 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Sacred Tilak
      const tx = 1.4, ty = -49.5;
      if (pal.isRam) {
        ctx.strokeStyle = '#FFF9E6'; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(tx - 3.6, ty - 8.5); ctx.quadraticCurveTo(tx - 3.2, ty + 1.5, tx, ty + 3.2); ctx.quadraticCurveTo(tx + 3.2, ty + 1.5, tx + 3.6, ty - 8.5); ctx.stroke();
        ctx.fillStyle = '#E62212'; ctx.beginPath(); ctx.moveTo(tx, ty - 10.5); ctx.quadraticCurveTo(tx + 2.2, ty - 3.5, tx, ty + 1.5); ctx.quadraticCurveTo(tx - 2.2, ty - 3.5, tx, ty - 10.5); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = '#E62212'; ctx.beginPath(); ctx.moveTo(tx, ty - 10); ctx.quadraticCurveTo(tx + 3.2, ty - 3, tx, ty + 2.5); ctx.quadraticCurveTo(tx - 3.2, ty - 3, tx, ty - 10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#FFF5D6'; ctx.beginPath(); ctx.arc(tx, ty - 3, 1.3, 0, Math.PI * 2); ctx.fill();
      }

      // Multi-Tier Braided Vedic Jata-Mukut + Sealed Hairline
      const hGrad = ctx.createLinearGradient(-32, -78, 32, -32);
      hGrad.addColorStop(0, pal.hairDark); hGrad.addColorStop(0.52, pal.hairMid); hGrad.addColorStop(1, pal.hairDark);
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.moveTo(-31, -30); ctx.bezierCurveTo(-36, -54, -24, -76, 0, -76);
      ctx.bezierCurveTo(24, -76, 36, -54, 31, -30);
      ctx.lineTo(27, -34); ctx.quadraticCurveTo(25, -56, 13, -61); ctx.quadraticCurveTo(1, -64, -12, -61); ctx.quadraticCurveTo(-24, -56, -27, -34);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = pal.hairHighlight; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(0, -54, 22, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke();
      ctx.globalAlpha = 1;

      const tiers = pal.isRam
        ? [{ y: -82, rx: 22, ry: 15 }, { y: -101, rx: 17, ry: 13 }, { y: -116, rx: 11, ry: 10 }]
        : [{ y: -81, rx: 21, ry: 14 }, { y: -98, rx: 15, ry: 12 }];

      for (const T of tiers) {
        const tg = ctx.createRadialGradient(4, T.y - 4, 2, 0, T.y, T.rx);
        tg.addColorStop(0, pal.hairHighlight); tg.addColorStop(0.48, pal.hairMid); tg.addColorStop(1, pal.hairDark);
        ctx.fillStyle = tg; ctx.strokeStyle = pal.hairDark; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, T.y, T.rx, T.ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#08060C'; ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-T.rx * 0.6, T.y + 4); ctx.quadraticCurveTo(-T.rx * 0.2, T.y - 6, T.rx * 0.3, T.y - T.ry * 0.8);
        ctx.moveTo(0, T.y + 5); ctx.quadraticCurveTo(T.rx * 0.3, T.y - 4, T.rx * 0.65, T.y - T.ry * 0.6);
        ctx.stroke();
      }
      this._drawGoldBand(ctx, 0, -70, 44, 6.2, pal.gemCol, pal.gemLight, pal.gemDark);
      this._drawGoldBand(ctx, 0, -91, 32, 5.5, null);
      if (pal.isRam) this._drawGoldBand(ctx, 0, -108, 22, 4.8, null);
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 9. ORNATE KODANDA DHANUSH (STANDING & CLEAN ZERO-CLIP DIVYASTRA DRAW!)
    // ------------------------------------------------------------------------
    _drawKodandaBowStanding(ctx, wrist, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(0.08);
      const topY = -218, botY = 236, tipX = -32;
      ctx.strokeStyle = '#FFF8D0'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(tipX, topY); ctx.lineTo(tipX, botY); ctx.stroke();

      const bg = ctx.createLinearGradient(-30, topY, 20, botY);
      bg.addColorStop(0, pal.bowDark); bg.addColorStop(0.5, pal.bowBright); bg.addColorStop(1, pal.bowDark);
      ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 11; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tipX, topY); ctx.bezierCurveTo(22, -135, 16, -60, 0, 0);
      ctx.bezierCurveTo(16, 60, 22, 145, tipX, botY); ctx.stroke();
      ctx.strokeStyle = bg; ctx.lineWidth = 7.2; ctx.stroke();
      ctx.restore();
    }

    _drawKodandaBowDrawing(ctx, bowHand, stringPinchPt, pull, arrowVisible, charge, fired, pal, t) {
      ctx.save();
      const bx = bowHand.x, by = bowHand.y;
      const tipX = bx - 38 - pull * 22;
      const topY = by - 134 + pull * 10;
      const botY = by + 134 - pull * 10;

      // Exact Bowstring Vertex: Locked straight to fingertips during pull, crisp vertical when unpulled!
      const sx = pull > 0.02 ? MathUtils.lerp(tipX, stringPinchPt.x, MathUtils.clamp(pull * 2.5, 0, 1)) : tipX;
      const sy = pull > 0.02 ? MathUtils.lerp(by, stringPinchPt.y, MathUtils.clamp(pull * 2.5, 0, 1)) : by;

      ctx.strokeStyle = '#FFFAD8'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(tipX, topY); ctx.lineTo(sx, sy); ctx.lineTo(tipX, botY); ctx.stroke();

      const bg = ctx.createLinearGradient(bx - 40, topY, bx + 20, botY);
      bg.addColorStop(0, pal.bowDark); bg.addColorStop(0.35, pal.bowGold); bg.addColorStop(0.55, pal.bowBright); bg.addColorStop(1, pal.bowDark);
      ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 11.5; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tipX, topY); ctx.bezierCurveTo(bx + 22, by - 82, bx + 16, by - 36, bx, by);
      ctx.bezierCurveTo(bx + 16, by + 36, bx + 22, by + 82, tipX, botY); ctx.stroke();
      ctx.strokeStyle = bg; ctx.lineWidth = 7.6; ctx.stroke();

      ctx.fillStyle = '#7D1412'; ctx.fillRect(bx - 5, by - 16, 10, 32);

      // FIRED BLAZING DIVYASTRA STREAK OR CLEANLY NOCKED ARROW (ZERO TELEPORT DURING RESET!)
      if (fired > 0.02) {
        const flyDist = fired * 520;
        const ax0 = bx + 20 + flyDist, ax1 = ax0 + 185, ay = by;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const beam = ctx.createLinearGradient(bx, ay, ax1 + 60, ay);
        beam.addColorStop(0, 'rgba(255, 220, 95, 0)');
        beam.addColorStop(0.6, `rgba(255, 235, 130, ${0.85 * (1 - fired * 0.6)})`);
        beam.addColorStop(1, `rgba(255, 255, 220, ${0.98 * (1 - fired * 0.5)})`);
        ctx.strokeStyle = beam; ctx.lineWidth = 9 * (1 - fired * 0.4); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(bx + 10, ay); ctx.lineTo(ax1 + 40, ay); ctx.stroke();
        ctx.restore();
      } else if (arrowVisible) {
        const ax0 = sx, ay0 = sy;
        const dx = bx - ax0, dy = by - ay0, mag = Math.hypot(dx, dy) || 1;
        const ux = dx / mag, uy = dy / mag;
        const ax1 = bx + ux * 68, ay1 = by + uy * 68;

        if (charge > 0.08) {
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          const pulse = 1 + Math.sin(t * 14) * 0.1;
          const ag = ctx.createRadialGradient(ax1, ay1, 3, ax1, ay1, 48 * charge * pulse);
          ag.addColorStop(0, `rgba(255, 255, 225, ${0.96 * charge})`);
          ag.addColorStop(0.45, `rgba(255, 195, 55, ${0.60 * charge})`);
          ag.addColorStop(1, 'rgba(255, 120, 10, 0)');
          ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(ax1, ay1, 48 * charge * pulse, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }

        ctx.strokeStyle = '#FFF8D0'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(ax0, ay0); ctx.lineTo(ax1, ay1); ctx.stroke();
        ctx.fillStyle = pal.isRam ? '#F54B1A' : '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(ax0 + ux * 16, ay0 + uy * 16, 12, 4.5, Math.atan2(uy, ux), 0, Math.PI * 2); ctx.fill();

        ctx.save(); ctx.translate(ax1, ay1); ctx.rotate(Math.atan2(uy, ux));
        ctx.fillStyle = '#FFF8CC'; ctx.strokeStyle = '#6E3E05'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-4, -7.5); ctx.lineTo(1, 0); ctx.lineTo(-4, 7.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawHeldGoldenArrow(ctx, wrist, ang, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang + 0.35);
      ctx.strokeStyle = '#FFF6C8'; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(0, -110); ctx.lineTo(0, 95); ctx.stroke();
      ctx.fillStyle = pal.isRam ? '#F54B1A' : '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, -95, 4.5, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE47A'; ctx.strokeStyle = '#5C3204'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(0, 114); ctx.lineTo(-6.5, 90); ctx.lineTo(0, 94); ctx.lineTo(6.5, 90); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 10. SOLAR HALO, AURA, SHADOW & GOLD JEWEL HELPERS
    // ------------------------------------------------------------------------
    _drawSuryaVanshiHalo(ctx, center, t) {
      ctx.save(); ctx.translate(center.x, center.y); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(0, 0, 16, 0, 0, 98);
      g.addColorStop(0, 'rgba(255, 250, 200, 0.84)'); g.addColorStop(0.50, 'rgba(255, 204, 78, 0.36)'); g.addColorStop(1, 'rgba(255, 160, 20, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 98, 0, Math.PI * 2); ctx.fill();

      ctx.rotate(t * 0.24);
      ctx.strokeStyle = 'rgba(255, 240, 165, 0.80)'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 16; i++) {
        ctx.save(); ctx.rotate((i / 16) * Math.PI * 2);
        ctx.beginPath(); ctx.moveTo(0, -68); ctx.quadraticCurveTo(6, -77, 0, -86); ctx.quadraticCurveTo(-6, -77, 0, -68); ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    _drawDivineAuraBack(ctx, center, pal, t) {
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const pulse = 1 + Math.sin(t * 3.0) * 0.04;
      const g = ctx.createRadialGradient(center.x, center.y, 24, center.x, center.y, 290 * pulse);
      g.addColorStop(0, `rgba(255, 244, 185, ${0.46 * this.auraIntensity})`);
      g.addColorStop(0.55, `rgba(255, 192, 68, ${0.22 * this.auraIntensity})`);
      g.addColorStop(1, 'rgba(255, 150, 20, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(center.x, center.y, 290 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawGroundShadow(ctx, cx) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, 0, 12, cx, 0, 128);
      grad.addColorStop(0, 'rgba(16, 8, 4, 0.38)'); grad.addColorStop(0.65, 'rgba(16, 8, 4, 0.16)'); grad.addColorStop(1, 'rgba(16, 8, 4, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(cx, 2, 128, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    _drawJewel(ctx, gx, gy, rx, ry, mainC, lightC, darkC) {
      const g = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      g.addColorStop(0, lightC); g.addColorStop(0.5, mainC); g.addColorStop(1, darkC);
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2); ctx.fill();
    }

    _drawGoldBand(ctx, cx, cy, w, h, gemCol, gemLight, gemDark) {
      ctx.save();
      const hw = w * 0.5, hh = h * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#6B3A05'); g.addColorStop(0.28, '#F8C94E'); g.addColorStop(0.54, '#FFF8D4'); g.addColorStop(0.82, '#C98216'); g.addColorStop(1, '#5A3003');
      ctx.fillStyle = g; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(cx - hw, cy - hh, w, h, 3.5); ctx.fill(); ctx.stroke();
      if (gemCol) this._drawJewel(ctx, cx, cy, Math.min(hh * 0.62, 3.2), Math.min(hh * 0.62, 3.2), gemCol, gemLight, gemDark);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 3. INDIVIDUAL REGISTERED CLASSES: CharShriRam & CharLakshman
  // --------------------------------------------------------------------------
  class CharShriRam extends SuryaVanshiArcher {
    constructor(options = {}) { super('ram', options); }
    static get STUDIO_META() {
      return {
        label: '🏹 Prabhu Shri Ram',
        standingHeight: 565,
        faceLocalY: -468,
        seatedFaceLocalY: -468,
        actions: ['divine_stance', 'bow_draw_ready', 'bless_serene', 'heroic_walk', 'namaskar'],
        expressions: ['serene_karuna', 'heroic_resolve', 'blissful_smile', 'reverent_calm'],
        lightings: ['golden_glory', 'ocean_sunset', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showBow', label: 'Show Golden Kodanda Bow' },
          { key: 'showHalo', label: 'Show Surya-Vanshi Solar Halo' },
          { key: 'showAngavastram', label: 'Show Billowing Vanvasa Scarf' },
          { key: 'showPadukas', label: 'Show Wooden-Gold Charan-Padukas' }
        ]
      };
    }
  }

  class CharLakshman extends SuryaVanshiArcher {
    constructor(options = {}) { super('lakshman', options); }
    static get STUDIO_META() {
      return {
        label: '🏹 Shri Lakshman',
        standingHeight: 545,
        faceLocalY: -448,
        seatedFaceLocalY: -448,
        actions: ['divine_stance', 'bow_draw_ready', 'heroic_walk', 'namaskar'],
        expressions: ['vigilant_guard', 'heroic_resolve', 'serene_karuna', 'reverent_calm'],
        lightings: ['golden_glory', 'ocean_sunset', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showBow', label: 'Show Silver-Gold Warrior Bow' },
          { key: 'showAngavastram', label: 'Show Billowing Vanvasa Scarf' },
          { key: 'showPadukas', label: 'Show Wooden-Gold Charan-Padukas' }
        ]
      };
    }
  }

  // --------------------------------------------------------------------------
  // 4. COMBINED DUO CLASS (SYMMETRICAL POSTER FRAMING — ZERO SCARF CLASH!)
  // --------------------------------------------------------------------------
  class CharRamLakshman {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;
      this.action = options.action || 'divine_stance';
      this.expression = options.expression || 'serene_karuna';
      this.lightingMode = options.lightingMode || 'golden_glory';
      this.showBow = options.showBow !== undefined ? options.showBow : true;
      this.showHalo = options.showHalo !== undefined ? options.showHalo : true;
      this.auraIntensity = options.auraIntensity !== undefined ? options.auraIntensity : 0.60;
      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;
      this.actionProgress = 0;

      // Symmetrical Poster Framing: Ram scarf billows left (-1), Lakshman scarf billows right (+1)!
      this.ram = new CharShriRam({ x: -96, y: 0, scale: 1.0, windDirection: -1 });
      this.lakshman = new CharLakshman({ x: 128, y: -10, scale: 0.96, showHalo: false, windDirection: 1 });
    }

    static get STUDIO_META() {
      return {
        label: '🏹 Ram & Lakshman Duo',
        standingHeight: 565,
        faceLocalY: -464,
        seatedFaceLocalY: -464,
        actions: ['divine_stance', 'bow_draw_ready', 'bless_serene', 'heroic_walk', 'namaskar'],
        expressions: ['serene_karuna', 'heroic_resolve', 'blissful_smile', 'reverent_calm'],
        lightings: ['golden_glory', 'ocean_sunset', 'divine_awakening'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showBow', label: 'Show Both Kodanda Bows' },
          { key: 'showHalo', label: 'Show Prabhu Surya-Vanshi Halo' }
        ]
      };
    }

    setAction(a, o = {}) {
      this.action = a;
      this.ram.setAction(a, o);
      this.lakshman.setAction(a === 'bless_serene' ? 'divine_stance' : a, o);
    }
    setExpression(e) { this.expression = e; this.ram.setExpression(e); this.lakshman.setExpression(e === 'serene_karuna' ? 'vigilant_guard' : e); }
    setViseme(v) { this.ram.setViseme(v); }
    setLighting(l) { this.lightingMode = l; this.ram.setLighting(l); this.lakshman.setLighting(l); }

    update(dt = 1 / 60, absTime = null) {
      for (const b of [this.ram, this.lakshman]) {
        b.showBow = this.showBow;
        b.windStrength = this.windStrength;
        b.autoCycleAction = this.autoCycleAction;
        b.actionProgress = this.actionProgress;
      }
      this.ram.showHalo = this.showHalo;
      this.ram.auraIntensity = this.auraIntensity;
      this.lakshman.auraIntensity = this.auraIntensity * 0.5;
      this.ram.update(dt, absTime);
      this.lakshman.update(dt, absTime);
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);
      this.lakshman.draw(ctx);
      this.ram.draw(ctx);
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 5. GLOBAL STUDIO REGISTRATION
  // --------------------------------------------------------------------------
  global.CharShriRam = CharShriRam;
  global.CharLakshman = CharLakshman;
  global.CharRamLakshman = CharRamLakshman;

  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.ShriRam = CharShriRam;
  global.MythicStudio.Characters.Lakshman = CharLakshman;
  global.MythicStudio.Characters.RamLakshman = CharRamLakshman;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CharShriRam, CharLakshman, CharRamLakshman };
  }
})(typeof window !== 'undefined' ? window : globalThis);