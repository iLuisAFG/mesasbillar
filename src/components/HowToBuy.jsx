import { MessageCircle } from 'lucide-react';
import { PURCHASE_STEPS, buildWhatsAppUrl } from '../data/catalog';

export default function HowToBuy() {
  const waHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, quiero empezar a cotizar una mesa y saber el costo de envío a mi ciudad.'
  );

  return (
    <section id="como-comprar" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
            Cómo comprar directo con nosotros
          </h2>
          <p className="mt-3 text-base text-[#9da3ac]">
            Sin intermediarios ni procesos complicados. Tratas directo con el taller que fabrica tu
            mesa en Puebla.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PURCHASE_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#121417] p-6"
            >
              <span className="font-display tabular-nums inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#181b20] text-sm font-semibold text-[#c89b5b]">
                {item.step}
              </span>
              <h3 className="font-display mt-5 text-lg font-semibold text-[#f4f3ef]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9da3ac]">{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#121417] px-6 py-6 sm:px-8">
          <div>
            <p className="font-display text-lg font-semibold text-[#f4f3ef]">
              ¿Tienes medidas de tu espacio o dudas sobre el envío?
            </p>
            <p className="mt-1 text-sm text-[#9da3ac]">
              Mándanos tu ciudad y te respondemos con el presupuesto exacto sin compromiso.
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center gap-2 rounded-lg bg-[#1f9d63] px-5 py-3 text-sm font-semibold text-[#06120c] hover:bg-[#26b472]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
