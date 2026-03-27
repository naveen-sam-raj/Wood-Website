import { Link } from 'react-router-dom';
import { getWhatsAppGeneralLink } from '../data/products';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0D2B3E' }} className="text-[#C8E6F5] pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="text-3xl">🪵</span>
              <div>
                <p className="text-lg font-bold leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: '#F5C842' }}>
                  WoodCraft
                </p>
                <p className="text-[11px] tracking-widest text-[#17A589] uppercase">Premium Timber</p>
              </div>
            </div>
            <p className="text-[#7CA0BB] text-sm leading-relaxed mb-4">
              Quality timber, sustainably sourced and delivered pan-India.
            </p>
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              💬 WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#F5C842] font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/products', label: 'Products' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-[#7CA0BB] text-sm hover:text-[#F5C842] transition-colors duration-200 flex items-center gap-1.5"
                  >
                    <span className="text-[#17A589]">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5C842] font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-[#7CA0BB] text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>123, Timber Market Road, Mumbai</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+919943269660" className="hover:text-[#F5C842] transition-colors">
                  +91 99432 69660
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:info@woodcraft.in" className="hover:text-[#F5C842] transition-colors">
                  info@woodcraft.in
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Mon – Sat: 9 AM – 7 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + Bottom Bar — centered */}
        <div className="border-t border-[#1A3A55] pt-5 flex flex-col items-center gap-2 text-center">
          <p className="text-[#7CA0BB] text-xs">
            © {year} WoodCraft. All rights reserved. 🌿
          </p>
          <p className="text-[#7CA0BB] text-xs">
            Designed &amp; Developed by{' '}
            <a
              href="https://naveen-portfolio-opal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5C842] font-semibold transition-all duration-200 hover:text-white hover:underline underline-offset-2"
            >
              Naveen Sam Raj
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
