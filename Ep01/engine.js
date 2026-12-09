/**
 * ============================================================================
 * THE UNTOLD VERSE — UNIVERSAL DIVYA CINEMA ENGINE (v4.0 STUDIO-MASTER)
 * File: engine.js
 * ============================================================================
 * 100% Project-Agnostic 2.5D Multiplane Cinema Director, Hybrid Cloud+Synth
 * Audio Mixer, RMS Lip-Sync, 5-Style Subtitles + .SRT, Bilingual Mythic Tiles,
 * Built-In 4K Vector Brand Emblem ("THE UNTOLD VERSE") & Pure RAM-Flushing
 * H.264 + AAC-LC .MP4 / 48kHz WAV Stem Exporter.
 *
 * Compatible with PC Chrome, Xiaomi Pad 6 & Mobile Browsers (60fps Export).
 * Zero Hardcoded Episode Dependencies — Auto-Discovers window.MythicStudio!
 * ============================================================================
 */

(function (global) {
  'use strict';

  const BASE_W = 1920;
  const BASE_H = 1080;

  // --------------------------------------------------------------------------
  // 1. UNIVERSAL REGISTRY & DETERMINISTIC MATH + EASING TOOLKIT
  // --------------------------------------------------------------------------
  const MythicStudio = (global.MythicStudio = global.MythicStudio || {});
  MythicStudio.Sets = MythicStudio.Sets || {};
  MythicStudio.Characters = MythicStudio.Characters || {};
  MythicStudio.Parts = MythicStudio.Parts || {};

  MythicStudio.registerPart = function (partDef) {
    if (!partDef || !partDef.id) return;
    MythicStudio.Parts[partDef.id] = partDef;
    if (typeof CustomEvent !== 'undefined' && global.dispatchEvent) {
      global.dispatchEvent(new CustomEvent('mythicstudio:part-registered', { detail: partDef }));
    }
  };

  const MathU = {
    clamp(v, mn, mx) { return v < mn ? mn : v > mx ? mx : v; },
    lerp(a, b, t) { return a + (b - a) * t; },
    hash(n) {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
      return s - Math.floor(s);
    },
    ease(type, t) {
      const x = MathU.clamp(t, 0, 1);
      switch (type) {
        case 'linear':         return x;
        case 'easeInQuad':     return x * x;
        case 'easeOutQuad':    return 1 - (1 - x) * (1 - x);
        case 'easeInOutQuad':  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        case 'easeInCubic':    return x * x * x;
        case 'easeOutCubic':   return 1 - Math.pow(1 - x, 3);
        case 'easeInOutSine':  return -(Math.cos(Math.PI * x) - 1) / 2;
        case 'easeOutExpo':    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
        case 'easeInOutCubic':
        default:               return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
      }
    },
    evalTrack(spec, progress, localT, fallback = 0) {
      if (spec === undefined || spec === null) return fallback;
      if (typeof spec === 'function') return spec(progress, localT);
      if (Array.isArray(spec)) {
        if (spec.length === 0) return fallback;
        if (spec.length === 1) return spec[0];
        if (spec.length === 2) return MathU.lerp(spec[0], spec[1], progress);
        // Multi-keyframe uniform interpolation
        const seg = progress * (spec.length - 1);
        const i = Math.min(spec.length - 2, Math.floor(seg));
        return MathU.lerp(spec[i], spec[i + 1], seg - i);
      }
      return Number(spec);
    }
  };

  // --------------------------------------------------------------------------
  // 2. EXACT 15 GITHUB CLOUD SFX MANIFEST + 8 PROCEDURAL WEB AUDIO SYNTHS
  // --------------------------------------------------------------------------
  const DEFAULT_CLOUD_SFX_URL = 'https://theuntoldverse.github.io/untold-verse-sfx/sfx/';

  const CLOUD_SFX_FILES = [
    'sfx_celestial_chime.mp3',
    'sfx_curse_dark.mp3',
    'sfx_divine_stillness.mp3',
    'sfx_footsteps_stone.mp3',
    'sfx_garuda_swoop.mp3',
    'sfx_magic_morph.mp3',
    'sfx_mountain_wind.mp3',
    'sfx_nagada_war.mp3',
    'sfx_ocean_ambience.mp3',
    'sfx_sonic_leap.mp3',
    'sfx_sub_boom.mp3',
    'sfx_temple_bell.mp3',
    'sfx_vajra_thunder.mp3',
    'sfx_whoosh_whip.mp3',
    'sfx_wind_gust_silk.mp3'
  ];

  const BUILTIN_SYNTH_KEYS = [
    'synth_fire_crackle',
    'synth_river_brook',
    'synth_birds_dawn',
    'synth_tanpura_drone',
    'synth_shankh_conch',
    'synth_heartbeat_tension',
    'synth_vayu_breath_halt',
    'synth_golden_birth_chime'
  ];

  // --------------------------------------------------------------------------
  // 3. HYBRID AUDIO ENGINE (CLOUD SFX + LOCAL OVERRIDE + 8 SYNTHS + AUTO-DUCK
  //    + REAL-TIME PLAYBACK + 48kHz OFFLINE MASTER & SFX-ONLY WAV BAKER!)
  // --------------------------------------------------------------------------
  class HybridAudioEngine {
    constructor(logFn) {
      this.log = logFn || function () {};
      this.cloudBaseUrl = DEFAULT_CLOUD_SFX_URL;

      this.liveCtx = null;
      this.sfxBuffers = new Map();     // filename -> AudioBuffer
      this.voBuffers = new Map();      // partId -> AudioBuffer
      this.voWaveforms = new Map();    // partId -> Float32Array (180 peaks)
      this.bgmBuffer = null;
      this.bgmName = '';

      this.voVol = 1.08;
      this.sfxVol = 0.82;
      this.bgmVol = 0.12;
      this.audioEnabled = true;
      this.sfxEnabled = true;
      this.autoDuckBgm = true;

      // Active real-time playback nodes
      this._activeNodes = [];
      this._bgmGainNode = null;
      this._triggeredCues = new Set();
      this._lastLiveTime = -1;
      this._noiseBufferCache = new WeakMap();
    }

    ensureLiveContext() {
      if (!this.liveCtx) {
        const AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) return null;
        this.liveCtx = new AC({ sampleRate: 48000 });
      }
      if (this.liveCtx.state === 'suspended') {
        this.liveCtx.resume().catch(() => {});
      }
      return this.liveCtx;
    }

    async _decodeArrayBuffer(arrBuf) {
      const ctx = this.ensureLiveContext();
      if (!ctx) throw new Error('Web Audio API unavailable');
      return await ctx.decodeAudioData(arrBuf.slice(0));
    }

    getLoadedCloudSfxCount() {
      let c = 0;
      for (const f of CLOUD_SFX_FILES) if (this.sfxBuffers.has(f)) c++;
      return c;
    }

    async fetchCloudSFX(baseUrl, onProgress) {
      const cleanBase = (baseUrl || this.cloudBaseUrl || DEFAULT_CLOUD_SFX_URL).replace(/\/+$/, '') + '/';
      this.cloudBaseUrl = cleanBase;
      let loaded = 0;
      let failed = 0;

      this.log(`☁️ Fetching ${CLOUD_SFX_FILES.length} Cloud SFX from ${cleanBase}...`);

      for (let i = 0; i < CLOUD_SFX_FILES.length; i++) {
        const file = CLOUD_SFX_FILES[i];
        try {
          const resp = await fetch(cleanBase + file, { mode: 'cors' });
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const buf = await resp.arrayBuffer();
          const audioBuf = await this._decodeArrayBuffer(buf);
          this.sfxBuffers.set(file, audioBuf);
          // Also index without .mp3 extension for convenient timeline shorthand!
          this.sfxBuffers.set(file.replace(/\.mp3$/i, ''), audioBuf);
          loaded++;
        } catch (err) {
          failed++;
          this.log(`⚠️ Cloud SFX skipped (${file}): ${err.message} — fallback synth ready`);
        }
        if (onProgress) onProgress(i + 1, CLOUD_SFX_FILES.length, loaded, file);
      }

      this.log(`✅ Cloud SFX ready: ${loaded}/${CLOUD_SFX_FILES.length} MP3s decoded (+${BUILTIN_SYNTH_KEYS.length} Web Audio synths).`);
      return { loaded, total: CLOUD_SFX_FILES.length, failed };
    }

    async loadLocalSFXFiles(fileList) {
      let loaded = 0;
      for (const file of Array.from(fileList || [])) {
        try {
          const arr = await file.arrayBuffer();
          const decoded = await this._decodeArrayBuffer(arr);
          const name = file.name.trim();
          this.sfxBuffers.set(name, decoded);
          this.sfxBuffers.set(name.replace(/\.(mp3|wav|ogg|m4a)$/i, ''), decoded);
          loaded++;
        } catch (err) {
          this.log(`⚠️ Local SFX decode error (${file.name}): ${err.message}`);
        }
      }
      this.log(`📂 Local SFX loaded: ${loaded} file(s). Total SFX cached: ${this.getLoadedCloudSfxCount()}/${CLOUD_SFX_FILES.length}`);
      return loaded;
    }

    async loadPartVO(partId, file) {
      const arr = await file.arrayBuffer();
      const decoded = await this._decodeArrayBuffer(arr);
      this.voBuffers.set(partId, decoded);
      this.voWaveforms.set(partId, this._computeWaveformPeaks(decoded, 180));
      this.log(`🎙️ Loaded VO for [${partId}]: ${file.name} (${decoded.duration.toFixed(2)}s)`);
      return decoded;
    }

    async loadBGMFile(file) {
      const arr = await file.arrayBuffer();
      this.bgmBuffer = await this._decodeArrayBuffer(arr);
      this.bgmName = file.name;
      this.log(`🎶 Attached BGM track: ${file.name} (${this.bgmBuffer.duration.toFixed(1)}s)`);
      return this.bgmBuffer;
    }

    clearBGM() {
      this.bgmBuffer = null;
      this.bgmName = '';
      this.stopAllLive();
      this.log('✕ BGM track cleared.');
    }

    _computeWaveformPeaks(audioBuffer, numBars = 180) {
      const ch = audioBuffer.getChannelData(0);
      const peaks = new Float32Array(numBars);
      const step = Math.max(1, Math.floor(ch.length / numBars));
      let maxPeak = 0.001;
      for (let i = 0; i < numBars; i++) {
        const start = i * step;
        const end = Math.min(ch.length, start + step);
        let sumSq = 0;
        const stride = Math.max(1, Math.floor((end - start) / 64));
        let count = 0;
        for (let k = start; k < end; k += stride) {
          sumSq += ch[k] * ch[k];
          count++;
        }
        const rms = Math.sqrt(sumSq / Math.max(1, count));
        peaks[i] = rms;
        if (rms > maxPeak) maxPeak = rms;
      }
      for (let i = 0; i < numBars; i++) peaks[i] = MathU.clamp(peaks[i] / maxPeak, 0, 1);
      return peaks;
    }

    // Real-time millisecond RMS voice energy for accurate Lip-Sync & Smart Auto-Ducking!
    sampleVOEnergy(partId, timeSec) {
      const buf = this.voBuffers.get(partId);
      if (!buf || timeSec < 0 || timeSec >= buf.duration) return 0;
      const sr = buf.sampleRate;
      const ch = buf.getChannelData(0);
      const center = Math.floor(timeSec * sr);
      const win = Math.floor(sr * 0.032); // 32ms speech window
      const s = Math.max(0, center - win);
      const e = Math.min(ch.length, center + win);
      let sumSq = 0, n = 0;
      for (let i = s; i < e; i += 6) {
        sumSq += ch[i] * ch[i];
        n++;
      }
      const rms = Math.sqrt(sumSq / Math.max(1, n));
      return MathU.clamp(rms * 4.4, 0, 1);
    }

    // Deterministic noise buffer per AudioContext (works in Live & Offline contexts!)
    _getNoiseBuffer(ctx, durationSec = 4.0) {
      let buf = this._noiseBufferCache.get(ctx);
      if (buf && buf.duration >= durationSec) return buf;
      const len = Math.floor(ctx.sampleRate * Math.max(4.0, durationSec));
      buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) {
          d[i] = (MathU.hash(i * 0.37 + c * 911.3) * 2 - 1);
        }
      }
      this._noiseBufferCache.set(ctx, buf);
      return buf;
    }

    // ------------------------------------------------------------------------
    // 8 PROCEDURAL WEB AUDIO GAP-FILLERS (+ SAFE FALLBACKS FOR CLOUD SFX!)
    // Works identically in Live AudioContext AND OfflineAudioContext!
    // ------------------------------------------------------------------------
    scheduleSynthCue(ctx, dest, key, whenSec, gainVal = 0.6, durationSec = 2.4) {
      const t0 = Math.max(ctx.currentTime, whenSec);
      const master = ctx.createGain();
      master.gain.setValueAtTime(MathU.clamp(gainVal, 0, 2.0), t0);
      master.connect(dest);

      const cleanKey = (key || '').replace(/\.mp3$/i, '');

      // Map offline cloud fallback names cleanly onto closest synth
      const resolved = (() => {
        if (BUILTIN_SYNTH_KEYS.includes(cleanKey)) return cleanKey;
        if (cleanKey.includes('bell') || cleanKey.includes('chime')) return 'synth_golden_birth_chime';
        if (cleanKey.includes('boom') || cleanKey.includes('nagada') || cleanKey.includes('thunder')) return 'synth_heartbeat_tension';
        if (cleanKey.includes('wind') || cleanKey.includes('whoosh') || cleanKey.includes('leap') || cleanKey.includes('swoop')) return 'synth_vayu_breath_halt';
        if (cleanKey.includes('ocean')) return 'synth_river_brook';
        return 'synth_tanpura_drone';
      })();

      if (resolved === 'synth_shankh_conch') {
        // Reverberant Vedic Shankh (Conch Shell) Swell!
        const dur = Math.max(2.6, durationSec);
        const freqs = [293.66, 587.33, 880.0]; // D4 + D5 + A5 harmonic richness
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const filt = ctx.createBiquadFilter();
          osc.type = idx === 0 ? 'sawtooth' : 'triangle';
          osc.frequency.setValueAtTime(f * 0.96, t0);
          osc.frequency.exponentialRampToValueAtTime(f, t0 + 0.45);
          osc.frequency.setValueAtTime(f * 1.006, t0 + dur * 0.65);
          osc.frequency.exponentialRampToValueAtTime(f * 0.985, t0 + dur);
          filt.type = 'bandpass'; filt.frequency.value = f * 1.6; filt.Q.value = 2.2;
          const amp = idx === 0 ? 0.34 : (idx === 1 ? 0.22 : 0.10);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(amp, t0 + 0.55);
          g.gain.setValueAtTime(amp * 0.92, t0 + dur * 0.72);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(filt).connect(g).connect(master);
          osc.start(t0); osc.stop(t0 + dur + 0.05);
        });
      } else if (resolved === 'synth_golden_birth_chime') {
        // Radiant Celestial Harp / Temple Bell Arpeggio
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((f, i) => {
          const nt = t0 + i * 0.14;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, nt);
          g.gain.setValueAtTime(0.0001, nt);
          g.gain.linearRampToValueAtTime(0.24 / (1 + i * 0.18), nt + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, nt + 2.2);
          osc.connect(g).connect(master);
          osc.start(nt); osc.stop(nt + 2.25);
        });
      } else if (resolved === 'synth_heartbeat_tension') {
        // Dramatic Suspense Double-Thump Pulse
        for (const [off, peak] of [[0, 0.82], [0.28, 0.56]]) {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(76, t0 + off);
          osc.frequency.exponentialRampToValueAtTime(34, t0 + off + 0.24);
          g.gain.setValueAtTime(0.0001, t0 + off);
          g.gain.linearRampToValueAtTime(peak, t0 + off + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + off + 0.36);
          osc.connect(g).connect(master);
          osc.start(t0 + off); osc.stop(t0 + off + 0.40);
        }
      } else if (resolved === 'synth_vayu_breath_halt') {
        // Eerie Reverse-Suction Cosmic Wind Halt Whoosh!
        const dur = Math.max(1.8, durationSec);
        const src = ctx.createBufferSource();
        src.buffer = this._getNoiseBuffer(ctx, dur);
        const filt = ctx.createBiquadFilter();
        filt.type = 'bandpass'; filt.Q.value = 3.2;
        filt.frequency.setValueAtTime(160, t0);
        filt.frequency.exponentialRampToValueAtTime(1450, t0 + dur * 0.72);
        filt.frequency.exponentialRampToValueAtTime(95, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.55, t0 + dur * 0.68);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(filt).connect(g).connect(master);
        src.start(t0); src.stop(t0 + dur + 0.05);
      } else if (resolved === 'synth_fire_crackle') {
        // Cozy Sacred Havan / Dhuni / Yajna Fire Bed + Gentle Crackle Pops
        const dur = Math.max(2.0, durationSec);
        const src = ctx.createBufferSource();
        src.buffer = this._getNoiseBuffer(ctx, dur);
        src.loop = true;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.24, t0 + 0.3);
        g.gain.setValueAtTime(0.24, t0 + Math.max(0.35, dur - 0.3));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(lp).connect(g).connect(master);
        src.start(t0); src.stop(t0 + dur + 0.05);

        const pops = Math.min(18, Math.floor(dur * 3.5));
        for (let p = 0; p < pops; p++) {
          const pt = t0 + MathU.hash(p * 17 + 3) * (dur - 0.1);
          const popSrc = ctx.createBufferSource();
          popSrc.buffer = this._getNoiseBuffer(ctx, 0.05);
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2200;
          const pg = ctx.createGain();
          pg.gain.setValueAtTime(0.25, pt);
          pg.gain.exponentialRampToValueAtTime(0.0001, pt + 0.035);
          popSrc.connect(hp).connect(pg).connect(master);
          popSrc.start(pt); popSrc.stop(pt + 0.04);
        }
      } else if (resolved === 'synth_river_brook') {
        // Tranquil Tamasa River / Mountain Forest Brook Water Flow
        const dur = Math.max(2.5, durationSec);
        const src = ctx.createBufferSource();
        src.buffer = this._getNoiseBuffer(ctx, dur);
        src.loop = true;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 820; bp.Q.value = 0.7;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.26, t0 + 0.5);
        g.gain.setValueAtTime(0.26, t0 + Math.max(0.55, dur - 0.5));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(bp).connect(g).connect(master);
        src.start(t0); src.stop(t0 + dur + 0.05);
      } else if (resolved === 'synth_birds_dawn') {
        // Gentle Dawn Woodland Birdsong Chirps
        const chirps = Math.min(8, Math.max(2, Math.floor(durationSec * 1.4)));
        for (let c = 0; c < chirps; c++) {
          const ct = t0 + MathU.hash(c * 23 + 7) * Math.max(0.2, durationSec - 0.35);
          const f0 = 2400 + MathU.hash(c * 11) * 1400;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f0, ct);
          osc.frequency.exponentialRampToValueAtTime(f0 * 1.32, ct + 0.07);
          osc.frequency.exponentialRampToValueAtTime(f0 * 0.92, ct + 0.16);
          g.gain.setValueAtTime(0.0001, ct);
          g.gain.linearRampToValueAtTime(0.14, ct + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, ct + 0.18);
          osc.connect(g).connect(master);
          osc.start(ct); osc.stop(ct + 0.20);
        }
      } else {
        // synth_tanpura_drone: Meditative Indian Sa-Pa-Sa Spiritual Bed
        const dur = Math.max(3.0, durationSec);
        for (const [f, amp] of [[130.81, 0.22], [196.00, 0.15], [261.63, 0.14]]) {
          const osc = ctx.createOscillator();
          const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f * 3.2;
          const g = ctx.createGain();
          osc.type = 'sawtooth'; osc.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(amp, t0 + 0.8);
          g.gain.setValueAtTime(amp, t0 + Math.max(0.85, dur - 0.8));
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(lp).connect(g).connect(master);
          osc.start(t0); osc.stop(t0 + dur + 0.05);
        }
      }
    }

    // ------------------------------------------------------------------------
    // LIVE REAL-TIME PLAYBACK SCHEDULER (VO + BGM + AMBIENCE + ONE-SHOT SFX)
    // ------------------------------------------------------------------------
    stopAllLive() {
      for (const node of this._activeNodes) {
        try { node.stop(); } catch (_) {}
        try { node.disconnect(); } catch (_) {}
      }
      this._activeNodes = [];
      this._bgmGainNode = null;
      this._triggeredCues.clear();
      this._lastLiveTime = -1;
    }

    startLivePlayback(partDef, startSec, syncOffsetSec = 0) {
      this.stopAllLive();
      if (!partDef) return;
      const ctx = this.ensureLiveContext();
      if (!ctx) return;

      const now = ctx.currentTime + 0.02;

      // 1. Voiceover Track (shifted by Audio Sync Offset!)
      if (this.audioEnabled) {
        const voBuf = this.voBuffers.get(partDef.id);
        if (voBuf) {
          const voTime = startSec - syncOffsetSec;
          const src = ctx.createBufferSource();
          src.buffer = voBuf;
          const g = ctx.createGain();
          g.gain.value = this.voVol;
          src.connect(g).connect(ctx.destination);
          if (voTime >= 0 && voTime < voBuf.duration) {
            src.start(now, voTime);
          } else if (voTime < 0) {
            src.start(now - voTime, 0);
          }
          this._activeNodes.push(src);
        }

        // 2. Looping Custom BGM Track (with Live Auto-Duck Gain Node!)
        if (this.bgmBuffer && this.bgmVol > 0.001) {
          const bSrc = ctx.createBufferSource();
          bSrc.buffer = this.bgmBuffer;
          bSrc.loop = true;
          const bGain = ctx.createGain();
          bGain.gain.value = this.bgmVol;
          bSrc.connect(bGain).connect(ctx.destination);
          bSrc.start(now, startSec % Math.max(0.1, this.bgmBuffer.duration));
          this._bgmGainNode = bGain;
          this._activeNodes.push(bSrc);
        }
      }

      // 3. Continuous Ambience Beds Defined in Part
      if (this.sfxEnabled && Array.isArray(partDef.ambience)) {
        for (const amb of partDef.ambience) {
          const aStart = amb.start || 0;
          const aEnd = amb.end || partDef.defaultDuration || 90;
          if (aEnd <= startSec) continue;
          const delay = Math.max(0, aStart - startSec);
          const playDur = aEnd - Math.max(startSec, aStart);
          const buf = this.sfxBuffers.get(amb.sfx) || this.sfxBuffers.get((amb.sfx || '').replace(/\.mp3$/i, ''));
          const gainVal = (amb.gain !== undefined ? amb.gain : 0.25) * this.sfxVol;

          if (buf) {
            const src = ctx.createBufferSource();
            src.buffer = buf;
            src.loop = true;
            const g = ctx.createGain();
            const t0 = now + delay;
            const fi = Math.min(amb.fadeIn || 0.8, playDur * 0.4);
            const fo = Math.min(amb.fadeOut || 0.8, playDur * 0.4);
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(Math.max(0.0001, gainVal), t0 + fi);
            g.gain.setValueAtTime(Math.max(0.0001, gainVal), t0 + Math.max(fi, playDur - fo));
            g.gain.linearRampToValueAtTime(0.0001, t0 + playDur);
            src.connect(g).connect(ctx.destination);
            src.start(t0, (Math.max(0, startSec - aStart)) % Math.max(0.1, buf.duration));
            src.stop(t0 + playDur + 0.05);
            this._activeNodes.push(src);
          } else {
            this.scheduleSynthCue(ctx, ctx.destination, amb.sfx, now + delay, gainVal, playDur);
          }
        }
      }

      // Pre-mark cues already passed before startSec so seeking doesn't replay old hits
      if (Array.isArray(partDef.sfxCues)) {
        partDef.sfxCues.forEach((cue, idx) => {
          if (cue.time < startSec - 0.06) this._triggeredCues.add(`${partDef.id}_${idx}`);
        });
      }
      this._lastLiveTime = startSec;
    }

    tickLiveAudio(partDef, currentSec, isSpeakingNow) {
      if (!this.liveCtx || !partDef) return;
      const now = this.liveCtx.currentTime;

      // Smooth Live Smart Auto-Ducking (-6dB while Narrator or Character speaks!)
      if (this._bgmGainNode) {
        const duckFactor = (this.autoDuckBgm && isSpeakingNow) ? 0.48 : 1.0;
        const target = this.audioEnabled ? (this.bgmVol * duckFactor) : 0;
        this._bgmGainNode.gain.setTargetAtTime(target, now, isSpeakingNow ? 0.09 : 0.24);
      }

      // Trigger One-Shot Action SFX Cues Sample-Accurately!
      if (this.sfxEnabled && Array.isArray(partDef.sfxCues)) {
        partDef.sfxCues.forEach((cue, idx) => {
          const uid = `${partDef.id}_${idx}`;
          if (this._triggeredCues.has(uid)) return;
          if (currentSec >= cue.time && currentSec - cue.time < 0.35) {
            this._triggeredCues.add(uid);
            const gVal = (cue.gain !== undefined ? cue.gain : 0.8) * this.sfxVol;
            const buf = this.sfxBuffers.get(cue.sfx) || this.sfxBuffers.get((cue.sfx || '').replace(/\.mp3$/i, ''));
            if (buf) {
              const src = this.liveCtx.createBufferSource();
              src.buffer = buf;
              if (cue.rate) src.playbackRate.value = cue.rate;
              const g = this.liveCtx.createGain();
              g.gain.value = gVal;
              src.connect(g).connect(this.liveCtx.destination);
              src.start(now);
              this._activeNodes.push(src);
            } else {
              this.scheduleSynthCue(this.liveCtx, this.liveCtx.destination, cue.sfx, now, gVal, cue.duration || 2.0);
            }
          }
        });
      }
      this._lastLiveTime = currentSec;
    }

    // ------------------------------------------------------------------------
    // OFFLINE 48kHz STEREO AUDIO BAKER (MASTER MIX & SFX-ONLY STEM!)
    // Pre-bakes exact millisecond VO + Cloud SFX + Synths + Auto-Ducked BGM!
    // ------------------------------------------------------------------------
    async renderOfflineMix({ segments, startSec = 0, endSec = 10, sfxOnly = false, includeAudio = true, sampleRate = 48000 }) {
      const duration = Math.max(0.1, endSec - startSec);
      const totalFrames = Math.ceil(duration * sampleRate);
      const OAC = global.OfflineAudioContext || global.webkitOfflineAudioContext;
      const offCtx = new OAC(2, totalFrames, sampleRate);

      if (!includeAudio && !sfxOnly) {
        return await offCtx.startRendering();
      }

      // Master Limiter / Compressor so simultaneous VO + Nagada + Vajra NEVER clips!
      const comp = offCtx.createDynamicsCompressor();
      comp.threshold.value = -3.0;
      comp.knee.value = 12;
      comp.ratio.value = 4;
      comp.attack.value = 0.005;
      comp.release.value = 0.14;
      comp.connect(offCtx.destination);

      // Track speech windows across the rendered slice for smooth Offline Auto-Ducking!
      const speechWindows = [];

      for (const seg of segments) {
        const part = seg.part;
        const segOffset = seg.movieStart - startSec; // maps part time 0 -> offline timeline time
        const segEnd = seg.movieEnd - startSec;
        if (segEnd <= 0 || segOffset >= duration) continue;

        const syncOff = seg.syncOffset || 0;

        // 1. Voiceover Track (Skipped in SFX-Only Stem!)
        if (!sfxOnly && this.audioEnabled) {
          const voBuf = this.voBuffers.get(part.id);
          if (voBuf) {
            const voGlobalStart = segOffset + syncOff;
            const src = offCtx.createBufferSource();
            src.buffer = voBuf;
            const g = offCtx.createGain();
            g.gain.value = this.voVol;
            src.connect(g).connect(comp);
            if (voGlobalStart >= 0) {
              src.start(voGlobalStart, 0, Math.min(voBuf.duration, duration - voGlobalStart));
            } else {
              const cut = -voGlobalStart;
              if (cut < voBuf.duration) src.start(0, cut, Math.min(voBuf.duration - cut, duration));
            }
          }
          // Record speech windows from captions for crisp BGM auto-ducking
          if (Array.isArray(part.captions)) {
            for (const cap of part.captions) {
              const cs = segOffset + cap.start + syncOff;
              const ce = segOffset + cap.end + syncOff;
              if (ce > 0 && cs < duration) speechWindows.push([Math.max(0, cs), Math.min(duration, ce)]);
            }
          }
        }

        // 2. Continuous Ambience Beds (Included in BOTH Master & SFX-Only Stem!)
        if ((sfxOnly || this.sfxEnabled) && Array.isArray(part.ambience)) {
          for (const amb of part.ambience) {
            const aS = segOffset + (amb.start || 0);
            const aE = segOffset + (amb.end || seg.duration);
            const cS = Math.max(0, aS), cE = Math.min(duration, aE);
            if (cE <= cS) continue;
            const playDur = cE - cS;
            const gVal = (amb.gain !== undefined ? amb.gain : 0.25) * this.sfxVol;
            const buf = this.sfxBuffers.get(amb.sfx) || this.sfxBuffers.get((amb.sfx || '').replace(/\.mp3$/i, ''));

            if (buf) {
              const src = offCtx.createBufferSource();
              src.buffer = buf; src.loop = true;
              const g = offCtx.createGain();
              const fi = Math.min(amb.fadeIn || 0.8, playDur * 0.4);
              const fo = Math.min(amb.fadeOut || 0.8, playDur * 0.4);
              g.gain.setValueAtTime(0.0001, cS);
              g.gain.linearRampToValueAtTime(Math.max(0.0001, gVal), cS + fi);
              g.gain.setValueAtTime(Math.max(0.0001, gVal), cE - fo);
              g.gain.linearRampToValueAtTime(0.0001, cE);
              src.connect(g).connect(comp);
              src.start(cS, Math.max(0, cS - aS) % Math.max(0.1, buf.duration), playDur);
            } else {
              this.scheduleSynthCue(offCtx, comp, amb.sfx, cS, gVal, playDur);
            }
          }
        }

        // 3. One-Shot Action SFX Cues (Included in BOTH Master & SFX-Only Stem!)
        if ((sfxOnly || this.sfxEnabled) && Array.isArray(part.sfxCues)) {
          for (const cue of part.sfxCues) {
            const ct = segOffset + cue.time;
            if (ct < -0.5 || ct >= duration) continue;
            const gVal = (cue.gain !== undefined ? cue.gain : 0.8) * this.sfxVol;
            const buf = this.sfxBuffers.get(cue.sfx) || this.sfxBuffers.get((cue.sfx || '').replace(/\.mp3$/i, ''));
            if (buf) {
              const src = offCtx.createBufferSource();
              src.buffer = buf;
              if (cue.rate) src.playbackRate.value = cue.rate;
              const g = offCtx.createGain();
              g.gain.value = gVal;
              src.connect(g).connect(comp);
              if (ct >= 0) src.start(ct);
              else if (-ct < buf.duration) src.start(0, -ct);
            } else if (ct >= 0) {
              this.scheduleSynthCue(offCtx, comp, cue.sfx, ct, gVal, cue.duration || 2.0);
            }
          }
        }
      }

      // 4. Custom BGM Track with Precision Smart Auto-Duck Automation (Skipped in SFX-Only Stem!)
      if (!sfxOnly && this.audioEnabled && this.bgmBuffer && this.bgmVol > 0.001) {
        const bSrc = offCtx.createBufferSource();
        bSrc.buffer = this.bgmBuffer;
        bSrc.loop = true;
        const bGain = offCtx.createGain();
        const baseG = this.bgmVol;
        bGain.gain.setValueAtTime(baseG, 0);

        if (this.autoDuckBgm && speechWindows.length > 0) {
          // Merge overlapping speech windows
          speechWindows.sort((a, b) => a[0] - b[0]);
          const merged = [speechWindows[0]];
          for (let i = 1; i < speechWindows.length; i++) {
            const last = merged[merged.length - 1];
            if (speechWindows[i][0] <= last[1] + 0.35) last[1] = Math.max(last[1], speechWindows[i][1]);
            else merged.push(speechWindows[i]);
          }
          const duckG = baseG * 0.48; // ~ -6.3dB smooth ducking!
          for (const [ws, we] of merged) {
            const pre = Math.max(0, ws - 0.14);
            const post = Math.min(duration, we + 0.32);
            bGain.gain.setValueAtTime(baseG, pre);
            bGain.gain.linearRampToValueAtTime(duckG, ws + 0.06);
            bGain.gain.setValueAtTime(duckG, we);
            bGain.gain.linearRampToValueAtTime(baseG, post);
          }
        }

        bSrc.connect(bGain).connect(comp);
        bSrc.start(0, startSec % Math.max(0.1, this.bgmBuffer.duration), duration);
      }

      return await offCtx.startRendering();
    }

    // Encode AudioBuffer to Standard 48kHz 16-bit PCM Stereo .WAV Blob
    encodeAudioBufferToWAV(audioBuffer) {
      const numCh = Math.min(2, audioBuffer.numberOfChannels);
      const sampleRate = audioBuffer.sampleRate;
      const len = audioBuffer.length;
      const dataBytes = len * numCh * 2;
      const buffer = new ArrayBuffer(44 + dataBytes);
      const view = new DataView(buffer);

      const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + dataBytes, true);
      writeStr(8, 'WAVE');
      writeStr(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true); // PCM
      view.setUint16(22, numCh, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * numCh * 2, true);
      view.setUint16(32, numCh * 2, true);
      view.setUint16(34, 16, true);
      writeStr(36, 'data');
      view.setUint32(40, dataBytes, true);

      const ch0 = audioBuffer.getChannelData(0);
      const ch1 = numCh > 1 ? audioBuffer.getChannelData(1) : ch0;
      let offset = 44;
      for (let i = 0; i < len; i++) {
        const s0 = MathU.clamp(ch0[i], -1, 1);
        view.setInt16(offset, s0 < 0 ? s0 * 0x8000 : s0 * 0x7FFF, true); offset += 2;
        if (numCh > 1) {
          const s1 = MathU.clamp(ch1[i], -1, 1);
          view.setInt16(offset, s1 < 0 ? s1 * 0x8000 : s1 * 0x7FFF, true); offset += 2;
        }
      }
      return new Blob([buffer], { type: 'audio/wav' });
    }
  }

  // --------------------------------------------------------------------------
  // 4. EXACT 4K VECTOR BRAND RENDERER: "THE UNTOLD VERSE"
  //    Faithfully Reproduces Producer's Channel Emblem & Signature Wordmark!
  // --------------------------------------------------------------------------
  const BrandRenderer = {
    drawEmblem(ctx, cx, cy, r, withDarkBack = true) {
      ctx.save();
      ctx.translate(cx, cy);

      // 1. Optional Deep Midnight Cosmos Circle Backing
      if (withDarkBack) {
        const bg = ctx.createRadialGradient(0, -r * 0.1, r * 0.05, 0, 0, r * 0.94);
        bg.addColorStop(0.0, '#16243D');
        bg.addColorStop(0.65, '#0C1424');
        bg.addColorStop(1.0, '#050912');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.arc(0, 0, r * 0.90, 0, Math.PI * 2); ctx.fill();
      }

      // 2. Outer 24 Alternating Sun-Petal Teeth (12 Golden-Amber + 12 Ivory-Pearl!)
      const petals = 24;
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 - Math.PI * 0.5;
        const isGold = i % 2 === 1;
        ctx.save(); ctx.rotate(a);
        ctx.fillStyle = isGold ? '#F2B418' : '#F8F2DF';
        ctx.beginPath();
        ctx.moveTo(-r * 0.068, -r * 0.91);
        ctx.quadraticCurveTo(0, -r * 1.075, r * 0.068, -r * 0.91);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      // 3. Thick Ivory-to-Champagne-Gold Circular Ring + Fine Espresso Rim
      const ringG = ctx.createLinearGradient(-r, -r, r, r);
      ringG.addColorStop(0.00, '#FFFDF5');
      ringG.addColorStop(0.45, '#F9F0D4');
      ringG.addColorStop(0.85, '#F5DF86');
      ringG.addColorStop(1.00, '#FFF8DF');
      ctx.strokeStyle = ringG;
      ctx.lineWidth = r * 0.125;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.875, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = '#381B09';
      ctx.lineWidth = Math.max(1.2, r * 0.018);
      ctx.beginPath(); ctx.arc(0, 0, r * 0.812, 0, Math.PI * 2); ctx.stroke();

      // 4. Inner Concentric Sacred Orbit Ring with 12 Luminous Ivory-Gold Pearls!
      ctx.strokeStyle = 'rgba(255, 244, 206, 0.72)';
      ctx.lineWidth = Math.max(0.9, r * 0.014);
      ctx.beginPath(); ctx.arc(0, 0, r * 0.745, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FFF3C4';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
        ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.745, Math.sin(a) * r * 0.745, r * 0.022, 0, Math.PI * 2); ctx.fill();
      }

      // 5. Lower Center Sacred Open Ancient Scripture (Granth) + Side Wing Tips!
      // Upturned flanking golden wing-petals behind book pages
      for (const sx of [-1, 1]) {
        const wg = ctx.createLinearGradient(sx * r * 0.2, r * 0.1, sx * r * 0.52, -r * 0.16);
        wg.addColorStop(0.0, '#D47B10'); wg.addColorStop(1.0, '#FCE474');
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.moveTo(sx * r * 0.24, r * 0.20);
        ctx.quadraticCurveTo(sx * r * 0.44, r * 0.04, sx * r * 0.49, -r * 0.14);
        ctx.quadraticCurveTo(sx * r * 0.50, r * 0.06, sx * r * 0.44, r * 0.24);
        ctx.closePath(); ctx.fill();
      }

      // Burnished copper-amber angled hard cover
      const covG = ctx.createLinearGradient(0, r * 0.12, 0, r * 0.48);
      covG.addColorStop(0.0, '#D47412'); covG.addColorStop(1.0, '#7A3004');
      ctx.fillStyle = covG; ctx.strokeStyle = '#3B1604'; ctx.lineWidth = Math.max(1.0, r * 0.016);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.48);
      ctx.lineTo(-r * 0.60, r * 0.34);
      ctx.lineTo(-r * 0.55, r * 0.14);
      ctx.lineTo(0, r * 0.28);
      ctx.lineTo(r * 0.55, r * 0.14);
      ctx.lineTo(r * 0.60, r * 0.34);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Curved glowing ivory-to-gold open parchment pages!
      for (const sx of [-1, 1]) {
        const pgG = ctx.createLinearGradient(0, r * 0.28, sx * r * 0.54, r * 0.12);
        pgG.addColorStop(0.0, '#D99432'); pgG.addColorStop(0.28, '#FFF5CC'); pgG.addColorStop(1.0, '#FEF0B8');
        ctx.fillStyle = pgG;
        ctx.beginPath();
        ctx.moveTo(0, r * 0.38);
        ctx.quadraticCurveTo(sx * r * 0.26, r * 0.26, sx * r * 0.53, r * 0.30);
        ctx.lineTo(sx * r * 0.56, r * 0.11);
        ctx.quadraticCurveTo(sx * r * 0.28, r * 0.06, 0, r * 0.24);
        ctx.closePath(); ctx.fill();
      }

      // Central circular ivory-pearl spine clasp ringed in bronze
      ctx.fillStyle = '#F7F1E1'; ctx.strokeStyle = '#6E2E08'; ctx.lineWidth = Math.max(1.2, r * 0.022);
      ctx.beginPath(); ctx.arc(0, r * 0.38, r * 0.052, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // 6. Center Hero 3-Layer Sacred Flame Rising From Scripture Spine!
      const flG = ctx.createLinearGradient(0, -r * 0.46, 0, r * 0.24);
      flG.addColorStop(0.00, '#FFF6A8');
      flG.addColorStop(0.45, '#FFD028');
      flG.addColorStop(0.82, '#F0880A');
      flG.addColorStop(1.00, '#B84E04');
      ctx.fillStyle = flG;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.24);
      ctx.bezierCurveTo(-r * 0.29, r * 0.04, -r * 0.28, -r * 0.28, 0, -r * 0.46);
      ctx.bezierCurveTo( r * 0.28, -r * 0.28,  r * 0.29, r * 0.04, 0, r * 0.24);
      ctx.closePath(); ctx.fill();

      // Inner sleek bronze teardrop flame
      ctx.fillStyle = '#7A2F08';
      ctx.beginPath();
      ctx.moveTo(0, r * 0.18);
      ctx.bezierCurveTo(-r * 0.10, -r * 0.02, -r * 0.09, -r * 0.20, 0, -r * 0.32);
      ctx.bezierCurveTo( r * 0.09, -r * 0.20,  r * 0.10, -r * 0.02, 0, r * 0.18);
      ctx.closePath(); ctx.fill();

      // Pure incandescent ivory-white core flame
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.moveTo(0, r * 0.12);
      ctx.bezierCurveTo(-r * 0.052, -r * 0.02, -r * 0.045, -r * 0.14, 0, -r * 0.22);
      ctx.bezierCurveTo( r * 0.045, -r * 0.14,  r * 0.052, -r * 0.02, 0, r * 0.12);
      ctx.closePath(); ctx.fill();

      // 7. Crown Above Flame Tip: Glowing Celestial Bindu / Sun-Orb!
      const orbY = -r * 0.56;
      const halo = ctx.createRadialGradient(0, orbY, r * 0.05, 0, orbY, r * 0.20);
      halo.addColorStop(0.0, 'rgba(255, 224, 130, 0.78)');
      halo.addColorStop(0.55, 'rgba(218, 152, 54, 0.34)');
      halo.addColorStop(1.0, 'rgba(218, 152, 54, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(0, orbY, r * 0.20, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#EBB026'; ctx.lineWidth = Math.max(1.2, r * 0.022);
      ctx.beginPath(); ctx.arc(0, orbY, r * 0.105, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FFFDF2';
      ctx.beginPath(); ctx.arc(0, orbY, r * 0.072, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    },

    drawWordmark(ctx, x, y, scaleH = 34, align = 'left') {
      ctx.save();
      ctx.translate(x, y);
      ctx.textBaseline = 'alphabetic';

      const mainSize = Math.round(scaleH);
      const topSize = Math.round(scaleH * 0.42);
      ctx.font = `700 ${mainSize}px Georgia, "Times New Roman", serif`;
      const mainText = 'UNTOLD VERSE';
      const wMain = ctx.measureText(mainText).width;
      const xStart = align === 'center' ? -wMain * 0.5 : (align === 'right' ? -wMain : 0);

      // Soft cinema drop shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
      ctx.shadowBlur = Math.max(6, scaleH * 0.28);
      ctx.shadowOffsetY = Math.max(2, scaleH * 0.07);

      // Top "T H E" wide-spaced clean white capitals
      ctx.font = `600 ${topSize}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText('T   H   E', xStart + wMain * 0.5, -mainSize * 0.96);

      // Signature Metallic Copper-Gold-to-Champagne Gradient for "UNTOLD VERSE"
      ctx.font = `700 ${mainSize}px Georgia, "Times New Roman", serif`;
      ctx.textAlign = 'left';
      const grad = ctx.createLinearGradient(xStart, -mainSize, xStart + wMain, 4);
      grad.addColorStop(0.00, '#E88E1A');
      grad.addColorStop(0.24, '#FFF2CC');
      grad.addColorStop(0.50, '#F7CD3C');
      grad.addColorStop(0.72, '#C96410');
      grad.addColorStop(0.90, '#F5CE86');
      grad.addColorStop(1.00, '#FFF0C2');

      ctx.lineWidth = Math.max(1.4, mainSize * 0.055);
      ctx.strokeStyle = '#2B1304';
      ctx.lineJoin = 'round';
      ctx.strokeText(mainText, xStart, 0);
      ctx.fillStyle = grad;
      ctx.fillText(mainText, xStart, 0);

      // Signature Sweeping Curved Flourishes on "U" and "V"!
      const wUntold = ctx.measureText('UNTOLD ').width;
      const wU = ctx.measureText('U').width;
      const wV = ctx.measureText('V').width;
      ctx.strokeStyle = '#2B1304'; ctx.lineWidth = Math.max(1.6, mainSize * 0.075); ctx.lineCap = 'round';
      for (const fx of [xStart + wU * 0.78, xStart + wUntold + wV * 0.76]) {
        ctx.beginPath();
        ctx.moveTo(fx, -mainSize * 0.68);
        ctx.quadraticCurveTo(fx + mainSize * 0.08, -mainSize * 0.95, fx + mainSize * 0.30, -mainSize * 0.92);
        ctx.stroke();
        ctx.strokeStyle = '#F7C142'; ctx.lineWidth = Math.max(1.0, mainSize * 0.042);
        ctx.stroke();
        ctx.strokeStyle = '#2B1304'; ctx.lineWidth = Math.max(1.6, mainSize * 0.075);
      }

      ctx.restore();
      return wMain;
    }
  };

  // --------------------------------------------------------------------------
  // 5. MAIN UNIVERSAL CINEMA ENGINE CLASS
  // --------------------------------------------------------------------------
  class DivyaCinemaEngine {
    constructor(canvas, callbacks = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.callbacks = callbacks;

      this.audio = new HybridAudioEngine((msg) => this.log(msg));

      // Project & Playback State
      this.projectName = 'mahabali_hanuman_ep1';
      this.activePartId = null;
      this.playbackMode = 'single'; // 'single' | 'full_movie'
      this.playing = false;
      this.currentTime = 0;         // current seconds inside single part OR full movie
      this.audioSyncOffsets = {};   // partId -> seconds (-2.0 .. +2.0)

      // Visual & Feature Toggles (Exact Match to Studio Screenshots!)
      this.showTiles = true;
      this.letterbox239 = true;
      this.lipSyncEnabled = true;
      this.showGuides = false;

      // Subtitles State (All 5 Trending Styles + 3/4/5 Wds + HI/EN)
      this.showSubtitles = true;
      this.subLang = 'hi';             // 'hi' | 'en'
      this.subWordsOnScreen = 4;       // 3 | 4 | 5
      this.subStyle = 'karaoke_pill';  // 'karaoke_pill' | 'active_glow' | 'bold_pop' | 'divya_gold' | 'sacred_serif'
      this.captionMicroTrim = 0.0;

      // Brand Watermark State
      this.watermarkEnabled = true;
      this.watermarkStyle = 'logo_text';      // 'logo_text' | 'emblem_only' | 'minimal_text' | 'gold_pill'
      this.watermarkPosition = 'top-right';   // 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
      this.watermarkOpacity = 0.72;
      this.customWatermarkImg = null;

      // Lazy Instance Pools (Strict VRAM Management for Xiaomi Pad 6!)
      this._setPool = new Map();       // setName -> { instance, lastUsed }
      this._charPool = new Map();      // slotKey -> { charName, instance }
      this._lastSceneId = null;
      this._lastFrameTs = 0;
      this._rafId = null;
      this._isExporting = false;
      this._cancelExportFlag = false;
      this._cleanThumbnailMode = false;
    }

    log(msg) {
      if (this.callbacks.onLog) this.callbacks.onLog(msg);
    }

    // ------------------------------------------------------------------------
    // PART DISCOVERY & TIMELINE STITCHING (SINGLE PART & FULL MOVIE)
    // ------------------------------------------------------------------------
    getOrderedParts() {
      const list = Object.values(MythicStudio.Parts || {});
      list.sort((a, b) => (a.order || 99) - (b.order || 99) || String(a.id).localeCompare(String(b.id)));
      return list;
    }

    getPartDuration(part) {
      if (!part) return 0;
      const vo = this.audio.voBuffers.get(part.id);
      const sync = this.audioSyncOffsets[part.id] || 0;
      let maxScene = part.defaultDuration || 0;
      if (Array.isArray(part.scenes)) {
        for (const s of part.scenes) if (s.end > maxScene) maxScene = s.end;
      }
      if (vo) maxScene = Math.max(maxScene, vo.duration + Math.max(0, sync) + 0.35);
      return Math.max(1.0, maxScene);
    }

    getActivePart() {
      if (this.activePartId && MythicStudio.Parts[this.activePartId]) {
        return MythicStudio.Parts[this.activePartId];
      }
      const parts = this.getOrderedParts();
      if (parts.length > 0) {
        this.activePartId = parts[0].id;
        return parts[0];
      }
      return null;
    }

    setActivePart(partId) {
      if (!MythicStudio.Parts[partId]) return;
      this.pause();
      this.activePartId = partId;
      this.currentTime = 0;
      this._lastSceneId = null;
      this.renderFrame();
      if (this.callbacks.onStateChange) this.callbacks.onStateChange();
    }

    getMovieSegments() {
      const parts = this.playbackMode === 'full_movie'
        ? this.getOrderedParts()
        : (this.getActivePart() ? [this.getActivePart()] : []);

      const segments = [];
      let cursor = 0;
      for (const part of parts) {
        const dur = this.getPartDuration(part);
        segments.push({
          part,
          movieStart: cursor,
          movieEnd: cursor + dur,
          duration: dur,
          syncOffset: this.audioSyncOffsets[part.id] || 0
        });
        cursor += dur;
      }
      return { segments, totalDuration: cursor };
    }

    getTotalDuration() {
      return this.getMovieSegments().totalDuration;
    }

    resolveTime(globalT) {
      const { segments, totalDuration } = this.getMovieSegments();
      if (segments.length === 0) return null;
      const t = MathU.clamp(globalT, 0, Math.max(0, totalDuration - 0.0001));
      for (const seg of segments) {
        if (t >= seg.movieStart && t <= seg.movieEnd) {
          return {
            segment: seg,
            part: seg.part,
            partTime: t - seg.movieStart,
            globalTime: t,
            totalDuration
          };
        }
      }
      const last = segments[segments.length - 1];
      return { segment: last, part: last.part, partTime: last.duration, globalTime: totalDuration, totalDuration };
    }

    // ------------------------------------------------------------------------
    // LAZY SET & CHARACTER POOLS (KEEPS XIAOMI PAD 6 VRAM LIGHT!)
    // ------------------------------------------------------------------------
    _getSetInstance(setName) {
      if (!setName || !MythicStudio.Sets[setName]) return null;
      let entry = this._setPool.get(setName);
      if (!entry) {
        const Cls = MythicStudio.Sets[setName];
        entry = { instance: new Cls({}), lastUsed: performance.now() };
        this._setPool.set(setName, entry);

        // Evict oldest unused set caches if > 2 sets active (prevents tablet VRAM bloat!)
        if (this._setPool.size > 2) {
          let oldestKey = null, oldestTs = Infinity;
          for (const [k, v] of this._setPool.entries()) {
            if (k !== setName && v.lastUsed < oldestTs) { oldestTs = v.lastUsed; oldestKey = k; }
          }
          if (oldestKey) {
            const old = this._setPool.get(oldestKey);
            if (old && old.instance && typeof old.instance.invalidateCache === 'function') {
              old.instance.invalidateCache();
              old.instance._farCanvas = null; old.instance._midCanvas = null;
              old.instance._groundCanvas = null; old.instance._foreCanvas = null;
              old.instance._foreCliffCanvas = null; old.instance._forePillarCanvas = null;
              old.instance._cloudSeaCanvas = null;
            }
            this._setPool.delete(oldestKey);
          }
        }
      }
      entry.lastUsed = performance.now();
      return entry.instance;
    }

    _getCharInstance(slotKey, charName) {
      if (!charName || !MythicStudio.Characters[charName]) return null;
      const existing = this._charPool.get(slotKey);
      if (existing && existing.charName === charName) return existing.instance;
      const Cls = MythicStudio.Characters[charName];
      const inst = new Cls({ x: BASE_W * 0.5, y: 936, scale: 0.92, facing: 1 });
      this._charPool.set(slotKey, { charName, instance: inst });
      return inst;
    }

    // ------------------------------------------------------------------------
    // PLAYBACK CONTROLS (ON-DEMAND SCHEDULER — ZERO IDLE GPU BURN!)
    // ------------------------------------------------------------------------
    play() {
      if (this._isExporting) return;
      const total = this.getTotalDuration();
      if (total <= 0) {
        this.log('⚠️ Load at least 1 Part Timeline (.js) before playing.');
        return;
      }
      if (this.currentTime >= total - 0.05) this.currentTime = 0;

      this.playing = true;
      this._lastFrameTs = performance.now();

      const res = this.resolveTime(this.currentTime);
      if (res) {
        this.audio.startLivePlayback(res.part, res.partTime, res.segment.syncOffset);
        this._liveAudioPartId = res.part.id;
      }

      if (this.callbacks.onPlayState) this.callbacks.onPlayState(true);
      this._startLoop();
    }

    pause() {
      this.playing = false;
      this.audio.stopAllLive();
      this._liveAudioPartId = null;
      if (this._rafId) { cancelAnimationFrame(this._rafId); this._rafId = null; }
      if (this.callbacks.onPlayState) this.callbacks.onPlayState(false);
    }

    togglePlay() {
      if (this.playing) this.pause();
      else this.play();
    }

    seek(targetSec) {
      const total = this.getTotalDuration();
      this.currentTime = MathU.clamp(targetSec, 0, Math.max(0, total));
      if (this.playing) {
        const res = this.resolveTime(this.currentTime);
        if (res) {
          this.audio.startLivePlayback(res.part, res.partTime, res.segment.syncOffset);
          this._liveAudioPartId = res.part.id;
        }
      }
      this.renderFrame();
      if (this.callbacks.onTimeUpdate) this.callbacks.onTimeUpdate(this.currentTime, total);
    }

    _startLoop() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      const step = (now) => {
        if (!this.playing || this._isExporting) { this._rafId = null; return; }
        const dt = Math.min(0.05, (now - this._lastFrameTs) / 1000);
        this._lastFrameTs = now;

        const total = this.getTotalDuration();
        this.currentTime += dt;

        if (this.currentTime >= total) {
          this.currentTime = total;
          this.renderFrame();
          if (this.callbacks.onTimeUpdate) this.callbacks.onTimeUpdate(this.currentTime, total);
          this.pause();
          return;
        }

        const res = this.resolveTime(this.currentTime);
        if (res) {
          // Seamless part audio switch in Full Movie playback mode!
          if (this._liveAudioPartId !== res.part.id) {
            this.audio.startLivePlayback(res.part, res.partTime, res.segment.syncOffset);
            this._liveAudioPartId = res.part.id;
            if (this.callbacks.onPartSwitch) this.callbacks.onPartSwitch(res.part.id);
          }
          const speaking = this._computeSpeechActivity(res.part, res.partTime, res.segment.syncOffset).isSpeaking;
          this.audio.tickLiveAudio(res.part, res.partTime, speaking);
        }

        this.renderFrame(dt);
        if (this.callbacks.onTimeUpdate) this.callbacks.onTimeUpdate(this.currentTime, total);
        this._rafId = requestAnimationFrame(step);
      };
      this._rafId = requestAnimationFrame(step);
    }

    // ------------------------------------------------------------------------
    // SPEECH ENERGY & ACTIVE CAPTION ENGINE (RMS LIP-SYNC + 3/4/5 WDS CHUNKING)
    // ------------------------------------------------------------------------
    _computeSpeechActivity(part, partTime, syncOffset = 0) {
      const capTime = partTime - this.captionMicroTrim - syncOffset;
      let activeCap = null;
      if (Array.isArray(part.captions)) {
        for (const c of part.captions) {
          if (capTime >= c.start && capTime <= c.end) { activeCap = c; break; }
        }
      }

      const voEnergy = this.audio.sampleVOEnergy(part.id, partTime - syncOffset);
      let mouthEnergy = voEnergy;

      if (mouthEnergy < 0.02 && activeCap) {
        // Fallback smooth syllable cadence when VO MP3 isn't attached yet
        const rel = capTime - activeCap.start;
        mouthEnergy = 0.25 + 0.65 * Math.pow(Math.sin(rel * 15.5) * 0.5 + 0.5, 1.5);
      }

      const isSpeaking = (voEnergy > 0.08) || (activeCap !== null);
      return { activeCap, capTime, mouthEnergy: MathU.clamp(mouthEnergy, 0, 1), isSpeaking };
    }

    _getChunkedCaptionDisplay(cap, capTime) {
      if (!cap) return null;
      const rawText = (this.subLang === 'en' ? (cap.en || cap.hi) : (cap.hi || cap.en)) || '';
      const words = rawText.trim().split(/\s+/).filter(Boolean);
      if (words.length === 0) return null;

      // Exact per-word timestamps if provided, otherwise syllable-length weighted timings!
      const explicit = this.subLang === 'en' ? cap.wordsEn : cap.wordsHi;
      let timedWords = [];
      if (Array.isArray(explicit) && explicit.length === words.length) {
        timedWords = explicit;
      } else {
        const dur = Math.max(0.15, cap.end - cap.start);
        const weights = words.map(w => Math.max(2, w.replace(/[।.,?!—-]/g, '').length) + (/[।?!]/.test(w) ? 3.5 : (/[,.—]/.test(w) ? 1.8 : 0)));
        const sumW = weights.reduce((a, b) => a + b, 0) || 1;
        let cur = cap.start;
        for (let i = 0; i < words.length; i++) {
          const wd = dur * (weights[i] / sumW);
          timedWords.push({ w: words[i], s: cur, e: cur + wd });
          cur += wd;
        }
      }

      // Split into balanced 3 / 4 / 5 word screen chunks (avoiding ugly 1-word orphans!)
      const chunkSize = this.subWordsOnScreen || 4;
      const chunks = [];
      let idx = 0;
      while (idx < timedWords.length) {
        let take = Math.min(chunkSize, timedWords.length - idx);
        if (timedWords.length - (idx + take) === 1 && take > 2) take--;
        chunks.push(timedWords.slice(idx, idx + take));
        idx += take;
      }

      // Locate active chunk & active word index
      let activeChunk = chunks[chunks.length - 1];
      for (const ch of chunks) {
        if (capTime >= ch[0].s - 0.05 && capTime <= ch[ch.length - 1].e + 0.05) {
          activeChunk = ch;
          break;
        }
      }

      let activeWordIdx = 0;
      for (let i = 0; i < activeChunk.length; i++) {
        if (capTime >= activeChunk[i].s) activeWordIdx = i;
      }

      return { words: activeChunk, activeWordIdx, speaker: cap.speaker || 'NARRATOR' };
    }

    // ------------------------------------------------------------------------
    // MASTER 1920x1080 (AUTO-SCALING UP TO 4K 3840x2160!) FRAME RENDERER
    // ------------------------------------------------------------------------
    renderFrame(dt = 1 / 60, customCtx = null, targetW = BASE_W, targetH = BASE_H, overrideGlobalTime = null) {
      const ctx = customCtx || this.ctx;
      const gTime = overrideGlobalTime !== null ? overrideGlobalTime : this.currentTime;

      ctx.save();
      ctx.setTransform(targetW / BASE_W, 0, 0, targetH / BASE_H, 0, 0);

      const resolved = this.resolveTime(gTime);
      if (!resolved || !resolved.part || !Array.isArray(resolved.part.scenes) || resolved.part.scenes.length === 0) {
        this._drawIdleBrandSlate(ctx, performance.now() / 1000);
        ctx.restore();
        return;
      }

      const { part, partTime, segment } = resolved;
      const scenes = part.scenes;
      let scene = scenes[scenes.length - 1];
      let sceneIdx = scenes.length - 1;
      for (let i = 0; i < scenes.length; i++) {
        if (partTime >= scenes[i].start && partTime <= scenes[i].end) {
          scene = scenes[i];
          sceneIdx = i;
          break;
        }
      }

      if (scene.id !== this._lastSceneId) {
        this._lastSceneId = scene.id;
        if (!this._isExporting && this.callbacks.onSceneChange) {
          this.callbacks.onSceneChange(scene, sceneIdx, part);
        }
      }

      const sceneDur = Math.max(0.05, scene.end - scene.start);
      const localT = MathU.clamp(partTime - scene.start, 0, sceneDur);
      const rawP = MathU.clamp(localT / sceneDur, 0, 1);

      // 1. Compute Multiplane Camera (Zoom, Pan, Shake + Whip Transition!)
      const camCfg = scene.camera || {};
      const camP = MathU.ease(camCfg.ease || 'easeInOutCubic', rawP);
      let zoom = MathU.evalTrack(camCfg.zoom, camP, localT, 1.0);
      let panX = MathU.evalTrack(camCfg.panX, camP, localT, 0);
      let panY = MathU.evalTrack(camCfg.panY, camP, localT, 0);
      const shakeAmp = MathU.evalTrack(camCfg.shake, rawP, localT, 0);
      const shakeX = shakeAmp > 0.005 ? Math.sin(gTime * 46) * 16 * shakeAmp : 0;
      const shakeY = shakeAmp > 0.005 ? Math.cos(gTime * 53) * 12 * shakeAmp : 0;

      // Transition In Calculations
      const tr = scene.transitionIn || null;
      let trOverlayCol = null, trOverlayAlpha = 0;
      if (tr && tr.duration > 0 && localT < tr.duration) {
        const tp = MathU.clamp(localT / tr.duration, 0, 1);
        const inv = 1 - MathU.ease('easeOutCubic', tp);
        if (tr.type === 'fade_black') { trOverlayCol = '#000000'; trOverlayAlpha = inv; }
        else if (tr.type === 'fade_gold') { trOverlayCol = '#F5C45E'; trOverlayAlpha = inv * 0.85; }
        else if (tr.type === 'fade_white') { trOverlayCol = '#FFFFFF'; trOverlayAlpha = inv * 0.9; }
        else if (tr.type === 'whip_left') { panX += inv * 140; zoom += inv * 0.06; }
        else if (tr.type === 'whip_right') { panX -= inv * 140; zoom += inv * 0.06; }
      }

      const cam = { zoom, panX, panY, shakeX, shakeY };

      // 2. Render Active 8-Layer Multiplane Set (PASS 1: Layers 1–6 Behind Characters)
      const setInst = this._getSetInstance(scene.set);
      let groundY = 936;
      let autoCharLighting = null;

      if (setInst) {
        if (scene.mode && typeof setInst.setMode === 'function') setInst.setMode(scene.mode);
        if (scene.setProps) {
          for (const [k, v] of Object.entries(scene.setProps)) {
            if (setInst[k] !== v) {
              setInst[k] = v;
              if (typeof setInst.invalidateCache === 'function' && k.startsWith('show')) setInst.invalidateCache();
            }
          }
        }
        if (typeof setInst.update === 'function') setInst.update(dt, gTime);
        if (typeof setInst.getGroundY === 'function') groundY = setInst.getGroundY();

        // Lookup auto charLighting from set's STUDIO_META
        const meta = MythicStudio.Sets[scene.set] && MythicStudio.Sets[scene.set].STUDIO_META;
        if (meta && Array.isArray(meta.modes)) {
          const mf = meta.modes.find(m => m.id === setInst.mode);
          if (mf && mf.charLighting) autoCharLighting = mf.charLighting;
        }

        if (typeof setInst.drawBack === 'function') setInst.drawBack(ctx, cam);
        else if (typeof setInst.draw === 'function') setInst.draw(ctx, cam);
      } else {
        ctx.fillStyle = '#090D16';
        ctx.fillRect(0, 0, BASE_W, BASE_H);
      }

      // 3. Render Characters at Exact 1.0x Multiplane Depth + Real RMS Lip-Sync!
      const speech = this._computeSpeechActivity(part, partTime, segment.syncOffset);
      if (Array.isArray(scene.cast) && scene.cast.length > 0) {
        ctx.save();
        ctx.translate(BASE_W * 0.5 + cam.shakeX, BASE_H * 0.5 + cam.shakeY);
        ctx.scale(cam.zoom, cam.zoom);
        ctx.translate(-BASE_W * 0.5 - cam.panX, -BASE_H * 0.5 - cam.panY);

        for (let ci = 0; ci < scene.cast.length; ci++) {
          const cfg = scene.cast[ci];
          const ch = this._getCharInstance(cfg.slot || `${scene.id}_${ci}`, cfg.char);
          if (!ch) continue;

          const charP = MathU.ease(cfg.ease || 'easeInOutCubic', rawP);
          if (cfg.form && typeof ch.setForm === 'function' && ch.form !== cfg.form) ch.setForm(cfg.form);
          if (cfg.action && typeof ch.setAction === 'function' && ch.action !== cfg.action) ch.setAction(cfg.action);

          const targetLight = cfg.lighting || autoCharLighting;
          if (targetLight && typeof ch.setLighting === 'function' && ch.lighting !== targetLight) {
            ch.setLighting(targetLight);
          }

          if (setInst && setInst.windStrength !== undefined) ch.windStrength = setInst.windStrength;
          if (cfg.props) Object.assign(ch, cfg.props);

          // Automatic Universal RMS Lip-Sync Feeding!
          const isCharTalking = this.lipSyncEnabled && speech.isSpeaking && (
            cfg.speaking === true ||
            (cfg.speaker && speech.activeCap && speech.activeCap.speaker === cfg.speaker)
          );
          const mOpen = isCharTalking ? speech.mouthEnergy : 0;
          ch.isTalking = isCharTalking;
          ch.talking = isCharTalking;
          ch.mouthOpen = mOpen;
          ch.jawOpen = mOpen;
          ch.speechEnergy = mOpen;

          if (typeof ch.update === 'function') ch.update(dt, gTime);

          ch.x = BASE_W * 0.5 + MathU.evalTrack(cfg.x, charP, localT, 0);
          ch.y = groundY + MathU.evalTrack(cfg.y, charP, localT, 0);
          ch.scale = MathU.evalTrack(cfg.scale, charP, localT, 0.92);
          ch.facing = cfg.facing !== undefined ? cfg.facing : 1;

          const alpha = MathU.evalTrack(cfg.opacity, charP, localT, 1.0);
          if (alpha > 0.01 && typeof ch.draw === 'function') {
            ctx.save();
            ctx.globalAlpha = MathU.clamp(alpha, 0, 1);
            ch.draw(ctx);
            ctx.restore();
          }
        }
        ctx.restore();
      }

      // 4. Render Active Set Foreground Framing & Atmosphere (PASS 3: Layers 7–8)
      if (setInst && typeof setInst.drawFront === 'function') {
        setInst.drawFront(ctx, cam);
      }

      // 5. Optional Scene-Specific Custom Overlay Callback (Title Cards / FX!)
      if (typeof scene.onOverlay === 'function') {
        ctx.save();
        scene.onOverlay(ctx, localT, rawP, this);
        ctx.restore();
      }

      // 6. Transition Dip Overlay (Before Letterbox & Watermark!)
      if (trOverlayCol && trOverlayAlpha > 0.005) {
        ctx.save();
        ctx.globalAlpha = MathU.clamp(trOverlayAlpha, 0, 1);
        ctx.fillStyle = trOverlayCol;
        ctx.fillRect(0, 0, BASE_W, BASE_H);
        ctx.restore();
      }

      // 7. 2.39:1 Cinema Scope Letterbox Bars (Skipped in Clean Thumbnail Grab!)
      const barH = (this.letterbox239 && !this._cleanThumbnailMode) ? 124 : 0;
      if (barH > 0) {
        ctx.save();
        ctx.fillStyle = '#050609';
        ctx.fillRect(0, 0, BASE_W, barH);
        ctx.fillRect(0, BASE_H - barH, BASE_W, barH);
        ctx.fillStyle = 'rgba(245, 196, 94, 0.22)';
        ctx.fillRect(0, barH, BASE_W, 1.5);
        ctx.fillRect(0, BASE_H - barH - 1.5, BASE_W, 1.5);
        ctx.restore();
      }

      // 8. Bilingual Mythic Empty-Space Tiles (Track Occupied Corners for Watermark Auto-Avoid!)
      const occupiedCorners = new Set();
      if (this.showTiles && !this._cleanThumbnailMode) {
        const tileList = [];
        if (scene.tile) tileList.push(scene.tile);
        if (Array.isArray(scene.tiles)) tileList.push(...scene.tiles);
        for (const tile of tileList) {
          const shownCorner = this._drawBilingualMythicTile(ctx, tile, localT, barH);
          if (shownCorner) occupiedCorners.add(shownCorner);
        }
      }

      // 9. On-Screen Brand Watermark ("THE UNTOLD VERSE" 4K Vector / Custom PNG, Auto-Avoids Tiles!)
      if (this.watermarkEnabled && !this._cleanThumbnailMode) {
        this._drawBrandWatermark(ctx, occupiedCorners, barH);
      }

      // 10. 5-Style Chunked Subtitles (Skipped in Clean Thumbnail Grab!)
      if (this.showSubtitles && !this._cleanThumbnailMode && speech.activeCap) {
        const chunkData = this._getChunkedCaptionDisplay(speech.activeCap, speech.capTime);
        if (chunkData) this._drawStyledSubtitles(ctx, chunkData, barH);
      }

      // 11. Optional Studio Safe-Zone & Collision Guides (Preview ONLY — Never Burned Into Exports!)
      if (this.showGuides && !this._isExporting && !this._cleanThumbnailMode) {
        this._drawSafeZoneGuides(ctx, barH);
      }

      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // IDLE BRAND SLATE (WHEN NO PART IS LOADED YET)
    // ------------------------------------------------------------------------
    _drawIdleBrandSlate(ctx, t) {
      const bg = ctx.createRadialGradient(BASE_W * 0.5, BASE_H * 0.48, 80, BASE_W * 0.5, BASE_H * 0.5, 1180);
      bg.addColorStop(0.0, '#162033');
      bg.addColorStop(0.55, '#0B101C');
      bg.addColorStop(1.0, '#04070D');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, BASE_W, BASE_H);

      const pulse = 1 + Math.sin(t * 1.4) * 0.018;
      ctx.save();
      ctx.translate(BASE_W * 0.5, BASE_H * 0.36);
      ctx.scale(pulse, pulse);
      BrandRenderer.drawEmblem(ctx, 0, 0, 148, true);
      ctx.restore();

      BrandRenderer.drawWordmark(ctx, BASE_W * 0.5, BASE_H * 0.66, 86, 'center');

      ctx.fillStyle = 'rgba(218, 228, 245, 0.68)';
      ctx.font = '600 24px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('UNIVERSAL 2.5D CINEMA STUDIO • LOAD PART TIMELINE (.JS) TO BEGIN', BASE_W * 0.5, BASE_H * 0.76);
    }

    // ------------------------------------------------------------------------
    // BILINGUAL MYTHIC EMPTY-SPACE TITLE PLAQUES (AUTO-AVOIDS WATERMARK!)
    // ------------------------------------------------------------------------
    _drawBilingualMythicTile(ctx, tile, localT, barH) {
      const tStart = tile.startOffset || 0.25;
      const tDur = tile.duration || 4.0;
      const rel = localT - tStart;
      if (rel < 0 || rel > tDur) return null;

      const fadeIn = MathU.ease('easeOutCubic', MathU.clamp(rel / 0.45, 0, 1));
      const fadeOut = MathU.ease('easeInCubic', MathU.clamp((tDur - rel) / 0.45, 0, 1));
      const alpha = Math.min(fadeIn, fadeOut);
      if (alpha <= 0.01) return null;

      const themes = {
        royal_gold:     { bg: 'rgba(14, 18, 32, 0.84)', border: '#F5C45E', hi: '#FFF3C4', en: '#F5B942', sub: '#C4D0E8' },
        shraap_crimson: { bg: 'rgba(26, 8, 18, 0.86)',  border: '#FF6B4A', hi: '#FFD8CC', en: '#FF8A5C', sub: '#E3B4B8' },
        divine_cyan:    { bg: 'rgba(8, 22, 36, 0.84)',  border: '#6BEBFF', hi: '#E6FFFF', en: '#8DF4FF', sub: '#B8DCEB' },
        hero_center:    { bg: 'rgba(12, 15, 28, 0.86)', border: '#FFD866', hi: '#FFF8D8', en: '#F5B942', sub: '#D8E0F2' },
        tri_plaque:     { bg: 'rgba(16, 12, 24, 0.88)', border: '#FFCC4D', hi: '#FFF6CC', en: '#FFB838', sub: '#D4C8E0' }
      };
      const th = themes[tile.style] || themes.royal_gold;

      const pos = tile.position || 'top-left';
      const padX = 56;
      const topSafe = barH + 38;
      const slideX = (1 - fadeIn) * (pos.includes('right') ? 36 : (pos.includes('left') ? -36 : 0));

      ctx.save();
      ctx.globalAlpha = alpha;

      ctx.font = '700 42px "Noto Sans Devanagari", "Segoe UI", sans-serif';
      const wHi = tile.hi ? ctx.measureText(tile.hi).width : 0;
      ctx.font = '700 22px Georgia, serif';
      const wEn = tile.en ? ctx.measureText(tile.en).width : 0;
      ctx.font = '500 17px "Segoe UI", sans-serif';
      const wSub = tile.sub ? ctx.measureText(tile.sub).width : 0;

      const boxW = Math.max(290, Math.max(wHi, wEn, wSub) + 64);
      const boxH = 44 + (tile.hi ? 46 : 0) + (tile.en ? 30 : 0) + (tile.sub ? 24 : 0);

      let bx = padX, by = topSafe;
      if (pos === 'top-right')      { bx = BASE_W - padX - boxW; by = topSafe; }
      else if (pos === 'mid-left')  { bx = padX; by = BASE_H * 0.36; }
      else if (pos === 'mid-right') { bx = BASE_W - padX - boxW; by = BASE_H * 0.36; }
      else if (pos === 'center-top'){ bx = (BASE_W - boxW) * 0.5; by = topSafe + 12; }
      else if (pos === 'center')    { bx = (BASE_W - boxW) * 0.5; by = (BASE_H - boxH) * 0.44; }
      else if (pos === 'bottom-left')  { bx = padX; by = BASE_H - barH - boxH - 135; }
      else if (pos === 'bottom-right') { bx = BASE_W - padX - boxW; by = BASE_H - barH - boxH - 135; }

      bx += slideX;

      // Frosted Mythic Gold-Trimmed Plaque Card
      ctx.fillStyle = th.bg;
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(bx, by, boxW, boxH, 12); ctx.fill(); ctx.stroke();

      // Inner hairline filigree + vertical saffron accent bar
      ctx.strokeStyle = 'rgba(255, 240, 185, 0.25)'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.roundRect(bx + 6, by + 6, boxW - 12, boxH - 12, 8); ctx.stroke();
      ctx.fillStyle = th.border;
      ctx.beginPath(); ctx.roundRect(bx + 14, by + 16, 4.5, boxH - 32, 3); ctx.fill();

      const tx = bx + 32;
      let ty = by + 26;
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';

      if (tile.hi) {
        ctx.font = '700 40px "Noto Sans Devanagari", "Segoe UI", sans-serif';
        ctx.fillStyle = th.hi;
        ctx.fillText(tile.hi, tx, ty);
        ty += 48;
      }
      if (tile.en) {
        ctx.font = '700 20px Georgia, serif';
        ctx.fillStyle = th.en;
        ctx.fillText(tile.en, tx, ty);
        ty += 28;
      }
      if (tile.sub) {
        ctx.font = '500 16px "Segoe UI", sans-serif';
        ctx.fillStyle = th.sub;
        ctx.fillText(tile.sub, tx, ty);
      }

      ctx.restore();
      return pos;
    }

    // ------------------------------------------------------------------------
    // ON-SCREEN BRAND WATERMARK (AUTO-AVOIDS BILINGUAL TILES!)
    // ------------------------------------------------------------------------
    _drawBrandWatermark(ctx, occupiedCorners, barH) {
      let pos = this.watermarkPosition || 'top-right';
      let dodgeFade = 1.0;

      // Auto-Avoid Bilingual Tiles! If requested corner is occupied by a Tile, glide cleanly to opposite side!
      if (occupiedCorners.has(pos)) {
        const flip = {
          'top-right': 'top-left', 'top-left': 'top-right',
          'bottom-right': 'bottom-left', 'bottom-left': 'bottom-right'
        };
        const alt = flip[pos];
        if (alt && !occupiedCorners.has(alt)) pos = alt;
        else dodgeFade = 0.22; // softly tuck back if both sides busy
      }

      const padX = 42;
      const topY = barH + 30;
      const botY = BASE_H - barH - 30;
      const isRight = pos.includes('right');
      const isBottom = pos.includes('bottom');

      ctx.save();
      ctx.globalAlpha = MathU.clamp(this.watermarkOpacity * dodgeFade, 0, 1);

      const style = this.watermarkStyle || 'logo_text';
      const emblemR = 32;

      if (this.customWatermarkImg) {
        const img = this.customWatermarkImg;
        const maxH = style === 'emblem_only' ? 76 : 64;
        const ratio = img.width / Math.max(1, img.height);
        const w = maxH * ratio, h = maxH;
        const x = isRight ? BASE_W - padX - w : padX;
        const y = isBottom ? botY - h : topY;
        ctx.drawImage(img, x, y, w, h);
        ctx.restore();
        return;
      }

      if (style === 'emblem_only') {
        const cx = isRight ? BASE_W - padX - emblemR - 6 : padX + emblemR + 6;
        const cy = isBottom ? botY - emblemR - 6 : topY + emblemR + 6;
        BrandRenderer.drawEmblem(ctx, cx, cy, emblemR + 4, true);
      } else if (style === 'minimal_text') {
        const x = isRight ? BASE_W - padX : padX;
        const y = isBottom ? botY - 8 : topY + 42;
        BrandRenderer.drawWordmark(ctx, x, y, 27, isRight ? 'right' : 'left');
      } else {
        // 'logo_text' OR 'gold_pill'
        const badgeW = 308, badgeH = 74;
        const bx = isRight ? BASE_W - padX - badgeW : padX;
        const by = isBottom ? botY - badgeH : topY;

        if (style === 'gold_pill') {
          ctx.fillStyle = 'rgba(10, 14, 24, 0.78)';
          ctx.strokeStyle = 'rgba(245, 196, 94, 0.65)';
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.roundRect(bx, by, badgeW, badgeH, 37); ctx.fill(); ctx.stroke();
        }

        BrandRenderer.drawEmblem(ctx, bx + 40, by + badgeH * 0.5, 30, true);
        BrandRenderer.drawWordmark(ctx, bx + 84, by + badgeH * 0.70, 25, 'left');
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // 5 TRENDING SUBTITLE HIGHLIGHT STYLES (RESOLUTION-INDEPENDENT 4K READY!)
    // ------------------------------------------------------------------------
    _drawStyledSubtitles(ctx, chunkData, barH) {
      const { words, activeWordIdx } = chunkData;
      if (!words || words.length === 0) return;

      const style = this.subStyle || 'karaoke_pill';
      const isSerif = style === 'sacred_serif' || style === 'divya_gold';
      const baseSize = style === 'bold_pop' ? 54 : (style === 'sacred_serif' ? 46 : 48);
      const fontFamily = isSerif
        ? '"Noto Serif Devanagari", Georgia, serif'
        : '"Noto Sans Devanagari", "Segoe UI", system-ui, sans-serif';

      // Position cleanly inside bottom cinema safe-area (auto-adjusts for 2.39:1 bars!)
      const subY = barH > 0 ? (BASE_H - barH * 0.50) : (BASE_H - 96);

      ctx.save();
      ctx.font = `800 ${baseSize}px ${fontFamily}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      const gap = 16;
      const metrics = words.map(item => ctx.measureText(item.w).width);
      const totalW = metrics.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
      const startX = (BASE_W - totalW) * 0.5;

      // Frosted Cinema Backdrop Plate (subtle & sleek)
      if (style === 'karaoke_pill' || style === 'sacred_serif' || style === 'active_glow') {
        const padH = 34, padV = 16;
        ctx.fillStyle = style === 'sacred_serif' ? 'rgba(8, 10, 18, 0.72)' : 'rgba(8, 10, 18, 0.58)';
        ctx.beginPath();
        ctx.roundRect(startX - padH, subY - baseSize * 0.62 - padV * 0.5, totalW + padH * 2, baseSize * 1.24 + padV, 16);
        ctx.fill();
        if (style === 'sacred_serif') {
          ctx.strokeStyle = 'rgba(245, 196, 94, 0.35)'; ctx.lineWidth = 1.4; ctx.stroke();
        }
      }

      let curX = startX;
      for (let i = 0; i < words.length; i++) {
        const txt = words[i].w;
        const w = metrics[i];
        const isActive = i === activeWordIdx;

        ctx.save();
        if (style === 'karaoke_pill') {
          if (isActive) {
            const pg = ctx.createLinearGradient(curX - 12, subY - 30, curX + w + 12, subY + 30);
            pg.addColorStop(0.0, '#FFD452'); pg.addColorStop(1.0, '#EB911C');
            ctx.fillStyle = pg;
            ctx.shadowColor = 'rgba(245, 185, 66, 0.55)'; ctx.shadowBlur = 18;
            ctx.beginPath(); ctx.roundRect(curX - 12, subY - baseSize * 0.62, w + 24, baseSize * 1.24, 12); ctx.fill();
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#140C04';
            ctx.fillText(txt, curX, subY + 2);
          } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.85)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2;
            ctx.fillStyle = i < activeWordIdx ? '#FFF4D4' : '#EEF2FA';
            ctx.fillText(txt, curX, subY + 2);
          }
        } else if (style === 'active_glow') {
          if (isActive) {
            ctx.translate(curX + w * 0.5, subY);
            ctx.scale(1.08, 1.08);
            ctx.shadowColor = 'rgba(255, 208, 72, 0.92)'; ctx.shadowBlur = 24;
            ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(26, 12, 4, 0.92)'; ctx.lineJoin = 'round';
            ctx.strokeText(txt, -w * 0.5, 2);
            ctx.fillStyle = '#FFE478';
            ctx.fillText(txt, -w * 0.5, 2);
          } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.88)'; ctx.shadowBlur = 8;
            ctx.fillStyle = 'rgba(240, 244, 252, 0.86)';
            ctx.fillText(txt, curX, subY + 2);
          }
        } else if (style === 'bold_pop') {
          const sc = isActive ? 1.14 : 1.0;
          ctx.translate(curX + w * 0.5, subY);
          ctx.scale(sc, sc);
          ctx.lineWidth = 8.5; ctx.strokeStyle = '#0B0912'; ctx.lineJoin = 'round';
          ctx.shadowColor = 'rgba(0, 0, 0, 0.92)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
          ctx.strokeText(txt, -w * 0.5, 2);
          ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
          ctx.fillStyle = isActive ? '#FFB82E' : '#FFFFFF';
          ctx.fillText(txt, -w * 0.5, 2);
        } else if (style === 'divya_gold') {
          ctx.lineWidth = 5.5; ctx.strokeStyle = '#241004'; ctx.lineJoin = 'round';
          ctx.shadowColor = isActive ? 'rgba(255, 212, 84, 0.72)' : 'rgba(0, 0, 0, 0.85)';
          ctx.shadowBlur = isActive ? 20 : 8;
          ctx.strokeText(txt, curX, subY + 2);
          const gg = ctx.createLinearGradient(curX, subY - 26, curX, subY + 24);
          if (isActive) { gg.addColorStop(0, '#FFFCE0'); gg.addColorStop(0.5, '#FFD44D'); gg.addColorStop(1, '#E08214'); }
          else { gg.addColorStop(0, '#F5EFE2'); gg.addColorStop(1, '#C9B896'); }
          ctx.fillStyle = gg;
          ctx.fillText(txt, curX, subY + 2);
          if (isActive) {
            ctx.fillStyle = '#FFD44D';
            ctx.fillRect(curX, subY + baseSize * 0.58, w, 4);
          }
        } else {
          // 'sacred_serif'
          ctx.shadowColor = 'rgba(0, 0, 0, 0.9)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
          ctx.fillStyle = isActive ? '#FFE48C' : '#EDE4D3';
          ctx.fillText(txt, curX, subY + 2);
        }
        ctx.restore();
        curX += w + gap;
      }

      ctx.restore();
    }

    _drawSafeZoneGuides(ctx, barH) {
      ctx.save();
      ctx.strokeStyle = 'rgba(46, 196, 182, 0.45)'; ctx.lineWidth = 1.6; ctx.setLineDash([10, 8]);
      ctx.strokeRect(BASE_W * 0.05, Math.max(barH + 12, BASE_H * 0.05), BASE_W * 0.90, BASE_H - Math.max(barH + 12, BASE_H * 0.05) * 2);
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'; ctx.lineWidth = 1.2;
      for (const f of [1 / 3, 2 / 3]) {
        ctx.beginPath(); ctx.moveTo(BASE_W * f, 0); ctx.lineTo(BASE_W * f, BASE_H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, BASE_H * f); ctx.lineTo(BASE_W, BASE_H * f); ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------------
    // .SRT SUBTITLE EXPORTER (PART HI/EN & FULL MOVIE HI/EN)
    // ------------------------------------------------------------------------
    _fmtSrtTime(sec) {
      const s = Math.max(0, sec);
      const hrs = Math.floor(s / 3600);
      const mins = Math.floor((s % 3600) / 60);
      const secs = Math.floor(s % 60);
      const ms = Math.floor((s - Math.floor(s)) * 1000);
      const p2 = n => String(n).padStart(2, '0');
      const p3 = n => String(n).padStart(3, '0');
      return `${p2(hrs)}:${p2(mins)}:${p2(secs)},${p3(ms)}`;
    }

    generateSRT(scope = 'part', lang = 'hi') {
      const prevMode = this.playbackMode;
      const parts = scope === 'full_movie'
        ? this.getOrderedParts()
        : (this.getActivePart() ? [this.getActivePart()] : []);

      let out = '\uFEFF'; // UTF-8 BOM so Devanagari displays 100% cleanly in Premiere/CapCut/YouTube!
      let idx = 1;
      let cursor = 0;

      for (const part of parts) {
        const sync = this.audioSyncOffsets[part.id] || 0;
        const dur = this.getPartDuration(part);
        if (Array.isArray(part.captions)) {
          for (const cap of part.captions) {
            const txt = (lang === 'en' ? (cap.en || cap.hi) : (cap.hi || cap.en)) || '';
            if (!txt.trim()) continue;
            const cs = cursor + cap.start + sync + this.captionMicroTrim;
            const ce = cursor + cap.end + sync + this.captionMicroTrim;
            if (ce <= cs) continue;
            out += `${idx++}\n${this._fmtSrtTime(cs)} --> ${this._fmtSrtTime(ce)}\n${txt.trim()}\n\n`;
          }
        }
        cursor += dur;
      }
      this.playbackMode = prevMode;
      return out;
    }

    // ------------------------------------------------------------------------
    // 1-CLICK 1080p / 4K PNG SNAPSHOT & CLEAN THUMBNAIL GRABBER
    // ------------------------------------------------------------------------
    capturePNG(width = 1920, height = 1080, cleanThumbnail = false) {
      const off = document.createElement('canvas');
      off.width = width; off.height = height;
      const octx = off.getContext('2d', { alpha: false });
      const prevClean = this._cleanThumbnailMode;
      this._cleanThumbnailMode = !!cleanThumbnail;
      this.renderFrame(0, octx, width, height, this.currentTime);
      this._cleanThumbnailMode = prevClean;
      return off.toDataURL('image/png');
    }

    // ------------------------------------------------------------------------
    // PURE .MP4 (H.264 AVC + AAC-LC) RAM-FLUSHING STREAMING EXPORTER!
    // ZERO WebM / ZERO WebP! Supports 4K/2K/1080p/720p @ 60/30/24fps!
    // ------------------------------------------------------------------------
    async _ensureMp4MuxerLoaded() {
      if (global.Mp4Muxer && global.Mp4Muxer.Muxer) return global.Mp4Muxer;
      this.log('📦 Loading mp4-muxer (H.264 + AAC-LC RAM-Flush engine)...');
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.min.js';
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Failed to load mp4-muxer CDN. Check internet connection.'));
        document.head.appendChild(s);
      });
      if (!global.Mp4Muxer || !global.Mp4Muxer.Muxer) {
        throw new Error('Mp4Muxer global not available after script load.');
      }
      return global.Mp4Muxer;
    }

    async _probeBestH264Config(width, height, fps) {
      if (typeof VideoEncoder === 'undefined') return null;
      const bitrate = width >= 3840 ? 28_000_000 : (width >= 2560 ? 18_000_000 : (width >= 1920 ? 12_000_000 : 6_500_000));
      // Probe proper AVC level for 4K / 2K / 1080p / 720p across High, Main & Baseline profiles!
      const codecs = width >= 3840
        ? ['avc1.640033', 'avc1.640034', 'avc1.4d0033', 'avc1.420033', 'avc1.640032']
        : (width >= 2560
          ? ['avc1.640032', 'avc1.640033', 'avc1.4d0032', 'avc1.64002a']
          : ['avc1.64002a', 'avc1.640029', 'avc1.4d002a', 'avc1.42002a', 'avc1.42001f']);

      for (const hw of ['prefer-hardware', 'no-preference', 'prefer-software']) {
        for (const codec of codecs) {
          const cfg = { codec, width, height, bitrate, framerate: fps, hardwareAcceleration: hw, avc: { format: 'avc' } };
          try {
            const sup = await VideoEncoder.isConfigSupported(cfg);
            if (sup && sup.supported) return sup.config || cfg;
          } catch (_) {}
        }
      }
      return null;
    }

    cancelExport() {
      if (this._isExporting) {
        this._cancelExportFlag = true;
        this.log('🛑 Cancelling export gracefully...');
      }
    }

    async exportMP4(options = {}) {
      if (this._isExporting) throw new Error('An export is already running!');
      this.pause();

      const {
        filename = `${this.projectName || 'untold_verse'}.mp4`,
        width = 1920,
        height = 1080,
        fps = 30,
        startSec = 0,
        endSec = this.getTotalDuration(),
        includeAudio = true,
        fullMovie = false,
        partOverrideId = null,
        preferDiskStream = true,
        onProgress = null
      } = options;

      const prevMode = this.playbackMode;
      const prevPart = this.activePartId;
      if (fullMovie) this.playbackMode = 'full_movie';
      else if (partOverrideId) { this.playbackMode = 'single'; this.activePartId = partOverrideId; }

      const { segments, totalDuration } = this.getMovieSegments();
      const s0 = MathU.clamp(Number(startSec) || 0, 0, Math.max(0, totalDuration - 0.1));
      const s1 = MathU.clamp(Number(endSec) || totalDuration, s0 + 0.1, totalDuration);
      const dur = s1 - s0;
      const totalFrames = Math.max(1, Math.round(dur * fps));

      this._isExporting = true;
      this._cancelExportFlag = false;

      let writableFile = null;
      try {
        const Mp4Muxer = await this._ensureMp4MuxerLoaded();
        const videoCfg = await this._probeBestH264Config(width, height, fps);
        if (!videoCfg) {
          throw new Error('Browser WebCodecs H.264 VideoEncoder is not supported for this resolution. Please use Chrome/Edge.');
        }

        // Check AAC-LC AudioEncoder Support
        let hasAudioEnc = false;
        let bakedAudioBuf = null;
        if (includeAudio && typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined') {
          try {
            const aSup = await AudioEncoder.isConfigSupported({ codec: 'mp4a.40.2', numberOfChannels: 2, sampleRate: 48000, bitrate: 192_000 });
            if (aSup && aSup.supported) {
              hasAudioEnc = true;
              this.log(`🎧 Pre-baking 48kHz stereo master audio (${dur.toFixed(1)}s)...`);
              if (onProgress) onProgress({ stage: 'audio', pct: 2, msg: 'Baking 48kHz Stereo AAC Master Audio...' });
              bakedAudioBuf = await this.audio.renderOfflineMix({ segments, startSec: s0, endSec: s1, sfxOnly: false, includeAudio: true, sampleRate: 48000 });
            }
          } catch (ae) {
            this.log(`⚠️ AAC AudioEncoder unavailable (${ae.message}) — exporting video-only MP4.`);
          }
        }

        // Choose RAM-Flushing Target: Direct Disk FileSystem Stream on PC Chrome OR Chunked StreamTarget on Xiaomi Pad 6!
        let target = null;
        const ramChunks = [];
        let useDisk = false;

        if (preferDiskStream && typeof global.showSaveFilePicker === 'function') {
          try {
            const handle = await global.showSaveFilePicker({
              suggestedName: filename,
              types: [{ description: 'MP4 Cinema Video (H.264 + AAC)', accept: { 'video/mp4': ['.mp4'] } }]
            });
            writableFile = await handle.createWritable();
            target = new Mp4Muxer.FileSystemWritableFileStreamTarget(writableFile);
            useDisk = true;
            this.log(`💾 Direct Disk RAM-Flush Stream opened -> ${filename}`);
          } catch (pickErr) {
            if (pickErr && pickErr.name === 'AbortError') {
              this.log('🛑 Save dialog cancelled.');
              return null;
            }
            // Fallback silently to StreamTarget RAM-flush
          }
        }

        if (!target) {
          target = new Mp4Muxer.StreamTarget({
            chunked: true,
            chunkSize: 2 * 1024 * 1024,
            onData: (data) => { ramChunks.push(new Uint8Array(data)); }
          });
          this.log(`📦 RAM-Flushing Fragmented MP4 Stream initialized (${width}x${height} @ ${fps}fps)...`);
        }

        const muxer = new Mp4Muxer.Muxer({
          target,
          video: { codec: 'avc', width, height },
          audio: hasAudioEnc ? { codec: 'aac', numberOfChannels: 2, sampleRate: 48000 } : undefined,
          fastStart: 'fragmented',
          firstTimestampBehavior: 'offset'
        });

        let encError = null;
        const videoEncoder = new VideoEncoder({
          output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
          error: (e) => { encError = e; }
        });
        videoEncoder.configure(videoCfg);

        let audioEncoder = null;
        if (hasAudioEnc && bakedAudioBuf) {
          audioEncoder = new AudioEncoder({
            output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
            error: (e) => { encError = e; }
          });
          audioEncoder.configure({ codec: 'mp4a.40.2', numberOfChannels: 2, sampleRate: 48000, bitrate: 192_000 });

          // Feed Pre-Baked 48kHz Stereo Planar Float32 Audio Frames Into AAC Encoder!
          const ch0 = bakedAudioBuf.getChannelData(0);
          const ch1 = bakedAudioBuf.numberOfChannels > 1 ? bakedAudioBuf.getChannelData(1) : ch0;
          const blockSize = 4096;
          for (let off = 0; off < bakedAudioBuf.length; off += blockSize) {
            if (this._cancelExportFlag || encError) break;
            const n = Math.min(blockSize, bakedAudioBuf.length - off);
            const planar = new Float32Array(n * 2);
            planar.set(ch0.subarray(off, off + n), 0);
            planar.set(ch1.subarray(off, off + n), n);
            const aData = new AudioData({
              format: 'f32-planar',
              sampleRate: 48000,
              numberOfFrames: n,
              numberOfChannels: 2,
              timestamp: Math.round((off / 48000) * 1_000_000),
              data: planar
            });
            audioEncoder.encode(aData);
            aData.close();
            if (audioEncoder.encodeQueueSize > 12) await new Promise(r => setTimeout(r, 0));
          }
          await audioEncoder.flush();
          audioEncoder.close();
          bakedAudioBuf = null; // Free Audio RAM immediately before heavy video frames!
        }

        // Dedicated Offscreen Export Canvas at Exact Native Resolution (720p / 1080p / 2K / 4K!)
        const expCanvas = document.createElement('canvas');
        expCanvas.width = width;
        expCanvas.height = height;
        const expCtx = expCanvas.getContext('2d', { alpha: false });

        const dt = 1 / fps;
        const startWall = performance.now();

        for (let f = 0; f < totalFrames; f++) {
          if (this._cancelExportFlag) throw new Error('EXPORT_CANCELLED');
          if (encError) throw encError;

          const t = s0 + f * dt;
          this.renderFrame(dt, expCtx, width, height, t);

          const tsUs = Math.round(f * dt * 1_000_000);
          const durUs = Math.round(dt * 1_000_000);
          const vFrame = new VideoFrame(expCanvas, { timestamp: tsUs, duration: durUs });
          const isKeyFrame = (f % (fps * 2) === 0);
          videoEncoder.encode(vFrame, { keyFrame: isKeyFrame });
          vFrame.close(); // Immediate GPU/RAM frame flush!

          // Backpressure guard so RAM queue NEVER piles up on Xiaomi Pad 6!
          while (videoEncoder.encodeQueueSize > 5) {
            await new Promise(r => setTimeout(r, 2));
          }

          if (f % 4 === 0 || f === totalFrames - 1) {
            const pct = Math.round(((f + 1) / totalFrames) * 100);
            const elapsed = (performance.now() - startWall) / 1000;
            const curFps = ((f + 1) / Math.max(0.05, elapsed)).toFixed(1);
            const eta = Math.max(0, Math.round((totalFrames - f - 1) / Math.max(0.5, (f + 1) / Math.max(0.05, elapsed))));
            if (onProgress) onProgress({ stage: 'video', pct, frame: f + 1, totalFrames, curFps, eta, msg: `Rendering ${width}×${height} MP4: ${pct}% (${f + 1}/${totalFrames}f • ${curFps} fps • ETA ${eta}s)` });
            await new Promise(r => setTimeout(r, 0)); // Keep touch UI responsive for Cancel!
          }
        }

        await videoEncoder.flush();
        videoEncoder.close();
        muxer.finalize();

        if (useDisk && writableFile) {
          await writableFile.close();
          writableFile = null;
          this.log(`🎉 MP4 Saved Directly to Disk (RAM-Flushed): ${filename}`);
          return { filename, savedToDisk: true };
        } else {
          const blob = new Blob(ramChunks, { type: 'video/mp4' });
          ramChunks.length = 0; // Release RAM immediately!
          this._triggerDownload(blob, filename);
          this.log(`🎉 MP4 Export Complete: ${filename} (${(blob.size / (1024 * 1024)).toFixed(1)} MB)`);
          return { filename, blob };
        }
      } catch (err) {
        if (writableFile) { try { await writableFile.abort(); } catch (_) {} }
        if (err && err.message === 'EXPORT_CANCELLED') {
          this.log('⚠️ MP4 Export cancelled by user.');
          return null;
        }
        this.log(`❌ MP4 Export Error: ${err.message || err}`);
        throw err;
      } finally {
        this._isExporting = false;
        this._cancelExportFlag = false;
        this.playbackMode = prevMode;
        this.activePartId = prevPart;
        this.renderFrame();
      }
    }

    // Export 45s Chunks (4K Safe for Xiaomi Pad 6 / Mobile RAM!)
    async exportChunkedMP4(options = {}) {
      const chunkLen = options.chunkSec || 45;
      const s0 = Number(options.startSec) || 0;
      const s1 = Number(options.endSec) || this.getTotalDuration();
      const baseName = (options.baseName || this.projectName || 'untold_verse').replace(/\.mp4$/i, '');
      let partNum = 1;
      for (let t = s0; t < s1 - 0.05; t += chunkLen) {
        if (this._cancelExportFlag) break;
        const cEnd = Math.min(s1, t + chunkLen);
        const fname = `${baseName}_chunk${partNum}_${Math.round(t)}s-${Math.round(cEnd)}s.mp4`;
        this.log(`📦 Exporting 4K-Safe Chunk ${partNum}: ${t.toFixed(1)}s → ${cEnd.toFixed(1)}s`);
        const res = await this.exportMP4({ ...options, filename: fname, startSec: t, endSec: cEnd, preferDiskStream: false });
        if (!res) break;
        partNum++;
        await new Promise(r => setTimeout(r, 350)); // Allow GC RAM sweep between chunks!
      }
    }

    // Batch Export ALL Loaded Parts (Part 1 -> Part N) Individually as Pure .MP4!
    async exportBatchAllPartsMP4(options = {}) {
      const parts = this.getOrderedParts();
      if (parts.length === 0) { this.log('⚠️ No parts loaded for batch export.'); return; }
      const base = (options.baseName || this.projectName || 'untold_verse').replace(/\.mp4$/i, '');
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const dur = this.getPartDuration(p);
        const fname = `${base}_${p.id}.mp4`;
        this.log(`🎞️ Batch Exporting [${i + 1}/${parts.length}]: ${p.title || p.id} (${dur.toFixed(1)}s)`);
        const res = await this.exportMP4({
          ...options,
          filename: fname,
          partOverrideId: p.id,
          fullMovie: false,
          startSec: 0,
          endSec: dur,
          preferDiskStream: false
        });
        if (!res) break;
        await new Promise(r => setTimeout(r, 400));
      }
      this.log('✅ Batch Export All Parts Complete!');
    }

    // Export 48kHz Stereo Master WAV OR Pure Only-SFX Stem (.wav — Zero VO / Zero BGM!)
    async exportAudioWAV({ sfxOnly = false, fullMovie = false, startSec = 0, endSec = null, filename = null }) {
      const prevMode = this.playbackMode;
      if (fullMovie) this.playbackMode = 'full_movie';
      const { segments, totalDuration } = this.getMovieSegments();
      this.playbackMode = prevMode;

      if (segments.length === 0) { this.log('⚠️ Load at least 1 Part before exporting WAV.'); return null; }
      const s0 = MathU.clamp(Number(startSec) || 0, 0, Math.max(0, totalDuration - 0.1));
      const s1 = MathU.clamp(endSec !== null ? Number(endSec) : totalDuration, s0 + 0.1, totalDuration);

      const label = sfxOnly ? 'SFX-Only Stem (Zero VO / Zero BGM)' : 'Master Stereo Mix (VO + SFX + BGM)';
      this.log(`🎧 Rendering 48kHz 16-bit ${label} (${(s1 - s0).toFixed(1)}s)...`);

      const rendered = await this.audio.renderOfflineMix({
        segments, startSec: s0, endSec: s1, sfxOnly, includeAudio: true, sampleRate: 48000
      });
      const blob = this.audio.encodeAudioBufferToWAV(rendered);
      const outName = filename || `${this.projectName || 'untold_verse'}_${sfxOnly ? 'sfx_stem' : 'master'}.wav`;
      this._triggerDownload(blob, outName);
      this.log(`✅ Exported WAV: ${outName} (${(blob.size / (1024 * 1024)).toFixed(1)} MB)`);
      return blob;
    }

    _triggerDownload(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try { document.body.removeChild(a); } catch (_) {}
        URL.revokeObjectURL(url);
      }, 6000);
    }
  }

  // --------------------------------------------------------------------------
  // 6. GLOBAL STUDIO REGISTRATION & MODULE EXPORT
  // --------------------------------------------------------------------------
  DivyaCinemaEngine.DEFAULT_CLOUD_SFX_URL = DEFAULT_CLOUD_SFX_URL;
  DivyaCinemaEngine.CLOUD_SFX_FILES = CLOUD_SFX_FILES;
  DivyaCinemaEngine.BUILTIN_SYNTH_KEYS = BUILTIN_SYNTH_KEYS;
  DivyaCinemaEngine.BrandRenderer = BrandRenderer;
  DivyaCinemaEngine.MathU = MathU;

  MythicStudio.Engine = DivyaCinemaEngine;
  MythicStudio.BrandRenderer = BrandRenderer;
  global.DivyaCinemaEngine = DivyaCinemaEngine;
  global.UntoldVerseEngine = DivyaCinemaEngine;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DivyaCinemaEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);