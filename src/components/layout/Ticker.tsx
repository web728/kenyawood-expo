import { event } from '@/config/site';

const items = [
  `Stand booking open for the ${event.edition} edition`,
  event.datesLabel,
  event.venue.full,
  `Alongside ${event.coLocated.name}`,
  'Supported by KNCCI',
];

/** Event highlights bar. Scrolls gently on small screens; static where it fits. */
export default function Ticker() {
  return (
    <div className="relative h-ticker overflow-hidden bg-charcoal-950 text-[0.8125rem] text-sand-200" role="region" aria-label="Event highlights">
      <div className="flex h-full w-max animate-marquee items-center motion-reduce:animate-none xl:w-full xl:animate-none xl:justify-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className={copy === 1 ? 'flex items-center xl:hidden' : 'flex items-center'}
          >
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap px-5">
                <span aria-hidden="true" className="mr-5 size-1 rounded-full bg-ochre-500" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
