import Link from 'next/link';
import RevealOnScroll from '@/components/motion/RevealOnScroll';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { zones } from '@/data/zones';

/** Which visitor groups each zone is aimed at, as a scannable table. */
export default function InterestMatrix() {
  return (
    <Section tone="sand" labelledBy="matrix-title">
      <Container className="space-y-10">
        <SectionHeading
          id="matrix-title"
          eyebrow="Find your zone"
          title={
            <>
              Where each visitor group <em>should start</em>
            </>
          }
          lead="A quick guide to the zones most relevant to each type of buyer."
        />
        <RevealOnScroll className="overflow-x-auto rounded-panel border border-ink/10 bg-white">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <caption className="sr-only">Exhibition zones and the visitor groups they serve</caption>
            <thead className="bg-charcoal-900 text-sand-100">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Zone
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">
                  Most relevant for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {zones.map((z) => (
                <tr key={z.slug} className="align-top">
                  <th scope="row" className="w-1/3 px-5 py-4 font-display font-semibold text-ink">
                    <Link href={`/exhibitor-profile/${z.slug}`} className="hover:text-ochre-700">
                      {z.title}
                    </Link>
                  </th>
                  <td className="px-5 py-4 text-ink-soft">{z.buyers.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </RevealOnScroll>
      </Container>
    </Section>
  );
}
