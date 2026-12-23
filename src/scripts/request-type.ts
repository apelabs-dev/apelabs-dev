/**
 * The request type question, shared by the two diagnostic forms.
 *
 * "When did it first stop working?" only makes sense for a fix. The markup always shows it, with a note saying
 * so, for readers without JavaScript. This drops the note and shows the question only while the fix option is
 * chosen. Hiding it also clears and disables it, so an answer given before switching is never sent.
 */
export function initRequestType(form: HTMLFormElement): void {
  const timing = form.querySelector<HTMLFieldSetElement>('[data-field="noticed"]');
  const note = timing?.querySelector<HTMLElement>('[data-nojs-note]');
  if (!timing || !note) return;

  // A hidden element still describes what points at it, so the reference goes too.
  note.hidden = true;
  timing.removeAttribute('aria-describedby');

  const sync = () => {
    const fix = form.querySelector('input[name="request_type"][data-fix]:checked') !== null;
    timing.hidden = !fix;
    timing.disabled = !fix;
    if (!fix) for (const radio of timing.querySelectorAll<HTMLInputElement>('input[type="radio"]')) radio.checked = false;
  };
  form.addEventListener('change', sync);
  // A reload or a step back can restore earlier choices without a change event.
  window.addEventListener('pageshow', sync);
  sync();
}
