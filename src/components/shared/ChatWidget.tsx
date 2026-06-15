import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X, Phone, Send } from 'lucide-react';
import { contact, company } from '@/data/content';

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: 'What services do you offer?',
    a: 'We provide electrical and mechanical engineering: design, installation and maintenance of power systems, control panels, generator synchronization and precision air conditioning, plus the supply of quality equipment.',
  },
  {
    q: 'How do I request a quote?',
    a: 'Tell us about your project on our Contact page, or tap “Chat on WhatsApp” below and our team will respond promptly with the right solution and pricing.',
  },
  {
    q: 'Where are you located?',
    a: `Our head office is at ${contact.address} We serve clients nationwide across Nigeria.`,
  },
  {
    q: 'What brands do you supply?',
    a: 'We supply trusted brands including Alfanar and Transdelta: distribution boards, switchgear, transformers and cable management systems. See the Products page for the full range.',
  },
  {
    q: 'What are your working hours?',
    a: 'We are open Monday to Saturday during business hours, with 24/7 technical support for our clients.',
  },
  {
    q: 'Who are your clients?',
    a: 'We have delivered projects for multinational manufacturers including Coca-Cola (NBC), Unilever and Cadbury.',
  },
];

const waLink = `https://wa.me/${contact.phoneHref.replace('+', '')}?text=${encodeURIComponent(
  "Hello Cardan Engineering, I'd like to make an enquiry."
)}`;

type Message = { from: 'bot' | 'user'; text: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: 'bot',
      text: `Hi there 👋 Welcome to ${company.shortName}. How can we help? Pick a question below.`,
    },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  // Close when clicking outside the panel (and not on the launcher).
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (launcherRef.current?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  function ask(faq: Faq) {
    setMessages((m) => [...m, { from: 'user', text: faq.q }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: 'bot', text: faq.a }]);
    }, 600);
  }

  return (
    <>
      {/* Launcher */}
      <button
        ref={launcherRef}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-electric-500 text-white shadow-xl shadow-electric-500/30 transition-all hover:bg-electric-600 active:scale-95"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'x' : 'chat'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {open ? (
              <X className="size-6" />
            ) : (
              <MessageCircle className="size-6" />
            )}
          </motion.span>
        </AnimatePresence>
        {!open && (
          <span className="absolute right-0 top-0 flex size-3.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-electric-400 opacity-75" />
            <span className="relative inline-flex size-3.5 rounded-full bg-electric-400" />
          </span>
        )}
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 z-50 flex max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-steel-200 bg-white shadow-2xl sm:right-5"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-navy-900 px-5 py-4">
              <div className="bg-grid absolute inset-0 opacity-30" />
              <div className="relative flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-electric-500/20 text-electric-400">
                  <MessageCircle className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-white">
                    {company.shortName}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-steel-300">
                    <span className="size-2 rounded-full bg-green-400" />
                    Typically replies instantly
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-steel-50 px-4 py-4"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${
                    m.from === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.from === 'user'
                        ? 'rounded-br-md bg-electric-500 text-white'
                        : 'rounded-bl-md bg-white text-navy-800 shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="size-1.5 rounded-full bg-steel-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: d * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quick replies */}
              <div className="flex flex-wrap gap-2 pt-1">
                {faqs.map((faq) => (
                  <button
                    key={faq.q}
                    onClick={() => ask(faq)}
                    className="rounded-full border border-steel-300 bg-white px-3 py-1.5 text-xs font-medium text-navy-800 transition-colors hover:border-electric-500/50 hover:bg-electric-500/10 hover:text-electric-600"
                  >
                    {faq.q}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="grid grid-cols-2 gap-2 border-t border-steel-200 bg-white p-3">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-600"
              >
                <Send className="size-4" /> WhatsApp
              </a>
              <a
                href={`tel:${contact.phoneHref}`}
                className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                <Phone className="size-4" /> Call Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
