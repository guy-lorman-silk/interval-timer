import { STORAGE_KEYS } from '../constants.js'
import { initAudio } from '../useVoice.js'

function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
}

export default function Setup({ state, dispatch }) {
  const { exercises, workSecs, restSecs, rounds } = state

  const mins = Math.round(exercises.length * rounds * (workSecs + restSecs) / 60)

  function updateExercise(i, val) {
    const next = exercises.map((ex, idx) => idx === i ? val : ex)
    save(STORAGE_KEYS.exercises, next)
    dispatch({ type: 'UPDATE_CONFIG', payload: { exercises: next } })
  }

  function removeExercise(i) {
    if (exercises.length <= 1) return
    const next = exercises.filter((_, idx) => idx !== i)
    save(STORAGE_KEYS.exercises, next)
    dispatch({ type: 'UPDATE_CONFIG', payload: { exercises: next } })
  }

  function addExercise() {
    const next = [...exercises, 'New Exercise']
    save(STORAGE_KEYS.exercises, next)
    dispatch({ type: 'UPDATE_CONFIG', payload: { exercises: next } })
  }

  function setWorkSecs(v) {
    save(STORAGE_KEYS.workSecs, v)
    dispatch({ type: 'UPDATE_CONFIG', payload: { workSecs: v } })
  }

  function setRestSecs(v) {
    save(STORAGE_KEYS.restSecs, v)
    dispatch({ type: 'UPDATE_CONFIG', payload: { restSecs: v } })
  }

  function setRounds(v) {
    const clamped = Math.max(1, Math.min(10, v))
    save(STORAGE_KEYS.rounds, clamped)
    dispatch({ type: 'UPDATE_CONFIG', payload: { rounds: clamped } })
  }

  function handleStart() {
    initAudio()
    dispatch({ type: 'START' })
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Interval Timer</h1>

      <div style={styles.section}>
        <label style={styles.label}>Exercises</label>
        {exercises.map((ex, i) => (
          <div key={i} style={styles.exerciseRow}>
            <span style={styles.exerciseNum}>{i + 1}.</span>
            <input
              style={styles.exerciseInput}
              value={ex}
              onChange={e => updateExercise(i, e.target.value)}
            />
            <button
              style={styles.removeBtn}
              onClick={() => removeExercise(i)}
              aria-label="Remove exercise"
              disabled={exercises.length <= 1}
            >×</button>
          </div>
        ))}
        <button style={styles.addBtn} onClick={addExercise}>+ Add exercise</button>
      </div>

      <div style={styles.section}>
        <div style={styles.sliderRow}>
          <label style={styles.label}>Work time</label>
          <span style={{ ...styles.sliderVal, color: '#1D9E75' }}>{workSecs}s</span>
        </div>
        <input
          type="range" min={10} max={90} step={5}
          value={workSecs}
          onChange={e => setWorkSecs(Number(e.target.value))}
          style={styles.slider}
        />
      </div>

      <div style={styles.section}>
        <div style={styles.sliderRow}>
          <label style={styles.label}>Rest time</label>
          <span style={{ ...styles.sliderVal, color: '#C97B00' }}>{restSecs}s</span>
        </div>
        <input
          type="range" min={5} max={60} step={5}
          value={restSecs}
          onChange={e => setRestSecs(Number(e.target.value))}
          style={styles.slider}
        />
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Rounds</label>
        <div style={styles.roundsRow}>
          <button style={styles.roundBtn} onClick={() => setRounds(rounds - 1)}>−</button>
          <span style={styles.roundsVal}>{rounds}</span>
          <button style={styles.roundBtn} onClick={() => setRounds(rounds + 1)}>+</button>
        </div>
      </div>

      <p style={styles.summary}>
        {exercises.length} exercises × {rounds} rounds · ~{mins} min
      </p>

      <button style={styles.startBtn} onClick={handleStart}>Start</button>

      <p style={styles.footer}>📱 Android: Chrome ⋮ → Add to Home Screen</p>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 480,
    margin: '0 auto',
    padding: '24px 20px 40px',
    fontFamily: 'system-ui, sans-serif',
    color: '#111',
  },
  header: {
    fontSize: 28,
    fontWeight: 700,
    textAlign: 'center',
    marginBottom: 28,
    color: '#111',
  },
  section: {
    marginBottom: 24,
  },
  label: {
    display: 'block',
    fontWeight: 600,
    marginBottom: 8,
    fontSize: 15,
  },
  exerciseRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  exerciseNum: {
    minWidth: 24,
    color: '#666',
    fontSize: 14,
  },
  exerciseInput: {
    flex: 1,
    padding: '8px 10px',
    border: '1px solid #ccc',
    borderRadius: 6,
    fontSize: 15,
    outline: 'none',
  },
  removeBtn: {
    background: 'none',
    border: '1px solid #ccc',
    borderRadius: 6,
    width: 32,
    height: 32,
    cursor: 'pointer',
    fontSize: 18,
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  },
  addBtn: {
    marginTop: 6,
    padding: '8px 16px',
    background: 'none',
    border: '2px dashed #aaa',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
    color: '#555',
    width: '100%',
  },
  sliderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sliderVal: {
    fontWeight: 700,
    fontSize: 16,
  },
  slider: {
    width: '100%',
    height: 6,
    cursor: 'pointer',
  },
  roundsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  roundBtn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    border: '1px solid #ccc',
    background: '#f5f5f5',
    fontSize: 22,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1,
    padding: 0,
  },
  roundsVal: {
    fontSize: 24,
    fontWeight: 700,
    minWidth: 32,
    textAlign: 'center',
  },
  summary: {
    textAlign: 'center',
    color: '#555',
    fontSize: 14,
    marginBottom: 20,
  },
  startBtn: {
    width: '100%',
    padding: '16px',
    background: '#1D9E75',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: 18,
    fontWeight: 700,
    cursor: 'pointer',
    marginBottom: 16,
  },
  footer: {
    textAlign: 'center',
    color: '#888',
    fontSize: 13,
  },
}
