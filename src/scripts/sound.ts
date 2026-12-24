/** Shared WebAudio subtle UI sound synthesizer (off by default, no audio files). */
let audioCtx: AudioContext | null = null;

export function isSoundEnabled(): boolean {
  try {
    return localStorage.getItem('portfolioSound') === '1';
  } catch {
    return false;
  }
}

export function setSoundEnabled(on: boolean): void {
  try {
    localStorage.setItem('portfolioSound', on ? '1' : '0');
  } catch {
    // ignore
  }
}

export function playUiClick(pitchHz = 460, durationSec = 0.032): void {
  if (!isSoundEnabled()) return;
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') void audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitchHz, now);
    osc.frequency.exponentialRampToValueAtTime(pitchHz * 0.55, now + durationSec);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.005);
  } catch {
    // ignore WebAudio restrictions
  }
}
