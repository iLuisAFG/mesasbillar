import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS, buildWhatsAppUrl } from '../data/catalog';

export default function Hero() {
  const whatsappHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, vi su sitio web y quiero cotizar una mesa de billar / póker / futbolito.'
  );

  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[86vh] items-end overflow-hidden border-b border-white/[0.08]"
    >
      <img
        src="/images/hero-billar.jpg"
        alt="Mesa de billar profesional en madera nogal con paño verde fabricada por Mesas Bola Blanca en Puebla"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b0c0e] via-[#0b0c0e]/70 to-[#0b0c0e]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0c0e]/90 via-[#0b0c0e]/45 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-5 pt-28 pb-16 sm:px-8 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium text-[#c89b5b]">
            Taller fabricante en Puebla · Envíos a todo México
          </p>

          <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-[#f4f3ef] sm:text-6xl sm:leading-[1.04]">
            Mesas de billar, póker y futbolito directo de fábrica.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d0d4db] sm:text-lg">
            Construimos cada mesa a tu gusto en color de paño y madera, lista para jugar con
            accesorios incluidos y entrega desde nuestro taller en Puebla.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2.5 rounded-lg bg-[#1f9d63] px-6 py-3.5 text-sm font-semibold text-[#06120c] hover:bg-[#26b472] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f9d63] sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Cotizar por WhatsApp</span>
            </a>

            <a
              href="#catalogo"
              className="btn-press inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#0b0c0e]/60 px-6 py-3.5 text-sm font-medium text-[#f4f3ef] backdrop-blur-sm hover:border-white/35 hover:bg-white/[0.06] sm:text-base"
            >
              <span>Ver catálogo y precios</span>
              <ArrowDownRight className="h-4 w-4 text-[#9da3ac]" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-xs text-[#9da3ac] sm:text-sm">
            Atención directa al{' '}
            <a
              href={`tel:+${BUSINESS.phoneRaw}`}
              className="tabular-nums font-medium text-[#f4f3ef] underline decoration-white/25 underline-offset-4 hover:decoration-white"
            >
              {BUSINESS.phoneDisplay}
            </a>{' '}
            · Mesas de billar desde <span className="tabular-nums font-medium text-[#f4f3ef]">$14,500 MXN</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
