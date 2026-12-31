/**
 * Arrow keys for a row of role="radio" buttons (the WAI-ARIA radio pattern). Put it on the role="radiogroup" element as onKeyDown.
 * It focuses and presses the next choice, so the choice’s own onClick does the work.
 */
export function radioKeys(e: React.KeyboardEvent<HTMLElement>) {
  const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
  if (!step) return;
  const radios = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)')];
  const at = radios.findIndex((r) => r === document.activeElement);
  if (at < 0) return;
  e.preventDefault();
  const next = radios[(at + step + radios.length) % radios.length]!;
  next.focus();
  next.click();
}
