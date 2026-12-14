import Link from 'next/link';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { cn } from '@/lib/utils/cn';
import { checkCls } from './fields';

export default function ConsentField({
  id,
  registration,
  error,
}: {
  id: string;
  registration: UseFormRegisterReturn;
  error?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className={cn('flex cursor-pointer gap-3 text-sm leading-relaxed', error ? 'text-danger' : 'text-ink-soft')}>
        <input
          id={id}
          type="checkbox"
          {...registration}
          className={checkCls}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>
          I agree that the organisers of Kenya Wood International Expo may store my details and contact me about this
          request, as described in the{' '}
          <Link href="/privacy-policy" className="font-medium text-ochre-700 underline underline-offset-2" target="_blank">
            privacy policy
          </Link>
          .<span aria-hidden="true" className="ml-0.5 text-ochre-700">*</span>
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} className="pl-7 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
