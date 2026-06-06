import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { navLinks, assets, contact, company } from '@/data/content';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-steel-200 bg-white/90 py-3 backdrop-blur-md'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center">
          <img src={assets.logo} alt={company.name} className="h-11 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-electric-400'
                    : scrolled
                      ? 'text-navy-800 hover:text-electric-600'
                      : 'text-steel-100 hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${contact.phoneHref}`}>
            <Button variant="primary" size="sm">
              <Phone /> {contact.phone}
            </Button>
          </a>
        </div>

        <button
          className={cn(
            'rounded-lg p-2 lg:hidden',
            scrolled || open ? 'text-navy-900' : 'text-white'
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="container-px mx-auto mt-3 max-w-7xl lg:hidden">
          <div className="rounded-2xl border border-steel-200 bg-white p-4 shadow-lg">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-3 text-sm font-medium',
                      isActive
                        ? 'bg-steel-100 text-electric-600'
                        : 'text-navy-800'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={`tel:${contact.phoneHref}`}
                className="mt-2"
                onClick={() => setOpen(false)}
              >
                <Button variant="primary" size="md" className="w-full">
                  <Phone /> {contact.phone}
                </Button>
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
