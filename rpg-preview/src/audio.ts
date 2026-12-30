let ctx: AudioContext | null = null

function context(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
  }
  return ctx
}

export function playTone(kind: 'move' | 'confirm' | 'back', enabled: boolean) {
  if (!enabled) return
  const audio = context()
  if (audio.state === 'suspended') {
    void audio.resume()
  }
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = 'square'
  const now = audio.currentTime
  const freq = kind === 'confirm' ? 660 : kind === 'back' ? 220 : 440
  osc.frequency.setValueAtTime(freq, now)
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start(now)
  osc.stop(now + 0.1)
}
