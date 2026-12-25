import { useCallback, useEffect, useState } from 'react';

export function useTracks(load) {
  const [state, set] = useState({});
  const run = useCallback(() => {
    let live = true;
    set({});
    load().then((tracks) => live && set({ tracks }), (e) => live && set({ error: e.message }));
    return () => { live = false; };
  }, [load]);
  useEffect(run, [run]);
  return { ...state, retry: run };
}
