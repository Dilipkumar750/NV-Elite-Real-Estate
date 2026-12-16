import { useState, useEffect } from 'react';

/**
 * Generic API hook — fetches data on mount (and when deps change).
 * Falls back to `fallback` if the fetch fails.
 */
export function useApi(fetchFn, fallback = null, deps = []) {
  const [data, setData]       = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchFn()
      .then((result) => {
        if (!cancelled) {
          setData(result && (Array.isArray(result) ? result.length > 0 : true) ? result : fallback);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          // keep fallback data intact so UI still renders
        }
      });

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const refetch = () => {
    setLoading(true);
    setError(null);
    fetchFn()
      .then((result) => {
        setData(result && (Array.isArray(result) ? result.length > 0 : true) ? result : fallback);
        setLoading(false);
      })
      .catch((err) => { setError(err.message); setLoading(false); });
  };

  return { data, loading, error, refetch };
}
