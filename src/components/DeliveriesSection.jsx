import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS, RECENT_DELIVERIES } from '../data/catalog';

export default function DeliveriesSection() {
  return (
    <section id="entregas" className="border-b border-white/[0.08] bg-[#121417] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Entregas reales desde Puebla a todo México
            </h2>
            <p className="mt-3 text-base text-[#9da3ac]">
              Cada semana documentamos nuestras entregas en Facebook y TikTok para que veas el
              acabado real de las mesas instaladas en casa y negocios de nuestros clientes.
            </p>
          </div>

          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center gap-2 self-start rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#f4f3ef] hover:border-white/30 hover:bg-white/[0.04] md:self-auto"
          >
            <span>Ver entregas en Facebook (18 mil seguidores)</span>
            <ExternalLink className="h-4 w-4 text-[#9da3ac]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RECENT_DELIVERIES.map((delivery) => (
            <div
              key={`${delivery.city}-${delivery.item}`}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0c0e] p-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#c89b5b]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{delivery.city}</span>
                </div>
                <h3 className="font-display mt-3 text-base font-semibold leading-snug text-[#f4f3ef]">
                  {delivery.item}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#9da3ac]">{delivery.note}</p>
              </div>

              <p className="tabular-nums mt-5 border-t border-white/[0.06] pt-4 text-sm font-semibold text-[#d0d4db]">
                {delivery.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
