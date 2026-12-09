/**
 * ============================================================================
 * THE UNTOLD VERSE — PART 01 TIMELINE: रहस्य की शुरुआत (THE MYSTERY BEGINS)
 * File: part1_timeline.js
 * ============================================================================
 * Episode: Shrimad Valmiki Ramayana — Mata Anjana & Divya Janm of Mahabali Hanuman
 * Synced to: part1_vo (Exact 78.75s VO + 0.85s Resonant Tail = 79.60s)
 * Engine Contract: Universal Divya Cinema Engine v4.0 (window.MythicStudio.registerPart)
 * Visual Discipline:
 *   - 19 Densely Choreographed Shots (2.15s – 5.75s dynamic cuts, ZERO static frames!)
 *   - 100% Deterministic VFX Math (ZERO Math.random -> Jitter-Free 4K 60fps MP4!)
 *   - Overscan-Safe 8-Layer Parallax Camera (zoom >= 1.00, |panX| <= 160, |panY| <= 75)
 *   - Exact Verified Set Modes, Character Forms/Actions/Lightings & Action-Snap Props
 *   - Exact Word-for-Word Hindi Script + Crisp Cinematic English Translation (.SRT Ready)
 *   - Zero-Overlap Non-Intrusive "👍 Like" Pill (Auto-Dodges Watermark, Tiles & Bars)
 * ============================================================================
 */

(function (global) {
  'use strict';

  const W = 1920;
  const H = 1080;

  // --------------------------------------------------------------------------
  // 1. DETERMINISTIC VFX & CINEMA OVERLAY HELPERS (ZERO Math.random!)
  // --------------------------------------------------------------------------
  const clamp = (v, mn, mx) => (v < mn ? mn : v > mx ? mx : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const hash = (n) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };

  function drawGlow(ctx, cx, cy, r, stops) {
    if (r <= 1) return;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    for (const [off, col] of stops) g.addColorStop(off, col);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Smooth non-intrusive luxury "👍 Like" Pill — 100% Zero-Overlap Guaranteed!
  function drawLikePromptBadge(ctx, localT, startAt, holdDur, engine, occupiedCorners = []) {
    if (engine && engine._cleanThumbnailMode) return;
    const fadeInDur = 0.45;
    const fadeOutDur = 0.45;
    const totalDur = fadeInDur + holdDur + fadeOutDur;
    const rel = localT - startAt;
    if (rel < 0 || rel > totalDur) return;

    const inP = smoothstep(0, fadeInDur, rel);
    const outP = 1 - smoothstep(fadeInDur + holdDur, totalDur, rel);
    const alpha = Math.min(inP, outP);
    if (alpha <= 0.01) return;

    const barH = (engine && engine.letterbox239) ? 124 : 0;
    const wmPos = (engine && engine.watermarkEnabled) ? (engine.watermarkPosition || 'top-right') : '';
    const busy = new Set([...occupiedCorners, wmPos]);

    // Prefer bottom-right (100% clear of center subtitles x=550..1370 & top-left tile);
    // auto-dodge to bottom-left or top-right if corner is occupied!
    let corner = 'bottom-right';
    if (busy.has('bottom-right')) {
      if (!busy.has('bottom-left')) corner = 'bottom-left';
      else if (!busy.has('top-right')) corner = 'top-right';
      else corner = 'top-left';
    }

    const pillW = 342;
    const pillH = 58;
    const padX = 48;
    const isRight = corner.includes('right');
    const isBottom = corner.includes('bottom');

    const slideOffset = (1 - inP) * (isRight ? 42 : -42);
    const x = (isRight ? (W - padX - pillW) : padX) + slideOffset;
    // Keep strictly inside cinema safe-area (y in [barH+30, H-barH-pillH-28])
    const y = isBottom ? (H - barH - pillH - 28) : (barH + 34);

    ctx.save();
    ctx.globalAlpha = alpha * 0.94;

    // Sleek frosted obsidian-glass body with metallic gold rim
    const bgG = ctx.createLinearGradient(x, y, x + pillW, y + pillH);
    bgG.addColorStop(0.0, 'rgba(12, 16, 28, 0.88)');
    bgG.addColorStop(1.0, 'rgba(22, 18, 30, 0.88)');
    ctx.fillStyle = bgG;
    ctx.strokeStyle = 'rgba(245, 196, 94, 0.78)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x, y, pillW, pillH, 29);
    ctx.fill();
    ctx.stroke();

    // Subtle inner golden shimmer hairline
    ctx.strokeStyle = 'rgba(255, 240, 190, 0.22)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 4, pillW - 8, pillH - 8, 25);
    ctx.stroke();

    // Animated golden pulsing circular icon well + sculpted 👍 thumbs-up glyph
    const pulse = 1 + Math.sin(rel * 5.2) * 0.09;
    const icX = x + 31;
    const icY = y + pillH * 0.5;

    ctx.save();
    ctx.translate(icX, icY);
    ctx.scale(pulse, pulse);
    drawGlow(ctx, 0, 0, 26, [
      [0.0, 'rgba(255, 214, 92, 0.55)'],
      [1.0, 'rgba(255, 180, 40, 0)']
    ]);
    const wellG = ctx.createLinearGradient(-17, -17, 17, 17);
    wellG.addColorStop(0, '#FFE484');
    wellG.addColorStop(1, '#D98614');
    ctx.fillStyle = wellG;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();

    // Crisp minimalist vector Thumbs-Up silhouette
    ctx.fillStyle = '#181006';
    ctx.beginPath();
    ctx.roundRect(-9.5, -1.5, 4.5, 9.5, 1.5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-3.5, -1.5);
    ctx.lineTo(0.2, -9.2);
    ctx.quadraticCurveTo(3.2, -9.8, 3.0, -5.8);
    ctx.lineTo(2.2, -2.2);
    ctx.lineTo(7.4, -2.2);
    ctx.quadraticCurveTo(9.8, -2.0, 9.2, 0.6);
    ctx.lineTo(7.8, 6.2);
    ctx.quadraticCurveTo(7.1, 8.2, 4.8, 8.2);
    ctx.lineTo(-3.5, 8.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crisp Bilingual / Clean Documentary Copy
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 17px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#FFF3C8';
    ctx.fillText('Enjoying the Katha?', x + 60, y + 21);

    ctx.font = '600 13.5px "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText('Tap LIKE to support THE UNTOLD VERSE', x + 60, y + 40);

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 2. PART 01 MASTER TIMELINE REGISTRATION
  // --------------------------------------------------------------------------
  const Part1Timeline = {
    id: 'part1',
    order: 1,
    title: 'Part 01: रहस्य की शुरुआत (The Mystery Begins)',
    shortLabel: 'Part 01 • Mystery',
    defaultDuration: 79.6,
    audioHints: ['part1', 'part_1', 'p1', '01', 'part01'],

    // Continuous Layered Atmospheric Soundscapes
    ambience: [
      { start: 0.0,  end: 7.2,  sfx: 'synth_tanpura_drone',    gain: 0.16, fadeIn: 0.8, fadeOut: 0.6 },
      { start: 7.0,  end: 13.0, sfx: 'sfx_mountain_wind.mp3',  gain: 0.26, fadeIn: 0.3, fadeOut: 0.6 },
      { start: 12.8, end: 22.5, sfx: 'sfx_mountain_wind.mp3',  gain: 0.22, fadeIn: 0.5, fadeOut: 0.8 },
      { start: 22.4, end: 27.6, sfx: 'synth_birds_dawn',       gain: 0.14, fadeIn: 0.5, fadeOut: 0.5 },
      { start: 27.5, end: 33.4, sfx: 'sfx_ocean_ambience.mp3', gain: 0.24, fadeIn: 0.4, fadeOut: 0.4 },
      { start: 35.4, end: 38.2, sfx: 'sfx_mountain_wind.mp3',  gain: 0.32, fadeIn: 0.2, fadeOut: 0.4 },
      { start: 38.0, end: 47.6, sfx: 'synth_river_brook',      gain: 0.16, fadeIn: 0.6, fadeOut: 0.7 },
      { start: 42.9, end: 47.6, sfx: 'synth_fire_crackle',     gain: 0.16, fadeIn: 0.5, fadeOut: 0.5 },
      { start: 51.2, end: 64.4, sfx: 'sfx_ocean_ambience.mp3', gain: 0.28, fadeIn: 0.7, fadeOut: 0.8 },
      { start: 64.2, end: 69.6, sfx: 'synth_river_brook',      gain: 0.16, fadeIn: 0.5, fadeOut: 0.6 },
      { start: 64.2, end: 69.6, sfx: 'synth_birds_dawn',       gain: 0.14, fadeIn: 0.5, fadeOut: 0.6 },
      { start: 69.3, end: 79.6, sfx: 'sfx_mountain_wind.mp3',  gain: 0.20, fadeIn: 0.6, fadeOut: 1.2 },
      { start: 71.8, end: 79.6, sfx: 'synth_tanpura_drone',    gain: 0.18, fadeIn: 0.8, fadeOut: 1.4 }
    ],

    // Millisecond-Synced One-Shot Cinema SFX Cues
    sfxCues: [
      { time: 0.05,  sfx: 'sfx_temple_bell.mp3',      gain: 0.52 },
      { time: 1.15,  sfx: 'sfx_celestial_chime.mp3',  gain: 0.42 },
      { time: 3.65,  sfx: 'sfx_whoosh_whip.mp3',      gain: 0.44 },
      { time: 4.15,  sfx: 'sfx_celestial_chime.mp3',  gain: 0.48 },
      { time: 7.06,  sfx: 'sfx_sub_boom.mp3',         gain: 0.68 },
      { time: 7.12,  sfx: 'sfx_curse_dark.mp3',       gain: 0.65 },
      { time: 7.45,  sfx: 'sfx_vajra_thunder.mp3',    gain: 0.55 },
      { time: 10.70, sfx: 'sfx_magic_morph.mp3',      gain: 0.62 },
      { time: 11.20, sfx: 'sfx_wind_gust_silk.mp3',   gain: 0.42 },
      { time: 12.82, sfx: 'sfx_whoosh_whip.mp3',      gain: 0.46 },
      { time: 14.35, sfx: 'sfx_wind_gust_silk.mp3',   gain: 0.55 },
      { time: 15.65, sfx: 'sfx_celestial_chime.mp3',  gain: 0.45 },
      { time: 17.35, sfx: 'synth_golden_birth_chime', gain: 0.56, duration: 2.8 },
      { time: 19.80, sfx: 'sfx_sub_boom.mp3',         gain: 0.46 },
      { time: 20.90, sfx: 'sfx_divine_stillness.mp3', gain: 0.40 },
      { time: 22.50, sfx: 'sfx_temple_bell.mp3',      gain: 0.46 },
      { time: 23.80, sfx: 'sfx_celestial_chime.mp3',  gain: 0.28, rate: 1.00 },
      { time: 24.48, sfx: 'sfx_celestial_chime.mp3',  gain: 0.28, rate: 1.12 },
      { time: 25.08, sfx: 'sfx_celestial_chime.mp3',  gain: 0.28, rate: 1.25 },
      { time: 25.75, sfx: 'sfx_celestial_chime.mp3',  gain: 0.32, rate: 1.38 },
      { time: 27.75, sfx: 'synth_shankh_conch',       gain: 0.50, duration: 3.1 },
      { time: 30.82, sfx: 'sfx_nagada_war.mp3',       gain: 0.60 },
      { time: 31.20, sfx: 'sfx_sub_boom.mp3',         gain: 0.78 },
      { time: 33.26, sfx: 'sfx_whoosh_whip.mp3',      gain: 0.52 },
      { time: 34.10, sfx: 'sfx_sub_boom.mp3',         gain: 0.62 },
      { time: 35.50, sfx: 'sfx_sonic_leap.mp3',       gain: 0.64 },
      { time: 36.15, sfx: 'sfx_wind_gust_silk.mp3',   gain: 0.48 },
      { time: 38.12, sfx: 'sfx_temple_bell.mp3',      gain: 0.48 },
      { time: 40.30, sfx: 'sfx_celestial_chime.mp3',  gain: 0.38 },
      { time: 43.00, sfx: 'sfx_divine_stillness.mp3', gain: 0.46 },
      { time: 45.35, sfx: 'synth_heartbeat_tension',  gain: 0.48, duration: 1.2 },
      { time: 47.42, sfx: 'sfx_whoosh_whip.mp3',      gain: 0.44 },
      { time: 48.20, sfx: 'sfx_celestial_chime.mp3',  gain: 0.44 },
      { time: 51.22, sfx: 'sfx_sub_boom.mp3',         gain: 0.58 },
      { time: 55.30, sfx: 'sfx_divine_stillness.mp3', gain: 0.44 },
      { time: 58.65, sfx: 'synth_heartbeat_tension',  gain: 0.38, duration: 1.2 },
      { time: 63.65, sfx: 'sfx_temple_bell.mp3',      gain: 0.52 },
      { time: 66.85, sfx: 'sfx_celestial_chime.mp3',  gain: 0.38 },
      { time: 69.42, sfx: 'sfx_wind_gust_silk.mp3',   gain: 0.45 },
      { time: 71.95, sfx: 'sfx_celestial_chime.mp3',  gain: 0.48 },
      { time: 74.72, sfx: 'synth_shankh_conch',       gain: 0.54, duration: 3.4 },
      { time: 75.85, sfx: 'synth_golden_birth_chime', gain: 0.56, duration: 2.8 },
      { time: 77.45, sfx: 'sfx_temple_bell.mp3',      gain: 0.58 },
      { time: 78.25, sfx: 'sfx_sub_boom.mp3',         gain: 0.50 }
    ],

    // ------------------------------------------------------------------------
    // 19 HIGH-RETENTION CHOREOGRAPHED SCENES (0.00s -> 79.60s)
    // ------------------------------------------------------------------------
    scenes: [
      // SHOT 01: Opening Mystery Hook in Amaravati Swarglok
      {
        id: 'p1_s01_hook_swarglok',
        label: '01 • Swarglok Mystery Opening',
        start: 0.00,
        end: 3.65,
        set: 'Swarglok',
        mode: 'devta_sabha',
        setProps: {
          windStrength: 0.72,
          fxIntensity: 1.15,
          showFloatingIslands: true,
          showDrapesAndBells: true,
          showDipastambhLamps: true,
          showParijatBranches: true,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'fade_black', duration: 0.65 },
        camera: {
          zoom: [1.02, 1.14],
          panX: [-85, 25],
          panY: [-42, -8],
          ease: 'easeOutCubic'
        },
        cast: [
          {
            slot: 's01_sabha_bg',
            char: 'DevtaSabha',
            action: 'sabha_grace',
            lighting: 'swarglok_divine',
            facing: 1,
            x: [-340, -310],
            y: -18,
            scale: 0.78,
            opacity: 0.84,
            props: { expression: 'celestial_serene', showClouds: true, showPetals: true, actionBlend: 1.0 }
          },
          {
            slot: 's01_anjana_reveal',
            char: 'Anjana',
            form: 'apsara',
            action: 'graceful_idle',
            lighting: 'swarglok_divine',
            facing: -1,
            x: [240, 175],
            y: 0,
            scale: [0.92, 0.98],
            opacity: [0.72, 1.0],
            props: { expression: 'serene_grace', showHalo: true, showPallu: true, auraIntensity: 0.68, actionBlend: 1.0 }
          }
        ],
        onOverlay(ctx, localT, p) {
          // Soft heavenly light-curtain parting from golden mist on opening reveal
          const veilA = (1 - smoothstep(0.0, 0.65, p)) * 0.34;
          if (veilA > 0.01) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            drawGlow(ctx, W * 0.58, H * 0.44, 620, [
              [0.0, `rgba(255, 242, 195, ${veilA})`],
              [0.5, `rgba(245, 196, 94, ${veilA * 0.45})`],
              [1.0, 'rgba(245, 196, 94, 0)']
            ]);
            ctx.restore();
          }
        }
      },

      // SHOT 02: Apsara Punjikasthala Celestial Dance + Pushpa-Vrishti
      {
        id: 'p1_s02_apsara_dance',
        label: '02 • Apsara Punjikasthala Dance',
        start: 3.65,
        end: 7.05,
        set: 'Swarglok',
        mode: 'devta_sabha',
        setProps: {
          windStrength: 0.92,
          fxIntensity: 1.28,
          showFloatingIslands: true,
          showDrapesAndBells: true,
          showDipastambhLamps: true,
          showParijatBranches: true,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'whip_right', duration: 0.28 },
        camera: {
          zoom: [1.08, 1.22],
          panX: [35, -35],
          panY: [-18, -42],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's02_sabha_applaud',
            char: 'DevtaSabha',
            action: 'shower_petals',
            lighting: 'swarglok_divine',
            facing: 1,
            x: [-420, -390],
            y: -24,
            scale: 0.80,
            opacity: 0.88,
            props: { expression: 'delighted_awe', showClouds: true, showPetals: true, actionBlend: 1.0 }
          },
          {
            slot: 's02_anjana_dance',
            char: 'Anjana',
            form: 'apsara',
            action: 'apsara_dance',
            lighting: 'swarglok_divine',
            facing: 1,
            x: (p, lt) => -20 + Math.sin(lt * 1.45) * 48,
            y: (p, lt) => -10 - Math.sin(lt * 2.2) * 14,
            scale: [0.96, 1.03],
            props: { expression: 'blissful_smile', showHalo: true, showPallu: true, auraIntensity: 0.85, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'अप्सरा पुंजिकस्थला',
          en: 'APSARA PUNJIKASTHALA',
          sub: 'Celestial Jewel of Amaravati Swarglok',
          position: 'top-left',
          startOffset: 0.22,
          duration: 3.00,
          style: 'royal_gold'
        },
        onOverlay(ctx, localT, p) {
          // Floating celestial lotus-gold sparkles swirling around dancing Apsara
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 18; i++) {
            const life = (localT * (0.34 + hash(i * 5) * 0.25) + hash(i * 11)) % 1.0;
            const ang = life * Math.PI * 2.4 + i;
            const rad = 140 + hash(i * 17) * 260;
            const sx = W * 0.50 + Math.cos(ang) * rad;
            const sy = H * 0.56 - life * 320 + Math.sin(ang * 2) * 24;
            const a = Math.sin(life * Math.PI) * 0.65;
            drawGlow(ctx, sx, sy, 6.5, [
              [0.0, `rgba(255, 248, 210, ${a})`],
              [1.0, 'rgba(255, 200, 90, 0)']
            ]);
          }
          ctx.restore();
        }
      },

      // SHOT 03: The Karmic Curse (Shraap Descent Sky)
      {
        id: 'p1_s03_shraap_strike',
        label: '03 • Shraap Descent from Swarglok',
        start: 7.05,
        end: 10.65,
        set: 'Swarglok',
        mode: 'shraap_sky',
        setProps: {
          windStrength: 1.75,
          fxIntensity: 1.35,
          showFloatingIslands: false,
          showDrapesAndBells: false,
          showParijatBranches: false,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'fade_white', duration: 0.24 },
        camera: {
          zoom: [1.04, 1.18],
          panX: [-45, 55],
          panY: [-35, 28],
          ease: 'easeOutQuad',
          shake: (p) => (p < 0.38 ? (1 - p / 0.38) * 0.78 : 0.08)
        },
        cast: [
          {
            slot: 's03_shraap_rishi',
            char: 'Rishi',
            form: 'shraap_mystery',
            action: 'cast_shraap',
            lighting: 'shraap_crimson',
            facing: 1,
            x: [-410, -370],
            y: -65,
            scale: 0.94,
            opacity: [0.92, 0.76],
            props: { expression: 'shraap_wrath', showStaff: true, showHalo: true, auraIntensity: 0.95, actionBlend: 1.0 }
          },
          {
            slot: 's03_anjana_fall',
            char: 'Anjana',
            form: 'apsara',
            action: 'shraap_fall',
            lighting: 'ocean_sunset',
            facing: -1,
            x: [120, 255],
            y: [-105, 55],
            scale: [0.96, 0.88],
            props: { expression: 'sorrow_curse', showHalo: false, showPallu: true, auraIntensity: 0.25, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'नियति का श्राप',
          en: 'THE KARMIC CURSE',
          sub: 'Cast Down from Swarglok to Mortal Earth',
          position: 'top-left',
          startOffset: 0.25,
          duration: 3.10,
          style: 'shraap_crimson'
        },
        onOverlay(ctx, localT, p) {
          // Crimson-violet karmic energy arc streaming from Shraap Rishi toward falling Apsara
          const pulse = 0.55 + 0.45 * Math.sin(localT * 18);
          const beamAlpha = smoothstep(0.02, 0.16, p) * (1 - smoothstep(0.75, 1.0, p));
          if (beamAlpha <= 0.01) return;

          const x0 = W * 0.5 - 275;
          const y0 = 515;
          const x1 = W * 0.5 + lerp(110, 235, p);
          const y1 = lerp(475, 610, p);

          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const grad = ctx.createLinearGradient(x0, y0, x1, y1);
          grad.addColorStop(0.0, `rgba(255, 115, 70, ${0.85 * beamAlpha})`);
          grad.addColorStop(0.5, `rgba(220, 42, 92, ${0.72 * beamAlpha * pulse})`);
          grad.addColorStop(1.0, `rgba(255, 180, 110, ${0.90 * beamAlpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 10 * pulse;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.bezierCurveTo(lerp(x0, x1, 0.35), y0 - 70 * Math.sin(localT * 7), lerp(x0, x1, 0.70), y1 + 65 * Math.cos(localT * 6), x1, y1);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 240, 215, ${0.75 * beamAlpha})`;
          ctx.lineWidth = 2.6;
          ctx.stroke();

          // Swirling karmic curse vortex ring around falling Anjana
          ctx.translate(x1, y1);
          ctx.rotate(localT * 2.8);
          ctx.strokeStyle = `rgba(255, 92, 68, ${0.58 * beamAlpha})`;
          ctx.lineWidth = 3.2;
          ctx.setLineDash([28, 16]);
          ctx.beginPath();
          ctx.ellipse(0, 0, 155, 68, 0.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      },

      // SHOT 04: Live Morph on Earth — Apsara to Vanari!
      {
        id: 'p1_s04_vanari_morph',
        label: '04 • Earthly Morph: Vanari Anjana',
        start: 10.65,
        end: 12.80,
        set: 'Sumeru',
        mode: 'golden_kingdom',
        setProps: {
          windStrength: 1.15,
          fxIntensity: 1.25,
          showCitadelAndFlags: true,
          showMountainCascades: true,
          showAshokaBoughs: true,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.25 },
        camera: {
          zoom: [1.24, 1.06],
          panX: [20, -25],
          panY: [-32, 8],
          ease: 'easeOutCubic'
        },
        cast: [
          {
            slot: 's04_apsara_fade',
            char: 'Anjana',
            form: 'apsara',
            action: 'graceful_idle',
            lighting: 'sumeru_gold',
            facing: 1,
            x: 0,
            y: [-32, 0],
            scale: 0.96,
            opacity: (p) => 1 - smoothstep(0.18, 0.56, p),
            props: { expression: 'sorrow_curse', showHalo: true, showPallu: true, auraIntensity: 0.85, actionBlend: 1.0 }
          },
          {
            slot: 's04_vanari_emerge',
            char: 'Anjana',
            form: 'vanari',
            action: 'graceful_idle',
            lighting: 'sumeru_gold',
            facing: 1,
            x: 0,
            y: [-16, 0],
            scale: 0.96,
            opacity: (p) => smoothstep(0.24, 0.62, p),
            props: { expression: 'sorrow_curse', showHalo: false, showPallu: true, auraIntensity: 0.35, actionBlend: 1.0 }
          }
        ],
        onOverlay(ctx, localT, p) {
          // Luminous golden-saffron metamorphosis burst right at the morph midpoint!
          const burst = Math.sin(smoothstep(0.08, 0.72, p) * Math.PI);
          if (burst <= 0.01) return;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const cx = W * 0.5;
          const cy = H * 0.62;
          drawGlow(ctx, cx, cy, 420 * (0.4 + burst * 0.75), [
            [0.0, `rgba(255, 250, 215, ${0.88 * burst})`],
            [0.4, `rgba(255, 182, 62, ${0.52 * burst})`],
            [1.0, 'rgba(255, 120, 20, 0)']
          ]);
          for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2 + p * 3.2;
            const dist = 60 + p * (220 + hash(i * 9) * 160);
            const sx = cx + Math.cos(ang) * dist;
            const sy = cy + Math.sin(ang) * dist * 0.72 - p * 60;
            drawGlow(ctx, sx, sy, 8 * burst, [
              [0.0, `rgba(255, 245, 195, ${0.9 * burst})`],
              [1.0, 'rgba(255, 168, 42, 0)']
            ]);
          }
          ctx.restore();
        }
      },

      // SHOT 05: Meghshikhar Peak — Extraordinary Celestial Wind Encounter
      {
        id: 'p1_s05_meghshikhar_event',
        label: '05 • Meghshikhar Celestial Wind',
        start: 12.80,
        end: 17.20,
        set: 'Meghshikhar',
        mode: 'vayudev_wind',
        setProps: {
          windStrength: 1.45,
          fxIntensity: 1.25,
          showValleyWaterfalls: true,
          showMountainTrees: true,
          showSummitFlora: true,
          showWindRibbons: true,
          showBirdsAndMotes: true
        },
        transitionIn: { type: 'whip_left', duration: 0.30 },
        camera: {
          zoom: [1.02, 1.13],
          panX: [-110, 65],
          panY: [-24, -4],
          ease: 'easeInOutCubic'
        },
        cast: [
          {
            slot: 's05_anjana_peak',
            char: 'Anjana',
            form: 'kamarupini',
            action: 'wind_gust_reaction',
            lighting: 'meghshikhar_mist',
            facing: 1,
            x: [-225, -185],
            y: 0,
            scale: 0.95,
            props: { expression: 'startled_alert', showPallu: true, showHalo: false, windDirection: -1, actionBlend: 1.0 }
          },
          {
            slot: 's05_vayudev_spirit',
            char: 'Vayudev',
            form: 'wind_spirit',
            action: 'materialize_wind',
            lighting: 'celestial_cyan',
            facing: -1,
            x: [370, 225],
            y: (p, lt) => lerp(-135, -72, p) + Math.sin(lt * 2.4) * 12,
            scale: [0.88, 0.96],
            opacity: [0.18, 0.92],
            props: { expression: 'serene_majesty', showClouds: true, showUttariya: true, showHalo: true, showDhwaja: false, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'मेघशिखर पर्वत',
          en: 'THE MONSOON-CLOUD PEAK',
          sub: 'An Extraordinary Celestial Encounter',
          position: 'top-left',
          startOffset: 0.28,
          duration: 3.70,
          style: 'divine_cyan'
        },
        onOverlay(ctx, localT, p) {
          // Graceful sweeping cyan-silver Prana wind currents curving from Vayudev across the peak
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < 6; i++) {
            const prog = (localT * (0.65 + i * 0.08) + i * 0.19) % 1.0;
            const yBase = 320 + i * 78;
            const xHead = lerp(W + 120, -220, prog);
            const len = 340 + (i % 3) * 90;
            const g = ctx.createLinearGradient(xHead + len, yBase, xHead, yBase);
            g.addColorStop(0.0, 'rgba(155, 240, 255, 0)');
            g.addColorStop(0.5, `rgba(175, 246, 255, ${0.34 * Math.sin(prog * Math.PI)})`);
            g.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
            ctx.strokeStyle = g;
            ctx.lineWidth = 3.2 - (i % 2);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(xHead + len, yBase);
            ctx.bezierCurveTo(
              xHead + len * 0.65, yBase - 38 * Math.sin(localT * 3 + i),
              xHead + len * 0.30, yBase + 38 * Math.cos(localT * 2.5 + i),
              xHead, yBase - 12
            );
            ctx.stroke();
          }
          ctx.restore();
        }
      },

      // SHOT 06: Divine Vardaan — Paving the Path for the Greatest Warrior
      {
        id: 'p1_s06_birth_path_golden',
        label: '06 • Divine Vardaan Golden Path',
        start: 17.20,
        end: 22.35,
        set: 'Meghshikhar',
        mode: 'divine_vardaan',
        setProps: {
          windStrength: 0.95,
          fxIntensity: 1.38,
          showValleyWaterfalls: true,
          showMountainTrees: true,
          showSummitFlora: true,
          showWindRibbons: true,
          showBirdsAndMotes: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.38 },
        camera: {
          zoom: [1.04, 1.16],
          panX: [35, -18],
          panY: [32, -32],
          ease: 'easeInOutCubic'
        },
        cast: [
          {
            slot: 's06_anjana_namaskar',
            char: 'Anjana',
            form: 'kamarupini',
            action: 'namaskar',
            lighting: 'sumeru_gold',
            facing: 1,
            x: -235,
            y: 0,
            scale: 0.94,
            props: {
              expression: 'reverent_calm',
              showPallu: true,
              showHalo: true,
              auraIntensity: 0.65,
              autoCycleAction: false,
              actionProgress: 0.92,
              actionBlend: 1.0
            }
          },
          {
            slot: 's06_vayudev_boon',
            char: 'Vayudev',
            form: 'celestial_manifest',
            action: 'bestow_vardaan',
            lighting: 'golden_boon',
            facing: -1,
            x: 255,
            y: (p, lt) => -58 + Math.sin(lt * 1.9) * 10,
            scale: 0.95,
            props: {
              expression: 'cosmic_blessing',
              showClouds: true,
              showHalo: true,
              showUttariya: true,
              showDhwaja: true,
              actionBlend: 1.0
            }
          }
        ],
        onOverlay(ctx, localT, p) {
          // Luminous golden Vardaan stream flowing from Vayudev's palm to Mata Anjana + cosmic crown orb
          const streamIn = smoothstep(0.05, 0.35, p);
          const pulse = 0.85 + 0.15 * Math.sin(localT * 5.4);
          ctx.save();
          ctx.globalCompositeOperation = 'screen';

          // Soft cosmic radiant sun-blessing orb overhead between them
          drawGlow(ctx, W * 0.50, 325, 290 * pulse, [
            [0.0, `rgba(255, 252, 220, ${0.42 * streamIn})`],
            [0.4, `rgba(255, 206, 92, ${0.22 * streamIn})`],
            [1.0, 'rgba(255, 175, 42, 0)']
          ]);

          // Curved golden energy blessing ribbons connecting Vayudev -> Anjana
          const sx = W * 0.5 + 150, sy = 535;
          const ex = W * 0.5 - 210, ey = 585;
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = `rgba(255, 232, 138, ${(0.45 - k * 0.10) * streamIn})`;
            ctx.lineWidth = 6.5 - k * 1.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.bezierCurveTo(
              lerp(sx, ex, 0.35), sy - 115 + k * 28 + Math.sin(localT * 3 + k) * 14,
              lerp(sx, ex, 0.70), ey - 95 - k * 22 + Math.cos(localT * 3 + k) * 14,
              ex, ey
            );
            ctx.stroke();
          }

          // Rising golden blessing sparks along the arc
          for (let i = 0; i < 16; i++) {
            const u = (localT * 0.42 + hash(i * 7)) % 1.0;
            const px = lerp(sx, ex, u) + Math.sin(u * Math.PI * 3 + i) * 18;
            const py = lerp(sy, ey, u) - Math.sin(u * Math.PI) * 95 + (hash(i * 13) - 0.5) * 35;
            const a = Math.sin(u * Math.PI) * 0.85 * streamIn;
            drawGlow(ctx, px, py, 7.5, [
              [0.0, `rgba(255, 252, 224, ${a})`],
              [1.0, 'rgba(255, 196, 62, 0)']
            ]);
          }
          ctx.restore();
        }
      },

      // SHOT 07: The Four Eternal Virtues — Bhakti, Shakti, Buddhi, Samarpan
      {
        id: 'p1_s07_four_virtues_montage',
        label: '07 • Bhakti, Shakti, Buddhi, Samarpan',
        start: 22.35,
        end: 27.50,
        set: 'Van',
        mode: 'morning_fruit_van',
        setProps: {
          windStrength: 0.78,
          fxIntensity: 1.15,
          showRipeFruits: true,
          showForestStream: true,
          showDappledLight: true,
          showTrailFloraAndProps: true,
          showForeFruitTrees: true,
          showButterfliesAndMotes: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.42 },
        camera: {
          zoom: [1.02, 1.12],
          panX: [-80, 60],
          panY: [10, -18],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's07_ram_lakshman',
            char: 'RamLakshman',
            action: 'bless_serene',
            lighting: 'golden_glory',
            facing: 1,
            x: -295,
            y: 0,
            scale: 0.88,
            props: { expression: 'serene_karuna', showBow: true, showHalo: true, actionBlend: 1.0 }
          },
          {
            slot: 's07_hanuman_bhakti',
            char: 'Hanuman',
            action: 'namaskar',
            lighting: 'golden_glory',
            facing: -1,
            x: [265, 225],
            y: 0,
            scale: 0.94,
            props: {
              expression: 'calm',
              showGada: true,
              showAngavastram: true,
              auraIntensity: 0.50,
              autoCycleAction: false,
              actionProgress: 0.92,
              actionBlend: 1.0
            }
          }
        ],
        onOverlay(ctx, localT, p, engine) {
          if (engine && engine._cleanThumbnailMode) return;
          // Exact Audio-Synced 4-Virtue Illuminated Golden Medallions in Open Upper Sky!
          // Audio hits: Bhakti @ 23.80 (lt=1.45), Shakti @ 24.48 (lt=2.13), Buddhi @ 25.08 (lt=2.73), Samarpan @ 25.75 (lt=3.40)
          const pillars = [
            { hi: 'भक्ति',   en: 'BHAKTI',   tIn: 1.38, x: 470 },
            { hi: 'शक्ति',   en: 'SHAKTI',   tIn: 2.06, x: 795 },
            { hi: 'बुद्धि',   en: 'BUDDHI',   tIn: 2.66, x: 1125 },
            { hi: 'समर्पण', en: 'SAMARPAN', tIn: 3.32, x: 1450 }
          ];
          const barH = (engine && engine.letterbox239) ? 124 : 0;
          const cy = barH + 86;
          const fadeOut = 1 - smoothstep(4.55, 5.10, localT);

          ctx.save();
          for (const P of pillars) {
            const rel = localT - P.tIn;
            if (rel < 0) continue;
            const pop = smoothstep(0.0, 0.32, rel);
            const alpha = pop * fadeOut;
            if (alpha <= 0.01) continue;

            const scale = lerp(0.84, 1.0, pop);
            const flash = Math.max(0, 1 - rel / 0.55);

            ctx.save();
            ctx.translate(P.x, cy + (1 - pop) * 14);
            ctx.scale(scale, scale);
            ctx.globalAlpha = alpha;

            if (flash > 0.02) {
              ctx.save();
              ctx.globalCompositeOperation = 'screen';
              drawGlow(ctx, 0, 0, 125, [
                [0.0, `rgba(255, 232, 132, ${0.65 * flash})`],
                [1.0, 'rgba(255, 185, 45, 0)']
              ]);
              ctx.restore();
            }

            // Sleek dark-gold temple plaque pill
            ctx.fillStyle = 'rgba(12, 16, 28, 0.80)';
            ctx.strokeStyle = '#F5C45E';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.roundRect(-124, -36, 248, 72, 14);
            ctx.fill();
            ctx.stroke();

            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '700 30px "Noto Sans Devanagari", "Segoe UI", sans-serif';
            ctx.fillStyle = '#FFF4C8';
            ctx.fillText(P.hi, 0, -9);

            ctx.font = '700 13px Georgia, serif';
            ctx.fillStyle = '#F5B942';
            ctx.fillText(P.en, 0, 18);
            ctx.restore();
          }
          ctx.restore();
        }
      },

      // SHOT 08: EPIC HERO REVEAL — "महाबली हनुमान!"
      {
        id: 'p1_s08_mahabali_reveal',
        label: '08 • EPIC REVEAL: Mahabali Hanuman',
        start: 27.50,
        end: 33.25,
        set: 'Samudra',
        mode: 'awakening_surge',
        setProps: {
          windStrength: 1.40,
          fxIntensity: 1.42,
          showLanka: true,
          showPalms: true,
          showMeditationRock: false,
          showSeabirds: false,
          showSprayAndSparks: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.35 },
        camera: {
          zoom: (p, lt) => {
            // Smooth heroic push-in -> dramatic punch-zoom right at 31.20s (lt = 3.70s)!
            if (lt < 3.60) return lerp(1.02, 1.14, smoothstep(0, 3.60, lt));
            const burstP = smoothstep(3.60, 4.05, lt);
            return 1.14 + burstP * 0.13 + (lt - 3.60) * 0.012;
          },
          panX: [0, 0],
          panY: [48, -28],
          ease: 'easeOutCubic',
          shake: (p, lt) => (lt >= 3.66 && lt <= 4.48 ? Math.max(0, 1 - (lt - 3.66) / 0.82) * 0.88 : 0.04)
        },
        cast: [
          {
            slot: 's08_hanuman_hero',
            char: 'Hanuman',
            action: 'awakening_rise',
            lighting: 'divine_awakening',
            facing: 1,
            x: 0,
            y: 12,
            scale: (p, lt) => (lt < 3.62 ? lerp(0.95, 1.02, lt / 3.62) : lerp(1.02, 1.07, clamp((lt - 3.62) / 1.5, 0, 1))),
            props: {
              expression: 'awakened',
              showGada: true,
              showAngavastram: true,
              showKeshbandh: true,
              auraIntensity: 1.0,
              actionBlend: 1.0
            }
          }
        ],
        tile: {
          hi: 'महाबली हनुमान',
          en: 'MAHABALI HANUMAN',
          sub: 'Eternal Symbol of Devotion, Might & Fearless Wisdom',
          position: 'center-top',
          startOffset: 3.64,
          duration: 2.08,
          style: 'hero_center'
        },
        onOverlay(ctx, localT, p) {
          // Explosive solar-saffron shockwave burst right as "महाबली हनुमान" hits at lt = 3.68s!
          const hit = localT - 3.68;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';

          // Subtle rising golden power aura throughout buildup
          const buildPulse = 0.24 + 0.12 * Math.sin(localT * 6);
          drawGlow(ctx, W * 0.5, H * 0.55, 420, [
            [0.0, `rgba(255, 224, 128, ${buildPulse})`],
            [0.5, `rgba(255, 138, 28, ${buildPulse * 0.45})`],
            [1.0, 'rgba(255, 92, 0, 0)']
          ]);

          if (hit >= 0 && hit < 1.45) {
            const hp = hit / 1.45;
            const ringR = 80 + smoothstep(0, 1, hp) * 780;
            const ringA = (1 - hp) * 0.85;
            ctx.strokeStyle = `rgba(255, 232, 145, ${ringA})`;
            ctx.lineWidth = lerp(18, 2, hp);
            ctx.beginPath();
            ctx.arc(W * 0.5, H * 0.54, ringR, 0, Math.PI * 2);
            ctx.stroke();

            if (hit < 0.36) {
              const fl = (1 - hit / 0.36) * 0.46;
              drawGlow(ctx, W * 0.5, H * 0.52, 760, [
                [0.0, `rgba(255, 250, 220, ${fl})`],
                [1.0, 'rgba(255, 175, 45, 0)']
              ]);
            }
          }
          ctx.restore();
        }
      },

      // SHOT 09: "जिनकी शक्ति अतुलनीय थी," — Suvarna Gada Power Strike!
      {
        id: 'p1_s09_atulaniya_shakti',
        label: '09 • Atulaniya Shakti (Gada Strike)',
        start: 33.25,
        end: 35.48,
        set: 'Sumeru',
        mode: 'golden_kingdom',
        setProps: {
          windStrength: 1.25,
          fxIntensity: 1.32,
          showCitadelAndFlags: true,
          showMountainCascades: true,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'whip_left', duration: 0.22 },
        camera: {
          zoom: [1.08, 1.24],
          panX: [-52, 58],
          panY: [16, -22],
          ease: 'easeOutQuad',
          shake: (p) => (p > 0.32 && p < 0.78 ? (1 - (p - 0.32) / 0.46) * 0.62 : 0)
        },
        cast: [
          {
            slot: 's09_hanuman_gada',
            char: 'Hanuman',
            action: 'prahaar_gada',
            lighting: 'golden_glory',
            facing: 1,
            x: [-75, 48],
            y: 6,
            scale: [1.00, 1.06],
            props: {
              expression: 'fierce_action',
              showGada: true,
              showAngavastram: true,
              auraIntensity: 0.95,
              actionBlend: 1.0
            }
          }
        ],
        tile: {
          hi: 'अतुलनीय शक्ति',
          en: 'UNMATCHED MIGHT',
          position: 'top-left',
          startOffset: 0.14,
          duration: 1.95,
          style: 'royal_gold'
        },
        onOverlay(ctx, localT, p) {
          // Sweeping blazing golden kinetic crescent trailing Suvarna Gada impact!
          const arcA = Math.sin(smoothstep(0.18, 0.85, p) * Math.PI);
          if (arcA <= 0.02) return;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.translate(W * 0.5 + lerp(-20, 95, p), H * 0.54);
          ctx.strokeStyle = `rgba(255, 224, 112, ${0.75 * arcA})`;
          ctx.lineWidth = 14 * arcA;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, 260, -Math.PI * 0.72, Math.PI * 0.18);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 252, 230, ${0.82 * arcA})`;
          ctx.lineWidth = 4.5 * arcA;
          ctx.stroke();
          ctx.restore();
        }
      },

      // SHOT 10: "जिनकी गति स्वयं पवन के समान थी," — Supersonic Wind-Dash Across Sky!
      {
        id: 'p1_s10_pawan_gati',
        label: '10 • Pawan Ke Saman Gati (Wind Dash)',
        start: 35.48,
        end: 38.05,
        set: 'SuryaAkash',
        mode: 'dawn_crimson',
        setProps: {
          windStrength: 2.0,
          fxIntensity: 1.38,
          showEarthHorizon: true,
          showCosmicWitnesses: false,
          showSolarCorona: true,
          showCosmicFX: true,
          showForegroundRush: true,
          showSparksAndDebris: true
        },
        transitionIn: { type: 'whip_right', duration: 0.20 },
        camera: {
          zoom: [1.02, 1.16],
          panX: [-125, 135],
          panY: [24, -26],
          ease: 'easeOutCubic',
          shake: 0.14
        },
        cast: [
          {
            slot: 's10_hanuman_dash',
            char: 'Hanuman',
            action: 'wind_dash',
            lighting: 'divine_awakening',
            facing: 1,
            x: [-355, 310],
            y: [45, -52],
            scale: [0.90, 0.98],
            props: {
              expression: 'fierce_action',
              showGada: true,
              showAngavastram: true,
              auraIntensity: 0.92,
              actionBlend: 1.0
            }
          }
        ],
        tile: {
          hi: 'पवन के समान गति',
          en: 'SPEED OF THE WIND',
          position: 'top-left',
          startOffset: 0.14,
          duration: 2.28,
          style: 'divine_cyan'
        },
        onOverlay(ctx, localT, p) {
          // Supersonic diagonal wind-shear speedlines & golden-cyan sonic slipstream!
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < 20; i++) {
            const prog = (localT * (2.6 + hash(i * 5) * 1.4) + hash(i * 13)) % 1.0;
            const sy = 150 + hash(i * 7) * 760;
            const sx = lerp(W + 180, -380, prog);
            const len = 180 + hash(i * 19) * 320;
            const g = ctx.createLinearGradient(sx, sy, sx + len, sy + len * 0.12);
            g.addColorStop(0.0, 'rgba(255, 245, 205, 0)');
            g.addColorStop(0.4, i % 3 === 0 ? 'rgba(155, 242, 255, 0.52)' : 'rgba(255, 224, 138, 0.48)');
            g.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
            ctx.strokeStyle = g;
            ctx.lineWidth = 2.0 + (i % 3);
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + len, sy + len * 0.10);
            ctx.stroke();
          }
          ctx.restore();
        }
      },

      // SHOT 11: "और जिनकी विद्वत्ता के सामने बड़े-बड़े ज्ञानी भी नतमस्तक हो जाते थे।"
      {
        id: 'p1_s11_vidwatta_gyani',
        label: '11 • Supreme Scholar — Sages Bow',
        start: 38.05,
        end: 42.95,
        set: 'Ashram',
        mode: 'dawn_ashram',
        setProps: {
          windStrength: 0.55,
          fxIntensity: 1.10,
          showKutirAndBanyan: true,
          showAshramProps: true,
          showRiverDiyasLotus: true,
          showForeFoliage: true,
          showRiverMistSmoke: true,
          showFirefliesBirds: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.36 },
        camera: {
          zoom: [1.02, 1.13],
          panX: [-55, 45],
          panY: [8, -16],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's11_siddha_bow',
            char: 'Celestial',
            form: 'siddha',
            action: 'namaskar',
            lighting: 'golden_glory',
            facing: 1,
            x: -490,
            y: -14,
            scale: 0.84,
            props: { expression: 'reverent_calm', showClouds: false, showHalo: true, showUttariya: true, actionBlend: 1.0 }
          },
          {
            slot: 's11_agastya_bow',
            char: 'Rishi',
            form: 'agastya',
            action: 'namaskar',
            lighting: 'ashram_gold',
            facing: 1,
            x: -265,
            y: 0,
            scale: 0.91,
            props: { expression: 'reverent_calm', showStaff: true, showHalo: true, showShawl: true, actionBlend: 1.0 }
          },
          {
            slot: 's11_hanuman_wise',
            char: 'Hanuman',
            action: 'heroic_idle',
            lighting: 'golden_glory',
            facing: -1,
            x: [265, 225],
            y: 0,
            scale: 0.94,
            props: { expression: 'heroic_smile', showGada: true, showAngavastram: true, auraIntensity: 0.48, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'नव-व्याकरण पण्डित',
          en: 'SUPREME SCHOLAR OF SCRIPTURES',
          sub: 'Even the Greatest Sages Bowed to His Wisdom',
          position: 'top-left',
          startOffset: 0.30,
          duration: 4.15,
          style: 'royal_gold'
        },
        onOverlay(ctx, localT, p) {
          // Subtle rotating sacred Brahma-Vidya golden mandala halo behind Hanuman's crown!
          const a = smoothstep(0.05, 0.35, p) * 0.42;
          const cx = W * 0.5 + lerp(265, 225, p) * 0.92;
          const cy = 472;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          ctx.translate(cx, cy);
          ctx.rotate(localT * 0.22);
          ctx.strokeStyle = `rgba(255, 232, 148, ${a})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(0, 0, 108, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([8, 12]);
          ctx.beginPath();
          ctx.arc(0, 0, 134, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      },

      // SHOT 12: Mystery Pivot — Evening Diya Ashram & Sacred Scripture
      {
        id: 'p1_s12_socha_hai_mystery',
        label: '12 • Deep Mystery: The Story Before',
        start: 42.95,
        end: 47.40,
        set: 'Ashram',
        mode: 'evening_diya_ashram',
        setProps: {
          windStrength: 0.65,
          fxIntensity: 1.22,
          showKutirAndBanyan: true,
          showAshramProps: true,
          showRiverDiyasLotus: true,
          showForeFoliage: true,
          showRiverMistSmoke: true,
          showFirefliesBirds: true
        },
        transitionIn: { type: 'fade_black', duration: 0.45 },
        camera: {
          zoom: [1.03, 1.18],
          panX: [55, -72],
          panY: [22, -12],
          ease: 'easeInOutCubic'
        },
        cast: [
          {
            slot: 's12_valmiki_compose',
            char: 'Rishi',
            form: 'valmiki',
            action: 'sit_compose_ramayana',
            lighting: 'cave_warmth',
            facing: 1,
            x: -205,
            y: 12,
            scale: 0.96,
            props: { expression: 'deep_dhyana', showHalo: true, showShawl: true, showKamandalu: true, actionBlend: 1.0 }
          }
        ],
        onOverlay(ctx, localT, p) {
          // Ethereal rising golden manuscript dust & time-turning aura ribbons
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (let i = 0; i < 18; i++) {
            const life = (localT * (0.24 + hash(i * 5) * 0.22) + hash(i * 11)) % 1.0;
            const sx = W * 0.5 - 165 + (hash(i * 17) - 0.5) * 280 + Math.sin(localT * 1.8 + i) * 22;
            const sy = 830 - life * 520;
            const a = Math.sin(life * Math.PI) * 0.62;
            drawGlow(ctx, sx, sy, 6.2, [
              [0.0, `rgba(255, 240, 175, ${a})`],
              [1.0, 'rgba(255, 170, 50, 0)']
            ]);
          }
          ctx.restore();
        }
      },

      // SHOT 13: Pre-Birth Lineage Flash — Kesari, Anjana & Kunjar on Swarna Sumeru
      {
        id: 'p1_s13_janm_se_pehle',
        label: '13 • Before Birth: Sumeru Lineage',
        start: 47.40,
        end: 51.20,
        set: 'Sumeru',
        mode: 'vivah_mandap',
        setProps: {
          windStrength: 0.85,
          fxIntensity: 1.25,
          showCitadelAndFlags: true,
          showMountainCascades: true,
          showHavanAndKalash: true,
          showMandapGarlands: true,
          showAshokaBoughs: true,
          showPetalsAndSparks: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.36 },
        camera: {
          zoom: [1.15, 1.02],
          panX: [-52, 52],
          panY: [-14, 6],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's13_kesari',
            char: 'Kesari',
            action: 'sovereign_idle',
            lighting: 'sumeru_gold',
            facing: 1,
            x: -245,
            y: 0,
            scale: 0.90,
            props: { expression: 'royal_pride', showMace: true, showCape: true, showKavach: true, actionBlend: 1.0 }
          },
          {
            slot: 's13_anjana_vanari',
            char: 'Anjana',
            form: 'vanari',
            action: 'graceful_idle',
            lighting: 'sumeru_gold',
            facing: -1,
            x: 15,
            y: 4,
            scale: 0.92,
            props: { expression: 'serene_grace', showPallu: true, showHalo: false, actionBlend: 1.0 }
          },
          {
            slot: 's13_kunjar',
            char: 'Kunjar',
            action: 'bless_daughter',
            lighting: 'sumeru_gold',
            facing: -1,
            x: 305,
            y: 0,
            scale: 0.88,
            props: { expression: 'loving_blessing', showScepter: true, showUttariya: true, showPearlMala: true, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'जन्म से पूर्व का रहस्य',
          en: 'BEFORE THE DIVINE BIRTH',
          sub: 'The Sacred Royal Lineage of Swarna Sumeru',
          position: 'top-left',
          startOffset: 0.22,
          duration: 3.30,
          style: 'royal_gold'
        }
      },

      // SHOT 14: Deeper Mystery — Vast Twilight Ocean & Dejected Vanar Sena
      {
        id: 'p1_s14_bada_rahasya_shore',
        label: '14 • Deeper Mystery: Twilight Shore',
        start: 51.20,
        end: 55.20,
        set: 'Samudra',
        mode: 'shore_twilight',
        setProps: {
          windStrength: 1.00,
          fxIntensity: 1.15,
          showLanka: true,
          showPalms: true,
          showMeditationRock: true,
          showTidePools: true,
          showSeabirds: true,
          showSprayAndSparks: true
        },
        transitionIn: { type: 'fade_black', duration: 0.42 },
        camera: {
          zoom: [1.02, 1.11],
          panX: [-120, 48],
          panY: [-18, 12],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's14_vanar_sena',
            char: 'VanarSena',
            action: 'despair_ocean',
            lighting: 'twilight_shore',
            facing: 1,
            x: -365,
            y: -6,
            scale: 0.72,
            props: { expression: 'dejected_worry', showWeapon: true, actionBlend: 1.0 }
          }
        ]
      },

      // SHOT 15: Silent Hanuman — Forgotten Divine Birth & Dormant Power
      {
        id: 'p1_s15_shakti_bhoolkar',
        label: '15 • Forgotten Powers by the Ocean',
        start: 55.20,
        end: 60.60,
        set: 'Samudra',
        mode: 'shore_twilight',
        setProps: {
          windStrength: 0.82,
          fxIntensity: 1.08,
          showLanka: true,
          showPalms: true,
          showMeditationRock: true,
          showTidePools: true,
          showSeabirds: true,
          showSprayAndSparks: true
        },
        transitionIn: { type: 'cut', duration: 0 },
        camera: {
          zoom: [1.05, 1.20],
          panX: [12, 95],
          panY: [20, 46],
          ease: 'easeInOutCubic'
        },
        cast: [
          {
            slot: 's15_hanuman_silent',
            char: 'Hanuman',
            action: 'sit_silent',
            lighting: 'twilight_shore',
            facing: -1,
            x: 175,
            y: -6,
            scale: 1.02,
            props: { expression: 'humble_silent', showGada: true, showAngavastram: true, auraIntensity: 0.0, actionBlend: 1.0 }
          }
        ],
        onOverlay(ctx, localT, p) {
          // Poetic Visual Metaphor: Faint golden-blue memory mirage wisps dissolving into twilight mist
          // Visually echoes: "अपने इस दिव्य जन्म और अपनी असीम शक्तियों को भूलकर"
          const fadeVis = Math.sin(p * Math.PI) * 0.42;
          if (fadeVis <= 0.01) return;
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < 14; i++) {
            const u = (localT * 0.22 + hash(i * 11)) % 1.0;
            const sx = W * 0.5 + 165 + (hash(i * 7) - 0.5) * 190 - u * 160;
            const sy = 670 - u * 260 + Math.sin(localT * 1.9 + i) * 16;
            const r = 10 + u * 24;
            const a = Math.sin(u * Math.PI) * fadeVis;
            drawGlow(ctx, sx, sy, r, [
              [0.0, `rgba(255, 228, 148, ${a * 0.65})`],
              [0.5, `rgba(128, 198, 255, ${a * 0.35})`],
              [1.0, 'rgba(90, 140, 210, 0)']
            ]);
          }
          ctx.restore();
        }
      },

      // SHOT 16: Stillness on the Southern Shore — Jambavan Watches from Afar
      {
        id: 'p1_s16_samudra_shant',
        label: '16 • Quiet Shore & Watching Jambavan',
        start: 60.60,
        end: 64.25,
        set: 'Samudra',
        mode: 'shore_sunset',
        setProps: {
          windStrength: 0.66,
          fxIntensity: 1.12,
          showLanka: true,
          showPalms: true,
          showMeditationRock: true,
          showTidePools: true,
          showSeabirds: true,
          showSprayAndSparks: false
        },
        transitionIn: { type: 'fade_black', duration: 0.35 },
        camera: {
          zoom: [1.14, 1.02],
          panX: [78, -32],
          panY: [24, -6],
          ease: 'easeOutCubic'
        },
        cast: [
          {
            slot: 's16_jambavan_watch',
            char: 'Jambavan',
            action: 'elder_idle',
            lighting: 'ocean_sunset',
            facing: 1,
            x: [-465, -430],
            y: 0,
            scale: 0.84,
            props: { expression: 'grave_solemn', showStaff: true, showShawl: true, showRudraksha: true, actionBlend: 1.0 }
          },
          {
            slot: 's16_hanuman_meditate',
            char: 'Hanuman',
            action: 'sit_silent',
            lighting: 'ocean_sunset',
            facing: -1,
            x: 275,
            y: -4,
            scale: 0.90,
            props: { expression: 'meditating', showGada: true, showAngavastram: true, auraIntensity: 0.0, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'दक्षिण महासागर तट',
          en: 'SHORE OF THE SOUTHERN OCEAN',
          sub: 'The Sleeping Titan Awaits Awakening',
          position: 'top-left',
          startOffset: 0.22,
          duration: 3.15,
          style: 'royal_gold'
        }
      },

      // SHOT 17: Scriptural Authenticity — Valmiki & Agastya + Non-Intrusive 👍 LIKE Badge!
      {
        id: 'p1_s17_valmiki_pramanik',
        label: '17 • Valmiki Ramayana Scriptural Anchor',
        start: 64.25,
        end: 69.35,
        set: 'Ashram',
        mode: 'dawn_ashram',
        setProps: {
          windStrength: 0.60,
          fxIntensity: 1.16,
          showKutirAndBanyan: true,
          showAshramProps: true,
          showRiverDiyasLotus: true,
          showForeFoliage: true,
          showRiverMistSmoke: true,
          showFirefliesBirds: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.45 },
        camera: {
          zoom: [1.02, 1.12],
          panX: [-45, 38],
          panY: [10, -14],
          ease: 'easeInOutSine'
        },
        cast: [
          {
            slot: 's17_valmiki',
            char: 'Rishi',
            form: 'valmiki',
            action: 'sit_compose_ramayana',
            lighting: 'ashram_gold',
            facing: 1,
            x: -245,
            y: 8,
            scale: 0.96,
            props: { expression: 'serene_wisdom', showHalo: true, showShawl: true, showKamandalu: true, actionBlend: 1.0 }
          },
          {
            slot: 's17_agastya',
            char: 'Rishi',
            form: 'agastya',
            action: 'narrate_katha',
            lighting: 'ashram_gold',
            facing: -1,
            x: 345,
            y: 0,
            scale: 0.88,
            props: { expression: 'narrate_grace', showStaff: true, showHalo: true, showShawl: true, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'श्रीमद् वाल्मीकि रामायण',
          en: 'KISHKINDHA & UTTARA KANDA',
          sub: 'Authentic Scriptural Account',
          position: 'top-left',
          startOffset: 0.25,
          duration: 4.55,
          style: 'royal_gold'
        },
        onOverlay(ctx, localT, p, engine) {
          // Part 1 Non-Intrusive 👍 LIKE Pill during calm transition — ZERO Overlap!
          drawLikePromptBadge(ctx, localT, 0.55, 3.55, engine, ['top-left']);
        }
      },

      // SHOT 18: Mystery of Mata Anjana — Kamarupini + Apsara Past-Life Echo
      {
        id: 'p1_s18_anjana_rahasya',
        label: '18 • Mystery of Mata Anjana Portrait',
        start: 69.35,
        end: 74.65,
        set: 'Meghshikhar',
        mode: 'serene_monsoon',
        setProps: {
          windStrength: 1.08,
          fxIntensity: 1.24,
          showValleyWaterfalls: true,
          showMountainTrees: true,
          showSummitFlora: true,
          showRainPoolAndStones: true,
          showWindRibbons: true,
          showBirdsAndMotes: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.42 },
        camera: {
          zoom: [1.03, 1.15],
          panX: [-52, 48],
          panY: [-10, -24],
          ease: 'easeInOutCubic'
        },
        cast: [
          {
            slot: 's18_anjana_apsara_echo',
            char: 'Anjana',
            form: 'apsara',
            action: 'apsara_dance',
            lighting: 'swarglok_divine',
            facing: 1,
            x: [-395, -345],
            y: (p, lt) => -58 + Math.sin(lt * 1.8) * 10,
            scale: 0.80,
            opacity: [0.0, 0.34, 0.26],
            props: { expression: 'blissful_smile', showHalo: true, showPallu: true, auraIntensity: 0.80, actionBlend: 1.0 }
          },
          {
            slot: 's18_anjana_hero',
            char: 'Anjana',
            form: 'kamarupini',
            action: 'graceful_idle',
            lighting: 'meghshikhar_mist',
            facing: -1,
            x: [210, 155],
            y: 0,
            scale: 0.98,
            props: { expression: 'blissful_smile', showPallu: true, showHalo: true, auraIntensity: 0.62, actionBlend: 1.0 }
          }
        ],
        tile: {
          hi: 'माता अंजना का रहस्य',
          en: 'THE MYSTERY OF MATA ANJANA',
          sub: 'Celestial Grace & Unwavering Devotion',
          position: 'top-left',
          startOffset: 2.30,
          duration: 2.85,
          style: 'royal_gold'
        }
      },

      // SHOT 19: Grand Theatrical Title Finale — Divya Janm of Mahabali Hanuman!
      {
        id: 'p1_s19_grand_title_finale',
        label: '19 • Grand Title Card Finale',
        start: 74.65,
        end: 79.60,
        set: 'Gufa',
        mode: 'cliff_launch_ledge',
        setProps: {
          windStrength: 1.12,
          fxIntensity: 1.38,
          showCaveSanctuaryProps: false,
          showCaveVinesAndBoughs: true,
          showWallRelicsAndMoss: true,
          showMorningMistAndWind: true,
          showSunFruitAura: true,
          showMotesAndBirds: true
        },
        transitionIn: { type: 'fade_gold', duration: 0.45 },
        camera: {
          zoom: [1.14, 1.02],
          panX: [0, 0],
          panY: [22, -16],
          ease: 'easeOutCubic'
        },
        cast: [
          {
            slot: 's19_anjana_cradle',
            char: 'Anjana',
            form: 'kamarupini',
            action: 'cradle_baby',
            lighting: 'ocean_sunset',
            facing: 1,
            x: [-385, -345],
            y: 0,
            scale: 0.90,
            props: { expression: 'maternal_love', showBabyBundle: true, showPallu: true, showHalo: true, auraIntensity: 0.55, actionBlend: 1.0 }
          },
          {
            slot: 's19_hanuman_glory',
            char: 'Hanuman',
            action: 'heroic_idle',
            lighting: 'divine_awakening',
            facing: -1,
            x: [390, 345],
            y: 0,
            scale: 0.96,
            props: { expression: 'awakened', showGada: true, showAngavastram: true, showKeshbandh: true, auraIntensity: 0.84, actionBlend: 1.0 }
          }
        ],
        onOverlay(ctx, localT, p, engine) {
          // Theatrical Metallic-Gold Chapter Title Crest floating in clear upper-center sky!
          if (!engine || !engine._cleanThumbnailMode) {
            const titleIn = smoothstep(0.28, 1.15, localT);
            const titleOut = 1 - smoothstep(4.40, 4.92, localT);
            const ta = titleIn * titleOut;
            if (ta > 0.01) {
              const barH = (engine && engine.letterbox239) ? 124 : 0;
              const cy = barH + 178;

              ctx.save();
              ctx.globalAlpha = ta;
              ctx.translate(W * 0.5, cy + (1 - titleIn) * 18);

              // Soft luminous backing mist so gold typography reads cleanly over crimson sun
              drawGlow(ctx, 0, 8, 440, [
                [0.0, 'rgba(12, 10, 22, 0.72)'],
                [0.55, 'rgba(12, 10, 22, 0.36)'],
                [1.0, 'rgba(12, 10, 22, 0)']
              ]);

              // Eyebrow scripture line
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.font = '700 22px "Noto Sans Devanagari", "Segoe UI", sans-serif';
              ctx.fillStyle = '#F7C95C';
              ctx.fillText('श्रीमद् वाल्मीकि रामायण  •  अध्याय ०१', 0, -64);

              // Ornate expanding gold filigree divider above main title
              const lineW = 360 * titleIn;
              const divG = ctx.createLinearGradient(-lineW, 0, lineW, 0);
              divG.addColorStop(0.0, 'rgba(245, 196, 94, 0)');
              divG.addColorStop(0.5, 'rgba(255, 232, 148, 0.92)');
              divG.addColorStop(1.0, 'rgba(245, 196, 94, 0)');
              ctx.strokeStyle = divG;
              ctx.lineWidth = 2.0;
              ctx.beginPath();
              ctx.moveTo(-lineW, -38);
              ctx.lineTo(lineW, -38);
              ctx.stroke();

              // Main Metallic-Gold Hindi Epic Title
              ctx.font = '800 54px "Noto Serif Devanagari", "Noto Sans Devanagari", Georgia, serif';
              ctx.shadowColor = 'rgba(0, 0, 0, 0.90)';
              ctx.shadowBlur = 18;
              ctx.shadowOffsetY = 4;
              ctx.lineWidth = 5.0;
              ctx.strokeStyle = '#240E04';
              ctx.lineJoin = 'round';
              const mainTitle = 'माता अंजना और महाबली हनुमान का दिव्य जन्म';
              ctx.strokeText(mainTitle, 0, 12);

              const tGrad = ctx.createLinearGradient(-460, -20, 460, 40);
              tGrad.addColorStop(0.0, '#E8921E');
              tGrad.addColorStop(0.28, '#FFF4CC');
              tGrad.addColorStop(0.52, '#FFD24C');
              tGrad.addColorStop(0.78, '#FFF0B8');
              tGrad.addColorStop(1.0, '#E38418');
              ctx.fillStyle = tGrad;
              ctx.fillText(mainTitle, 0, 12);

              // English Documentary Subtitle
              ctx.shadowBlur = 10;
              ctx.font = '700 22px Georgia, "Times New Roman", serif';
              ctx.fillStyle = '#F2E7CF';
              ctx.fillText('MATA ANJANA  &  THE DIVINE BIRTH OF MAHABALI HANUMAN', 0, 68);

              // Lower delicate gold diamond-spark flourish
              ctx.shadowBlur = 0;
              ctx.strokeStyle = divG;
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(-lineW * 0.72, 98);
              ctx.lineTo(lineW * 0.72, 98);
              ctx.stroke();
              ctx.fillStyle = '#FFE488';
              ctx.beginPath();
              ctx.moveTo(0, 91); ctx.lineTo(7, 98); ctx.lineTo(0, 105); ctx.lineTo(-7, 98);
              ctx.closePath();
              ctx.fill();

              ctx.restore();
            }
          }

          // Smooth resonant cinema fade-to-black tail for seamless Part 1 -> Part 2 transition
          const fadeOutTail = smoothstep(4.45, 4.95, localT);
          if (fadeOutTail > 0.005) {
            ctx.save();
            ctx.fillStyle = `rgba(5, 6, 10, ${fadeOutTail})`;
            ctx.fillRect(0, 0, W, H);
            ctx.restore();
          }
        }
      }
    ],

    // ------------------------------------------------------------------------
    // EXACT MILLISECOND-SYNCED BILINGUAL CAPTIONS (EXACT HINDI + CINEMATIC EN)
    // ------------------------------------------------------------------------
    captions: [
      {
        start: 0.00,
        end: 3.48,
        speaker: 'NARRATOR',
        hi: 'क्या आप जानते हैं कि महाबली हनुमान की माता अंजना...',
        en: 'Did you know that Mata Anjana, the mother of Mahabali Hanuman...'
      },
      {
        start: 3.68,
        end: 6.82,
        speaker: 'NARRATOR',
        hi: 'असल में स्वर्गलोक की सबसे सुंदर अप्सरा थीं?',
        en: 'was actually the most radiant Apsara of Swarglok?'
      },
      {
        start: 7.18,
        end: 10.75,
        speaker: 'NARRATOR',
        hi: 'आखिर एक श्राप ने कैसे स्वर्ग की उस दिव्य अप्सरा को',
        en: 'How did a single curse transform that celestial nymph of heaven'
      },
      {
        start: 10.75,
        end: 12.55,
        speaker: 'NARRATOR',
        hi: 'धरती पर वानरी बना दिया?',
        en: 'into a Vanari upon the earth?'
      },
      {
        start: 12.85,
        end: 17.02,
        speaker: 'NARRATOR',
        hi: 'और कैसे एक शांत पर्वत की चोटी पर घटी एक अलौकिक घटना ने...',
        en: 'And how did an extraordinary event atop a serene mountain peak...'
      },
      {
        start: 17.32,
        end: 21.85,
        speaker: 'NARRATOR',
        hi: 'तीनों लोकों के सबसे शक्तिशाली योद्धा के जन्म का मार्ग प्रशस्त किया?',
        en: 'pave the way for the birth of the mightiest warrior in all three worlds?'
      },
      {
        start: 22.52,
        end: 27.42,
        speaker: 'NARRATOR',
        hi: 'जब भी संसार में भक्ति, शक्ति, बुद्धि और समर्पण की बात होती है,',
        en: 'Whenever the world speaks of devotion, strength, wisdom, and surrender,'
      },
      {
        start: 27.60,
        end: 30.92,
        speaker: 'NARRATOR',
        hi: 'तो सबसे पहले एक ही महान नाम स्मरण होता है —',
        en: 'one supreme name rises above all others —'
      },
      {
        start: 31.18,
        end: 33.15,
        speaker: 'NARRATOR',
        hi: 'महाबली हनुमान।',
        en: 'Mahabali Hanuman.'
      },
      {
        start: 33.36,
        end: 35.38,
        speaker: 'NARRATOR',
        hi: 'जिनकी शक्ति अतुलनीय थी,',
        en: 'Whose might was beyond compare,'
      },
      {
        start: 35.56,
        end: 37.90,
        speaker: 'NARRATOR',
        hi: 'जिनकी गति स्वयं पवन के समान थी,',
        en: 'whose speed rivaled the wind itself,'
      },
      {
        start: 38.10,
        end: 42.60,
        speaker: 'NARRATOR',
        hi: 'और जिनकी विद्वत्ता के सामने बड़े-बड़े ज्ञानी भी नतमस्तक हो जाते थे।',
        en: 'and before whose profound wisdom even the greatest sages bowed in awe.'
      },
      {
        start: 43.22,
        end: 47.32,
        speaker: 'NARRATOR',
        hi: 'लेकिन क्या आपने कभी सोचा है कि इस महाबली के जीवन की असली कथा...',
        en: 'Yet have you ever wondered that the true story of this mighty hero...'
      },
      {
        start: 47.50,
        end: 50.92,
        speaker: 'NARRATOR',
        hi: 'स्वयं उनके जन्म से भी बहुत पहले आरंभ हो चुकी थी?',
        en: 'had begun long before his own birth?'
      },
      {
        start: 51.32,
        end: 55.12,
        speaker: 'NARRATOR',
        hi: 'और इससे भी बड़ा रहस्य यह है कि एक समय ऐसा भी था,',
        en: 'And an even greater mystery is that there once came a time,'
      },
      {
        start: 55.26,
        end: 60.52,
        speaker: 'NARRATOR',
        hi: 'जब स्वयं महाबली हनुमान अपने इस दिव्य जन्म और अपनी असीम शक्तियों को भूलकर,',
        en: 'when Mahabali Hanuman himself forgot his divine birth and boundless powers,'
      },
      {
        start: 60.66,
        end: 63.85,
        speaker: 'NARRATOR',
        hi: 'समुद्र के किनारे बिल्कुल शांत बैठे थे।',
        en: 'sitting completely silent by the edge of the vast ocean.'
      },
      {
        start: 64.42,
        end: 69.30,
        speaker: 'NARRATOR',
        hi: 'आज हम श्रीमद् वाल्मीकि रामायण के किष्किंधा कांड और उत्तर कांड में वर्णित',
        en: 'Today we uncover the authentic account from the Kishkindha and Uttara Kanda of Shrimad Valmiki Ramayana,'
      },
      {
        start: 69.30,
        end: 71.75,
        speaker: 'NARRATOR',
        hi: 'उस प्रमाणिक और अद्भुत कथा को जानेंगे —',
        en: 'a timeless and awe-inspiring chronicle —'
      },
      {
        start: 71.92,
        end: 74.70,
        speaker: 'NARRATOR',
        hi: 'जिसमें छिपा है माता अंजना का रहस्य',
        en: 'within which lies the secret of Mata Anjana'
      },
      {
        start: 74.70,
        end: 78.75,
        speaker: 'NARRATOR',
        hi: 'और महाबली हनुमान के दिव्य जन्म की संपूर्ण गाथा।',
        en: 'and the complete saga of Mahabali Hanuman’s divine birth.'
      }
    ]
  };

  if (global.MythicStudio && typeof global.MythicStudio.registerPart === 'function') {
    global.MythicStudio.registerPart(Part1Timeline);
  } else {
    global.MythicStudio = global.MythicStudio || {};
    global.MythicStudio.Parts = global.MythicStudio.Parts || {};
    global.MythicStudio.Parts[Part1Timeline.id] = Part1Timeline;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Part1Timeline;
  }
})(typeof window !== 'undefined' ? window : globalThis);