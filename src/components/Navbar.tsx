import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {Link, useRouter} from '../lib/router';
import {STUDIO_CONFIG, STUDIO_NAV_LINKS} from '../data/studio';

export function Navbar() {
  const {path} = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = path === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const useSolidSurface = !isHome || scrolled || mobileOpen;
  const centerLinks = STUDIO_NAV_LINKS.filter((item) => item.to !== '/contact');

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        useSolidSurface
          ? 'bg-[#243B5A]/95 backdrop-blur-sm border-b border-[#527DA8]/30'
          : 'bg-gradient-to-b from-[#17283F]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Official Brand Wordmark & Logo Asset Placeholder */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-[#EAF1F7] hover:text-[#A8C8E5] transition-colors whitespace-nowrap shrink-0"
          aria-label="Apexeal Studios Home"
        >
          {STUDIO_CONFIG.logoAssetUrl ? (
            <img
              src={STUDIO_CONFIG.logoAssetUrl}
              alt="Apexeal Studios logo"
              className="h-9 w-9 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span
              title="Official Apexeal Studios logo asset placeholder"
              aria-hidden="true"
              className="inline-flex items-center justify-center h-7 px-2 border border-dashed border-[#A8C8E5]/60 text-[10px] tracking-wider text-[#A8C8E5] select-none shrink-0"
            >
              LOGO
            </span>
          )}
          <span className="font-display text-sm sm:text-base tracking-wider uppercase whitespace-nowrap shrink-0">
            {STUDIO_CONFIG.name}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm text-[#EAF1F7]/85"
        >
          {centerLinks.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#EAF1F7]'
                    : 'text-[#A8C8E5]/85 hover:text-[#EAF1F7]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A8C8E5]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            aria-current={isActive('/contact') ? 'page' : undefined}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-xs tracking-wide border transition-colors duration-150 whitespace-nowrap shrink-0 ${
              isActive('/contact')
                ? 'bg-[#EAF1F7] text-[#243B5A] border-[#EAF1F7]'
                : 'bg-[#344B62]/70 text-[#EAF1F7] border-[#A8C8E5]/45 hover:bg-[#527DA8] hover:border-[#A8C8E5]'
            }`}
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#EAF1F7] hover:text-[#A8C8E5] border border-[#527DA8]/40 bg-[#243B5A]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#243B5A] border-t border-[#527DA8]/30 px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {STUDIO_NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between min-h-[44px] px-3 py-2 text-sm transition-colors ${
                      active
                        ? 'bg-[#344B62] text-[#EAF1F7]'
                        : 'text-[#A8C8E5] hover:bg-[#344B62]/50 hover:text-[#EAF1F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="text-xs text-[#A8C8E5]">Current</span>}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2 mt-2 border-t border-[#527DA8]/25">
              <Link
                to="/legal"
                aria-current={isActive('/legal') ? 'page' : undefined}
                className={`flex items-center min-h-[44px] px-3 py-2 text-sm transition-colors ${
                  isActive('/legal')
                    ? 'bg-[#344B62] text-[#EAF1F7]'
                    : 'text-[#A8C8E5]/85 hover:bg-[#344B62]/50 hover:text-[#EAF1F7]'
                }`}
              >
                Legal &amp; Notices
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
