export function FaqAccordion({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-white/10 overflow-hidden rounded-sm border border-white/10 bg-ink">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 text-left marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="text-base font-semibold text-paper sm:text-lg">
              {item.question}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-white/15 text-lg leading-none text-crimson group-open:hidden"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 hidden h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-crimson/50 text-lg leading-none text-crimson group-open:inline-flex"
            >
              −
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
