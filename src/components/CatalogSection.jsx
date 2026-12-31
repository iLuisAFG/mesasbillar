import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MessageCircle, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, buildWhatsAppUrl } from '../data/catalog';

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered =
    activeCategory === 'todos'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="catalogo" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Catálogo de fabricación
            </h2>
            <p className="mt-3 text-base text-[#9da3ac]">
              Modelos fabricados en nuestro taller de Puebla. Todos se personalizan en tono de
              madera y color de paño sin perder garantía ni accesorios.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar catálogo por tipo de mesa"
            className="flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#121417] p-1.5"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1f9d63] ${
                    isActive ? 'text-[#06120c]' : 'text-[#9da3ac] hover:text-[#f4f3ef]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="catalog-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#f4f3ef]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const waLink = buildWhatsAppUrl(
              `Hola Mesas Bola Blanca, me interesa el modelo "${product.name}" (${product.priceLabel}). ¿Me pueden dar disponibilidad y envío?`
            );

            return (
              <article
                key={product.id}
                className="interactive-card group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121417]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#181b20] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1f9d63]"
                  aria-label={`Ver detalles de ${product.name}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="interactive-img h-full w-full object-cover"
                  />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">
                      {product.name}
                    </h3>
                    <span className="tabular-nums shrink-0 text-base font-semibold text-[#c89b5b]">
                      {product.priceLabel}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9da3ac]">
                    {product.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs text-[#d0d4db]">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#1f9d63]" aria-hidden="true" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2.5 pt-1">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1f9d63] px-4 py-2.5 text-sm font-semibold text-[#06120c] hover:bg-[#26b472]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Cotizar modelo</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="btn-press rounded-lg border border-white/12 px-3.5 py-2.5 text-sm font-medium text-[#d0d4db] hover:border-white/25 hover:text-[#f4f3ef]"
                    >
                      Detalles
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-[#121417]"
            >
              <div className="relative aspect-[16/10] bg-[#181b20]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label="Cerrar vista de producto"
                  className="btn-press absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0c0e]/80 text-[#f4f3ef] backdrop-blur-sm hover:bg-[#0b0c0e]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="modal-product-title"
                    className="font-display text-2xl font-semibold text-[#f4f3ef]"
                  >
                    {selectedProduct.name}
                  </h3>
                  <span className="tabular-nums text-lg font-semibold text-[#c89b5b]">
                    {selectedProduct.priceLabel}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9da3ac]">
                  {selectedProduct.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProduct.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-md border border-white/10 bg-[#181b20] px-3 py-1 text-xs text-[#d0d4db]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="btn-press rounded-lg border border-white/12 px-4 py-2.5 text-sm font-medium text-[#d0d4db] hover:text-[#f4f3ef]"
                  >
                    Cerrar
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Mesas Bola Blanca, quiero cotizar "${selectedProduct.name}" (${selectedProduct.priceLabel}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-2 rounded-lg bg-[#1f9d63] px-5 py-2.5 text-sm font-semibold text-[#06120c] hover:bg-[#26b472]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Pedir cotización por WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
