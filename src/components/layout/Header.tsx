'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { BUSINESS_INFO, SERVICES } from '@/lib/constants';
import PhoneLink from '@/components/tracking/PhoneLink';
import { locationsData } from '@/data/locations';
import { Container } from '@/components/ui';
import QuoteFormButton from '@/components/features/QuoteFormButton';

type DropdownItem = {
  href: string;
  label: string;
  description?: string;
};

type NavLink = {
  href: string;
  label: string;
  title: string;
  dropdownItems?: DropdownItem[];
};

const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const servicesDropdown: DropdownItem[] = SERVICES.map((s) => ({
    href: `/${s.slug}`,
    label: s.name,
    description: s.shortDescription,
  }));

  const areasDropdown: DropdownItem[] = locationsData.map((loc) => ({
    href: `/${loc.slug}-house-painters`,
    label: loc.name,
    description: loc.county,
  }));

  const navLinks: NavLink[] = [
    { href: '/', label: 'Home', title: 'Jacksonville Painters - Home' },
    { href: '/about', label: 'About', title: 'About Paint-Techs LLC Jacksonville Painters' },
    {
      href: '/services',
      label: 'Services',
      title: 'Painting Services Jacksonville FL',
      dropdownItems: servicesDropdown,
    },
    { href: '/gallery', label: 'Gallery', title: 'Painting Project Gallery Jacksonville' },
    {
      href: '/areas-we-serve',
      label: 'Areas',
      title: 'Service Areas - Jacksonville & Northeast FL',
      dropdownItems: areasDropdown,
    },
    { href: '/blog', label: 'Blog', title: 'Painting Tips & Blog' },
    { href: '/contact', label: 'Contact', title: 'Contact Jacksonville Painters - Free Estimate' },
  ];

  const isActive = (link: NavLink) => {
    if (link.href === '/') return pathname === '/';
    if (pathname === link.href || pathname.startsWith(`${link.href}/`)) return true;
    return Boolean(link.dropdownItems?.some((item) => item.href === pathname));
  };

  const linkColor = (link: NavLink) => (isActive(link) ? 'text-cobalt' : 'text-ink hover:text-cobalt');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-line">
      <Container>
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" title="Jacksonville Painters - Home" className="flex items-center gap-2.5">
            <Image
              src="/images/logo/paint-techs-llc-logo.webp"
              alt="Paint-Techs LLC - Professional Painting Services Jacksonville FL"
              title="Paint-Techs LLC - Jacksonville Painters"
              width={180}
              height={180}
              className="h-11 w-auto"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            {navLinks.map((link) => {
              const isOpen = openDropdown === link.href;
              const dropdownWidth = link.href === '/areas-we-serve' ? 'w-72' : 'w-80';
              return (
                <div key={link.href} className="relative">
                  {link.dropdownItems ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(link.href)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <Link
                        href={link.href}
                        title={link.title}
                        aria-current={isActive(link) ? 'page' : undefined}
                        className={`flex h-16 items-center gap-1 px-3.5 text-base font-semibold transition-colors ${linkColor(link)}`}
                      >
                        {link.label}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="square" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </Link>
                      {/* Dropdown */}
                      <div
                        className={`absolute top-full left-0 ${dropdownWidth} max-h-[480px] overflow-y-auto bg-night py-3 ${
                          isOpen ? 'block' : 'hidden'
                        }`}
                      >
                        {link.dropdownItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            title={`${item.label} - Paint-Techs LLC`}
                            className="group/item block px-5 py-2.5 text-white"
                          >
                            <span className="font-semibold group-hover/item:underline underline-offset-4">{item.label}</span>
                            {item.description && (
                              <span className="block text-sm text-night-soft line-clamp-1">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      title={link.title}
                      aria-current={isActive(link) ? 'page' : undefined}
                      className={`flex h-16 items-center px-3.5 text-base font-semibold transition-colors ${linkColor(link)}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-5">
            <PhoneLink
              location="header"
              className="flex items-center gap-2 font-semibold text-ink hover:text-cobalt transition-colors"
            >
              <PhoneIcon />
              <span className="hidden xl:inline">{BUSINESS_INFO.phone}</span>
            </PhoneLink>
            <QuoteFormButton
              variant="primary"
              size="sm"
              title="Request a free painting quote"
              promoTag="header"
            >
              Free Quote
            </QuoteFormButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden -mr-2 p-2 text-ink hover:text-cobalt"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="square" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="square" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white max-h-[calc(100vh-4rem)] overflow-y-auto ${
          isMobileMenuOpen ? 'block' : 'hidden'
        }`}
      >
        <Container>
          <nav className="pt-2 pb-6">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  title={link.title}
                  className={`block py-2.5 text-lg font-bold ${linkColor(link)}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
                {link.dropdownItems && (
                  <div className="grid grid-cols-2 gap-x-4 pb-3">
                    {link.dropdownItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        title={`${item.label} - Paint-Techs LLC`}
                        className="block py-1.5 text-ink-soft hover:text-cobalt"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="grid gap-3 pt-5">
              <PhoneLink location="header" className="btn btn-outline w-full">
                <PhoneIcon />
                Call {BUSINESS_INFO.phone}
              </PhoneLink>
              <QuoteFormButton
                variant="primary"
                className="w-full"
                title="Request a free painting quote"
                promoTag="header-mobile"
              >
                Get a Free Quote
              </QuoteFormButton>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
