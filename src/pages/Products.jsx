import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Hardwood', 'Engineered Wood', 'Raw Timber', 'Luxury Wood', 'Eco-Friendly'];

export default function Products() {
  const [filter, setFilter] = useState('All');

  const filteredProducts =
    filter === 'All' ? products : products.filter((p) => p.category === filter);

  useEffect(() => {
    gsap.fromTo(
      '.products-hero-content',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
    gsap.fromTo(
      '.filter-pill',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.07, ease: 'back.out(1.7)', delay: 0.4 }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    gsap.fromTo(
      '.product-card-wrapper',
      { opacity: 0, y: 30, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' }
    );
  }, [filter]);

  return (
    <div>
      {/* Hero Banner — deep navy */}
      <section
        className="pt-32 pb-20 px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D2B3E 0%, #1B6B96 50%, #2A86B8 100%)' }}
      >
        <div className="absolute inset-0 opacity-10">
          <img src="/hero_wood.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="products-hero-content relative z-10 max-w-4xl mx-auto text-center opacity-0">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#F5C842]">Our Collections</span>
          <h1
            className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Wood Products
          </h1>
          <p className="text-[#C8E6F5] max-w-xl mx-auto text-base leading-relaxed">
            Explore our curated range of premium wood products — from raw timber to engineered boards,
            sourced from sustainable forests worldwide.
          </p>
        </div>
      </section>

      {/* Filter Pills — light blue bg */}
      <section className="py-8 px-4" style={{ background: '#F0F8FF', borderBottom: '1px solid #C8E6F5' }}>
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              id={`filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              className={`filter-pill opacity-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                filter === cat ? 'text-white shadow-md scale-105' : 'text-[#1A3A55] hover:scale-105'
              }`}
              style={{
                background:
                  filter === cat
                    ? 'linear-gradient(135deg, #2A86B8, #1B6B96)'
                    : '#C8E6F5',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid — pale yellow bg */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: '#FFFDE7' }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-[#7CA0BB] mb-8 text-center">
            Showing <strong className="text-[#2A86B8]">{filteredProducts.length}</strong> product
            {filteredProducts.length !== 1 ? 's' : ''}
            {filter !== 'All' && (
              <> in <strong className="text-[#2A86B8]">{filter}</strong></>
            )}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card-wrapper opacity-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🪵</div>
              <p className="text-[#7CA0BB]">No products in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
