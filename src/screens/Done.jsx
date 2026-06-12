export default function Done({ state, dispatch }) {
  const { rounds, exercises } = state

  return (
    <div style={styles.container}>
      <div style={styles.emoji}>🎉</div>
      <h1 style={styles.title}>Workout complete!</h1>
      <p style={styles.summary}>{rounds} rounds · {exercises.length} exercises</p>
      <button style={styles.btn} onClick={() => dispatch({ type: 'BACK' })}>
        Go again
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
    justifyContent: 'center',
    fontFamily: 'system-ui, sans-serif',
    padding: 24,
    background: '#fff',
  },
  emoji: {
    fontSize: 80,
    marginBottom: 16,
    lineHeight: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 700,
    margin: '0 0 12px',
    color: '#111',
  },
  summary: {
    fontSize: 18,
    color: '#555',
    marginBottom: 40,
  },
  btn: {
    padding: '16px 48px',
    background: '#1D9E75',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: 18,
    fontWeight: 700,
    cursor: 'pointer',
  },
}
