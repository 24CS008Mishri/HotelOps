export const MONO = 'ui-monospace,Menlo,monospace';

/** Accent stripe for operational alerts. */
export const HATCH = 'linear-gradient(var(--color-accent-2),var(--color-accent-2))';

/** Badge for operational alerts. */
export const ALERT_CHIP =
  'display:inline-block;padding:3px 7px;border-radius:6px;background:var(--color-danger-bg);color:var(--color-accent-2-800);' +
  'font-family:' + MONO + ';font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase';

export const PRIMARY_BTN =
  'padding:8px 14px;min-height:38px;cursor:pointer;border-radius:var(--radius-sm);font-family:var(--font-heading);font-weight:600;' +
  'font-size:13px;background:var(--color-accent);color:white;border:1px solid var(--color-accent)';

export const EDIT_BTN =
  'padding:5px 10px;min-height:32px;cursor:pointer;border-radius:var(--radius-sm);font-family:var(--font-heading);font-weight:600;' +
  'font-size:12px;background:transparent;border:1px solid var(--color-divider);color:var(--color-text)';

export const DELETE_BTN =
  'padding:5px 10px;min-height:32px;cursor:pointer;border-radius:var(--radius-sm);font-family:var(--font-heading);font-weight:600;' +
  'font-size:12px;background:var(--color-danger-bg);border:1px solid var(--color-danger-bg);color:var(--color-accent-2-800)';

export function chip(active: boolean): string {
  return 'padding:7px 12px;border-radius:var(--radius-sm);border:1px solid var(--color-divider);cursor:pointer;font-family:var(--font-body);' +
    'font-size:12px;font-weight:500;' +
    (active ? 'background:var(--color-text);color:var(--color-bg)' : 'background:var(--color-surface);color:var(--color-text)');
}

export function tag(kind: 'alert' | 'ink' | 'ghost' | 'neutral'): string {
  if (kind === 'alert') return 'background:var(--color-danger-bg);color:var(--color-accent-2-800);font-weight:600';
  if (kind === 'ink') return 'background:var(--color-text);color:var(--color-bg);font-weight:600';
  if (kind === 'ghost') return 'border:1px solid var(--color-neutral-500);color:var(--color-neutral-800)';
  return 'background:var(--color-neutral-200);color:var(--color-neutral-800)';
}
