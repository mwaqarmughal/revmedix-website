import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import Logo from '@/components/site/Logo';
import { IMAGES, SERVICES, SITE } from '@/lib/siteData';

const COMPANY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About / Expertise', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Resources', to: '/resources' },
  { label: 'How It Works', to: '/process' },
  { label: 'Contact / Apply', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:grid-cols-2 lg:grid-cols-4 lg:p-10">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              One specialty. One focused team. Behavioral health billing and revenue cycle management for
              providers who need a true partner—not a black box.
            </p>
            <a
              href={SITE.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform hover:scale-105"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Quick links</h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/65 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-sm text-white/65 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Contact & compliance</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
                <a href={SITE.phoneHref} className="transition-colors hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
                <span>{SITE.serviceArea}</span>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
              <img
                src={IMAGES.hipaa}
                alt="HIPAA-aligned behavioral health billing compliance commitment"
                className="h-14 w-14 rounded-lg object-cover"
                loading="lazy"
              />
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-highlight" strokeWidth={2.2} />
                  HIPAA-aligned
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/60">
                  BAAs available. Encrypted systems. Role-based access. Behavioral health confidentiality first.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>HIPAA-aligned workflows · Business Associate Agreements · Specialty behavioral health RCM</p>
        </div>
      </div>
    </footer>
  );
}
