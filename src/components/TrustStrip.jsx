const METRICS = [
  {
    value: '98%',
    label: 'Recomendado en Facebook',
    detail: '79 opiniones reales de compradores',
  },
  {
    value: '18,000+',
    label: 'Seguidores en redes',
    detail: 'Entregas semanales documentadas',
  },
  {
    value: 'Desde $14,500',
    label: 'Precio directo de taller',
    detail: 'Incluye tacos, bolas, triángulo y tizas',
  },
  {
    value: 'Todo México',
    label: 'Envíos desde Puebla',
    detail: 'Puebla, Guerrero, CDMX, Tlaxcala y más',
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Respaldo y datos del taller"
      className="border-b border-white/[0.08] bg-[#121417]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/[0.08] sm:divide-y-0 md:grid-cols-4 md:divide-x">
        {METRICS.map((item) => (
          <div key={item.label} className="px-5 py-7 sm:px-8 sm:py-8">
            <p className="font-display tabular-nums text-2xl font-semibold tracking-tight text-[#f4f3ef] sm:text-3xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#d0d4db]">{item.label}</p>
            <p className="mt-0.5 text-xs text-[#9da3ac]">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
