export const FACE_NAMES = [
  'default',
  'happy',
  'cute',
  'wink',
  'dizzy',
  'sleepy',
  'angry',
] as const;

export type FaceName = (typeof FACE_NAMES)[number];

export const DEFAULT_FACE: FaceName = 'default';
export const CUTE_FACE: FaceName = 'cute';
export const WINK_FACE: FaceName = 'wink';

export const LONG_PRESS_MS = 450;
export const IDLE_AFTER_MS = 8000;
export const WINK_DURATION_MS = 400;
export const IDLE_CHECK_MS = 1000;
export const WINK_COOLDOWN_MS = 12000;

export function nextTapFace(current: FaceName): FaceName {
  const index = FACE_NAMES.indexOf(current);
  const nextIndex = index < 0 ? 0 : (index + 1) % FACE_NAMES.length;
  return FACE_NAMES[nextIndex];
}

export function shouldIdleWink(
  now: number,
  lastInteraction: number,
  lastWink: number,
  current: FaceName,
): boolean {
  return (
    current !== WINK_FACE &&
    now - lastInteraction >= IDLE_AFTER_MS &&
    now - lastWink >= WINK_COOLDOWN_MS
  );
}
