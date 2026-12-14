import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

/** Shared Tailwind classes for text inputs, selects and textareas. */
export const inputCls = (invalid?: boolean) =>
  cn(
    'block w-full rounded-ui border bg-white px-3.5 py-2.5 text-[0.95rem] text-ink shadow-[inset_0_1px_1px_rgb(0_0_0/0.03)] transition-[border-color,box-shadow] duration-200',
    'placeholder:text-ink-muted/70 focus:outline-none focus:ring-3',
    invalid
      ? 'border-danger/70 focus:border-danger focus:ring-danger/15'
      : 'border-ink/15 hover:border-ink/30 focus:border-ochre-600 focus:ring-ochre-500/20',
  );

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

/** Label + control + hint + error, wired up with ids for screen readers. */
export function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-ochre-700">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-ink-muted">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

/** aria props for a control rendered inside <Field>. */
export const describedBy = (id: string, error?: string, hint?: string) => ({
  id,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});

interface ChoiceGroupProps {
  legend: string;
  name: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  columns?: 1 | 2;
}

/** Fieldset for a group of checkboxes or radios. */
export function ChoiceGroup({ legend, name, error, hint, children, columns = 2 }: ChoiceGroupProps) {
  return (
    <fieldset
      className="space-y-2.5 sm:col-span-2"
      aria-describedby={error ? `${name}-error` : hint ? `${name}-hint` : undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className="text-sm font-medium text-ink">
        {legend}
        <span aria-hidden="true" className="ml-0.5 text-ochre-700">
          *
        </span>
      </legend>
      {hint && (
        <p id={`${name}-hint`} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      <div className={cn('grid gap-2', columns === 2 && 'sm:grid-cols-2')}>{children}</div>
      {error && (
        <p id={`${name}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Visual wrapper for a single checkbox or radio option. */
export function Choice({ children, invalid }: { children: ReactNode; invalid?: boolean }) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-ui border bg-white px-3.5 py-3 text-sm text-ink transition-colors',
        'has-[:checked]:border-ochre-600 has-[:checked]:bg-ochre-200/25 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ochre-500/25',
        invalid ? 'border-danger/50' : 'border-ink/15 hover:border-ink/30',
      )}
    >
      {children}
    </label>
  );
}

export const checkCls = 'mt-0.5 size-4 shrink-0 accent-ochre-600';
