import { BUSINESS } from '../data/catalog';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0b0c0e] pt-10 pb-24 sm:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[#f4f3ef]">{BUSINESS.name}</p>
          <p className="mt-1 text-xs text-[#9da3ac]">
            {BUSINESS.addressLine1}, {BUSINESS.addressLine2}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#9da3ac]">
          <a href="#catalogo" className="hover:text-[#f4f3ef]">
            Catálogo
          </a>
          <a href="#personalizar" className="hover:text-[#f4f3ef]">
            Personalizar
          </a>
          <a href="#como-comprar" className="hover:text-[#f4f3ef]">
            Cómo comprar
          </a>
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#f4f3ef]"
          >
            Facebook
          </a>
          <span className="text-white/20">·</span>
          <span className="text-[#9da3ac]/80">Propuesta web para mesasbolablanca.com</span>
        </div>
      </div>
    </footer>
  );
}
