export function loadStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function isPlainObject(v: any) {
  return v && typeof v === 'object' && !Array.isArray(v);
}

/**
 * Save to localStorage but avoid overwriting non-empty existing data with an empty value.
 * Useful to prevent accidental overwrite on initial component mount when state is still empty.
 */
export function saveStorageSafe<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      const existing = JSON.parse(raw) as any;
      // If existing has data and new value is empty array/object, skip saving.
      if (Array.isArray(existing) && Array.isArray(value) && existing.length > 0 && (value as any).length === 0) {
        return;
      }
      if (isPlainObject(existing) && isPlainObject(value) && Object.keys(existing).length > 0 && Object.keys(value as any).length === 0) {
        return;
      }
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function removeStorage(key: string) {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(key);
}
