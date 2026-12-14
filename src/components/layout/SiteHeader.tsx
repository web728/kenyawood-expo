import Logo from '@/components/brand/Logo';
import DesktopNav from '@/components/navigation/DesktopNav';
import MobileMenu from '@/components/navigation/MobileMenu';
import ButtonLink from '@/components/ui/ButtonLink';
import Container from '@/components/ui/Container';
import { nav } from '@/config/site';
import Ticker from './Ticker';

/** Ticker + sticky header. Server component; only the menus hydrate. */
export default function SiteHeader() {
  return (
    <>
      <Ticker />
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-sand-50/92 backdrop-blur-md supports-[backdrop-filter]:bg-sand-50/80">
        <Container className="flex h-header items-center justify-between gap-4">
          <Logo priority className="w-[118px] sm:w-[136px]" />
          <DesktopNav groups={nav} />
          <div className="flex items-center gap-2">
            {/* Wrapper controls visibility: ButtonLink's own inline-flex would override `hidden`. */}
            <div className="hidden md:block">
              <ButtonLink href="/visitor-registration" variant="outline" icon="none">
                Register to visit
              </ButtonLink>
            </div>
            <ButtonLink href="/exhibitor-registration" className="whitespace-nowrap px-4 sm:px-5">
              Book a stand
            </ButtonLink>
            <MobileMenu groups={nav} />
          </div>
        </Container>
      </header>
    </>
  );
}
