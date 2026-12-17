import { fetchClientSettings, saveClientSettings } from '../services/userSettings';

// Width of the old-side code column in split view, as a percentage of the diff table.
// Unset means both sides share the space equally.
const CSS_VARIABLE = '--split-old-width';
const STORAGE_KEY = 'difit.splitOldWidth';

const SPLIT_OLD_MIN_PERCENT = 15;
const SPLIT_OLD_MAX_PERCENT = 70;

const clamp = (percent: number): number =>
  Math.max(SPLIT_OLD_MIN_PERCENT, Math.min(SPLIT_OLD_MAX_PERCENT, percent));

// Written to the root element so every chunk table resizes without a React re-render.
export function applySplitOldWidth(percent: number | null): void {
  if (percent === null) {
    document.documentElement.style.removeProperty(CSS_VARIABLE);
  } else {
    document.documentElement.style.setProperty(CSS_VARIABLE, `${clamp(percent)}%`);
  }
}

export function saveSplitOldWidth(percent: number | null): void {
  const value = percent === null ? null : clamp(percent);
  applySplitOldWidth(value);
  try {
    if (value === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    }
  } catch {
    // Ignore localStorage errors (e.g. disabled storage).
  }
  saveClientSettings({ splitOldWidth: value });
}

function getStoredSplitOldWidth(): number | null {
  try {
    const value = Number.parseFloat(window.localStorage.getItem(STORAGE_KEY) ?? '');
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

export async function restoreSplitOldWidth(): Promise<void> {
  applySplitOldWidth(getStoredSplitOldWidth());
  const client = await fetchClientSettings();
  if (!client || !('splitOldWidth' in client)) return;
  const remote = client.splitOldWidth;
  applySplitOldWidth(typeof remote === 'number' && Number.isFinite(remote) ? remote : null);
}
