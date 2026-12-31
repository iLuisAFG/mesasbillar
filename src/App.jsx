import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import CatalogSection from './components/CatalogSection';
import TableConfigurator from './components/TableConfigurator';
import DiningSpotlight from './components/DiningSpotlight';
import DeliveriesSection from './components/DeliveriesSection';
import HowToBuy from './components/HowToBuy';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { buildWhatsAppUrl } from './data/catalog';

export default function App() {
  const quickWaHref = buildWhatsAppUrl(
    'Hola Mesas Bola Blanca, quiero cotizar una mesa de billar, póker o futbolito.'
  );

  return (
    <div className="min-h-screen bg-[#0b0c0e] text-[#f4f3ef]">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <CatalogSection />
        <TableConfigurator />
        <DiningSpotlight />
        <DeliveriesSection />
        <HowToBuy />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />

      <a
        href={quickWaHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="btn-press fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1f9d63] px-4 py-3 text-sm font-semibold text-[#06120c] shadow-lg shadow-black/40 hover:bg-[#26b472] sm:px-5"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp · 222 383 0945</span>
      </a>
    </div>
  );
}
