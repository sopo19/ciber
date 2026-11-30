/**
 * Kid-friendly synthesized sound effects using Web Audio API.
 * Works offline with zero external audio files.
 */
(function () {
  class SoundEngine {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.playClick();
      }
      return this.enabled;
    }

    playTone(freq, duration, type = "sine", startOffset = 0, volume = 0.14) {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playClick() {
      this.playTone(540, 0.08, "triangle", 0, 0.1);
    }

    playSuccess() {
      // Bright happy ascending triad
      this.playTone(523.25, 0.14, "triangle", 0.0, 0.15); // C5
      this.playTone(659.25, 0.14, "triangle", 0.09, 0.15); // E5
      this.playTone(783.99, 0.22, "triangle", 0.18, 0.16); // G5
      this.playTone(1046.5, 0.32, "sine", 0.27, 0.14); // C6
    }

    playHint() {
      // Gentle warm "oops, try again" double boop (never harsh)
      this.playTone(330, 0.14, "sine", 0.0, 0.12);
      this.playTone(293.66, 0.2, "sine", 0.12, 0.11);
    }

    playMonsterZap() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(720, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.34);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    }

    playPaint() {
      this.playTone(620, 0.07, "sine", 0, 0.11);
      this.playTone(760, 0.08, "sine", 0.04, 0.09);
    }

    playFanfare() {
      const notes = [
        [523.25, 0.0, 0.16],
        [659.25, 0.12, 0.16],
        [783.99, 0.24, 0.16],
        [1046.5, 0.38, 0.28],
        [783.99, 0.56, 0.14],
        [1046.5, 0.68, 0.45],
      ];
      notes.forEach(([freq, offset, dur]) => {
        this.playTone(freq, dur, "triangle", offset, 0.16);
      });
    }
  }

  window.SoundFX = new SoundEngine();
})();
