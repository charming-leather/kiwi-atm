/**
 * KIWI ATM - Sound Manager
 *
 * Generates subtle ATM interaction sounds using the Web Audio API.
 * Handles keypad clicks, button selections, card movements and alerts.
 */

export type AtmSound =
  | 'button'
  | 'keypad'
  | 'selection'
  | 'cardInsert'
  | 'cardEject'
  | 'success'
  | 'error'

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null

  const AudioContextClass = window.AudioContext

  if (!AudioContextClass) return null

  if (!audioContext) {
    audioContext = new AudioContextClass()
  }

  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }

  return audioContext
}

function playTone(
  context: AudioContext,
  frequency: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine',
  delay = 0,
) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const startTime = context.currentTime + delay

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, startTime)

  gain.gain.setValueAtTime(0.001, startTime)
  gain.gain.exponentialRampToValueAtTime(
    Math.max(volume, 0.001),
    startTime + 0.008,
  )
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    startTime + duration,
  )

  oscillator.connect(gain)
  gain.connect(context.destination)

  oscillator.start(startTime)
  oscillator.stop(startTime + duration + 0.01)
}

function playMechanicalSound(
  context: AudioContext,
  volume: number,
  duration: number,
  frequency: number,
) {
  const sampleRate = context.sampleRate
  const buffer = context.createBuffer(
    1,
    Math.floor(sampleRate * duration),
    sampleRate,
  )

  const data = buffer.getChannelData(0)

  for (let index = 0; index < data.length; index++) {
    data[index] = Math.random() * 2 - 1
  }

  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const gain = context.createGain()

  const startTime = context.currentTime

  source.buffer = buffer

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(frequency, startTime)

  gain.gain.setValueAtTime(volume, startTime)
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    startTime + duration,
  )

  source.connect(filter)
  filter.connect(gain)
  gain.connect(context.destination)

  source.start(startTime)
  source.stop(startTime + duration)
}

export function playSound(
  sound: AtmSound,
  volume = 0.35,
): void {
  const context = getAudioContext()

  if (!context) return

  const safeVolume = Math.min(Math.max(volume, 0), 1)

  if (safeVolume === 0) return

  switch (sound) {
    case 'button':
      playTone(context, 820, 0.035, safeVolume * 0.12)
      break

    case 'keypad':
      playTone(context, 690, 0.045, safeVolume * 0.16)
      break

    case 'selection':
      playTone(context, 760, 0.055, safeVolume * 0.13)
      playTone(context, 980, 0.065, safeVolume * 0.10, 'sine', 0.045)
      break

    case 'cardInsert':
      playMechanicalSound(context, safeVolume * 0.13, 0.22, 900)
      playTone(context, 520, 0.07, safeVolume * 0.08, 'triangle', 0.13)
      break

    case 'cardEject':
      playMechanicalSound(context, safeVolume * 0.12, 0.18, 1100)
      playTone(context, 440, 0.08, safeVolume * 0.07, 'triangle', 0.12)
      break

    case 'success':
      playTone(context, 660, 0.12, safeVolume * 0.13)
      playTone(context, 880, 0.16, safeVolume * 0.13, 'sine', 0.13)
      break

    case 'error':
      playTone(context, 260, 0.12, safeVolume * 0.13, 'triangle')
      playTone(context, 210, 0.15, safeVolume * 0.10, 'triangle', 0.13)
      break
  }
}
