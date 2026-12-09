/**
 * ============================================================================
 * FILE 6: char_kesari_kunjar.js — RAJA KESARI & VANARRAJ KUNJAR (2-KING RIG)
 * ============================================================================
 * Project: Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Exports TWO Completely Distinct Royal Vanar Sovereign Characters:
 *   1. CharKesari  (window.MythicStudio.Characters.Kesari)
 *      - Mighty Prime-Age Warrior King of Golden Mount Sumeru
 *      - Broad Royal Armored Shoulders (Golden Kavach), Copper-Amber Skin,
 *        Proud Twirled Warrior Mustache, Solar-Ruby Ratna-Mukut, Crimson-Gold
 *        Brocade Dhoti & Billowing King's Cape, Golden Sumeru Ceremonial Mace!
 *   2. CharKunjar  (window.MythicStudio.Characters.Kunjar)
 *      - Radiant Dignified Elder Vanar King & Father of Mata Anjana
 *      - Lean-Mature Upright Sage-King Build, Silver-Streaked Neatly Trimmed
 *        Royal Elder Beard (Jaw-Synced Lip-Sync!), Pearl-Emerald Dome Mukut,
 *        Ivory-White & Emerald-Gold Royal Brocade Dhoti + Draped Royal Robe,
 *        Pearl Mala & Emerald-Lotus Ceremonial Raj-Dand Scepter!
 *
 * Built with ALL 12 Locked Studio Rules (Zero Regressions):
 *   - Locked-Branch Deterministic 2-Bone IK (ZERO elbow snaps!)
 *   - Pure Pendulum FK Walk & Relaxed Arms (ZERO reverse elbows!)
 *   - 2-Pass Seamless Continuous Limb Skinning + Outer-Only Shoulders
 *   - Torso -> Dhoti + Mekhala ON TOP (Never buried!)
 *   - Separate beginPath() for EVERY Crown Jewel (Zero triangle blobs!)
 *   - 100% Symmetric Mirrored Eyes & 100% Deterministic Time-Based Physics!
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

  // Shared 8-Viseme Lip-Sync Targets
  const VISEMES = {
    rest: { open: 0.0,  width: 1.0,  round: 0.0,  teeth: 0.0 },
    M:    { open: 0.02, width: 0.92, round: 0.08, teeth: 0.0 },
    A:    { open: 0.90, width: 1.06, round: 0.24, teeth: 0.74 },
    E:    { open: 0.46, width: 1.18, round: 0.0,  teeth: 0.82 },
    I:    { open: 0.28, width: 1.12, round: 0.0,  teeth: 0.66 },
    O:    { open: 0.72, width: 0.62, round: 0.95, teeth: 0.24 },
    U:    { open: 0.42, width: 0.50, round: 1.0,  teeth: 0.10 },
    F:    { open: 0.16, width: 1.02, round: 0.0,  teeth: 0.88 }
  };

  // --------------------------------------------------------------------------
  // 2. SHARED ZERO-SEAM VECTOR DRAWING UTILITIES (JEWELS, LIMBS, FEET, SILK)
  // --------------------------------------------------------------------------
  const RoyalDraw = {
    buildSegmentPath(ctx, p0, p1, wStart, wMid1, wMid2, wEnd, bulgeDir) {
      const dx = p1.x - p0.x, dy = p1.y - p0.y;
      const len = Math.hypot(dx, dy) || 1;
      const ang = Math.atan2(dy, dx) - Math.PI / 2;
      ctx.save();
      ctx.translate(p0.x, p0.y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(-wStart, 0);
      ctx.bezierCurveTo(
        -wMid1 * (bulgeDir < 0 ? 1.12 : 0.95), len * 0.28,
        -wMid2 * (bulgeDir < 0 ? 1.06 : 0.96), len * 0.68,
        -wEnd, len
      );
      ctx.lineTo(wEnd, len);
      ctx.bezierCurveTo(
        wMid2 * (bulgeDir > 0 ? 1.08 : 0.96), len * 0.68,
        wMid1 * (bulgeDir > 0 ? 1.14 : 0.95), len * 0.28,
        wStart, 0
      );
      ctx.closePath();
      ctx.restore();
    },

    makeSkinGrad(ctx, bodyX, refY, span, pal, isBack) {
      const g = ctx.createLinearGradient(bodyX - span, refY - 22, bodyX + span, refY + 26);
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
    },

    drawFacetedJewel(ctx, gx, gy, rx, ry, mainCol, lightCol, darkCol) {
      // Strictly separate beginPath() per jewel -> ZERO connected-triangle blobs!
      const jg = ctx.createRadialGradient(gx - rx * 0.3, gy - ry * 0.3, 0.5, gx, gy, Math.max(rx, ry));
      jg.addColorStop(0, lightCol);
      jg.addColorStop(0.48, mainCol);
      jg.addColorStop(1, darkCol);
      ctx.fillStyle = jg;
      ctx.strokeStyle = '#4A2603';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(gx, gy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(gx - rx * 0.3, gy - ry * 0.3, Math.max(0.85, rx * 0.24), 0, Math.PI * 2);
      ctx.fill();
    },

    drawGoldBand(ctx, cx, cy, width, height, gemCol, gemLight, gemDark) {
      ctx.save();
      const hw = width * 0.5, hh = height * 0.5;
      const g = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
      g.addColorStop(0, '#6B3A05');
      g.addColorStop(0.26, '#F5C445');
      g.addColorStop(0.52, '#FFF8D4');
      g.addColorStop(0.78, '#C98216');
      g.addColorStop(1, '#5A3003');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx - hw, cy - hh, width, height, 4);
      ctx.fill();
      ctx.strokeStyle = '#4A2603';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      if (gemCol) {
        RoyalDraw.drawFacetedJewel(ctx, cx, cy, Math.min(hh * 0.65, 3.6), Math.min(hh * 0.65, 3.6), gemCol, gemLight, gemDark);
      }
      ctx.restore();
    },

    drawRoyalMekhala(ctx, cx, cy, width, gemCol, gemLight, gemDark, t) {
      RoyalDraw.drawGoldBand(ctx, cx, cy, width, 16, null);
      ctx.save();
      ctx.fillStyle = '#FFE994';
      for (let i = 0; i < 9; i++) {
        const bx = cx - width * 0.40 + (i / 8) * (width * 0.80);
        ctx.beginPath();
        ctx.arc(bx, cy + 8, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
      const mg = ctx.createRadialGradient(cx - 2, cy - 2, 2, cx, cy, 13);
      mg.addColorStop(0, '#FFF8D4');
      mg.addColorStop(0.5, '#F5BE38');
      mg.addColorStop(1, '#8C5208');
      ctx.fillStyle = mg;
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      RoyalDraw.drawFacetedJewel(ctx, cx, cy, 5.8, 5.8, gemCol, gemLight, gemDark);

      const glint = Math.pow(Math.max(0, Math.sin(t * 2.2 + 0.6)), 16);
      if (glint > 0.05) {
        ctx.fillStyle = `rgba(255, 255, 235, ${glint * 0.9})`;
        ctx.beginPath();
        ctx.arc(cx - 2.5, cy - 2.5, 2.6 * glint + 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },

    drawBillowingRoyalCape(ctx, sx, sy, pal, wind, dir, t, reachMult = 1.0) {
      ctx.save();
      const w = MathUtils.clamp(Math.max(0.35, wind), 0.35, 2.2);
      const steps = 16;
      const spine = [], topPts = [], botPts = [];
      const reachX = dir * (162 + w * 64) * reachMult;
      const dropY = 248;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const px = sx + reachX * u + dir * Math.sin(u * Math.PI) * 14;
        const py = sy + dropY * Math.pow(u, 1.06) + Math.sin(u * 4.2 - t * 3.0) * (11 + w * 10) * u;
        const hw = MathUtils.lerp(22, 38, u) * (0.86 + 0.14 * Math.cos(u * Math.PI * 2.0 - t * 1.6));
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
      g.addColorStop(0, pal.capeDark);
      g.addColorStop(0.35, pal.capeBase);
      g.addColorStop(0.72, pal.capeLight);
      g.addColorStop(1, pal.capeDark);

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

      ctx.strokeStyle = pal.borderDeep;
      ctx.lineWidth = 4.2;
      ctx.stroke();
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();

      // Woven Gold Hem Band + Hanging Pearl Jhalar
      ctx.strokeStyle = pal.zariGold;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(topPts[steps - 1].x, topPts[steps - 1].y);
      ctx.lineTo(botPts[steps - 1].x, botPts[steps - 1].y);
      ctx.stroke();

      for (let k = 0; k < 6; k++) {
        const f = (k + 0.5) / 6;
        const bx = MathUtils.lerp(topPts[steps].x, botPts[steps].x, f);
        const by = MathUtils.lerp(topPts[steps].y, botPts[steps].y, f);
        ctx.fillStyle = '#FFF3B8';
        ctx.strokeStyle = '#6E3E05';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(bx + dir * 5, by + 4, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    },

    drawSeamlessLeg(ctx, hipPt, kneePt, anklePt, thighAng, shinAng, footAng, bodyX, pal, dims, isBack) {
      const { thighW, kneeR, calfW, ankleR } = dims;
      ctx.save();
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 4.0;
      ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, hipPt, kneePt, thighW, thighW * 1.03, kneeR * 1.25, kneeR, 1);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR, 0, Math.PI * 2); ctx.stroke();
      RoyalDraw.buildSegmentPath(ctx, kneePt, anklePt, kneeR, calfW, ankleR * 1.42, ankleR, -1);
      ctx.stroke();
      ctx.restore();

      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, kneePt.y, 95, pal, isBack);
      ctx.save();
      ctx.fillStyle = fill;
      RoyalDraw.buildSegmentPath(ctx, hipPt, kneePt, thighW + 0.2, thighW * 1.04, kneeR * 1.26, kneeR + 0.4, 1);
      ctx.fill();
      ctx.beginPath(); ctx.arc(kneePt.x, kneePt.y, kneeR + 0.5, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, kneePt, anklePt, kneeR + 0.3, calfW + 0.2, ankleR * 1.44, ankleR + 0.2, -1);
      ctx.fill();
      ctx.restore();

      // Clipped Contour-Following Calf Cel Shading
      const sDx = anklePt.x - kneePt.x, sDy = anklePt.y - kneePt.y;
      const sLen = Math.hypot(sDx, sDy) || 1;
      ctx.save();
      RoyalDraw.buildSegmentPath(ctx, kneePt, anklePt, kneeR, calfW, ankleR * 1.42, ankleR, -1);
      ctx.clip();
      ctx.translate(kneePt.x, kneePt.y);
      ctx.rotate(Math.atan2(sDy, sDx) - Math.PI / 2);
      ctx.fillStyle = pal.skinDeepShadow;
      ctx.globalAlpha = isBack ? 0.28 : 0.19;
      ctx.beginPath();
      ctx.moveTo(-34, -8); ctx.lineTo(-8, -8);
      ctx.bezierCurveTo(-14, sLen * 0.28, -12, sLen * 0.62, -5, sLen + 8);
      ctx.lineTo(-34, sLen + 8); ctx.closePath();
      ctx.fill();

      if (!isBack) {
        ctx.strokeStyle = pal.rimColor;
        ctx.globalAlpha = pal.rimAlpha * 0.52;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(15, 10);
        ctx.quadraticCurveTo(17, sLen * 0.48, 9, sLen - 10);
        ctx.stroke();
      }
      ctx.restore();

      // Royal Golden Anklet (Nupur)
      const ax = MathUtils.lerp(kneePt.x, anklePt.x, 0.89);
      const ay = MathUtils.lerp(kneePt.y, anklePt.y, 0.89);
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(-shinAng);
      RoyalDraw.drawGoldBand(ctx, 0, 0, ankleR * 2.45, 11, pal.gemColor, pal.gemLight, pal.gemDark);
      ctx.restore();

      // Sculpted Bare Royal Warrior Foot
      ctx.save();
      ctx.translate(anklePt.x, anklePt.y);
      ctx.rotate(-footAng * 0.35);
      const footFill = RoyalDraw.makeSkinGrad(ctx, 12, 10, 44, pal, isBack);
      ctx.fillStyle = footFill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
      ctx.lineJoin = 'round';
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

      ctx.strokeStyle = pal.outline;
      ctx.globalAlpha = 0.60;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(33, 15.0); ctx.quadraticCurveTo(36, 17.5, 35.5, 21.8);
      ctx.moveTo(28, 16.4); ctx.quadraticCurveTo(30.5, 18.6, 29.8, 22.3);
      ctx.stroke();
      ctx.restore();
    },

    drawRoyalTail(ctx, hip, baseAng, curl, energy, pal, t, silverTip = false, goldRing = false) {
      ctx.save();
      const segs = 9, segLen = 27, pts = [];
      let cx = hip.x - 16, cy = hip.y + 10, ang = baseAng;
      pts.push({ x: cx, y: cy, w: 10.2 });

      for (let i = 1; i <= segs; i++) {
        const f = i / segs;
        ang += curl * (f * 0.36) + Math.sin(t * (2.4 + energy * 2.0) - i * 0.62) * (0.10 + energy * 0.12) * f;
        cx += Math.sin(ang) * segLen;
        cy += Math.cos(ang) * segLen;
        pts.push({ x: cx, y: cy, w: MathUtils.lerp(10.0, 4.4, f) });
      }
      const lp = [], rp = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const tx = next.x - prev.x, ty = next.y - prev.y, mag = Math.hypot(tx, ty) || 1;
        const nx = -ty / mag, ny = tx / mag;
        lp.push({ x: pts[i].x + nx * pts[i].w, y: pts[i].y + ny * pts[i].w });
        rp.push({ x: pts[i].x - nx * pts[i].w, y: pts[i].y - ny * pts[i].w });
      }

      const fill = RoyalDraw.makeSkinGrad(ctx, pts[3].x, pts[3].y, 90, pal, true);
      ctx.fillStyle = fill;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 2.0;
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

      // Optional Royal Gold Tail-Ring for Raja Kesari!
      if (goldRing) {
        const ringPt = pts[segs - 2], prevPt = pts[segs - 3];
        ctx.save();
        ctx.translate(ringPt.x, ringPt.y);
        ctx.rotate(Math.atan2(ringPt.y - prevPt.y, ringPt.x - prevPt.x) - Math.PI / 2);
        RoyalDraw.drawGoldBand(ctx, 0, 0, 14, 6.5, null);
        ctx.restore();
      }

      const tipPrev = pts[segs - 1];
      ctx.save();
      ctx.translate(tip.x, tip.y);
      ctx.rotate(Math.atan2(tip.y - tipPrev.y, tip.x - tipPrev.x));
      ctx.fillStyle = silverTip ? '#DDD8CE' : pal.skinCelShadow;
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, -4.5); ctx.quadraticCurveTo(10, -9.5, 22, -0.5); ctx.quadraticCurveTo(10, 9.5, -4, 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.restore();
    },

    drawGroundShadow(ctx, cx, scale, alpha) {
      ctx.save();
      const grad = ctx.createRadialGradient(cx, 0, 12, cx, 0, 138 * scale);
      grad.addColorStop(0, `rgba(18, 8, 4, ${alpha})`);
      grad.addColorStop(0.65, `rgba(18, 8, 4, ${alpha * 0.42})`);
      grad.addColorStop(1, 'rgba(18, 8, 4, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, 2, 138 * scale, 23 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },

    drawUnifiedNamaskarPalms(ctx, cx, cy, torsoTilt, pal) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(torsoTilt * 0.45 + 0.04);
      const backFill = RoyalDraw.makeSkinGrad(ctx, 5, -20, 40, pal, true);
      const frontFill = RoyalDraw.makeSkinGrad(ctx, -5, -20, 40, pal, false);
      ctx.strokeStyle = pal.outline;
      ctx.lineWidth = 1.9;
      ctx.lineJoin = 'round';

      ctx.fillStyle = backFill;
      ctx.beginPath();
      ctx.moveTo(-2, 8); ctx.quadraticCurveTo(11, 6, 15, -6);
      ctx.bezierCurveTo(17, -22, 14, -40, 7, -50);
      ctx.quadraticCurveTo(2, -52, 0, -43); ctx.lineTo(-4, 5);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = frontFill;
      ctx.beginPath();
      ctx.moveTo(-11, 6); ctx.bezierCurveTo(-16, -5, -12, -24, -4, -42);
      ctx.quadraticCurveTo(1, -52, 6, -49); ctx.bezierCurveTo(10, -34, 10, -14, 6, 5);
      ctx.quadraticCurveTo(-2, 12, -11, 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath();
      ctx.moveTo(-9, 3); ctx.quadraticCurveTo(-16, -9, -11, -24);
      ctx.quadraticCurveTo(-6, -27, -3, -15); ctx.quadraticCurveTo(-3, -1, -9, 3);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  };

  // ==========================================================================
  // 3. CHARACTER A: RAJA KESARI (KING OF GOLDEN MOUNT SUMERU — PART 4!)
  // ==========================================================================
  const KESARI_LIGHTING = {
    sumeru_gold: {
      skinBase: '#CF7A40', skinWarm: '#EAA267', skinCelShadow: '#9E4D20', skinDeepShadow: '#692C0D',
      outline: '#361406', muzzleBase: '#EBB07B', lipUpper: '#7D3B22', lipLower: '#A65636',
      rimColor: '#FFE588', rimAlpha: 0.90, hairDark: '#120C10', hairMid: '#261A20', hairHighlight: '#61484D',
      dhotiLight: '#DE2A2E', dhotiBase: '#A6141B', dhotiShadow: '#6E090F', dhotiDeep: '#450408',
      capeLight: '#E03134', capeBase: '#9E121A', capeDark: '#59070C', borderDeep: '#4D050A', zariGold: '#FFE070',
      gemColor: '#D91822', gemLight: '#FFA8AD', gemDark: '#630409'
    },
    ocean_sunset: {
      skinBase: '#C7723B', skinWarm: '#E3975F', skinCelShadow: '#94471D', skinDeepShadow: '#5E260C',
      outline: '#301205', muzzleBase: '#E3A471', lipUpper: '#75361F', lipLower: '#9C4F32',
      rimColor: '#FFD17A', rimAlpha: 0.84, hairDark: '#100B10', hairMid: '#211821', hairHighlight: '#59424D',
      dhotiLight: '#D1262B', dhotiBase: '#99121A', dhotiShadow: '#63080E', dhotiDeep: '#3D0408',
      capeLight: '#D42B30', capeBase: '#911018', capeDark: '#52060B', borderDeep: '#450409', zariGold: '#F7CE5B',
      gemColor: '#CC141E', gemLight: '#FF9E9E', gemDark: '#590408'
    },
    golden_glory: {
      skinBase: '#D68242', skinWarm: '#F5B373', skinCelShadow: '#A35220', skinDeepShadow: '#6B2E0C',
      outline: '#381506', muzzleBase: '#F2BA82', lipUpper: '#803C20', lipLower: '#AD5A38',
      rimColor: '#FFF0A0', rimAlpha: 0.94, hairDark: '#140D10', hairMid: '#291D20', hairHighlight: '#73544B',
      dhotiLight: '#E83333', dhotiBase: '#B0181C', dhotiShadow: '#730B10', dhotiDeep: '#470508',
      capeLight: '#EB3838', capeBase: '#A8161C', capeDark: '#5E080D', borderDeep: '#52060A', zariGold: '#FFE87A',
      gemColor: '#E31C26', gemLight: '#FFB5B8', gemDark: '#69050A'
    }
  };

  const KESARI_EXPRS = {
    royal_pride:     { browL: 0.14, browR: 0.14, browRaise: -0.02, eyeOpen: 0.82, smile: 0.22 },
    loving_groom:    { browL: -0.04,browR: -0.04,browRaise: 0.14,  eyeOpen: 0.84, smile: 0.58 },
    fierce_king:     { browL: 0.62, browR: 0.62, browRaise: -0.18, eyeOpen: 0.84, smile: -0.22 },
    calm_dignity:    { browL: 0.04, browR: 0.04, browRaise: 0.04,  eyeOpen: 0.78, smile: 0.12 },
    reverent_bow:    { browL: 0.0,  browR: 0.0,  browRaise: 0.04,  eyeOpen: 0.35, smile: 0.20 }
  };

  class CharKesari {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'sumeru_gold';
      this.showMace = options.showMace !== undefined ? options.showMace : true;
      this.showCape = options.showCape !== undefined ? options.showCape : true;
      this.showKavach = options.showKavach !== undefined ? options.showKavach : true;

      this.action = options.action || 'sovereign_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 4.0;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'royal_pride';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.70;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.breathRate = options.breathRate || 1.65;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...KESARI_EXPRS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '👑 Raja Kesari',
        standingHeight: 572,
        faceLocalY: -474,
        seatedFaceLocalY: -474,
        actions: ['sovereign_idle', 'royal_walk', 'wedding_vow', 'mace_salute', 'speak_regal', 'warrior_guard', 'namaskar'],
        expressions: ['royal_pride', 'loving_groom', 'fierce_king', 'calm_dignity', 'reverent_bow'],
        lightings: ['sumeru_gold', 'ocean_sunset', 'golden_glory'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showMace', label: 'Show Sumeru Golden Mace' },
          { key: 'showCape', label: 'Show Royal Crimson Cape' },
          { key: 'showKavach', label: 'Show Golden Shoulder Kavach' }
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
    }
    setExpression(name) { if (KESARI_EXPRS[name]) this.expression = name; }
    setViseme(name) { if (VISEMES[name]) this.viseme = name; }
    setLighting(name) { if (KESARI_LIGHTING[name]) this.lightingMode = name; }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime; else this.time += dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = KESARI_EXPRS[this.expression] || KESARI_EXPRS.royal_pride;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);

      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lsm = MathUtils.clamp(dt * 18, 0.05, 1.0);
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

    _basePose() {
      return {
        hipX: 0, hipY: -252, torsoTilt: -0.02, chestLift: 0, headTilt: 0.0, headNodY: 0,
        rUseFK: 0.0, rUpperArm: -0.22, rLowerArm: -0.04, rTargetX: -94, rTargetY: -242, rBendDir: -1, rHandPose: 'grip_mace',
        lUseFK: 1.0, lUpperArm: 0.22, lLowerArm: 0.08, lTargetX: 158, lTargetY: -348, lBendDir: -1, lHandPose: 'fist', lForearmFront: false,
        rThigh: -0.21, rShin: -0.07, rFoot: 0.04,
        lThigh: 0.23, lShin: 0.11, lFoot: 0.05,
        maceVisible: true, maceWorldAng: -0.05,
        namaskarFactor: 0.0, devotionalEyes: 0.0,
        tailBaseAngle: -0.88, tailCurl: 0.48, tailEnergy: 0.35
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
      const sway = Math.sin(t * 0.8);

      switch (actionName) {
        case 'sovereign_idle': {
          p.hipY = -252 + breath * 2.0;
          p.torsoTilt = -0.03 + sway * 0.012;
          p.chestLift = 4 + breath * 2.8;
          p.headTilt = -0.02 + Math.sin(t * 1.0) * 0.014;
          if (this.showMace) {
            p.rUseFK = 0.0; p.rTargetX = -94 + sway * 1.5; p.rTargetY = -242 - breath * 1.5; p.rBendDir = -1;
            p.rHandPose = 'grip_mace'; p.maceWorldAng = -0.05;
          } else {
            p.rUseFK = 1.0; p.rUpperArm = -0.22; p.rLowerArm = -0.04; p.rHandPose = 'fist';
          }
          p.lUseFK = 1.0; p.lUpperArm = 0.20 + breath * 0.016; p.lLowerArm = p.lUpperArm - 0.10; p.lHandPose = 'fist';
          break;
        }
        case 'royal_walk': {
          const cyc = t * 4.4, s = Math.sin(cyc), c = Math.cos(cyc), bob = Math.abs(c) * 8;
          p.hipY = -248 - bob; p.torsoTilt = 0.05 + s * 0.02; p.chestLift = 3;
          p.rThigh = s * 0.40 - 0.03; p.rShin = p.rThigh - Math.max(0.05, -c * 0.48 + 0.10); p.rFoot = p.rShin * 0.45;
          p.lThigh = -s * 0.40 + 0.03; p.lShin = p.lThigh - Math.max(0.05, c * 0.48 + 0.10); p.lFoot = p.lShin * 0.45;
          p.lUseFK = 1.0; p.lUpperArm = s * 0.36 + 0.05; p.lLowerArm = p.lUpperArm + 0.22 + Math.max(0, s) * 0.18; p.lHandPose = 'open_royal';
          if (this.showMace) {
            p.rUseFK = 0.0; p.rTargetX = -90 - s * 22; p.rTargetY = -244 - Math.max(0, -s) * 18; p.rBendDir = -1;
            p.rHandPose = 'grip_mace'; p.maceWorldAng = -0.04 - s * 0.09;
          } else {
            p.rUseFK = 1.0; p.rUpperArm = -s * 0.36 - 0.05; p.rLowerArm = p.rUpperArm + 0.22 + Math.max(0, -s) * 0.18; p.rHandPose = 'open_royal';
          }
          break;
        }
        case 'wedding_vow': {
          // Part 4 Vivah Scene: Tender dignified groom extending welcoming hand toward Mata Anjana!
          p.maceVisible = false;
          p.hipY = -252 + breath * 1.6; p.torsoTilt = 0.04; p.headTilt = 0.04;
          p.rUseFK = 1.0; p.rUpperArm = -0.18; p.rLowerArm = 0.06; p.rHandPose = 'open_royal';
          p.lUseFK = 0.0; p.lTargetX = 166; p.lTargetY = -318 + Math.sin(t * 1.8) * 5; p.lBendDir = -1; p.lHandPose = 'open_royal';
          break;
        }
        case 'mace_salute': {
          const pulse = Math.sin(t * 2.4) * 0.5 + 0.5;
          p.hipY = -254 + breath * 2.2; p.torsoTilt = -0.05; p.chestLift = 7; p.headTilt = -0.05;
          if (this.showMace) {
            p.rUseFK = 0.0; p.rTargetX = -112; p.rTargetY = -318 - pulse * 8; p.rBendDir = -1;
            p.rHandPose = 'grip_mace'; p.maceWorldAng = -0.14;
          }
          p.lUseFK = 0.0; p.lTargetX = 164; p.lTargetY = -384 - pulse * 8; p.lBendDir = -1; p.lHandPose = 'fist';
          break;
        }
        case 'speak_regal': {
          const g = Math.sin(t * 2.4);
          p.hipY = -252 + breath * 1.8; p.torsoTilt = 0.02 + g * 0.012;
          if (this.showMace) {
            p.rUseFK = 0.0; p.rTargetX = -94; p.rTargetY = -242; p.rBendDir = -1; p.rHandPose = 'grip_mace';
          }
          p.lUseFK = 0.0; p.lTargetX = 166 + g * 14; p.lTargetY = -336 + Math.cos(t * 2.0) * 10; p.lBendDir = -1; p.lHandPose = 'open_royal';
          break;
        }
        case 'warrior_guard': {
          p.hipY = -240 + breath * 2.0; p.torsoTilt = 0.10; p.chestLift = 5;
          p.rThigh = -0.34; p.rShin = -0.22; p.lThigh = 0.42; p.lShin = 0.06;
          if (this.showMace) {
            p.rUseFK = 0.0; p.rTargetX = -102; p.rTargetY = -290; p.rBendDir = -1; p.rHandPose = 'grip_mace'; p.maceWorldAng = 0.32;
          }
          p.lUseFK = 0.0; p.lTargetX = 158; p.lTargetY = -346; p.lBendDir = -1; p.lHandPose = 'fist';
          break;
        }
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
          p.maceVisible = false; p.namaskarFactor = f; p.devotionalEyes = bow * 0.55; p.lForearmFront = f > 0.08;
          p.torsoTilt = MathUtils.lerp(-0.02, 0.08, bow); p.headTilt = MathUtils.lerp(0.0, 0.14, bow); p.headNodY = bow * 3;
          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f); p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.20; p.rLowerArm = 0.0; p.lUpperArm = 0.18; p.lLowerArm = 0.34;
          const arcOut = Math.sin(f * Math.PI) * 22;
          const hx = 10 + bow * 3, hy = -328 + bow * 5;
          p.rTargetX = MathUtils.lerp(-84, hx - 3, f) - arcOut * 0.55; p.rTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.rBendDir = -1; p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_royal';
          p.lTargetX = MathUtils.lerp(84, hx + 3, f) + arcOut * 0.55; p.lTargetY = MathUtils.lerp(-236, hy, f) + arcOut * 0.2;
          p.lBendDir = 1; p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_royal';
          break;
        }
      }
      return p;
    }

    draw(ctx) {
      const pal = KESARI_LIGHTING[this.lightingMode] || KESARI_LIGHTING.sumeru_gold;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 156;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);
      const neckBase = { x: hip.x + sinT * (torsoLen + 4), y: hip.y - cosT * (torsoLen + 4) - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };
      const lShoulder = { x: neckBase.x + cosT * 62 - sinT * 18, y: neckBase.y + sinT * 62 + cosT * 18 };
      const rShoulder = { x: neckBase.x - cosT * 64 - sinT * 16, y: neckBase.y - sinT * 64 + cosT * 16 };

      const L1 = 90, L2 = 82;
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
      const maceActive = this.showMace && p.maceVisible;

      // 1. Ground Shadow & Billowing Royal Crimson Cape
      RoyalDraw.drawGroundShadow(ctx, hip.x, 1.08, 0.42);
      if (this.showCape) {
        RoyalDraw.drawBillowingRoyalCape(ctx, rShoulder.x - 6, rShoulder.y - 4, pal, this.windStrength, this.windDirection, t, 1.05);
      }

      // 2. Regal Golden-Ringed Vanar Tail
      RoyalDraw.drawRoyalTail(ctx, hip, p.tailBaseAngle, p.tailCurl, p.tailEnergy, pal, t, false, true);

      // 3. Far/Left Arm
      if (p.lForearmFront) this._drawArmUpper(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      else this._drawSeamlessArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true);

      // 4. Seamless Standing Legs
      const rHip = { x: hip.x - 31, y: hip.y + 8 }, lHip = { x: hip.x + 29, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 116, y: rHip.y + Math.cos(p.rThigh) * 116 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 114, y: rK.y + Math.cos(p.rShin) * 114 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 116, y: lHip.y + Math.cos(p.lThigh) * 116 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 114, y: lK.y + Math.cos(p.lShin) * 114 };
      const legDims = { thighW: 32, kneeR: 18.5, calfW: 24, ankleR: 11.5 };
      RoyalDraw.drawSeamlessLeg(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, legDims, true);
      RoyalDraw.drawSeamlessLeg(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, legDims, false);

      // 5. Unified Broad Royal Warrior Torso & Neck (Drawn BEFORE Dhoti/Mekhala!)
      this._drawKesariTorso(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 6. Royal Crimson-Gold Brocade Dhoti + Ruby Mekhala Belt ON TOP!
      this._drawKesariDhoti(ctx, hip, rK, lK, pal, t);

      // 7. Raja Kesari Head (Proud Warrior Mustache, Solar Tilak & Sumeru Sun-Mukut!)
      this._drawKesariHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 8. Left Forearm Front (Namaskar ONLY!)
      if (p.lForearmFront) {
        this._drawArmForearm(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, p.namaskarFactor > 0.78 ? 'none' : p.lHandPose, hip.x, pal, true);
      }

      // 9. Near/Right Arm + Golden Shoulder Kavach
      const rHand = p.namaskarFactor > 0.78 ? 'none' : (maceActive ? 'grip_back' : p.rHandPose);
      this._drawSeamlessArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHand, hip.x, pal, false);

      // 10. 3-Layer Physically Gripped Royal Sumeru Golden Mace!
      if (maceActive) {
        this._drawSumeruRoyalMace(ctx, armR.end, p.maceWorldAng, pal, t);
        this._drawMaceFingersOverlay(ctx, armR.end, p.maceWorldAng, pal);
      }

      // 11. Unified Namaskar Palms
      if (p.namaskarFactor > 0.78) {
        RoyalDraw.drawUnifiedNamaskarPalms(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    _drawShoulderKavach(ctx, shoulder, upperAng, pal, isBack) {
      if (!this.showKavach) return;
      ctx.save();
      ctx.translate(shoulder.x, shoulder.y);
      ctx.rotate(-upperAng * 0.35);
      const kg = ctx.createLinearGradient(-28, -22, 28, 22);
      kg.addColorStop(0, '#784406'); kg.addColorStop(0.35, '#F8C94E'); kg.addColorStop(0.55, '#FFF8D4'); kg.addColorStop(1, '#6E3E05');
      ctx.fillStyle = kg;
      ctx.strokeStyle = '#4F2903';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (!isBack) {
        ctx.moveTo(-29, 8); ctx.bezierCurveTo(-34, -22, 16, -28, 26, -6);
        ctx.quadraticCurveTo(8, 12, -29, 8);
      } else {
        ctx.moveTo(27, 8); ctx.bezierCurveTo(32, -20, -12, -24, -22, -4);
        ctx.quadraticCurveTo(-6, 10, 27, 8);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      RoyalDraw.drawFacetedJewel(ctx, isBack ? 6 : -6, -6, 4.2, 4.2, pal.gemColor, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawArmUpper(ctx, sh, el, ua, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, sh, el, 23, 25, 21, 17, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(el.x, el.y, 17, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      RoyalDraw.buildSegmentPath(ctx, sh, el, 23.2, 25.2, 21.2, 17.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 17.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      this._drawShoulderKavach(ctx, sh, ua, pal, isBack);
    }

    _drawArmForearm(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, el, wr, 17, 20.5, 15.5, 11.2, 1); ctx.stroke(); ctx.restore();
      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, 17.2, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 17.2, 20.7, 15.7, 11.4, 1); ctx.fill(); ctx.restore();
      const cx = MathUtils.lerp(el.x, wr.x, 0.86), cy = MathUtils.lerp(el.y, wr.y, 0.86);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 26, 11.5, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();
      if (pose && pose !== 'none') this._drawHand(ctx, wr, la, pose, pal, isBack);
    }

    _drawSeamlessArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 4.0; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, sh, el, 23.5, 25.5, 21, 17, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(el.x, el.y, 17, 0, Math.PI * 2); ctx.stroke();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 17, 20.5, 15.5, 11.2, 1); ctx.stroke(); ctx.restore();

      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 105, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, 23.5, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, sh, el, 23.7, 25.7, 21.2, 17.4, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 17.4, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 17.2, 20.7, 15.7, 11.4, 1); ctx.fill(); ctx.restore();

      this._drawShoulderKavach(ctx, sh, ua, pal, isBack);
      const kx = MathUtils.lerp(sh.x, el.x, 0.50), ky = MathUtils.lerp(sh.y, el.y, 0.50);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 46, 11, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.86), cy = MathUtils.lerp(el.y, wr.y, 0.86);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 26, 11.5, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();

      if (pose && pose !== 'none') this._drawHand(ctx, wr, la, pose, pal, isBack);
    }

    _drawHand(ctx, wrist, ang, pose, pal, isBack) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = RoyalDraw.makeSkinGrad(ctx, 0, 10, 32, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9; ctx.lineJoin = 'round';
      if (pose === 'grip_back') {
        ctx.beginPath(); ctx.roundRect(-13, -12, 26, 24, 8); ctx.fill(); ctx.stroke();
      } else if (pose === 'fist') {
        ctx.beginPath(); ctx.moveTo(-11, -2); ctx.quadraticCurveTo(-15, 10, -12, 21);
        ctx.quadraticCurveTo(-1, 27, 12, 22); ctx.quadraticCurveTo(15, 11, 11, -2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(-13, 11); ctx.quadraticCurveTo(-20, 15, -17, 21);
        ctx.quadraticCurveTo(-11, 23, -8, 17); ctx.lineTo(-7, 32); ctx.quadraticCurveTo(-2, 35, 0, 28);
        ctx.lineTo(3, 33); ctx.quadraticCurveTo(8, 34, 9, 26); ctx.lineTo(13, 27);
        ctx.quadraticCurveTo(16, 22, 12, 10); ctx.lineTo(10, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawKesariTorso(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 26, waistW = 49, chestW = 75, neckW = 24;
      const g = ctx.createLinearGradient(-chestW, topY, chestW, 20);
      g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = g; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 16);
      ctx.bezierCurveTo(-waistW - 8, -36, -chestW - 8, -88, -chestW, topY + 18);
      ctx.bezierCurveTo(-56, topY - 4, -34, topY - 10, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(34, topY - 10, 56, topY - 2, chestW - 4, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -86, waistW + 6, -34, waistW - 2, 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      ctx.fillStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.40;
      ctx.beginPath(); ctx.ellipse(2, headY + 6, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.skinCelShadow; ctx.globalAlpha = 0.48;
      ctx.beginPath(); ctx.moveTo(-chestW - 12, topY - 10); ctx.lineTo(-26, topY - 10);
      ctx.bezierCurveTo(-48, topY + 34, -52, -78, -28, 18); ctx.lineTo(-chestW - 12, 18); ctx.closePath(); ctx.fill();

      const pecY = topY + 64;
      ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.34; ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-48, pecY - 6); ctx.quadraticCurveTo(-24, pecY + 12, -3, pecY + 1);
      ctx.moveTo(52, pecY - 6);  ctx.quadraticCurveTo(26, pecY + 12, 5, pecY + 1);
      ctx.moveTo(1, topY + 28);  ctx.lineTo(1, -14);
      ctx.stroke();

      ctx.strokeStyle = pal.rimColor; ctx.globalAlpha = pal.rimAlpha * 0.78; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(23, headY + 4); ctx.bezierCurveTo(36, topY - 6, 56, topY + 2, chestW - 5, topY + 20);
      ctx.bezierCurveTo(chestW + 2, -84, waistW + 4, -34, waistW - 3, 6); ctx.stroke();
      ctx.restore();

      // Ornate Royal Sumeru Golden Chest Harness / Sovereign Kantha Haar!
      const goldG = ctx.createLinearGradient(-44, topY, 44, topY + 68);
      goldG.addColorStop(0, '#784406'); goldG.addColorStop(0.32, '#F8C94E'); goldG.addColorStop(0.54, '#FFF8D4'); goldG.addColorStop(1, '#6E3E05');
      ctx.strokeStyle = goldG; ctx.lineWidth = 8.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(2, topY + 10, 36, Math.PI * 0.14, Math.PI * 0.86); ctx.stroke();
      ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.2; ctx.stroke();

      // Second Long Royal Gold Chain with Sun-Ruby Sovereign Crest!
      ctx.strokeStyle = goldG; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(2, topY + 14, 52, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
      RoyalDraw.drawFacetedJewel(ctx, 2, topY + 48, 6.2, 7.5, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, 2, topY + 66, 5.2, 5.2, pal.gemColor, pal.gemLight, pal.gemDark);

      ctx.restore();
    }

    _drawKesariDhoti(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 3.2) * 8 * this.windStrength * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 72, hip.y, hip.x + 72, hip.y + 115);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.35, pal.dhotiShadow); dg.addColorStop(0.75, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 6, hip.y - 5); ctx.lineTo(hip.x + 56, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 74, hip.y + 34, lK.x + 34, lK.y - 14, lK.x + 24, lK.y + 14);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 20, hip.x + 2, hip.y + 64); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.0; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 58, hip.y - 5); ctx.lineTo(hip.x + 14, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 14, hip.y + 54, rK.x + 20, rK.y + 14);
      ctx.quadraticCurveTo(rK.x - 12, rK.y + 24, rK.x - 30, rK.y + 6);
      ctx.bezierCurveTo(hip.x - 76, hip.y + 38, hip.x - 68, hip.y + 12, hip.x - 58, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.0; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // Central Royal Brocade Pleated Kachha with Gold Zari Diamonds
      ctx.fillStyle = pal.dhotiBase;
      ctx.beginPath();
      ctx.moveTo(hip.x - 17, hip.y + 2); ctx.lineTo(hip.x + 18, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 24 + wave * 0.5, hip.y + 74, hip.x + 18 + wave, hip.y + 150);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 162, hip.x - 17 + wave * 0.9, hip.y + 146);
      ctx.quadraticCurveTo(hip.x - 22 + wave * 0.4, hip.y + 74, hip.x - 17, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.9; ctx.stroke();

      // Golden Zari Motifs along Kachha
      ctx.fillStyle = pal.zariGold;
      for (const dy of [42, 78, 114]) {
        const dx = hip.x + wave * (dy / 150);
        ctx.beginPath(); ctx.moveTo(dx, hip.y + dy - 5); ctx.lineTo(dx + 5, hip.y + dy); ctx.lineTo(dx, hip.y + dy + 5); ctx.lineTo(dx - 5, hip.y + dy); ctx.closePath(); ctx.fill();
      }

      RoyalDraw.drawRoyalMekhala(ctx, hip.x, hip.y - 4, 114, pal.gemColor, pal.gemLight, pal.gemDark, t);
      ctx.restore();
    }

    _drawKesariHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);

      // Regal Ears & Heavy Sumeru Solar-Gold Kundals
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 33, -34);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(0, -11); ctx.bezierCurveTo(side * 12, -16, side * 14, -4, side * 9, 9);
        ctx.quadraticCurveTo(side * 4, 15, -side * 1, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#F8C94E'; ctx.lineWidth = 4.4;
        ctx.beginPath(); ctx.arc(side * 4, 20, 8, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.0; ctx.stroke();
        ctx.restore();
      }

      // Strong Proud Aristocratic Vanar King Face Silhouette
      const fg = ctx.createLinearGradient(-34, -58, 36, -10);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.32, pal.skinBase); fg.addColorStop(0.85, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(0, -76); ctx.bezierCurveTo(28, -76, 35, -56, 34, -36);
      ctx.bezierCurveTo(36, -21, 31, -4, 18, 6); ctx.quadraticCurveTo(2, 12, -16, 6);
      ctx.bezierCurveTo(-30, -4, -35, -21, -33, -36); ctx.bezierCurveTo(-34, -56, -27, -76, 0, -76);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      const mz = ctx.createRadialGradient(4, -16, 5, 2, -14, 32);
      mz.addColorStop(0, pal.muzzleBase); mz.addColorStop(0.65, 'rgba(235, 176, 123, 0.55)'); mz.addColorStop(1, 'rgba(207, 122, 64, 0)');
      ctx.fillStyle = mz; ctx.beginPath(); ctx.ellipse(2, -14, 27, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Strong Trimmed Warrior Sideburns
      ctx.fillStyle = pal.hairDark;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(s * 35, -56); ctx.lineTo(s * 34, -20); ctx.lineTo(s * 26, -12); ctx.lineTo(s * 28, -28); ctx.lineTo(s * 27, -54); ctx.closePath(); ctx.fill();
      }

      // Strong Royal Nose
      const nx = 2.0, ny = -25;
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.85;
      ctx.beginPath(); ctx.moveTo(nx - 8, ny + 0.5); ctx.quadraticCurveTo(nx - 4, ny + 5, nx + 1, ny + 3.4);
      ctx.quadraticCurveTo(nx + 6, ny + 4.8, nx + 8.8, ny + 0.2); ctx.stroke();

      // Lips + Lip-Sync + SIGNATURE PROUD TWIRLED WARRIOR-KING MUSTACHE!
      const vis = this._curViseme, mx = 2.0, my = -9.5;
      const halfW = 14 * vis.width, openH = 9.5 * vis.open;
      const cornerY = my - this._curExpr.smile * 3.0;
      if (openH > 0.8) {
        ctx.fillStyle = '#360D0C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.85, cornerY); ctx.quadraticCurveTo(mx, my, mx + halfW * 0.85, cornerY);
        ctx.quadraticCurveTo(mx, my + 3 + openH, mx - halfW * 0.85, cornerY); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15) {
          ctx.fillStyle = '#FFF9EC'; ctx.fillRect(mx - halfW * 0.55, my - 0.5, halfW * 1.1, 3.8);
        }
      }
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.ellipse(mx, my + 4.2 + openH, halfW * 0.52, 2.4, 0, 0, Math.PI * 2); ctx.fill();

      // Proud Sweeping Royal Twirled Mustache (Unmistakably Raja Kesari!)
      ctx.fillStyle = pal.hairDark; ctx.strokeStyle = '#080508'; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(mx, my - 5.5);
      ctx.bezierCurveTo(mx - 10, my - 8, mx - 24, my - 1, mx - 30, my - 7); // Twirled proud left tip!
      ctx.quadraticCurveTo(mx - 23, my + 4, mx - 10, my + 1.2);
      ctx.quadraticCurveTo(mx - 3, my + 1.5, mx, my - 1.2);
      ctx.quadraticCurveTo(mx + 3, my + 1.5, mx + 10, my + 1.2);
      ctx.quadraticCurveTo(mx + 23, my + 4, mx + 30, my - 7); // Twirled proud right tip!
      ctx.bezierCurveTo(mx + 24, my - 1, mx + 10, my - 8, mx, my - 5.5);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // 100% Mirrored Composed Royal Warrior Eyes & Strong Brows
      let blink = 0;
      const cyc = t % 4.6;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (cyc > 4.42) blink = Math.sin(((cyc - 4.42) / 0.18) * Math.PI);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - Math.max(blink, devotionalEyes * 0.55)), 0, 0.96);

      for (const E of [{ cx: -12.5, cy: -42.5, side: -1, b: this._curExpr.browL }, { cx: 15.5, cy: -42.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.8, eh = 4.4 * openFinal;
        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.4); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.2, ew * 0.5, -eh * 1.2, ew, -0.6);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.05, -ew * 0.4, eh * 1.05, -ew, 0.4); ctx.closePath();
          ctx.fillStyle = '#FCF7F0'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.8, py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.5;
          ctx.fillStyle = '#6B3410'; ctx.beginPath(); ctx.arc(px, py, 4.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#120602'; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.4 * E.side, py - 1.2, 1.2, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(-ew, 0.4); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.24, ew * 0.5, -eh * 1.24, ew + 0.5, -0.6); ctx.stroke();
        } else {
          ctx.strokeStyle = '#180B07'; ctx.lineWidth = 2.3;
          ctx.beginPath(); ctx.moveTo(-ew, 0.4); ctx.quadraticCurveTo(0, 3.2, ew, 0); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 3.0, dip = E.b * 4.2;
        ctx.fillStyle = pal.hairDark;
        ctx.beginPath(); ctx.moveTo(-9, -8.8 + r + dip); ctx.lineTo(2, -11.4 + r); ctx.lineTo(12, -7.8 + r - dip * 0.35);
        ctx.lineTo(2, -7.4 + r); ctx.lineTo(-9, -4.6 + r + dip); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // Royal Golden Sun-Crest Sumeru Tilak
      ctx.fillStyle = '#E62212'; ctx.beginPath(); ctx.arc(1.5, -51, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFE47A'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(1.5, -51, 6.2, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();

      // TOWERING CARVED GOLDEN SUMERU SOLAR RATNA-MUKUT (Individual Faceted Rubies!)
      const cg = ctx.createLinearGradient(-36, -146, 36, -54);
      cg.addColorStop(0, '#6E3E05'); cg.addColorStop(0.28, '#F8C94E'); cg.addColorStop(0.54, '#FFF8D4'); cg.addColorStop(0.82, '#C98216'); cg.addColorStop(1, '#5E3203');
      ctx.fillStyle = cg; ctx.strokeStyle = '#4F2903'; ctx.lineWidth = 1.6;

      // Solar Ray Side Crest Petals
      for (const sx of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sx * 26, -64); ctx.lineTo(sx * 44, -84); ctx.lineTo(sx * 24, -84); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Tier 1 Diadem + Tier 2 Body + Tier 3 Solar Kalash Spire
      ctx.beginPath(); ctx.moveTo(-36, -55); ctx.quadraticCurveTo(0, -65, 36, -55); ctx.lineTo(33, -76); ctx.quadraticCurveTo(0, -86, -33, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-27, -76); ctx.bezierCurveTo(-29, -100, -18, -118, -13, -122); ctx.lineTo(13, -122); ctx.bezierCurveTo(18, -118, 29, -100, 27, -76); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-12, -122); ctx.quadraticCurveTo(0, -152, 0.5, -154); ctx.quadraticCurveTo(1, -152, 12, -122); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Individual Faceted Crown Rubies (Each in its own beginPath!)
      RoyalDraw.drawFacetedJewel(ctx, 0.5, -69, 5.8, 7.2, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, 0.5, -98, 4.4, 5.2, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, -18, -68, 3.0, 3.4, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, 19, -68, 3.0, 3.4, pal.gemColor, pal.gemLight, pal.gemDark);

      ctx.restore();
    }

    _drawSumeruRoyalMace(ctx, wrist, worldAng, pal, t) {
      // Ceremonial Sovereign Golden Sumeru Mace: Grounded at +242, Sun-Burst Head Rising Proudly at -175!
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);
      const sg = ctx.createLinearGradient(-6, 0, 6, 0);
      sg.addColorStop(0, '#6B3A05'); sg.addColorStop(0.32, '#F7C644'); sg.addColorStop(0.55, '#FFF8D4'); sg.addColorStop(1, '#5C3103');
      ctx.fillStyle = sg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.roundRect(-5.5, -165, 11, 408, 4); ctx.fill(); ctx.stroke();

      // Ground Ferrule Cap (+242) & Crimson Leather Grip Wrap centered at 0
      RoyalDraw.drawGoldBand(ctx, 0, 236, 15, 14, null);
      ctx.fillStyle = '#7D1418'; ctx.fillRect(-6, -24, 12, 48);
      ctx.strokeStyle = '#FFE070'; ctx.lineWidth = 1.3;
      for (let g = -20; g <= 20; g += 8) { ctx.beginPath(); ctx.moveTo(-6, g); ctx.lineTo(6, g + 4); ctx.stroke(); }

      // Ornate Sun-Burst Golden Mace Head (-185)
      const hy = -188;
      const hg = ctx.createRadialGradient(8, hy - 10, 5, 0, hy, 38);
      hg.addColorStop(0, '#FFFCE0'); hg.addColorStop(0.32, '#FAD055'); hg.addColorStop(0.75, '#C47E14'); hg.addColorStop(1, '#663804');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0, hy, 31, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      RoyalDraw.drawGoldBand(ctx, 0, hy, 62, 10, pal.gemColor, pal.gemLight, pal.gemDark);
      ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(-9, hy - 34); ctx.quadraticCurveTo(0, hy - 62, 0, hy - 62); ctx.quadraticCurveTo(0, hy - 62, 9, hy - 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawMaceFingersOverlay(ctx, wrist, ang, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = RoyalDraw.makeSkinGrad(ctx, 0, 0, 28, pal, false); ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.9;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-11, -11 + i * 6.0, 22, 6.0, 2.8); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-8, -16, 19, 8.5, 4); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  // ==========================================================================
  // 4. CHARACTER B: VANARRAJ KUNJAR (ELDER VANAR KING — FATHER OF ANJANA!)
  // ==========================================================================
  const KUNJAR_LIGHTING = {
    sumeru_gold: {
      skinBase: '#C98A5B', skinWarm: '#E3AD82', skinCelShadow: '#995E36', skinDeepShadow: '#663A1D',
      outline: '#361A0B', muzzleBase: '#EBC29D', lipUpper: '#854B34', lipLower: '#A8674C',
      rimColor: '#FFE894', rimAlpha: 0.88, hairDark: '#2A2528', silverHair: '#E6E1D8', silverShadow: '#9C968D',
      dhotiLight: '#FFFDF5', dhotiBase: '#F2E5C9', dhotiShadow: '#C9B591', dhotiDeep: '#8F7A59',
      robeLight: '#FFE69E', robeBase: '#E8B34A', robeDark: '#9E6814',
      capeLight: '#F7A838', capeBase: '#D97B18', capeDark: '#8C4408', borderDeep: '#0D5E3C', zariGold: '#F5C445',
      gemColor: '#12A862', gemLight: '#9EFFCE', gemDark: '#064728'
    },
    ocean_sunset: {
      skinBase: '#C28357', skinWarm: '#DB9F76', skinCelShadow: '#8F5632', skinDeepShadow: '#5C331A',
      outline: '#30170A', muzzleBase: '#E3B791', lipUpper: '#7D4530', lipLower: '#9E5E46',
      rimColor: '#FFD682', rimAlpha: 0.84, hairDark: '#262126', silverHair: '#DFDAD2', silverShadow: '#8F8A82',
      dhotiLight: '#FAF5E8', dhotiBase: '#E8DABF', dhotiShadow: '#BFA986', dhotiDeep: '#857050',
      robeLight: '#F7DB8D', robeBase: '#DBAA42', robeDark: '#8F5D12',
      capeLight: '#EB9834', capeBase: '#CC6F16', capeDark: '#803C07', borderDeep: '#0A5234', zariGold: '#EDBE42',
      gemColor: '#0E9958', gemLight: '#8CF7C2', gemDark: '#053D22'
    },
    golden_glory: {
      skinBase: '#D1915E', skinWarm: '#EDB88A', skinCelShadow: '#A16438', skinDeepShadow: '#6B3D1D',
      outline: '#381B0B', muzzleBase: '#F2CBA4', lipUpper: '#8A4E36', lipLower: '#B06C50',
      rimColor: '#FFF2A6', rimAlpha: 0.92, hairDark: '#2E2728', silverHair: '#EFEBE1', silverShadow: '#A69E92',
      dhotiLight: '#FFFFFF', dhotiBase: '#F7ECD4', dhotiShadow: '#D4C09B', dhotiDeep: '#96805D',
      robeLight: '#FFEDAE', robeBase: '#F2BE52', robeDark: '#A66E14',
      capeLight: '#FFB242', capeBase: '#E3841A', capeDark: '#944808', borderDeep: '#0F6642', zariGold: '#FFE06E',
      gemColor: '#16B56A', gemLight: '#B0FFD8', gemDark: '#074F2D'
    }
  };

  const KUNJAR_EXPRS = {
    paternal_grace: { browL: -0.06, browR: -0.06, browRaise: 0.14, eyeOpen: 0.80, smile: 0.42 },
    loving_blessing:{ browL: -0.08, browR: -0.08, browRaise: 0.20, eyeOpen: 0.78, smile: 0.62 },
    solemn_wisdom:  { browL: 0.14,  browR: 0.14,  browRaise: -0.04,eyeOpen: 0.72, smile: 0.05 },
    reverent_bow:   { browL: 0.0,   browR: 0.0,   browRaise: 0.04, eyeOpen: 0.30, smile: 0.24 }
  };

  class CharKunjar {
    constructor(options = {}) {
      this.x = options.x || 0;
      this.y = options.y || 0;
      this.scale = options.scale || 1.0;
      this.facing = options.facing === -1 ? -1 : 1;

      this.lightingMode = options.lightingMode || 'sumeru_gold';
      this.showScepter = options.showScepter !== undefined ? options.showScepter : true;
      this.showUttariya = options.showUttariya !== undefined ? options.showUttariya : true;
      this.showPearlMala = options.showPearlMala !== undefined ? options.showPearlMala : true;

      this.action = options.action || 'patriarch_idle';
      this.prevAction = this.action;
      this.actionBlend = 1.0;
      this.actionBlendSpeed = 3.8;
      this.actionProgress = options.actionProgress || 0;
      this.autoCycleAction = options.autoCycleAction !== undefined ? options.autoCycleAction : true;

      this.expression = options.expression || 'paternal_grace';
      this.viseme = options.viseme || 'rest';
      this.eyeLookX = options.eyeLookX || 0;
      this.eyeLookY = options.eyeLookY || 0;
      this.blinkOverride = null;

      this.windStrength = options.windStrength !== undefined ? options.windStrength : 0.65;
      this.windDirection = options.windDirection || -1;
      this.auraIntensity = options.auraIntensity || 0.0;
      this.breathRate = options.breathRate || 1.55;

      this.time = 0;
      this._actionStartTime = 0;
      this._curExpr = { ...KUNJAR_EXPRS[this.expression] };
      this._curViseme = { ...VISEMES[this.viseme] };
      this._curPose = this._computePose(this.action, 0, 0);
    }

    static get STUDIO_META() {
      return {
        label: '👑 Vanarraj Kunjar',
        standingHeight: 552,
        faceLocalY: -458,
        seatedFaceLocalY: -458,
        actions: ['patriarch_idle', 'bless_daughter', 'royal_walk', 'speak_wise', 'present_hand', 'serene_pride', 'namaskar'],
        expressions: ['paternal_grace', 'loving_blessing', 'solemn_wisdom', 'reverent_bow'],
        lightings: ['sumeru_gold', 'ocean_sunset', 'golden_glory'],
        visemes: ['rest', 'M', 'A', 'E', 'I', 'O', 'U', 'F'],
        toggles: [
          { key: 'showScepter', label: 'Show Emerald-Lotus Raj-Dand' },
          { key: 'showUttariya', label: 'Show Saffron-Gold Elder Uttariya' },
          { key: 'showPearlMala', label: 'Show Royal Pearl Mala' }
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
    }
    setExpression(name) { if (KUNJAR_EXPRS[name]) this.expression = name; }
    setViseme(name) { if (VISEMES[name]) this.viseme = name; }
    setLighting(name) { if (KUNJAR_LIGHTING[name]) this.lightingMode = name; }

    update(dt = 1 / 60, absoluteTime = null) {
      if (absoluteTime !== null) this.time = absoluteTime; else this.time += dt;
      const sm = MathUtils.clamp(dt * 8.5, 0.01, 1.0);
      if (this.actionBlend < 1.0) this.actionBlend = MathUtils.clamp(this.actionBlend + dt * this.actionBlendSpeed, 0, 1);

      const te = KUNJAR_EXPRS[this.expression] || KUNJAR_EXPRS.paternal_grace;
      for (const k in this._curExpr) this._curExpr[k] = MathUtils.lerp(this._curExpr[k], te[k], sm);

      const tv = VISEMES[this.viseme] || VISEMES.rest;
      const lsm = MathUtils.clamp(dt * 18, 0.05, 1.0);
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

    _basePose() {
      return {
        hipX: 0, hipY: -248, torsoTilt: 0.02, chestLift: 0, headTilt: 0.01, headNodY: 0,
        rUseFK: 0.0, rUpperArm: -0.16, rLowerArm: 0.04, rTargetX: -84, rTargetY: -238, rBendDir: -1, rHandPose: 'grip_scepter',
        lUseFK: 1.0, lUpperArm: 0.14, lLowerArm: 0.28, lTargetX: 154, lTargetY: -352, lBendDir: -1, lHandPose: 'open_gentle', lForearmFront: false,
        rThigh: -0.16, rShin: -0.05, rFoot: 0.03,
        lThigh: 0.18, lShin: 0.08, lFoot: 0.04,
        scepterVisible: true, scepterWorldAng: -0.05,
        blessGlow: 0.0, namaskarFactor: 0.0, devotionalEyes: 0.0,
        tailBaseAngle: -1.02, tailCurl: 0.56, tailEnergy: 0.25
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
      const sway = Math.sin(t * 0.78);

      switch (actionName) {
        case 'patriarch_idle': {
          p.hipY = -248 + breath * 1.6; p.torsoTilt = 0.02 + sway * 0.01; p.chestLift = 2 + breath * 1.8;
          if (this.showScepter) {
            p.rUseFK = 0.0; p.rTargetX = -84 + sway * 1.2; p.rTargetY = -238 - breath * 1.2; p.rBendDir = -1;
            p.rHandPose = 'grip_scepter'; p.scepterWorldAng = -0.05;
          } else {
            p.rUseFK = 1.0; p.rUpperArm = -0.16; p.rLowerArm = 0.06; p.rHandPose = 'open_gentle';
          }
          p.lUseFK = 1.0; p.lUpperArm = 0.14 + breath * 0.014; p.lLowerArm = p.lUpperArm + 0.22; p.lHandPose = 'open_gentle';
          break;
        }
        case 'bless_daughter': {
          // Part 4 Kanyadaan / Loving Paternal Abhaya Blessing toward Vanari Anjana!
          p.hipY = -248 + breath * 1.6; p.torsoTilt = 0.05; p.headTilt = 0.05; p.blessGlow = 0.75;
          if (this.showScepter) {
            p.rUseFK = 0.0; p.rTargetX = -84; p.rTargetY = -238; p.rBendDir = -1; p.rHandPose = 'grip_scepter';
          }
          p.lUseFK = 0.0; p.lTargetX = 156; p.lTargetY = -356 + breath * 4; p.lBendDir = -1; p.lHandPose = 'bless_palm';
          break;
        }
        case 'royal_walk': {
          const cyc = t * 3.6, s = Math.sin(cyc), c = Math.cos(cyc), bob = Math.abs(c) * 6;
          p.hipY = -244 - bob; p.torsoTilt = 0.05 + s * 0.016;
          p.rThigh = s * 0.34 - 0.03; p.rShin = p.rThigh - Math.max(0.05, -c * 0.42 + 0.08); p.rFoot = p.rShin * 0.45;
          p.lThigh = -s * 0.34 + 0.03; p.lShin = p.lThigh - Math.max(0.05, c * 0.42 + 0.08); p.lFoot = p.lShin * 0.45;
          p.lUseFK = 1.0; p.lUpperArm = s * 0.30 + 0.04; p.lLowerArm = p.lUpperArm + 0.22 + Math.max(0, s) * 0.16; p.lHandPose = 'open_gentle';
          if (this.showScepter) {
            p.rUseFK = 0.0; p.rTargetX = -82 - s * 20; p.rTargetY = -238 - Math.max(0, -s) * 18; p.rBendDir = -1;
            p.rHandPose = 'grip_scepter'; p.scepterWorldAng = -0.04 - s * 0.08;
          } else {
            p.rUseFK = 1.0; p.rUpperArm = -s * 0.30 - 0.04; p.rLowerArm = p.rUpperArm + 0.22; p.rHandPose = 'open_gentle';
          }
          break;
        }
        case 'speak_wise': {
          const g = Math.sin(t * 2.2);
          p.hipY = -248 + breath * 1.5; p.torsoTilt = 0.04 + g * 0.012;
          if (this.showScepter) { p.rUseFK = 0.0; p.rTargetX = -84; p.rTargetY = -238; p.rBendDir = -1; p.rHandPose = 'grip_scepter'; }
          p.lUseFK = 0.0; p.lTargetX = 152 + g * 12; p.lTargetY = -304 + Math.cos(t * 1.8) * 10; p.lBendDir = -1; p.lHandPose = 'open_gentle';
          break;
        }
        case 'present_hand': {
          p.hipY = -248 + breath * 1.5; p.torsoTilt = 0.06; p.headTilt = 0.04;
          if (this.showScepter) { p.rUseFK = 0.0; p.rTargetX = -84; p.rTargetY = -238; p.rBendDir = -1; p.rHandPose = 'grip_scepter'; }
          p.lUseFK = 0.0; p.lTargetX = 166; p.lTargetY = -298 + Math.sin(t * 1.8) * 5; p.lBendDir = -1; p.lHandPose = 'open_gentle';
          break;
        }
        case 'serene_pride': {
          p.hipY = -248 + breath * 1.5; p.torsoTilt = 0.0; p.headTilt = -0.03;
          if (this.showScepter) { p.rUseFK = 0.0; p.rTargetX = -84; p.rTargetY = -238; p.rBendDir = -1; p.rHandPose = 'grip_scepter'; }
          p.lUseFK = 1.0; p.lUpperArm = 0.14; p.lLowerArm = 0.34; p.lHandPose = 'open_gentle';
          break;
        }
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
          p.scepterVisible = false; p.namaskarFactor = f; p.devotionalEyes = bow * 0.6; p.lForearmFront = f > 0.08;
          p.torsoTilt = MathUtils.lerp(0.02, 0.10, bow); p.headTilt = MathUtils.lerp(0.0, 0.15, bow); p.headNodY = bow * 3;
          p.rUseFK = 1.0 - MathUtils.smoothstep(0.0, 0.25, f); p.lUseFK = p.rUseFK;
          p.rUpperArm = -0.16; p.rLowerArm = 0.04; p.lUpperArm = 0.14; p.lLowerArm = 0.30;
          const arcOut = Math.sin(f * Math.PI) * 20;
          const hx = 8 + bow * 3, hy = -322 + bow * 5;
          p.rTargetX = MathUtils.lerp(-78, hx - 3, f) - arcOut * 0.55; p.rTargetY = MathUtils.lerp(-232, hy, f) + arcOut * 0.2;
          p.rBendDir = -1; p.rHandPose = f > 0.78 ? 'namaskar_joined' : 'open_gentle';
          p.lTargetX = MathUtils.lerp(78, hx + 3, f) + arcOut * 0.55; p.lTargetY = MathUtils.lerp(-232, hy, f) + arcOut * 0.2;
          p.lBendDir = 1; p.lHandPose = f > 0.78 ? 'namaskar_hidden' : 'open_gentle';
          break;
        }
      }
      return p;
    }

    draw(ctx) {
      const pal = KUNJAR_LIGHTING[this.lightingMode] || KUNJAR_LIGHTING.sumeru_gold;
      const p = this._curPose;
      const t = this.time;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.scale(this.scale * this.facing, this.scale);

      const torsoLen = 152;
      const hip = { x: p.hipX, y: p.hipY };
      const sinT = Math.sin(p.torsoTilt), cosT = Math.cos(p.torsoTilt);
      const neckBase = { x: hip.x + sinT * (torsoLen + 2), y: hip.y - cosT * (torsoLen + 2) - p.chestLift };
      const headPivot = { x: neckBase.x + sinT * 24, y: neckBase.y - cosT * 24 + p.headNodY };
      const lShoulder = { x: neckBase.x + cosT * 52 - sinT * 16, y: neckBase.y + sinT * 52 + cosT * 16 };
      const rShoulder = { x: neckBase.x - cosT * 54 - sinT * 14, y: neckBase.y - sinT * 54 + cosT * 14 };

      const L1 = 88, L2 = 80;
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
      const scepterActive = this.showScepter && p.scepterVisible;

      // 1. Ground Shadow & Billowing Elder Saffron-Gold Uttariya Back
      RoyalDraw.drawGroundShadow(ctx, hip.x, 1.0, 0.38);
      if (this.showUttariya) {
        RoyalDraw.drawBillowingRoyalCape(ctx, rShoulder.x - 4, rShoulder.y - 2, pal, this.windStrength, this.windDirection, t, 0.95);
      }

      // 2. Graceful Silver-Tufted Elder Vanar Tail
      RoyalDraw.drawRoyalTail(ctx, hip, p.tailBaseAngle, p.tailCurl, p.tailEnergy, pal, t, true, false);

      // 3. Far/Left Arm
      if (p.lForearmFront) this._drawArmUpper(ctx, lShoulder, armL.mid, armL.upperAng, hip.x, pal, true);
      else this._drawSeamlessArm(ctx, lShoulder, armL.mid, armL.end, armL.upperAng, armL.lowerAng, p.lHandPose, hip.x, pal, true, p.blessGlow);

      // 4. Seamless Elder Standing Legs
      const rHip = { x: hip.x - 26, y: hip.y + 8 }, lHip = { x: hip.x + 26, y: hip.y + 8 };
      const rK = { x: rHip.x + Math.sin(p.rThigh) * 114, y: rHip.y + Math.cos(p.rThigh) * 114 };
      const rA = { x: rK.x + Math.sin(p.rShin) * 112, y: rK.y + Math.cos(p.rShin) * 112 };
      const lK = { x: lHip.x + Math.sin(p.lThigh) * 114, y: lHip.y + Math.cos(p.lThigh) * 114 };
      const lA = { x: lK.x + Math.sin(p.lShin) * 112, y: lK.y + Math.cos(p.lShin) * 112 };
      const legDims = { thighW: 27, kneeR: 16.5, calfW: 21, ankleR: 10.5 };
      RoyalDraw.drawSeamlessLeg(ctx, lHip, lK, lA, p.lThigh, p.lShin, p.lFoot, hip.x, pal, legDims, true);
      RoyalDraw.drawSeamlessLeg(ctx, rHip, rK, rA, p.rThigh, p.rShin, p.rFoot, hip.x, pal, legDims, false);

      // 5. Dignified Lean-Mature Elder Torso Draped in Royal Silk Robe/Uttariya!
      this._drawKunjarTorsoAndRobe(ctx, hip, torsoLen, p.torsoTilt, p.chestLift, pal, t);

      // 6. Royal Ivory-White & Emerald-Gold Elder Dhoti + Emerald Mekhala ON TOP!
      this._drawKunjarDhoti(ctx, hip, rK, lK, pal, t);

      // 7. Vanarraj Kunjar Head (Trimmed Silver-Streaked Royal Beard, Wisdom Lines & Pearl-Emerald Dome Crown!)
      this._drawKunjarHead(ctx, headPivot, p.torsoTilt + p.headTilt, pal, t, p.devotionalEyes);

      // 8. Left Forearm Front (Namaskar ONLY!)
      if (p.lForearmFront) {
        this._drawArmForearm(ctx, lShoulder, armL.mid, armL.end, armL.lowerAng, p.namaskarFactor > 0.78 ? 'none' : p.lHandPose, hip.x, pal, true);
      }

      // 9. Near/Right Arm
      const rHand = p.namaskarFactor > 0.78 ? 'none' : (scepterActive ? 'grip_back' : p.rHandPose);
      this._drawSeamlessArm(ctx, rShoulder, armR.mid, armR.end, armR.upperAng, armR.lowerAng, rHand, hip.x, pal, false, 0);

      // 10. 3-Layer Physically Gripped Emerald-Lotus Ceremonial Raj-Dand Scepter!
      if (scepterActive) {
        this._drawEmeraldRajDand(ctx, armR.end, p.scepterWorldAng, pal);
        this._drawScepterFingersOverlay(ctx, armR.end, p.scepterWorldAng, pal);
      }

      // 11. Unified Namaskar Palms
      if (p.namaskarFactor > 0.78) {
        RoyalDraw.drawUnifiedNamaskarPalms(ctx, (armR.end.x + armL.end.x) * 0.5, (armR.end.y + armL.end.y) * 0.5, p.torsoTilt, pal);
      }

      ctx.restore();
    }

    _drawArmUpper(ctx, sh, el, ua, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, sh, el, 19, 20.5, 17, 14, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(el.x, el.y, 14, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      RoyalDraw.buildSegmentPath(ctx, sh, el, 19.2, 20.7, 17.2, 14.3, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 14.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    _drawArmForearm(ctx, sh, el, wr, la, pose, bodyX, pal, isBack) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, el, wr, 14, 16.5, 13, 9.8, 1); ctx.stroke(); ctx.restore();
      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(el.x, el.y, 14.2, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 14.2, 16.7, 13.2, 10.0, 1); ctx.fill(); ctx.restore();
      const cx = MathUtils.lerp(el.x, wr.x, 0.86), cy = MathUtils.lerp(el.y, wr.y, 0.86);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 23, 10, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();
      if (pose && pose !== 'none') this._drawHand(ctx, wr, la, pose, pal, isBack, 0);
    }

    _drawSeamlessArm(ctx, sh, el, wr, ua, la, pose, bodyX, pal, isBack, blessGlow) {
      ctx.save(); ctx.strokeStyle = pal.outline; ctx.lineWidth = 3.8; ctx.lineJoin = 'round';
      RoyalDraw.buildSegmentPath(ctx, sh, el, 19.5, 21, 17, 14, 1); ctx.stroke();
      ctx.beginPath(); ctx.arc(el.x, el.y, 14, 0, Math.PI * 2); ctx.stroke();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 14, 16.5, 13, 9.8, 1); ctx.stroke(); ctx.restore();

      const fill = RoyalDraw.makeSkinGrad(ctx, bodyX, sh.y, 95, pal, isBack);
      ctx.save(); ctx.fillStyle = fill;
      ctx.beginPath(); ctx.arc(sh.x, sh.y, 19.5, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, sh, el, 19.7, 21.2, 17.2, 14.3, 1); ctx.fill();
      ctx.beginPath(); ctx.arc(el.x, el.y, 14.4, 0, Math.PI * 2); ctx.fill();
      RoyalDraw.buildSegmentPath(ctx, el, wr, 14.2, 16.7, 13.2, 10.0, 1); ctx.fill(); ctx.restore();

      const kx = MathUtils.lerp(sh.x, el.x, 0.44), ky = MathUtils.lerp(sh.y, el.y, 0.44);
      ctx.save(); ctx.translate(kx, ky); ctx.rotate(-ua);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 39, 9.5, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();

      const cx = MathUtils.lerp(el.x, wr.x, 0.86), cy = MathUtils.lerp(el.y, wr.y, 0.86);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-la);
      RoyalDraw.drawGoldBand(ctx, 0, 0, 23, 10, pal.gemColor, pal.gemLight, pal.gemDark); ctx.restore();

      if (pose && pose !== 'none') this._drawHand(ctx, wr, la, pose, pal, isBack, blessGlow);
    }

    _drawHand(ctx, wrist, ang, pose, pal, isBack, blessGlow) {
      ctx.save(); ctx.translate(wrist.x, wrist.y);
      if (pose === 'bless_palm') {
        if (blessGlow > 0.05) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          const bg = ctx.createRadialGradient(2, -16, 4, 2, -16, 56 * blessGlow);
          bg.addColorStop(0, `rgba(255, 245, 185, ${0.75 * blessGlow})`); bg.addColorStop(1, 'rgba(255, 200, 75, 0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(2, -16, 56 * blessGlow, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
        ctx.rotate(0.14);
        ctx.fillStyle = RoyalDraw.makeSkinGrad(ctx, 0, -16, 32, pal, false);
        ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(-8.5, 2); ctx.quadraticCurveTo(-13, -9, -11, -20); ctx.lineTo(-10, -37);
        ctx.quadraticCurveTo(-7, -41, -4, -36); ctx.lineTo(-2.5, -40); ctx.quadraticCurveTo(0.5, -43, 3, -36);
        ctx.lineTo(5.5, -38); ctx.quadraticCurveTo(8.5, -39, 9, -31); ctx.lineTo(11, -30);
        ctx.quadraticCurveTo(14, -26, 11, -10); ctx.quadraticCurveTo(17, -14, 16, -20);
        ctx.quadraticCurveTo(12, -22, 9, -12); ctx.lineTo(8, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        return;
      }

      ctx.rotate(-ang);
      ctx.fillStyle = RoyalDraw.makeSkinGrad(ctx, 0, 10, 30, pal, isBack);
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
      if (pose === 'grip_back') {
        ctx.beginPath(); ctx.roundRect(-11, -11, 22, 22, 7); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(-8, -2); ctx.lineTo(-11, 10); ctx.quadraticCurveTo(-18, 14, -15, 20);
        ctx.quadraticCurveTo(-10, 22, -6, 15); ctx.lineTo(-6, 31); ctx.quadraticCurveTo(-1.5, 34, 0.5, 27);
        ctx.lineTo(3, 33); ctx.quadraticCurveTo(7.5, 34, 8, 25); ctx.lineTo(11, 26);
        ctx.quadraticCurveTo(14, 22, 10, 9); ctx.lineTo(8, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawKunjarTorsoAndRobe(ctx, hip, torsoLen, tilt, chestLift, pal, t) {
      ctx.save(); ctx.translate(hip.x, hip.y); ctx.rotate(tilt);
      const topY = -(torsoLen + chestLift), headY = topY - 24, waistW = 45, chestW = 60, neckW = 19;

      // Lean-Mature Upright Patriarch Torso
      const g = ctx.createLinearGradient(-chestW, topY, chestW, 18);
      g.addColorStop(0, pal.skinCelShadow); g.addColorStop(0.32, pal.skinBase); g.addColorStop(0.84, pal.skinWarm); g.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = g; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-waistW + 2, 14);
      ctx.bezierCurveTo(-waistW - 5, -40, -chestW - 4, -92, -chestW, topY + 18);
      ctx.bezierCurveTo(-44, topY - 2, -26, topY - 6, -neckW, headY);
      ctx.lineTo(neckW, headY);
      ctx.bezierCurveTo(26, topY - 6, 44, topY - 2, chestW - 2, topY + 18);
      ctx.bezierCurveTo(chestW + 4, -92, waistW + 5, -40, waistW - 2, 14);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Draped Saffron-Gold Sovereign Elder Uttariya Sash Across Chest (Distinct Patriarch Look!)
      if (this.showUttariya) {
        const ug = ctx.createLinearGradient(-chestW, topY + 12, waistW, 8);
        ug.addColorStop(0, pal.capeLight); ug.addColorStop(0.5, pal.capeBase); ug.addColorStop(1, pal.capeDark);
        ctx.fillStyle = ug;
        ctx.beginPath();
        ctx.moveTo(-chestW + 2, topY + 14); ctx.quadraticCurveTo(-26, topY + 4, -14, topY + 14);
        ctx.bezierCurveTo(6, -90, 32, -52, waistW + 2, 6);
        ctx.lineTo(waistW - 26, 8);
        ctx.bezierCurveTo(-6, -42, -34, -74, -chestW + 2, topY + 48);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
        ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();
      }

      // Multi-Strand Royal Pearl & Emerald Mala (Signature Patriarch Ornament!)
      if (this.showPearlMala) {
        for (const radius of [34, 48]) {
          const count = radius === 34 ? 13 : 17;
          for (let i = 0; i < count; i++) {
            const a = MathUtils.lerp(Math.PI * 0.14, Math.PI * 0.86, i / (count - 1));
            const px = 1 + Math.cos(a) * radius, py = topY + 12 + Math.sin(a) * (radius + 8);
            ctx.fillStyle = (radius === 48 && i === 8) ? pal.gemColor : '#FFFDF8';
            ctx.strokeStyle = '#997A42'; ctx.lineWidth = 0.85;
            ctx.beginPath(); ctx.arc(px, py, (radius === 48 && i === 8) ? 5.2 : 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    _drawKunjarDhoti(ctx, hip, rK, lK, pal, t) {
      ctx.save();
      const wave = Math.sin(t * 2.8) * 7 * this.windStrength * this.windDirection;
      const dg = ctx.createLinearGradient(hip.x - 66, hip.y, hip.x + 66, hip.y + 125);
      dg.addColorStop(0, pal.dhotiDeep); dg.addColorStop(0.32, pal.dhotiShadow); dg.addColorStop(0.70, pal.dhotiBase); dg.addColorStop(1, pal.dhotiLight);

      // Longer Dignified Ivory-White Brocade Elder Dhoti with Emerald-Gold Zari Borders!
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 4, hip.y - 5); ctx.lineTo(hip.x + 52, hip.y - 5);
      ctx.bezierCurveTo(hip.x + 68, hip.y + 38, lK.x + 30, lK.y - 6, lK.x + 22, lK.y + 32);
      ctx.quadraticCurveTo(lK.x - 4, lK.y + 36, hip.x + 2, hip.y + 74); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.moveTo(hip.x - 54, hip.y - 5); ctx.lineTo(hip.x + 12, hip.y - 5);
      ctx.quadraticCurveTo(hip.x + 12, hip.y + 62, rK.x + 18, rK.y + 30);
      ctx.quadraticCurveTo(rK.x - 10, rK.y + 38, rK.x - 26, rK.y + 22);
      ctx.bezierCurveTo(hip.x - 70, hip.y + 42, hip.x - 62, hip.y + 14, hip.x - 54, hip.y - 5); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.8; ctx.stroke();

      // Central Flowing Ivory-Gold Kachha Pleat
      ctx.fillStyle = pal.dhotiLight;
      ctx.beginPath();
      ctx.moveTo(hip.x - 16, hip.y + 2); ctx.lineTo(hip.x + 17, hip.y + 2);
      ctx.quadraticCurveTo(hip.x + 22 + wave * 0.45, hip.y + 82, hip.x + 16 + wave, hip.y + 166);
      ctx.quadraticCurveTo(hip.x + wave, hip.y + 178, hip.x - 15 + wave * 0.9, hip.y + 162);
      ctx.quadraticCurveTo(hip.x - 20 + wave * 0.4, hip.y + 80, hip.x - 16, hip.y + 2); ctx.closePath();
      ctx.fill(); ctx.strokeStyle = pal.borderDeep; ctx.lineWidth = 3.8; ctx.stroke();
      ctx.strokeStyle = pal.zariGold; ctx.lineWidth = 1.7; ctx.stroke();

      RoyalDraw.drawRoyalMekhala(ctx, hip.x, hip.y - 4, 104, pal.gemColor, pal.gemLight, pal.gemDark, t);
      ctx.restore();
    }

    _drawKunjarHead(ctx, headPivot, headAng, pal, t, devotionalEyes = 0) {
      ctx.save(); ctx.translate(headPivot.x, headPivot.y); ctx.rotate(headAng);
      const vis = this._curViseme, jawDrop = vis.open * 7.5;

      // Elder Ears & Pearl-Gold Royal Kundals
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(side * 30, -32);
        ctx.fillStyle = side < 0 ? pal.skinCelShadow : pal.skinBase; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.7;
        ctx.beginPath(); ctx.moveTo(0, -10); ctx.bezierCurveTo(side * 10, -14, side * 12, -3, side * 8, 8);
        ctx.quadraticCurveTo(side * 3, 14, -side * 1, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#F5C445'; ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.arc(side * 3.5, 18, 6.8, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#FFFDF5'; ctx.beginPath(); ctx.arc(side * 3.5, 25.5, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // Slightly Narrower Elongated Wise Elder Vanar Patriarch Face
      const fg = ctx.createLinearGradient(-30, -58, 32, -8);
      fg.addColorStop(0, pal.skinCelShadow); fg.addColorStop(0.30, pal.skinBase); fg.addColorStop(0.84, pal.skinWarm); fg.addColorStop(1, pal.skinWarm);
      ctx.fillStyle = fg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, -74); ctx.bezierCurveTo(25, -74, 31, -54, 30, -34);
      ctx.bezierCurveTo(30, -18, 24, -2, 14, 7); ctx.quadraticCurveTo(1, 12, -12, 7);
      ctx.bezierCurveTo(-23, -2, -30, -18, -29, -34); ctx.bezierCurveTo(-30, -54, -24, -74, 0, -74);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.clip();
      const mz = ctx.createRadialGradient(3, -15, 4, 1, -13, 28);
      mz.addColorStop(0, pal.muzzleBase); mz.addColorStop(0.65, 'rgba(235, 194, 157, 0.55)'); mz.addColorStop(1, 'rgba(201, 138, 91, 0)');
      ctx.fillStyle = mz; ctx.beginPath(); ctx.ellipse(1, -13, 24, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // NEATLY SCULPTED SALT-AND-PEPPER ROYAL ELDER BEARD (Jaw-Synced to Lip-Sync!)
      const mx = 1.5, my = -9.5;
      const bg = ctx.createLinearGradient(mx - 28, my - 10, mx + 28, my + 42 + jawDrop);
      bg.addColorStop(0, pal.silverHair); bg.addColorStop(0.65, pal.silverShadow); bg.addColorStop(1, pal.hairDark);
      ctx.fillStyle = bg; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-30, -34); ctx.lineTo(-31, -12);
      ctx.bezierCurveTo(-28, 12 + jawDrop * 0.6, -16, 26 + jawDrop, 1.5, 32 + jawDrop); // Neat pointed aristocratic royal beard!
      ctx.bezierCurveTo(18, 26 + jawDrop, 29, 12 + jawDrop * 0.6, 31, -12);
      ctx.lineTo(30, -34); ctx.lineTo(25, -32);
      ctx.bezierCurveTo(25, -8, 17, 10 + jawDrop * 0.5, 1.5, 12 + jawDrop * 0.6);
      ctx.bezierCurveTo(-15, 10 + jawDrop * 0.5, -24, -8, -24, -32);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Lip-Sync Mouth Cavity + Lower Lip + Distinguished Silver-Streaked Mustache
      const halfW = 12.5 * vis.width, openH = 8.8 * vis.open;
      const cy = my - this._curExpr.smile * 2.8;
      if (openH > 0.7) {
        ctx.fillStyle = '#360D0C';
        ctx.beginPath(); ctx.moveTo(mx - halfW * 0.85, cy); ctx.quadraticCurveTo(mx, my, mx + halfW * 0.85, cy);
        ctx.quadraticCurveTo(mx, my + 2.8 + openH, mx - halfW * 0.85, cy); ctx.closePath(); ctx.fill();
        if (vis.teeth > 0.15) { ctx.fillStyle = '#FFF9EC'; ctx.fillRect(mx - halfW * 0.55, my - 0.5, halfW * 1.1, 3.6); }
      }
      ctx.fillStyle = pal.lipLower;
      ctx.beginPath(); ctx.ellipse(mx, my + 3.8 + openH, halfW * 0.48, 2.1, 0, 0, Math.PI * 2); ctx.fill();

      // Neatly Trimmed Silver-White Elder Mustache
      ctx.fillStyle = pal.silverHair; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(mx, my - 4.8);
      ctx.bezierCurveTo(mx - 10, my - 6.5, mx - 20, my - 1, mx - 24, my + 6);
      ctx.quadraticCurveTo(mx - 14, my + 4, mx, my - 0.8);
      ctx.quadraticCurveTo(mx + 14, my + 4, mx + 24, my + 6);
      ctx.bezierCurveTo(mx + 20, my - 1, mx + 10, my - 6.5, mx, my - 4.8);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Refined Noble Nose
      const nx = 1.5, ny = -24;
      ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.65;
      ctx.beginPath(); ctx.moveTo(nx - 6.5, ny + 0.4); ctx.quadraticCurveTo(nx - 3, ny + 4.4, nx + 1, ny + 3.0);
      ctx.quadraticCurveTo(nx + 5, ny + 4.2, nx + 7.2, ny + 0.2); ctx.stroke();

      // 100% Mirrored Kind Paternal Elder Eyes + Silver-Streaked Brows + Gentle Wisdom Lines!
      let blink = 0;
      const cyc = t % 4.8;
      if (this.blinkOverride !== null) blink = this.blinkOverride;
      else if (cyc > 4.62) blink = Math.sin(((cyc - 4.62) / 0.18) * Math.PI);
      const openFinal = MathUtils.clamp(this._curExpr.eyeOpen * (1 - Math.max(blink, devotionalEyes * 0.6)), 0, 0.94);

      for (const E of [{ cx: -11.5, cy: -40.5, side: -1, b: this._curExpr.browL }, { cx: 14.5, cy: -40.5, side: 1, b: this._curExpr.browR }]) {
        ctx.save(); ctx.translate(E.cx, E.cy); ctx.scale(E.side, 1);
        const ew = 9.0, eh = 4.4 * openFinal;
        if (openFinal > 0.08) {
          ctx.save();
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.25, ew * 0.5, -eh * 1.25, ew, -0.4);
          ctx.bezierCurveTo(ew * 0.45, eh * 1.08, -ew * 0.4, eh * 1.08, -ew, 0.5); ctx.closePath();
          ctx.fillStyle = '#FCF7F0'; ctx.fill(); ctx.clip();
          const px = MathUtils.clamp(this.eyeLookX, -1, 1) * E.side * 2.5, py = MathUtils.clamp(this.eyeLookY, -1, 1) * 1.3 - 0.35;
          ctx.fillStyle = '#73411C'; ctx.beginPath(); ctx.arc(px, py, 4.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#140803'; ctx.beginPath(); ctx.arc(px, py, 2.0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px + 1.3 * E.side, py - 1.2, 1.2, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          ctx.strokeStyle = '#1E0D08'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.bezierCurveTo(-ew * 0.4, -eh * 1.28, ew * 0.5, -eh * 1.26, ew + 0.4, -0.4); ctx.stroke();

          // Gentle Paternal Wisdom Lines at Outer Eye Corner (+ew)
          ctx.strokeStyle = pal.skinDeepShadow; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.0;
          ctx.beginPath(); ctx.moveTo(ew + 1.5, -0.8); ctx.lineTo(ew + 4.8, -2.4); ctx.moveTo(ew + 1.6, 1.2); ctx.lineTo(ew + 4.8, 1.8); ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = '#1E0D08'; ctx.lineWidth = 2.1;
          ctx.beginPath(); ctx.moveTo(-ew, 0.5); ctx.quadraticCurveTo(0, 3.2, ew, 0); ctx.stroke();
        }
        const r = -this._curExpr.browRaise * 2.8, dip = E.b * 3.8;
        ctx.fillStyle = pal.silverHair; ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(-8.2, -8.4 + r + dip); ctx.quadraticCurveTo(1.5, -12.2 + r, 11.2, -7.8 + r - dip * 0.35);
        ctx.quadraticCurveTo(1.5, -8.2 + r, -8.2, -4.8 + r + dip); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // Golden-Chandan Forehead Tilak
      ctx.strokeStyle = '#FFF5D6'; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.moveTo(-2, -58); ctx.quadraticCurveTo(-1.8, -48, 1.5, -46); ctx.quadraticCurveTo(4.8, -48, 5, -58); ctx.stroke();
      ctx.fillStyle = '#F5B82E'; ctx.beginPath(); ctx.arc(1.5, -51, 2.2, 0, Math.PI * 2); ctx.fill();

      // CLASSICAL PEARL-AND-EMERALD ROUNDED DOME ELDER CROWN (Distinct from Kesari's Spired Sun-Mukut!)
      const cg = ctx.createLinearGradient(-32, -130, 32, -54);
      cg.addColorStop(0, '#784406'); cg.addColorStop(0.30, '#F5C445'); cg.addColorStop(0.55, '#FFF9D8'); cg.addColorStop(1, '#633604');
      ctx.fillStyle = cg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.5;

      // Base Pearl-Studded Diadem
      ctx.beginPath(); ctx.moveTo(-33, -55); ctx.quadraticCurveTo(0, -64, 33, -55); ctx.lineTo(31, -74); ctx.quadraticCurveTo(0, -83, -31, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Rounded Graceful Lotus Dome (Distinct Elder Patriarch Silhouette!)
      ctx.beginPath(); ctx.moveTo(-27, -74); ctx.bezierCurveTo(-31, -108, -14, -124, 0.5, -126); ctx.bezierCurveTo(15, -124, 31, -108, 27, -74); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Small Kalash Pearl Finial on Dome Top
      ctx.beginPath(); ctx.arc(0.5, -130, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Individual Faceted Emeralds & Pearl Row (Separate beginPath each!)
      RoyalDraw.drawFacetedJewel(ctx, 0.5, -67, 5.2, 6.4, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, 0.5, -98, 4.2, 4.8, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, -16, -66, 2.8, 3.2, pal.gemColor, pal.gemLight, pal.gemDark);
      RoyalDraw.drawFacetedJewel(ctx, 17,  -66, 2.8, 3.2, pal.gemColor, pal.gemLight, pal.gemDark);

      ctx.fillStyle = '#FFFDF5';
      for (const px of [-24, -10, 11, 25]) {
        ctx.beginPath(); ctx.arc(px, -74, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    _drawEmeraldRajDand(ctx, wrist, worldAng, pal) {
      // Ceremonial Golden-Ivory Raj-Dand Scepter Grounded at +238, Emerald-Lotus Finial at -228!
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-worldAng);
      const sg = ctx.createLinearGradient(-5, 0, 5, 0);
      sg.addColorStop(0, '#8F7A59'); sg.addColorStop(0.45, '#FFFDF5'); sg.addColorStop(1, '#756242');
      ctx.fillStyle = sg; ctx.strokeStyle = '#4A3618'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-4.5, -200, 9, 438, 3); ctx.fill(); ctx.stroke();

      RoyalDraw.drawGoldBand(ctx, 0, 232, 13, 14, null);
      RoyalDraw.drawGoldBand(ctx, 0, -24, 14, 8, null);
      RoyalDraw.drawGoldBand(ctx, 0, 24, 14, 8, null);
      RoyalDraw.drawGoldBand(ctx, 0, -195, 16, 10, null);

      // Ornate Golden Lotus & Faceted Emerald Crown Finial (-200 to -240)
      const fg = ctx.createRadialGradient(3, -218, 2, 0, -218, 20);
      fg.addColorStop(0, '#FFF8D4'); fg.addColorStop(0.5, '#F5C445'); fg.addColorStop(1, '#784406');
      ctx.fillStyle = fg; ctx.strokeStyle = '#4A2603'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -200); ctx.bezierCurveTo(-22, -210, -16, -234, 0, -242);
      ctx.bezierCurveTo(16, -234, 22, -210, 0, -200); ctx.closePath(); ctx.fill(); ctx.stroke();
      RoyalDraw.drawFacetedJewel(ctx, 0, -220, 6.2, 8.2, pal.gemColor, pal.gemLight, pal.gemDark);
      ctx.restore();
    }

    _drawScepterFingersOverlay(ctx, wrist, ang, pal) {
      ctx.save(); ctx.translate(wrist.x, wrist.y); ctx.rotate(-ang);
      ctx.fillStyle = RoyalDraw.makeSkinGrad(ctx, 0, 0, 26, pal, false); ctx.strokeStyle = pal.outline; ctx.lineWidth = 1.8;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.roundRect(-10, -9.5 + i * 5.2, 20, 5.2, 2.5); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = pal.skinWarm;
      ctx.beginPath(); ctx.roundRect(-7, -14, 17, 7.5, 3.6); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // 5. GLOBAL STUDIO REGISTRATION & MODULE EXPORT (BOTH KINGS REGISTERED!)
  // --------------------------------------------------------------------------
  global.CharKesari = CharKesari;
  global.CharKunjar = CharKunjar;
  global.MythicStudio = global.MythicStudio || {};
  global.MythicStudio.Characters = global.MythicStudio.Characters || {};
  global.MythicStudio.Characters.Kesari = CharKesari;
  global.MythicStudio.Characters.Kunjar = CharKunjar;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CharKesari, CharKunjar };
  }
})(typeof window !== 'undefined' ? window : globalThis);