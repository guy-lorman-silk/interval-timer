import { useReducer, useEffect } from 'react'
import { DEFAULTS } from './constants.js'

function reducer(state, action) {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        screen: 'running',
        phase: 'prep',
        t: DEFAULTS.prepSecs,
        exIdx: 0,
        roundIdx: 1,
        paused: false,
      }

    case 'TICK': {
      if (state.t > 1) {
        return { ...state, t: state.t - 1 }
      }
      // t <= 1 — transition
      if (state.phase === 'prep') {
        return { ...state, phase: 'work', t: state.workSecs }
      }
      if (state.phase === 'work') {
        return { ...state, phase: 'rest', t: state.restSecs }
      }
      if (state.phase === 'rest') {
        const nextEx = state.exIdx + 1
        if (nextEx < state.exercises.length) {
          return { ...state, exIdx: nextEx, phase: 'work', t: state.workSecs }
        }
        const nextRound = state.roundIdx + 1
        if (nextRound <= state.rounds) {
          return { ...state, roundIdx: nextRound, exIdx: 0, phase: 'work', t: state.workSecs }
        }
        return { ...state, screen: 'done' }
      }
      return state
    }

    case 'PAUSE':
      return { ...state, paused: !state.paused }

    case 'BACK':
      return {
        ...state,
        screen: 'setup',
        phase: 'prep',
        exIdx: 0,
        roundIdx: 1,
        t: DEFAULTS.prepSecs,
        paused: false,
      }

    case 'UPDATE_CONFIG':
      return { ...state, ...action.payload }

    default:
      return state
  }
}

export function useTimer(initialConfig) {
  const [state, dispatch] = useReducer(reducer, {
    screen: 'setup',
    phase: 'prep',
    exercises: initialConfig.exercises,
    workSecs: initialConfig.workSecs,
    restSecs: initialConfig.restSecs,
    rounds: initialConfig.rounds,
    exIdx: 0,
    roundIdx: 1,
    t: DEFAULTS.prepSecs,
    paused: false,
  })

  useEffect(() => {
    if (state.screen !== 'running' || state.paused) return
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [state.screen, state.paused])

  return [state, dispatch]
}
