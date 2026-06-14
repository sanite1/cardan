import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';
import { navLinks, contact, company, assets, services } from '@/data/content';

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
      {children}
      <span className="mt-3 block h-0.5 w-8 rounded-full bg-electric-500" />
    </h3>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-steel-300">
      <div className="h-1 w-full bg-gradient-to-r from-navy-800 via-electric-500 to-navy-800" />
      <div className="bg-grid absolute inset-0 opacity-20" />
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-electric-500/10 blur-3xl" />

      <div className="container-px relative z-10 mx-auto max-w-7xl py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <img
              src={assets.footerLogo}
              alt={company.name}
              className="h-12 w-auto"
              onError={(e) => {
                e.currentTarget.src = assets.logo;
              }}
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-steel-400">
              {company.intro}
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-steel-500">
              {company.rcNumber}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${contact.phoneHref}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/10 transition hover:bg-electric-500 hover:ring-electric-500"
              >
                <Phone className="size-4" /> Call Us
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-medium text-white ring-1 ring-white/10 transition hover:bg-electric-500 hover:ring-electric-500"
              >
                <Mail className="size-4" /> Email Us
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-steel-400 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-electric-500 transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-5 space-y-3">
              {[...services.map((s) => s.title), 'Equipment Supply'].map(
                (label) => (
                  <li key={label}>
                    <Link
                      to="/services"
                      className="group inline-flex items-center gap-1.5 text-sm text-steel-400 transition-colors hover:text-white"
                    >
                      <span className="h-px w-0 bg-electric-500 transition-all duration-300 group-hover:w-4" />
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <FooterHeading>Get in Touch</FooterHeading>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-electric-400" />
                <span className="text-steel-400">{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-electric-400" />
                <a
                  href={`tel:${contact.phoneHref}`}
                  className="text-steel-400 transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-electric-400" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-steel-400 transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-steel-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights
            reserved.
          </p>
          <p className="hidden sm:block">
            Electrical &amp; Mechanical Engineering Solutions, Nigeria
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-medium text-steel-300 transition hover:border-electric-500 hover:text-white"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
