import { useEffect, useState } from 'react';

// PUBLIC_INTERFACE
export function useDebounce(value, delay = 400) {
  /** Debounce a value by delay milliseconds. */
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}
