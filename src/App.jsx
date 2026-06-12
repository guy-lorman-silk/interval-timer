import { useTimer } from './useTimer.js'
import { useVoice } from './useVoice.js'
import { useWakeLock } from './useWakeLock.js'
import Setup from './screens/Setup.jsx'
import Running from './screens/Running.jsx'
import Done from './screens/Done.jsx'
import { DEFAULT_EXERCISES, DEFAULTS, STORAGE_KEYS } from './constants.js'

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key)
    return v !== null ? JSON.parse(v) : fallback
  } catch { return fallback }
}

const initialConfig = {
  exercises: load(STORAGE_KEYS.exercises, DEFAULT_EXERCISES),
  workSecs:  load(STORAGE_KEYS.workSecs,  DEFAULTS.workSecs),
  restSecs:  load(STORAGE_KEYS.restSecs,  DEFAULTS.restSecs),
  rounds:    load(STORAGE_KEYS.rounds,    DEFAULTS.rounds),
}

export default function App() {
  const [state, dispatch] = useTimer(initialConfig)

  useVoice(state)
  useWakeLock(state.screen === 'running' && !state.paused)

  if (state.screen === 'setup') return <Setup state={state} dispatch={dispatch} />
  if (state.screen === 'running') return <Running state={state} dispatch={dispatch} />
  if (state.screen === 'done') return <Done state={state} dispatch={dispatch} />
  return null
}
