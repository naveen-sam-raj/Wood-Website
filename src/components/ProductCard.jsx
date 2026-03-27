import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { getWhatsAppLink } from '../data/products';

const badgeColors = {
  Bestseller: { bg: '#2A86B8', text: '#fff' },
  Popular:    { bg: '#17A589', text: '#fff' },
  Premium:    { bg: '#F5C842', text: '#1A3A55' },
  Eco:        { bg: '#2E8B57', text: '#fff' },
};

export default function ProductCard({ product }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const handleEnter = () => {
      gsap.to(card, {
        y: -8,
        scale: 1.02,
        boxShadow: '0 20px 60px rgba(42, 134, 184, 0.22)',
        duration: 0.35,
        ease: 'power2.out',
      });
    };
    const handleLeave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        boxShadow: '0 4px 24px rgba(13, 43, 62, 0.10)',
        duration: 0.35,
        ease: 'power2.out',
      });
    };
    card.addEventListener('mouseenter', handleEnter);
    card.addEventListener('mouseleave', handleLeave);
    return () => {
      card.removeEventListener('mouseenter', handleEnter);
      card.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  const badge = product.badge ? badgeColors[product.badge] : null;

  return (
    <div
      ref={cardRef}
      className="relative bg-white rounded-2xl overflow-hidden flex flex-col"
      style={{ boxShadow: '0 4px 24px rgba(13, 43, 62, 0.10)', willChange: 'transform' }}
    >
      {/* Badge */}
      {badge && (
        <div
          className="absolute top-3 left-3 z-10 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
          style={{ background: badge.bg, color: badge.text }}
        >
          {product.badge}
        </div>
      )}

      {/* Clickable Image → Detail Page */}
      <Link
        to={`/products/${product.id}`}
        id={`product-card-link-${product.id}`}
        className="relative h-52 overflow-hidden bg-[#F0F8FF] block group/img"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(13,43,62,0.50)' }}>
          <span className="text-white text-sm font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/40">
            View Details →
          </span>
        </div>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(13,43,62,0.15), transparent)' }} />
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#17A589] mb-1">
          {product.category}
        </span>

        <Link to={`/products/${product.id}`} className="group/title">
          <h3
            className="text-lg font-semibold text-[#0D2B3E] mb-2 group-hover/title:text-[#2A86B8] transition-colors duration-200"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-[#3A6080] leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price tag */}
        <div className="mt-3 mb-4 px-3 py-2 rounded-xl" style={{ background: '#F0F8FF' }}>
          <p className="text-[10px] uppercase tracking-wider text-[#7CA0BB] mb-0">Price Range</p>
          <p className="text-sm font-bold text-[#2A86B8]">{product.priceRange}</p>
        </div>

        {/* Two buttons row */}
        <div className="flex gap-2">
          {/* View Details */}
          <Link
            to={`/products/${product.id}`}
            className="flex-1 flex items-center justify-center py-2.5 px-3 rounded-xl text-sm font-semibold border-2 border-[#2A86B8] text-[#2A86B8] hover:bg-[#2A86B8] hover:text-white transition-all duration-300"
          >
            View Info
          </Link>

          {/* WhatsApp */}
          <a
            href={getWhatsAppLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            id={`whatsapp-${product.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
