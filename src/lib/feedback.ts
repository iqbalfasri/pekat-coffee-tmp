let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioContext) {
    const AudioContextConstructor =
      window.AudioContext ??
      (
        window as unknown as {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;
    if (!AudioContextConstructor) return null;
    audioContext = new AudioContextConstructor();
  }
  return audioContext;
}

export function primeAudio(): void {
  const context = getContext();
  if (context && context.state === "suspended") {
    void context.resume();
  }
}

export function playTone(frequency = 880, durationMs = 160, delayMs = 0, volume = 0.12): void {
  const context = getContext();
  if (!context) return;

  if (context.state === "suspended") {
    void context.resume();
  }

  const start = context.currentTime + delayMs / 1000;
  const end = start + durationMs / 1000;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(end + 0.02);
}

export function playStepChime(): void {
  playTone(880, 110, 0, 0.1);
  playTone(1174.66, 120, 0.11, 0.08);
}

export function playFinishChime(): void {
  playTone(659.25, 180, 0, 0.1);
  playTone(880, 180, 0.16, 0.1);
  playTone(1174.66, 280, 0.32, 0.08);
}

export function playTestTone(): void {
  playTone(880, 120, 0, 0.08);
}

export function vibrate(pattern: number | number[] = 35): void {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Vibration is an enhancement; unsupported browsers can ignore it.
  }
}
