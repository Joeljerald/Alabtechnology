// Keep keyboard navigation inside the active dialog until it closes.
export const handleDialogTab = (event) => {
  if (event.key !== 'Tab') return;

  const controls = event.currentTarget.querySelectorAll(
    'button:enabled, input:enabled, textarea:enabled, select:enabled'
  );
  const first = controls[0];
  const last = controls[controls.length - 1];

  if (!first) {
    event.preventDefault();
  } else if (event.shiftKey && event.target === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && event.target === last) {
    event.preventDefault();
    first.focus();
  }
};
