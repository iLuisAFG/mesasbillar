import { useState } from 'react';
import { Check, MessageCircle, RotateCcw } from 'lucide-react';
import {
  CLOTH_COLORS,
  CONFIG_MODELS,
  WOOD_FINISHES,
  buildWhatsAppUrl,
} from '../data/catalog';

const LID_PRICE = 4800;

function formatMxn(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function TableConfigurator() {
  const [modelId, setModelId] = useState('escalonada');
  const [clothId, setClothId] = useState('verde');
  const [woodId, setWoodId] = useState('nogal');
  const [withLid, setWithLid] = useState(false);

  const model = CONFIG_MODELS.find((m) => m.id === modelId) || CONFIG_MODELS[0];
  const cloth = CLOTH_COLORS.find((c) => c.id === clothId) || CLOTH_COLORS[0];
  const wood = WOOD_FINISHES.find((w) => w.id === woodId) || WOOD_FINISHES[0];

  const lidApplied = model.allowsLid && withLid;
  const total = model.basePrice + (lidApplied ? LID_PRICE : 0);
  const isPoker = model.id === 'poker';

  const whatsappSummary = [
    'Hola Mesas Bola Blanca, armé esta configuración en su sitio web:',
    `• Modelo: ${model.name}`,
    `• Paño: ${cloth.name}`,
    `• Madera: ${wood.name}`,
    lidApplied ? '• Extra: Tapa de comedor (+$4,800 MXN)' : null,
    `• Precio estimado: ${formatMxn(total)} MXN`,
    '¿Me confirman tiempo de fabricación y costo de envío a mi ciudad?',
  ]
    .filter(Boolean)
    .join('\n');

  const handleReset = () => {
    setModelId('escalonada');
    setClothId('verde');
    setWoodId('nogal');
    setWithLid(false);
  };

  return (
    <section id="personalizar" className="border-b border-white/[0.08] bg-[#121417] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Personaliza tu mesa en vivo
            </h2>
            <p className="mt-3 text-base text-[#9da3ac]">
              Combina modelo, tono de madera y color de paño. Al terminar, envías tu selección
              exacta a nuestro WhatsApp en un clic.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="btn-press inline-flex items-center gap-2 self-start rounded-lg border border-white/12 px-3.5 py-2 text-xs font-medium text-[#9da3ac] hover:border-white/25 hover:text-[#f4f3ef] sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restablecer</span>
          </button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Live Visual Preview */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0b0c0e] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9da3ac]">
              <span>Vista superior de referencia</span>
              <span className="font-medium text-[#f4f3ef]">
                {model.name} · {cloth.name} · {wood.name}
              </span>
            </div>

            <div className="mt-6 flex aspect-[16/10] w-full items-center justify-center rounded-xl border border-white/[0.06] bg-[#101216] p-5 sm:p-8">
              {isPoker ? (
                <svg
                  viewBox="0 0 360 280"
                  className="h-full max-h-[300px] w-full max-w-[360px]"
                  role="img"
                  aria-label={`Vista previa de mesa de póker en madera ${wood.name} con paño ${cloth.name}`}
                >
                  {/* 6 chairs around the octagon */}
                  {[0, 60, 120, 180, 240, 300].map((angle) => {
                    const rad = (angle * Math.PI) / 180;
                    const cx = 180 + Math.cos(rad) * 114;
                    const cy = 140 + Math.sin(rad) * 102;
                    return (
                      <g key={angle} transform={`translate(${cx}, ${cy}) rotate(${angle + 90})`}>
                        <rect
                          x="-18"
                          y="-12"
                          width="36"
                          height="22"
                          rx="6"
                          fill={cloth.hex}
                          stroke="#2b2f38"
                          strokeWidth="2.5"
                          style={{ transition: 'fill 240ms ease' }}
                        />
                        <rect x="-20" y="-15" width="40" height="6" rx="3" fill="#1d2026" />
                      </g>
                    );
                  })}

                  {/* Outer wood octagon */}
                  <polygon
                    points="142,46 218,46 272,100 272,180 218,234 142,234 88,180 88,100"
                    fill={wood.hex}
                    stroke={wood.border}
                    strokeWidth="3"
                    style={{ transition: 'fill 240ms ease, stroke 240ms ease' }}
                  />
                  {/* Inner padded felt octagon */}
                  <polygon
                    points="148,60 212,60 258,106 258,174 212,220 148,220 102,174 102,106"
                    fill={cloth.hex}
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="1.5"
                    style={{ transition: 'fill 240ms ease' }}
                  />
                  {/* Betting line */}
                  <polygon
                    points="155,78 205,78 240,113 240,167 205,202 155,202 120,167 120,113"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  {/* Cup holders */}
                  {[
                    [180, 53],
                    [246, 78],
                    [265, 140],
                    [246, 202],
                    [180, 227],
                    [114, 202],
                    [95, 140],
                    [114, 78],
                  ].map(([x, y], idx) => (
                    <circle
                      key={idx}
                      cx={x}
                      cy={y}
                      r="4.5"
                      fill="#0b0c0e"
                      stroke="#9da3ac"
                      strokeWidth="1.2"
                    />
                  ))}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 440 250"
                  className="h-full max-h-[290px] w-full max-w-[440px]"
                  role="img"
                  aria-label={`Vista previa de ${model.name} en madera ${wood.name} con paño ${cloth.name}`}
                >
                  {/* Outer wooden rail frame */}
                  <rect
                    x="20"
                    y="20"
                    width="400"
                    height="210"
                    rx="14"
                    fill={wood.hex}
                    stroke={wood.border}
                    strokeWidth="3"
                    style={{ transition: 'fill 240ms ease, stroke 240ms ease' }}
                  />

                  {/* Rail sights / diamonds */}
                  {[105, 160, 280, 335].map((x) => (
                    <g key={x}>
                      <circle cx={x} cy="31" r="2" fill="#d4b077" opacity="0.8" />
                      <circle cx={x} cy="219" r="2" fill="#d4b077" opacity="0.8" />
                    </g>
                  ))}

                  {/* Playing felt */}
                  <rect
                    x="44"
                    y="44"
                    width="352"
                    height="162"
                    rx="4"
                    fill={cloth.hex}
                    stroke="rgba(0,0,0,0.35)"
                    strokeWidth="2"
                    style={{ transition: 'fill 240ms ease' }}
                  />

                  {/* Subtle table baulk line */}
                  <line
                    x1="126"
                    y1="46"
                    x2="126"
                    y2="204"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1"
                  />

                  {/* Cue ball */}
                  <circle cx="126" cy="125" r="7" fill="#f4f3ef" />

                  {/* Racked billiard balls */}
                  <g transform="translate(292, 125)">
                    <circle cx="0" cy="0" r="6.5" fill="#eab308" />
                    <circle cx="12" cy="-7" r="6.5" fill="#2563eb" />
                    <circle cx="12" cy="7" r="6.5" fill="#dc2626" />
                    <circle cx="24" cy="-14" r="6.5" fill="#7c3aed" />
                    <circle cx="24" cy="0" r="6.5" fill="#111317" stroke="#f4f3ef" strokeWidth="0.8" />
                    <circle cx="24" cy="14" r="6.5" fill="#f97316" />
                    <circle cx="36" cy="-21" r="6.5" fill="#16a34a" />
                    <circle cx="36" cy="-7" r="6.5" fill="#991b1b" />
                    <circle cx="36" cy="7" r="6.5" fill="#eab308" />
                    <circle cx="36" cy="21" r="6.5" fill="#2563eb" />
                  </g>

                  {/* 6 pockets */}
                  {[
                    [44, 44],
                    [220, 40],
                    [396, 44],
                    [44, 206],
                    [220, 210],
                    [396, 206],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="11"
                      fill="#0b0c0e"
                      stroke="#2a2d34"
                      strokeWidth="2"
                    />
                  ))}

                  {/* Optional convertible dining lid (half overlay to show 2-in-1) */}
                  {lidApplied && (
                    <g>
                      <rect
                        x="22"
                        y="22"
                        width="196"
                        height="206"
                        rx="12"
                        fill={wood.hex}
                        stroke={wood.border}
                        strokeWidth="2.5"
                      />
                      <line
                        x1="218"
                        y1="24"
                        x2="218"
                        y2="226"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1.5"
                      />
                      <text
                        x="120"
                        y="129"
                        textAnchor="middle"
                        fill="#f4f3ef"
                        fontSize="11"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        opacity="0.85"
                      >
                        Tapa comedor
                      </text>
                    </g>
                  )}
                </svg>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <div>
                <p className="text-xs text-[#9da3ac]">Precio estimado directo de taller</p>
                <p className="font-display tabular-nums mt-0.5 text-3xl font-semibold text-[#f4f3ef]">
                  {formatMxn(total)}{' '}
                  <span className="text-sm font-normal text-[#9da3ac]">MXN</span>
                </p>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-[#9da3ac]">
                Incluye accesorios completos de juego. El envío se cotiza aparte según tu ciudad o
                código postal.
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#0b0c0e] p-6 sm:p-7 lg:col-span-5">
            {/* Step 1: Model */}
            <div>
              <label className="block text-sm font-semibold text-[#f4f3ef]">
                1. Modelo base
              </label>
              <div className="mt-3 grid gap-2">
                {CONFIG_MODELS.map((item) => {
                  const active = item.id === model.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModelId(item.id)}
                      aria-pressed={active}
                      className={`btn-press flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm ${
                        active
                          ? 'border-[#1f9d63] bg-[#1f9d63]/10 text-[#f4f3ef]'
                          : 'border-white/[0.08] bg-[#121417] text-[#d0d4db] hover:border-white/20'
                      }`}
                    >
                      <span className="font-medium">{item.name}</span>
                      <span className="tabular-nums text-xs font-semibold text-[#c89b5b]">
                        {formatMxn(item.basePrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Cloth Color */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#f4f3ef]">2. Color de paño</span>
                <span className="text-xs text-[#9da3ac]">{cloth.name}</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CLOTH_COLORS.map((c) => {
                  const active = c.id === cloth.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setClothId(c.id)}
                      aria-pressed={active}
                      className={`btn-press flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                        active
                          ? 'border-[#f4f3ef] bg-white/[0.08] text-[#f4f3ef]'
                          : 'border-white/[0.08] bg-[#121417] text-[#9da3ac] hover:border-white/20 hover:text-[#f4f3ef]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                        style={{ backgroundColor: c.hex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Wood Finish */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#f4f3ef]">3. Acabado de madera</span>
                <span className="text-xs text-[#9da3ac]">{wood.name}</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {WOOD_FINISHES.map((w) => {
                  const active = w.id === wood.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWoodId(w.id)}
                      aria-pressed={active}
                      className={`btn-press flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium ${
                        active
                          ? 'border-[#f4f3ef] bg-white/[0.08] text-[#f4f3ef]'
                          : 'border-white/[0.08] bg-[#121417] text-[#9da3ac] hover:border-white/20 hover:text-[#f4f3ef]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-sm border border-white/25"
                        style={{ backgroundColor: w.hex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{w.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Dining Lid */}
            {model.allowsLid && (
              <div className="border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  role="switch"
                  aria-checked={withLid}
                  onClick={() => setWithLid((v) => !v)}
                  className={`btn-press flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left ${
                    withLid
                      ? 'border-[#c89b5b]/70 bg-[#c89b5b]/10'
                      : 'border-white/[0.08] bg-[#121417] hover:border-white/20'
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#f4f3ef]">
                      Agregar tapa de comedor 2 en 1
                    </p>
                    <p className="text-xs text-[#9da3ac]">
                      Convierte tu billar en comedor al mismo tono de madera (+$4,800 MXN)
                    </p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                      withLid
                        ? 'border-[#c89b5b] bg-[#c89b5b] text-[#0b0c0e]'
                        : 'border-white/20 bg-transparent text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-4 w-4" />
                  </span>
                </button>
              </div>
            )}

            <a
              href={buildWhatsAppUrl(whatsappSummary)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1f9d63] px-5 py-3.5 text-sm font-semibold text-[#06120c] hover:bg-[#26b472] sm:text-base"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enviar configuración por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
