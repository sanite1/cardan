import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageMeta from '@/components/shared/PageMeta';
import { pageSeo } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import { contact } from '@/data/content';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const subject = String(data.get('subject') ?? 'Website Enquiry');
    const message = String(data.get('message') ?? '');
    const email = String(data.get('email') ?? '');
    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
    setSent(true);
    form.reset();
  }

  const details = [
    { icon: MapPin, label: 'Visit Us', value: contact.address },
    {
      icon: Phone,
      label: 'Call Us',
      value: contact.phone,
      href: `tel:${contact.phoneHref}`,
    },
    {
      icon: Mail,
      label: 'Email Us',
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
  ];

  return (
    <>
      <PageMeta seo={pageSeo.contact} />
      <PageHero
        crumb="Contact"
        title="Get in Touch"
        subtitle="Tell us about your electrical or mechanical project and our team will respond promptly."
      />

      <section className="container-px mx-auto max-w-7xl py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid overflow-hidden rounded-[2rem] border border-steel-200 shadow-xl lg:grid-cols-5"
        >
          {/* Info panel */}
          <div className="relative overflow-hidden bg-navy-950 p-8 sm:p-10 lg:col-span-2">
            <div className="bg-grid absolute inset-0 opacity-30" />
            <div className="absolute -right-16 -top-16 size-56 rounded-full bg-electric-500/15 blur-3xl" />
            <div className="relative z-10 flex h-full flex-col">
              <h2 className="text-2xl font-bold text-white">
                Contact Information
              </h2>
              <p className="mt-3 text-steel-300">
                Reach out through any of the channels below. We're here to
                help.
              </p>

              <div className="mt-10 space-y-7">
                {details.map((d) => (
                  <div key={d.label} className="flex gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-electric-500/15 text-electric-400">
                      <d.icon className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-steel-400">
                        {d.label}
                      </div>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="mt-1 block font-medium text-white hover:text-electric-400"
                        >
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-medium text-white">{d.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <p className="text-sm text-steel-400">
                  Mon – Sat, business hours. We respond to all enquiries
                  promptly.
                </p>
              </div>
            </div>
          </div>

          {/* Form panel */}
          <div className="bg-white p-8 sm:p-10 lg:col-span-3">
            <h2 className="text-2xl font-bold text-navy-900">
              Send Us a Message
            </h2>

            {sent && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-electric-500/10 px-4 py-3 text-sm font-medium text-electric-600">
                <CheckCircle2 className="size-5" />
                Your email client is opening. Thank you for reaching out!
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
              <Button
                type="submit"
                variant="accent"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Send /> Send Message
              </Button>
            </form>
          </div>
        </motion.div>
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
