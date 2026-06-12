import { useRef, useEffect } from 'react'

const acRef = { current: null }

export function initAudio() {
  if (!acRef.current)
    acRef.current = new (window.AudioContext || window.webkitAudioContext)()
  if (acRef.current.state === 'suspended') acRef.current.resume()
}

function playSound(hz, duration, vol = 0.4) {
  const ctx = acRef.current
  if (!ctx) return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.frequency.value = hz
  gain.gain.setValueAtTime(vol, ctx.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
  osc.start()
  osc.stop(ctx.currentTime + duration)
}

const whistle = () => playSound(880, 0.12)
const bell    = () => playSound(440, 0.28)

function say(text) {
  const synth = window.speechSynthesis
  if (!synth) return
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = 0.7
  synth.speak(u)
}

export function useVoice(state) {
  const { screen, phase, t, exIdx, roundIdx, exercises, workSecs, restSecs, rounds } = state

  useEffect(() => {
    if (screen !== 'running') return

    if (phase === 'prep') {
      if (t === 10) {
        say(`Ready to go. Round 1 of ${rounds}. Start with ${exercises[0]}.`)
      } else if (t === 3) {
        say('Three, two, one.')
      }
      return
    }

    if (phase === 'work') {
      if (t === workSecs) {
        whistle()
        navigator.vibrate?.(120)
        say(`Do the exercise. ${exercises[exIdx]}.`)
        return
      }
      if (t === Math.floor(workSecs / 2) && workSecs >= 10) {
        say('Half the time.')
        return
      }
      if (t === 3) {
        say('Three, two, one.')
      }
      return
    }

    if (phase === 'rest') {
      if (t === restSecs) {
        bell()
        navigator.vibrate?.([80, 40, 80])

        const isInterRound = exIdx === exercises.length - 1 && roundIdx < rounds
        const isLastRest   = exIdx === exercises.length - 1 && roundIdx === rounds

        if (isLastRest) {
          say('Take the rest. Almost done!')
        } else if (isInterRound) {
          const nextRound = roundIdx + 1
          const nextEx    = exercises[0]
          say(`Take the rest. Next, Round ${nextRound} of ${rounds}, ${nextEx}.`)
        } else {
          const nextEx = exercises[exIdx + 1]
          say(`Take the rest. Next, ${nextEx}.`)
        }
        return
      }
      if (t === 3) {
        say('Three, two, one.')
      }
    }
  }, [phase, t, exIdx, roundIdx, screen]) // eslint-disable-line react-hooks/exhaustive-deps

  // Vibrate on done
  const prevScreenRef = useRef(screen)
  useEffect(() => {
    if (prevScreenRef.current === 'running' && screen === 'done') {
      navigator.vibrate?.([200, 100, 200, 100, 500])
    }
    prevScreenRef.current = screen
  }, [screen])
}
