import Link from 'next/link';
import Image from 'next/image';
import { BUSINESS_INFO, SERVICES, SERVICE_AREAS, getPhoneLink, getEmailLink } from '@/lib/constants';
import { Container } from '@/components/ui';
import { QuoteFormTrigger } from '@/components/features/QuoteFormButton';

const footerLink = 'text-night-soft hover:text-white transition-colors';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-night text-night-soft">
      {/* Main Footer */}
      <div className="py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-x-12 gap-y-12">
            {/* Company Info */}
            <div className="lg:col-span-3">
              <Link href="/" title="Jacksonville Painters - Home" className="mb-5 flex items-center gap-3">
                <Image
                  src="/images/logo/paint-techs-llc-logo.webp"
                  alt="Paint-Techs LLC - Professional Painting Services Jacksonville FL"
                  title="Paint-Techs LLC - Jacksonville Painters"
                  width={180}
                  height={180}
                  className="h-12 w-auto brightness-0 invert"
                  unoptimized
                />
              </Link>
              <p className="max-w-[38ch]">
                Jacksonville&apos;s trusted painting contractor. Quality craftsmanship, premium paints, and exceptional service for your home or business.
              </p>
              <div className="mt-6 flex gap-5">
                <a
                  href={BUSINESS_INFO.links.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-night-soft transition-colors"
                  aria-label="Facebook"
                  title="Follow Paint-Techs LLC on Facebook"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href={BUSINESS_INFO.links.gmb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-night-soft transition-colors"
                  aria-label="Google Business"
                  title="View Paint-Techs LLC on Google Maps"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="mb-5 text-lg font-bold tracking-normal text-white">Our Services</h3>
              <ul className="space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/${service.slug}`}
                      title={`${service.name} Jacksonville FL`}
                      className={footerLink}
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/services" title="All Painting Services Jacksonville FL" className="link-light">
                    View All Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Service Areas */}
            <div className="lg:col-span-3">
              <h3 className="mb-5 text-lg font-bold tracking-normal text-white">Service Areas</h3>
              <ul className="space-y-2.5">
                {SERVICE_AREAS.slice(0, 6).map((area) => (
                  <li key={area.slug}>
                    <Link
                      href={`/${area.slug}-house-painters`}
                      title={`${area.name} Painters - House Painting Services`}
                      className={footerLink}
                    >
                      {area.name}, FL
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/areas-we-serve" title="All Service Areas - Northeast Florida Painters" className="link-light">
                    View All Areas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="mb-5 text-lg font-bold tracking-normal text-white">Contact Us</h3>
              <ul className="space-y-2.5">
                <li>
                  <a href={getPhoneLink()} title="Call Paint-Techs LLC Jacksonville Painters" className="link-light">
                    {BUSINESS_INFO.phone}
                  </a>
                </li>
                <li>
                  <a href={getEmailLink()} title="Email Paint-Techs LLC Jacksonville Painters" className={footerLink}>
                    {BUSINESS_INFO.email}
                  </a>
                </li>
                <li>{BUSINESS_INFO.address.full}</li>
                <li>{BUSINESS_INFO.hours.display}, 7 Days a Week</li>
                <li>
                  <QuoteFormTrigger
                    title="Request a free painting quote"
                    promoTag="footer"
                    className="link-light cursor-pointer"
                  >
                    Free Quote
                  </QuoteFormTrigger>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="pb-8">
        <Container>
          <div className="flex flex-col gap-3 text-sm md:flex-row md:items-start md:justify-between">
            <p>&copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/sitemap-page" title="Sitemap - Paint-Techs LLC Jacksonville Painters" className={footerLink}>
                Sitemap
              </Link>
              <span>For AI agents:</span>
              <Link href="/ai" title="AI agent resources - Paint-Techs LLC" className={footerLink}>
                /ai
              </Link>
              <a href="/llms.txt" title="llms.txt reference file" className={footerLink}>
                llms.txt
              </a>
              <a href="/llms-full.txt" title="llms-full.txt reference file" className={footerLink}>
                llms-full.txt
              </a>
              <a href="/ai-context.json" title="ai-context.json structured data file" className={footerLink}>
                ai-context.json
              </a>
            </div>
          </div>
          <p className="mt-3 text-sm">
            Built by{' '}
            <a
              href="https://www.klikoom.com/?utm_source=client_footer&utm_medium=referral&utm_campaign=paint-techs"
              target="_blank"
              rel="nofollow noopener noreferrer"
              title="Klikoom - Home Services Marketing Agency"
              className="text-white hover:text-night-soft transition-colors"
            >
              Klikoom
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
