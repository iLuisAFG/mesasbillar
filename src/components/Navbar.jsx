import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS, buildWhatsAppUrl } from '../data/catalog';

const NAV_LINKS = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#personalizar', label: 'Personalizar' },
  { href: '#comedor', label: '2 en 1' },
  { href: '#entregas', label: 'Entregas' },
  { href: '#como-comprar', label: 'Cómo comprar' },
  { href: '#contacto', label: 'Taller' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, me gustaría cotizar una mesa de su catálogo.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0c0e]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-2.5 text-[#f4f3ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f9d63]"
        >
          <span
            aria-hidden="true"
            className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f4f3ef] shadow-inner sm:h-7 sm:w-7"
          >
            <span className="h-2 w-2 -translate-x-0.5 -translate-y-0.5 rounded-full bg-white/90" />
            <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#0b0c0e]/20" />
          </span>
          <span className="font-display truncate text-sm font-semibold tracking-tight sm:text-lg">
            {BUSINESS.name}
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9da3ac] transition-colors duration-150 hover:text-[#f4f3ef] focus-visible:text-[#f4f3ef] focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center gap-1.5 rounded-lg bg-[#1f9d63] px-3 py-2 text-xs font-semibold text-[#06120c] hover:bg-[#26b472] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f9d63] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Cotizar</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#f4f3ef] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-white/[0.08] bg-[#121417] px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#f4f3ef] hover:bg-white/[0.06]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
