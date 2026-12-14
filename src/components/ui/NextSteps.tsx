/** Compact vertical "what happens next" list for form sidebars. */
export default function NextSteps({ title = 'What happens next', steps }: { title?: string; steps: string[] }) {
  return (
    <div className="rounded-panel bg-charcoal-900 p-7 text-sand-100">
      <h2 className="font-display text-lg font-semibold text-sand-50">{title}</h2>
      <ol className="mt-5 space-y-4">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-4 text-sm text-sand-300">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ochre-500 font-display text-xs font-semibold text-charcoal-950">
              {i + 1}
            </span>
            <span className="pt-0.5">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
