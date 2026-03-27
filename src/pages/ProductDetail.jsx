import { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { products, getWhatsAppLink } from '../data/products';

const badgeColors = {
  Bestseller: { bg: '#2A86B8', text: '#fff' },
  Popular:    { bg: '#17A589', text: '#fff' },
  Premium:    { bg: '#F5C842', text: '#1A3A55' },
  Eco:        { bg: '#2E8B57', text: '#fff' },
};

const WA_PATH = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  const imageRef   = useRef(null);
  const contentRef = useRef(null);
  const specsRef   = useRef(null);

  useEffect(() => {
    if (!product) return;
    const tl = gsap.timeline();
    tl.fromTo(imageRef.current, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' })
      .fromTo(contentRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }, '-=0.7')
      .fromTo('.spec-row', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out' }, '-=0.4')
      .fromTo('.use-tag', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(1.7)' }, '-=0.3');
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24">
        <div className="text-7xl mb-5">🪵</div>
        <h1 className="text-3xl font-bold text-[#0D2B3E] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Product Not Found</h1>
        <p className="text-[#7CA0BB] mb-6">We couldn't find the product you're looking for.</p>
        <Link to="/products" className="px-6 py-3 rounded-full text-white text-sm font-semibold"
          style={{ background: 'linear-gradient(135deg, #2A86B8, #1B6B96)' }}>
          ← Back to Products
        </Link>
      </div>
    );
  }

  const badge = product.badge ? badgeColors[product.badge] : null;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id);

  return (
    <div style={{ background: '#F0F8FF' }}>
      {/* Breadcrumb */}
      <div className="pt-24 pb-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-sm text-[#7CA0BB]">
          <Link to="/" className="hover:text-[#2A86B8] transition-colors">Home</Link>
          <span>›</span>
          <Link to="/products" className="hover:text-[#2A86B8] transition-colors">Products</Link>
          <span>›</span>
          <span className="text-[#2A86B8] font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Main Detail */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Image Panel */}
          <div ref={imageRef} className="opacity-0">
            <div className="relative rounded-3xl overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(42,134,184,0.18)' }}>
              {badge && (
                <div className="absolute top-4 left-4 z-10 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider"
                  style={{ background: badge.bg, color: badge.text }}>
                  {product.badge}
                </div>
              )}
              <img src={product.image} alt={product.name} className="w-full h-[420px] object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,43,62,0.20), transparent 60%)' }} />
            </div>
            {/* Price tag */}
            <div className="mt-4 flex items-center justify-between bg-white rounded-2xl px-5 py-4"
              style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.08)' }}>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#7CA0BB] mb-0.5">Indicative Price</p>
                <p className="text-xl font-bold text-[#2A86B8]" style={{ fontFamily: "'Playfair Display', serif" }}>{product.priceRange}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#7CA0BB]">Bulk discounts</p>
                <p className="text-xs font-semibold text-[#17A589]">available 🌿</p>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div ref={contentRef} className="opacity-0">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">{product.category}</span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0D2B3E] mt-1 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              {product.name}
            </h1>
            <p className="text-[#3A6080] leading-relaxed mb-6 text-base">{product.fullDescription}</p>

            {/* Common Uses */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-[#0D2B3E] uppercase tracking-wider mb-3">Common Uses</h3>
              <div className="flex flex-wrap gap-2">
                {product.uses.map((use) => (
                  <span key={use} className="use-tag opacity-0 px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{ background: '#C8E6F5', color: '#1A3A55', border: '1px solid #A8D4ED' }}>
                    🪵 {use}
                  </span>
                ))}
              </div>
            </div>

            {/* WhatsApp Button */}
            <a href={getWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer"
              id={`detail-whatsapp-${product.id}`}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-bold text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] mb-4"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d={WA_PATH} />
              </svg>
              Enquire on WhatsApp
            </a>

            <button onClick={() => navigate(-1)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl text-sm font-semibold border-2 border-[#C8E6F5] text-[#3A6080] hover:border-[#2A86B8] hover:text-[#2A86B8] transition-all duration-300">
              ← Back to Products
            </button>
          </div>
        </div>
      </section>

      {/* Specs Table */}
      <section className="py-12 px-4 sm:px-6 lg:px-8" ref={specsRef}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-[#0D2B3E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Product Specifications
          </h2>
          <div className="bg-white rounded-3xl overflow-hidden" style={{ boxShadow: '0 4px 30px rgba(42,134,184,0.08)' }}>
            {product.specs.map(({ label, value }, i) => (
              <div key={label} className={`spec-row opacity-0 flex items-start sm:items-center gap-4 px-6 py-4 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F0F8FF]'}`}>
                <div className="w-40 flex-shrink-0">
                  <span className="text-xs font-semibold text-[#7CA0BB] uppercase tracking-wider">{label}</span>
                </div>
                <div className="flex-1 h-px bg-[#C8E6F5]" />
                <div className="text-sm font-medium text-[#1A3A55] text-right">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ background: '#FFF9C4' }}>
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#0D2B3E] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rp) => (
                <Link to={`/products/${rp.id}`} key={rp.id}
                  className="bg-white rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.08)' }}>
                  <img src={rp.image} alt={rp.name} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="p-4">
                    <p className="text-xs text-[#17A589] uppercase tracking-wider mb-1">{rp.category}</p>
                    <h3 className="font-semibold text-[#0D2B3E] text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{rp.name}</h3>
                    <p className="text-xs text-[#2A86B8] mt-1 font-medium">View details →</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
