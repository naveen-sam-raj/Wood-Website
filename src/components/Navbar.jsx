import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getWhatsAppGeneralLink } from '../data/products';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const linkColor     = scrolled ? '#1A3A55' : '#ffffff';
  const activeColor   = scrolled ? '#2A86B8' : '#F5C842';
  const logoColor     = scrolled ? '#2A86B8' : '#F5C842';
  const hamColor      = scrolled ? '#2A86B8' : '#ffffff';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-3xl">🪵</span>
          <div>
            <span
              className="text-xl font-bold tracking-tight transition-colors duration-500"
              style={{ fontFamily: "'Playfair Display', serif", color: logoColor }}
            >
              WoodCraft
            </span>
            <div className="text-[10px] tracking-widest text-[#17A589] uppercase font-semibold -mt-1">
              Premium Timber
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className="text-sm font-medium relative transition-colors duration-300 group"
                style={({ isActive }) => ({
                  color: isActive ? activeColor : linkColor,
                })}
              >
                {({ isActive }) => (
                  <>
                    {label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                      style={{ background: activeColor }}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* WhatsApp CTA */}
        <a
          href={getWhatsAppGeneralLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
          style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
        >
          <span>💬</span> WhatsApp
        </a>

        {/* Hamburger */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            style={{ background: hamColor }}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            style={{ background: hamColor }}
          />
          <span
            className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            style={{ background: hamColor }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'white' }}
      >
        <ul className="flex flex-col px-6 py-4 gap-4 border-t border-[#C8E6F5]">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `block text-base font-medium py-1 transition-colors duration-200 ${
                    isActive ? 'text-[#2A86B8]' : 'text-[#1A3A55]'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              💬 WhatsApp Enquiry
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
