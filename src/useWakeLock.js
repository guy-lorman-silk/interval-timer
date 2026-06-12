import { useRef, useEffect } from 'react'

export function useWakeLock(active) {
  const lockRef = useRef(null)

  useEffect(() => {
    if (!active) {
      lockRef.current?.release()
      lockRef.current = null
      return
    }
    navigator.wakeLock?.request('screen')
      .then(lock => { lockRef.current = lock })
      .catch(() => {})
  }, [active])
}
