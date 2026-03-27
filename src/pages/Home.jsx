import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '../components/ProductCard';
import { products, getWhatsAppGeneralLink } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '500+', label: 'Happy Clients' },
  { value: '20+', label: 'Wood Varieties' },
  { value: '100%', label: 'Sustainable Sourcing' },
];

const features = [
  { icon: '🌲', title: 'Sustainably Sourced', desc: 'All our timber comes from certified sustainable forests.' },
  { icon: '✅', title: 'Quality Certified', desc: 'Every product passes rigorous quality checks before delivery.' },
  { icon: '🚚', title: 'Pan-India Delivery', desc: 'We deliver premium wood to all major cities across India.' },
  { icon: '💬', title: '24/7 Support', desc: 'Reach us anytime via WhatsApp for quotes and enquiries.' },
];

export default function Home() {
  const heroRef     = useRef(null);
  const taglineRef  = useRef(null);
  const subTagRef   = useRef(null);
  const heroBtnsRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 })
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 50, clipPath: 'inset(100% 0 0 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'expo.out' },
        '-=0.2'
      )
      .fromTo(subTagRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(heroBtnsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4');

    const sections = [
      { el: '.stats-grid .stat-item',       start: 'top 88%' },
      { el: '.features-grid .feature-item', start: 'top 88%' },
      { el: '.products-grid .product-item', start: 'top 90%' },
      { el: '.about-content',               start: 'top 85%' },
      { el: '.cta-content',                 start: 'top 88%' },
    ];
    sections.forEach(({ el, start }) => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: el, start },
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* === HERO === */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden opacity-0"
      >
        {/* Background — wood image stays, overlay changes to blue-navy */}
        <div className="absolute inset-0">
          <img src="/hero_wood.png" alt="Premium wood background" className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(13,43,62,0.82) 0%, rgba(13,43,62,0.60) 50%, rgba(23,165,137,0.25) 100%)' }}
          />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-15"
              style={{
                width: `${40 + i * 20}px`, height: `${40 + i * 20}px`,
                background: 'radial-gradient(circle, #F5C842, transparent)',
                top: `${10 + i * 15}%`, left: `${5 + i * 16}%`,
                animation: `float ${4 + i}s ease-in-out infinite alternate`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F5C842]/40 text-[#F5C842] text-xs uppercase tracking-widest font-medium mb-6 backdrop-blur-sm"
            style={{ background: 'rgba(13,43,62,0.40)' }}
          >
            🌿 Premium Timber Since 2009
          </div>

          <h1
            ref={taglineRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 opacity-0"
            style={{ fontFamily: "'Playfair Display', serif", textShadow: '0 4px 20px rgba(0,0,0,0.4)' }}
          >
            Crafted by Nature,<br />
            <span style={{ color: '#F5C842' }}>Built for Life</span>
          </h1>

          <p
            ref={subTagRef}
            className="text-base sm:text-lg text-[#C8E6F5] max-w-xl mx-auto mb-10 leading-relaxed opacity-0"
          >
            Premium teak, timber, plywood &amp; exotic woods — ethically sourced and delivered across India.
          </p>

          <div ref={heroBtnsRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0">
            <Link
              to="/products"
              id="hero-explore-btn"
              className="px-8 py-3.5 rounded-full text-white font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
              style={{ background: 'linear-gradient(135deg, #2A86B8, #1B6B96)' }}
            >
              Explore Products 🪵
            </Link>
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              id="hero-whatsapp-btn"
              className="px-8 py-3.5 rounded-full text-white font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              💬 Enquire on WhatsApp
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-10 bg-white/40 animate-pulse" />
        </div>
      </section>

      <style>{`
        @keyframes float {
          from { transform: translateY(0px) rotate(0deg); }
          to   { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>

      {/* === STATS — steel blue === */}


      {/* === FEATURES — light blue bg === */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#F0F8FF' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#0D2B3E]" style={{ fontFamily: "'Playfair Display', serif" }}>
              The WoodCraft Promise
            </h2>
          </div>
          <div className="features-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="feature-item opacity-0 bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 group"
                style={{ boxShadow: '0 4px 24px rgba(42,134,184,0.10)' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'linear-gradient(135deg, #F0F8FF, #C8E6F5)' }}
                >
                  {icon}
                </div>
                <h3 className="font-semibold text-[#0D2B3E] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {title}
                </h3>
                <p className="text-sm text-[#3A6080] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === FEATURED PRODUCTS — pale yellow gradient === */}
      <section
        className="py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: 'linear-gradient(180deg, #FFF9C4 0%, #F0F8FF 100%)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Our Range</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 text-[#0D2B3E]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Products
            </h2>
          </div>
          <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="product-item opacity-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === ABOUT PREVIEW — warm light cream/yellow === */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(135deg, #FFFDE7 0%, #E3F2FD 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="about-content grid grid-cols-1 lg:grid-cols-2 gap-16 items-center opacity-0">
            {/* Image side */}
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-[#2A86B8]/20" />
              <img
                src="/hero_wood.png"
                alt="About WoodCraft"
                className="w-full h-80 object-cover rounded-3xl relative z-10"
                style={{ boxShadow: '0 20px 60px rgba(42,134,184,0.15)' }}
              />
              <div className="absolute -bottom-4 -right-4 z-20 bg-[#2A86B8] text-white px-6 py-4 rounded-2xl text-center">
                <div className="text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>15+</div>
                <div className="text-xs uppercase tracking-wider text-[#F5C842]">Years of Excellence</div>
              </div>
            </div>

            {/* Text side */}
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2B3E] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Rooted in Nature,<br />Growing with Trust
              </h2>
              <p className="text-[#3A6080] leading-relaxed mb-4">
                WoodCraft was born from a passion for natural materials and sustainable living.
                For over 15 years, we've been connecting craftsmen, builders, and homeowners
                with the finest timber from ethically managed forests.
              </p>
              <p className="text-[#3A6080] leading-relaxed mb-8">
                Our team of wood experts ensures every plank, log, and sheet meets the highest
                quality standards — so you can build with confidence.
              </p>
              <Link
                to="/about"
                id="about-preview-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #2A86B8, #1B6B96)', color: 'white' }}
              >
                Read Our Story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* === CTA STRIP — warm light mint/teal === */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #E8F8F5 0%, #FFF9C4 60%, #E3F2FD 100%)' }}
      >
        <div className="cta-content relative z-10 max-w-4xl mx-auto text-center opacity-0">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#17A589]/30 text-[#17A589] text-xs uppercase tracking-widest font-medium mb-5"
            style={{ background: 'rgba(23,165,137,0.10)' }}
          >
            🪵 Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2B3E] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to Build Something Beautiful?
          </h2>
          <p className="text-[#3A6080] mb-8 text-base leading-relaxed max-w-2xl mx-auto">
            Get in touch with our timber experts today. Whether you need bulk timber or custom cuts,
            we're here to help — just one WhatsApp away.
          </p>
          <a
            href={getWhatsAppGeneralLink()}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-whatsapp-btn"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Enquire on WhatsApp Now
          </a>
        </div>
      </section>
    </div>
  );
}
