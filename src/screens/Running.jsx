import { useState } from 'react'

function bgColor(phase, t) {
  if (phase === 'prep') return '#444441'
  if (phase === 'work') return t <= 3 ? '#A32D2D' : '#0F6E56'
  if (phase === 'rest') return '#854F0B'
  return '#444441'
}

function phaseLabel(phase) {
  if (phase === 'prep') return 'PREP'
  if (phase === 'work') return 'WORK'
  if (phase === 'rest') return 'REST'
  return ''
}

function phaseTotal(phase, state) {
  if (phase === 'prep') return 10
  if (phase === 'work') return state.workSecs
  if (phase === 'rest') return state.restSecs
  return 1
}

function formatTime(t) {
  const m = Math.floor(t / 60)
  const s = t % 60
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : String(s)
}

export default function Running({ state, dispatch }) {
  const { phase, t, exIdx, roundIdx, rounds, exercises, workSecs, restSecs, paused } = state
  const [confirmStop, setConfirmStop] = useState(false)

  const bg = bgColor(phase, t)
  const total = phaseTotal(phase, state)
  const progress = (t / total) * 100

  const exerciseName = phase === 'rest' ? 'Rest' : exercises[exIdx]
  const nextExercise = phase === 'work' && exIdx + 1 < exercises.length
    ? exercises[exIdx + 1]
    : phase === 'work' && roundIdx < rounds
    ? `Round ${roundIdx + 1} → ${exercises[0]}`
    : null

  function handleStop() {
    if (confirmStop) {
      dispatch({ type: 'BACK' })
      setConfirmStop(false)
    } else {
      setConfirmStop(true)
      setTimeout(() => setConfirmStop(false), 3000)
    }
  }

  return (
    <div style={{ ...styles.container, background: bg }}>
      <div style={styles.topBar}>
        <button style={styles.stopBtn} onClick={handleStop}>
          {confirmStop ? 'Confirm?' : '✕ Stop'}
        </button>
        <span style={styles.roundLabel}>Round {roundIdx} / {rounds}</span>
      </div>

      <div style={styles.phasePill}>{phaseLabel(phase)}</div>

      <div style={styles.exerciseName}>{exerciseName}</div>

      <div style={styles.timer}>{formatTime(t)}</div>

      <div style={styles.progressTrack}>
        <div
          style={{
            ...styles.progressBar,
            width: `${progress}%`,
            transition: 'width 0.9s linear',
          }}
        />
      </div>

      <div style={styles.dots}>
        {exercises.map((_, i) => {
          const isDone    = i < exIdx || (i === exIdx && phase === 'rest')
          const isCurrent = i === exIdx && phase !== 'rest'
          const opacity   = (isDone || isCurrent) ? 1 : 0.3
          return (
            <span
              key={i}
              style={{ ...styles.dot, opacity }}
            />
          )
        })}
      </div>

      {nextExercise && (
        <div style={styles.nextEx}>Next → {nextExercise}</div>
      )}

      <button style={styles.pauseBtn} onClick={() => dispatch({ type: 'PAUSE' })}>
        {paused ? '▶ Resume' : '⏸ Pause'}
      </button>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px 24px',
    fontFamily: 'system-ui, sans-serif',
    color: '#fff',
    transition: 'background 0.25s ease',
    boxSizing: 'border-box',
  },
  topBar: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  stopBtn: {
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    borderRadius: 8,
    color: '#fff',
    padding: '8px 14px',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
  },
  roundLabel: {
    fontSize: 16,
    fontWeight: 600,
    opacity: 0.9,
  },
  phasePill: {
    background: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    padding: '4px 16px',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.1em',
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 25,
    fontWeight: 600,
    textAlign: 'center',
    marginBottom: 8,
    minHeight: 36,
  },
  timer: {
    fontSize: 110,
    fontWeight: 700,
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1,
    marginBottom: 24,
    letterSpacing: '-4px',
  },
  progressTrack: {
    width: '100%',
    height: 8,
    background: 'rgba(255,255,255,0.25)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressBar: {
    height: '100%',
    background: '#fff',
    borderRadius: 4,
  },
  dots: {
    display: 'flex',
    gap: 8,
    marginBottom: 16,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: '#fff',
  },
  nextEx: {
    fontSize: 15,
    opacity: 0.85,
    marginBottom: 24,
    textAlign: 'center',
  },
  pauseBtn: {
    marginTop: 'auto',
    padding: '14px 40px',
    background: 'rgba(255,255,255,0.2)',
    border: '2px solid rgba(255,255,255,0.5)',
    borderRadius: 10,
    color: '#fff',
    fontSize: 17,
    fontWeight: 700,
    cursor: 'pointer',
  },
}
