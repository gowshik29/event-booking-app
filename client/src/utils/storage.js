const hasWindow = () => typeof window !== "undefined";

// Utility wrapper around localStorage to keep code clean
export const storage = {
  get(key) {
    if (!hasWindow()) return null;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn(`Failed to read ${key} from storage`, error);
      return null;
    }
  },
  set(key, value) {
    if (!hasWindow()) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    if (!hasWindow()) return;
    window.localStorage.removeItem(key);
  },
};
