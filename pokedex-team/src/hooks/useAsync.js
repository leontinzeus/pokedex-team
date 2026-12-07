import { useEffect, useState } from 'react'

// Runs an async function when `deps` change and keeps the result in state.
// Stale results are ignored if the component moved on to other deps.
export function useAsync(asyncFn, deps) {
  const [state, setState] = useState({ loading: true, data: null, error: null })

  useEffect(() => {
    let active = true
    setState((previous) => ({ ...previous, loading: true, error: null }))
    asyncFn().then(
      (data) => active && setState({ loading: false, data, error: null }),
      (error) => active && setState({ loading: false, data: null, error }),
    )
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
