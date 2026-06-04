import { ref, readonly } from 'vue';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'nexus-theme';

function resolveInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'dark' || stored === 'light') return stored;

  // Fall back to system preference, defaulting to dark (the design's primary look).
  const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches;
  return prefersLight ? 'light' : 'dark';
}

// Module-level singleton so every component shares the same reactive theme.
const theme = ref<Theme>(resolveInitialTheme());

function applyTheme(value: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', value === 'dark');
  root.classList.toggle('light', value === 'light');
}

function setTheme(value: Theme): void {
  theme.value = value;
  applyTheme(value);
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, value);
  }
}

function toggleTheme(): void {
  setTheme(theme.value === 'dark' ? 'light' : 'dark');
}

export function useTheme() {
  // Ensure the DOM reflects the current theme whenever the composable is used.
  applyTheme(theme.value);

  return {
    theme: readonly(theme),
    setTheme,
    toggleTheme,
  };
}
