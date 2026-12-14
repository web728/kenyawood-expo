import type { FieldErrors, FieldValues } from 'react-hook-form';

/**
 * Invalid-submit handler that focuses the first invalid field in page order.
 *
 * React Hook Form's own focusing follows registration order, and each form
 * registers its consent box first (it is passed to FormShell as a prop), so the
 * built-in behaviour would jump past every other error to the bottom of the form.
 * Forms using this set `shouldFocusError: false`.
 */
export function focusFirstError<T extends FieldValues>(formId: string) {
  return (errors: FieldErrors<T>) => {
    const form = document.getElementById(formId);
    if (!form) return;
    const first = Array.from(form.querySelectorAll<HTMLInputElement>('input[name], select[name], textarea[name]')).find(
      (el) => el.name in errors,
    );
    if (!first) return;
    first.focus({ preventScroll: true });
    // Centre it so the sticky header never covers the field or its message.
    first.scrollIntoView({ block: 'center' });
  };
}
