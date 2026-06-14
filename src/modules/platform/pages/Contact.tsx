import { useState, useCallback, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { contact } from '@/data/content';
import { submitContact, isApiMode } from '@/lib/content/store';
import Turnstile, { turnstileEnabled } from '@/components/shared/Turnstile';

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  contact.address
)}&output=embed`;

const channels = [
  {
    icon: Phone,
    label: 'Call Us',
    value: contact.phone,
    sub: 'Mon to Sat, business hours',
    href: `tel:${contact.phoneHref}`,
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: contact.email,
    sub: 'We reply promptly',
    href: `mailto:${contact.email}`,
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Akowonjo, Lagos',
    sub: 'Tax Office Building',
    href: `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}`,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const handleToken = useCallback((t: string | null) => setToken(t), []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const subject = String(data.get('subject') ?? '') || 'Website Enquiry';
    const message = String(data.get('message') ?? '');
    const email = String(data.get('email') ?? '');
    const website = String(data.get('website') ?? ''); // honeypot

    setError('');

    // API mode: post to the backend, which emails us + confirms to the sender.
    if (isApiMode) {
      if (turnstileEnabled && !token) {
        setError('Please complete the verification below.');
        return;
      }
      setBusy(true);
      try {
        await submitContact({
          name,
          email,
          subject,
          message,
          website,
          turnstileToken: token ?? undefined,
        });
        setSent(true);
        form.reset();
        setToken(null);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong. Please try again or email us directly.'
        );
      } finally {
        setBusy(false);
      }
      return;
    }

    // Mock/no-backend fallback: hand off to the visitor's email client.
    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
    setSent(true);
    form.reset();
  }

  return (
    <>
      <PageMeta seo={pageSeo.contact} />
      <PageHero
        crumb="Contact"
        title="Get in Touch"
        subtitle="Tell us about your electrical or mechanical project and our team will respond promptly."
      />

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        {/* Quick contact channels */}
        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.icon === MapPin ? '_blank' : undefined}
              rel={c.icon === MapPin ? 'noreferrer' : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-steel-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-lg"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-electric-500/10 text-electric-600 transition-colors group-hover:bg-electric-500 group-hover:text-white">
                <c.icon className="size-6" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-steel-400">
                  {c.label}
                </div>
                <div className="mt-0.5 truncate font-bold text-navy-900">
                  {c.value}
                </div>
                <div className="mt-0.5 text-xs text-steel-500">{c.sub}</div>
              </div>
              <ArrowUpRight className="ml-auto size-5 shrink-0 text-steel-300 transition-colors group-hover:text-electric-500" />
            </motion.a>
          ))}
        </div>

        {/* Form + map sidebar */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <div className="rounded-[2rem] border border-steel-200 bg-white p-6 shadow-sm sm:p-9 lg:col-span-3">
            <h2 className="text-2xl font-bold text-navy-900">
              Send us a message
            </h2>
            <p className="mt-2 text-steel-500">
              Fill in the form and we'll get back to you with the right
              engineering solution.
            </p>

            {sent && (
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-electric-500/10 px-4 py-3 text-sm font-medium text-electric-600">
                <CheckCircle2 className="size-5 shrink-0" />
                {isApiMode
                  ? "Thank you — your message has been sent. We've emailed you a confirmation and will be in touch shortly."
                  : 'Your email client is opening. Thank you for reaching out!'}
              </div>
            )}

            {error && (
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                <AlertCircle className="size-5 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Honeypot — hidden from real users; bots that fill it are dropped */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Full Name" required />
                <Field
                  name="email"
                  label="Email Address"
                  type="email"
                  required
                />
              </div>
              <Field name="subject" label="Subject" />
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-navy-800"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full rounded-xl border border-steel-300 px-4 py-3 text-sm outline-none transition focus:border-electric-500 focus:ring-2 focus:ring-electric-500/30"
                  placeholder="How can we help?"
                />
              </div>
              {isApiMode && <Turnstile onToken={handleToken} />}

              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={busy}
                className="w-full justify-center sm:w-auto"
              >
                {busy ? (
                  <>
                    <Loader2 className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send /> Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Sidebar: map + office */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="overflow-hidden rounded-[2rem] border border-steel-200 shadow-sm">
              <iframe
                title="Cardan Engineering location"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 sm:h-64"
              />
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[2rem] bg-navy-950 p-7 sm:p-8">
              <div className="bg-grid absolute inset-0 opacity-30" />
              <div className="absolute -right-16 -top-16 size-56 rounded-full bg-electric-500/15 blur-3xl" />
              <div className="relative z-10">
                <h3 className="text-lg font-bold text-white">Head Office</h3>
                <ul className="mt-5 space-y-5 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-electric-400" />
                    <span className="text-steel-300">{contact.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0 text-electric-400" />
                    <span className="text-steel-300">
                      Monday to Saturday, business hours
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-5 shrink-0 text-electric-400" />
                    <a
                      href={`mailto:${contact.altEmail}`}
                      className="text-steel-300 transition-colors hover:text-electric-400"
                    >
                      {contact.altEmail}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-navy-800"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-steel-300 px-4 py-3 text-sm outline-none transition focus:border-electric-500 focus:ring-2 focus:ring-electric-500/30"
      />
    </div>
  );
}
