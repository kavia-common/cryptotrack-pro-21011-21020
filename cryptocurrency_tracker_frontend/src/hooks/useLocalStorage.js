import { useEffect, useState } from 'react';
import { load, save } from '../services/storage';

// PUBLIC_INTERFACE
export function useLocalStorage(key, initialValue) {
  /** React hook syncing state to localStorage using storage service. */
  const [value, setValue] = useState(() => load(key, initialValue));

  useEffect(() => {
    save(key, value);
  }, [key, value]);

  return [value, setValue];
}
