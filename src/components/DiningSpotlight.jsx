import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/catalog';

const PACKAGES = [
  {
    name: 'Solo tapa de comedor',
    detail: 'Compatible con nuestras mesas de billar',
    price: '$4,800 MXN',
  },
  {
    name: 'Billar + Tapa + 10 Sillas',
    detail: 'Comedor completo y accesorios de billar',
    price: '$26,800 MXN',
  },
  {
    name: 'Billar + Tapa + 12 Sillas',
    detail: 'Formato amplio para reuniones familiares',
    price: '$28,200 MXN',
  },
];

export default function DiningSpotlight() {
  const waHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, me interesa la Mesa de Billar Comedor 2 en 1 con tapa y sillas. ¿Me pueden enviar fotos y tiempos de entrega?'
  );

  return (
    <section id="comedor" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121417] lg:col-span-7">
            <img
              src="/images/billar-comedor.jpg"
              alt="Mesa de billar convertible en comedor con tapa de madera y sillas"
              loading="lazy"
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#c89b5b]">Lo más pedido para casa</p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Comedor de día, mesa de billar en la noche.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9da3ac]">
              Si no quieres sacrificar espacio en casa, fabricamos tu mesa con tapa de madera
              desmontable al mismo tono y sillas estilo cruzado para 10 o 12 personas.
            </p>

            <div className="mt-7 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#121417]">
              {PACKAGES.map((pkg) => (
                <div key={pkg.name} className="flex items-center justify-between gap-4 px-5 py-4">
                  <div>
                    <p className="text-sm font-semibold text-[#f4f3ef]">{pkg.name}</p>
                    <p className="text-xs text-[#9da3ac]">{pkg.detail}</p>
                  </div>
                  <span className="tabular-nums shrink-0 text-sm font-semibold text-[#c89b5b]">
                    {pkg.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2.5 rounded-lg bg-[#f4f3ef] px-5 py-3 text-sm font-semibold text-[#0b0c0e] hover:bg-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Cotizar comedor 2 en 1</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
