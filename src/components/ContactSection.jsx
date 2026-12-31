import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/catalog';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const waHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, quiero cotizar una mesa o agendar visita al taller en Puebla.'
  );

  return (
    <section id="contacto" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Taller y contacto directo en Puebla
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9da3ac]">
              Visítanos en nuestro taller o escríbenos por WhatsApp. Te atendemos directo los
              fabricantes para cotizar modelos, medidas y envíos.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#121417] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c89b5b]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#f4f3ef]">Dirección del taller</p>
                  <p className="mt-1 text-sm text-[#9da3ac]">{BUSINESS.addressLine1}</p>
                  <p className="text-sm text-[#9da3ac]">{BUSINESS.addressLine2}</p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#f4f3ef] underline decoration-white/25 underline-offset-4 hover:decoration-white"
                  >
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3.5 rounded-xl border border-white/[0.08] bg-[#121417] p-4">
                <div className="flex items-center gap-3.5">
                  <Phone className="h-5 w-5 shrink-0 text-[#1f9d63]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#f4f3ef]">WhatsApp y teléfono</p>
                    <a
                      href={`tel:+${BUSINESS.phoneRaw}`}
                      className="tabular-nums mt-0.5 block text-sm text-[#d0d4db] hover:text-white"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="btn-press inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-1.5 text-xs font-medium text-[#d0d4db] hover:border-white/25 hover:text-[#f4f3ef]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1f9d63]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#121417] p-4">
                <Mail className="h-5 w-5 shrink-0 text-[#9da3ac]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#f4f3ef]">Correo electrónico</p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-0.5 block text-sm text-[#d0d4db] hover:text-white"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-lg bg-[#1f9d63] px-5 py-3 text-sm font-semibold text-[#06120c] hover:bg-[#26b472]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enviar WhatsApp ahora</span>
              </a>

              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#f4f3ef] hover:border-white/30 hover:bg-white/[0.04]"
              >
                <span>Facebook Oficial</span>
                <ExternalLink className="h-4 w-4 text-[#9da3ac]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121417] lg:col-span-7">
            <iframe
              title="Ubicación de Mesas Bola Blanca en La Resurrección, Puebla"
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 grayscale-[25%] invert-[92%] contrast-[92%] sm:h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
