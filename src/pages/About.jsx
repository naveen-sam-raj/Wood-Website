import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getWhatsAppGeneralLink } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: '2009', title: 'Founded', desc: 'WoodCraft was established in Mumbai with a vision for premium, sustainable timber sourcing.' },
  { year: '2013', title: 'Pan-India Expansion', desc: 'Expanded operations to 15 cities, delivering quality wood to builders across the country.' },
  { year: '2018', title: 'Eco Certification', desc: 'Received FSC sustainability certification — ensuring responsibly managed forests.' },
  { year: '2022', title: 'Digital Marketplace', desc: 'Launched our digital platform, enabling instant WhatsApp enquiries.' },
  { year: '2024', title: 'Milestone', desc: 'Served over 500 happy clients and delivered 10,000+ tonnes of premium timber.' },
];

const team = [
  { name: 'Rajesh Sharma', role: 'Founder & CEO', emoji: '👨‍💼' },
  { name: 'Priya Menon', role: 'Head of Procurement', emoji: '👩‍🌾' },
  { name: 'Arun Nair', role: 'Quality Manager', emoji: '🧑‍🔬' },
  { name: 'Sunita Patel', role: 'Customer Relations', emoji: '👩‍💼' },
];

const values = [
  { icon: '🌱', title: 'Sustainability', desc: 'Every tree felled is replaced. We believe in giving back to nature.' },
  { icon: '🏆', title: 'Quality First', desc: 'Only the finest wood passes our rigorous quality checks.' },
  { icon: '🤝', title: 'Trust & Integrity', desc: 'Transparent pricing, honest sourcing, no hidden fees.' },
  { icon: '🌍', title: 'Community', desc: 'Supporting forest communities with fair-trade practices.' },
];

export default function About() {
  useEffect(() => {
    gsap.fromTo('.about-hero-content', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' });
    ['.mission-content', '.timeline-item', '.value-item', '.team-item', '.about-cta-content'].forEach((sel) => {
      gsap.fromTo(sel, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.13,
        scrollTrigger: { trigger: sel, start: 'top 88%' },
      });
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 relative overflow-hidden text-center"
        style={{ background: 'linear-gradient(135deg, #0D2B3E 0%, #1B6B96 60%, #2A86B8 100%)' }}>
        <div className="absolute inset-0 opacity-10"><img src="/hero_wood.png" alt="" className="w-full h-full object-cover" /></div>
        <div className="about-hero-content relative z-10 max-w-3xl mx-auto opacity-0">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#F5C842]">Who We Are</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>About WoodCraft</h1>
          <p className="text-[#C8E6F5] text-base leading-relaxed max-w-xl mx-auto">
            A family of timber enthusiasts dedicated to bringing you the world's finest wood — sustainably, beautifully, and at your doorstep.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#F0F8FF' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="mission-content opacity-0">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Our Mission</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2B3E] mt-2 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Where Every Grain Tells a Story
            </h2>
            <p className="text-[#3A6080] leading-relaxed mb-4">
              At WoodCraft, we believe wood is more than a material. Our mission is to bridge the gap between pristine forests and passionate builders, delivering wood handled with care at every step.
            </p>
            <p className="text-[#3A6080] leading-relaxed mb-6">
              We work directly with certified forest partners, eliminating middlemen and ensuring fair prices for both our customers and forest communities.
            </p>
            <div className="flex flex-wrap gap-4">
              {['FSC Certified', 'ISO Quality Standards', 'Pan-India Delivery'].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm font-medium text-[#2A86B8]">
                  <span className="w-2 h-2 rounded-full bg-[#17A589]" /> {t}
                </div>
              ))}
            </div>
          </div>
          <div className="mission-content opacity-0 relative">
            <img src="/rosewood.png" alt="Craftsmanship" className="w-full h-80 object-cover rounded-3xl"
              style={{ boxShadow: '0 20px 60px rgba(42,134,184,0.20)' }} />
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 flex items-center gap-3"
              style={{ boxShadow: '0 10px 40px rgba(42,134,184,0.15)' }}>
              <span className="text-3xl">🏆</span>
              <div>
                <p className="font-bold text-[#0D2B3E] text-sm">Award Winning</p>
                <p className="text-xs text-[#7CA0BB]">Best Timber Supplier 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#FFF9C4' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">What We Stand For</span>
            <h2 className="text-3xl font-bold text-[#0D2B3E] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="value-item opacity-0 bg-white rounded-2xl p-6 text-center group hover:-translate-y-1 transition-all duration-300"
                style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.08)' }}>
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
                <h3 className="font-bold text-[#0D2B3E] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                <p className="text-sm text-[#3A6080] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#F0F8FF' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Our Journey</span>
            <h2 className="text-3xl font-bold text-[#0D2B3E] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>Milestones That Shaped Us</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-[#2A86B8]/30 -translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map(({ year, title, desc }, i) => (
                <div key={year} className={`timeline-item opacity-0 flex gap-8 items-start ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} pl-14 sm:pl-0`}>
                    <div className="inline-block bg-white rounded-2xl p-5" style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.08)' }}>
                      <div className="text-xs font-semibold text-[#17A589] uppercase tracking-wider mb-1">{year}</div>
                      <h3 className="font-bold text-[#0D2B3E] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                      <p className="text-sm text-[#3A6080] leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-[#2A86B8] bg-[#F5C842] mt-5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team — soft light blue */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ background: '#E3F2FD' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">The People</span>
            <h2 className="text-3xl font-bold text-[#0D2B3E] mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Meet Our Team
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map(({ name, role, emoji }) => (
              <div
                key={name}
                className="team-item opacity-0 bg-white rounded-2xl p-6 text-center group hover:-translate-y-2 transition-all duration-300"
                style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.10)', border: '1px solid #C8E6F5' }}
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">{emoji}</div>
                <h3 className="font-bold text-[#0D2B3E] text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{name}</h3>
                <p className="text-xs text-[#2A86B8] mt-1 font-medium">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — warm light mint/yellow gradient */}
      <section
        style={{ background: 'linear-gradient(135deg, #E8F8F5 0%, #FFF9C4 60%, #E3F2FD 100%)' }}
        className="py-20 px-4 text-center"
      >
        <div className="about-cta-content max-w-2xl mx-auto opacity-0">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#17A589]/30 text-[#17A589] text-xs uppercase tracking-widest font-medium mb-5"
            style={{ background: 'rgba(23,165,137,0.10)' }}
          >
            🤝 Let's Collaborate
          </div>
          <h2 className="text-3xl font-bold text-[#0D2B3E] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Let's Build Together</h2>
          <p className="text-[#3A6080] mb-8">Whether you're a builder, architect, or homeowner — we have the right wood for you.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              id="about-whatsapp-btn"
              className="px-8 py-3.5 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}
            >
              💬 WhatsApp Us
            </a>
            <Link
              to="/products"
              id="about-products-btn"
              className="px-8 py-3.5 rounded-full text-sm font-bold text-[#2A86B8] border-2 border-[#2A86B8] transition-all duration-300 hover:scale-105 hover:bg-[#2A86B8] hover:text-white"
            >
              View Products →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
