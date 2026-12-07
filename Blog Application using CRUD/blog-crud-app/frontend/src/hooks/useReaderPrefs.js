import { useState, useEffect } from 'react';

const PREFS_KEY = 'folio_reader_prefs_v1';

const defaultPrefs = {
  fontFamily: 'serif', // 'serif' | 'sans'
  fontSize: 'md',      // 'sm' | 'md' | 'lg'
  focusMode: false
};

export function useReaderPrefs() {
  const [prefs, setPrefs] = useState(() => {
    try {
      const saved = localStorage.getItem(PREFS_KEY);
      return saved ? { ...defaultPrefs, ...JSON.parse(saved) } : defaultPrefs;
    } catch {
      return defaultPrefs;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  const setFontFamily = (fontFamily) => setPrefs((prev) => ({ ...prev, fontFamily }));
  const setFontSize = (fontSize) => setPrefs((prev) => ({ ...prev, fontSize }));
  const toggleFocusMode = () => setPrefs((prev) => ({ ...prev, focusMode: !prev.focusMode }));

  return { prefs, setFontFamily, setFontSize, toggleFocusMode };
}
