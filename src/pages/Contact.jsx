import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getWhatsAppGeneralLink } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { icon: '📍', label: 'Address', value: '123, Timber Market Road, Mumbai, Maharashtra 400001' },
  { icon: '📞', label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: '✉️', label: 'Email', value: 'info@woodcraft.in', href: 'mailto:info@woodcraft.in' },
  { icon: '🕐', label: 'Working Hours', value: 'Monday – Saturday: 9 AM – 7 PM' },
];

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', product: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    gsap.fromTo('.contact-hero-content', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' });
    gsap.fromTo('.contact-info-item', { opacity: 0, x: -40 }, {
      opacity: 1, x: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-info-item', start: 'top 88%' },
    });
    gsap.fromTo('.contact-form-wrap', { opacity: 0, x: 40 }, {
      opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-form-wrap', start: 'top 88%' },
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hi WoodCraft! My name is ${form.name}.\nPhone: ${form.phone}\nEmail: ${form.email}\n` +
      (form.product ? `Interested in: ${form.product}\n` : '') +
      `Message: ${form.message}`
    );
    window.open(`https://wa.me/919943269660?text=${msg}`, '_blank');
    setSubmitted(true);
    gsap.fromTo('.success-message', { opacity: 0, scale: 0.9, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' });
  };

  const inputClass = 'w-full px-4 py-3 rounded-xl border border-[#C8E6F5] bg-white text-[#1A3A55] text-sm placeholder-[#7CA0BB] focus:outline-none focus:border-[#2A86B8] focus:ring-2 focus:ring-[#2A86B8]/20 transition-all duration-200';

  return (
    <div>
      {/* Hero */}
      <section className="pt-36 pb-24 px-4 relative overflow-hidden text-center"
        style={{ background: 'linear-gradient(135deg, #0D2B3E 0%, #1B6B96 60%, #2A86B8 100%)' }}>
        <div className="absolute inset-0 opacity-10"><img src="/hero_wood.png" alt="" className="w-full h-full object-cover" /></div>
        <div className="contact-hero-content relative z-10 max-w-3xl mx-auto opacity-0">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#F5C842]">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact &amp; Enquiry
          </h1>
          <p className="text-[#C8E6F5] text-base leading-relaxed max-w-xl mx-auto">
            Have a question or need a custom quote? Fill the form or reach us directly on WhatsApp — we respond within minutes!
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#F0F8FF' }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Info */}
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#17A589]">Reach Us</span>
            <h2 className="text-3xl font-bold text-[#0D2B3E] mt-2 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
              We're Here to Help
            </h2>
            <div className="space-y-5 mb-10">
              {contactInfo.map(({ icon, label, value, href }) => (
                <div key={label} className="contact-info-item opacity-0 flex items-start gap-4 bg-white rounded-2xl p-5"
                  style={{ boxShadow: '0 4px 20px rgba(42,134,184,0.08)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #F0F8FF, #C8E6F5)' }}>
                    {icon}
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-[#7CA0BB] mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} className="text-[#1A3A55] text-sm hover:text-[#2A86B8] transition-colors font-medium">{value}</a>
                    ) : (
                      <p className="text-[#1A3A55] text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <a href={getWhatsAppGeneralLink()} target="_blank" rel="noopener noreferrer" id="contact-whatsapp-direct"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl text-white font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
              style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
              {WA_ICON} Chat Directly on WhatsApp
            </a>
          </div>

          {/* Right: Form */}
          <div className="contact-form-wrap opacity-0">
            <div className="bg-white rounded-3xl p-8" style={{ boxShadow: '0 10px 50px rgba(42,134,184,0.12)' }}>
              {submitted ? (
                <div className="success-message text-center py-12 opacity-0">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-[#0D2B3E] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Message Sent!</h3>
                  <p className="text-[#3A6080] mb-6 text-sm">You've been redirected to WhatsApp. Our team will respond shortly!</p>
                  <button onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full text-sm font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, #2A86B8, #1B6B96)' }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-[#0D2B3E] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Send Us an Enquiry</h3>
                  <p className="text-sm text-[#7CA0BB] mb-6">Fill in the details below and we'll open WhatsApp with your message pre-filled.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-[#3A6080] uppercase tracking-wider mb-1.5 block">Your Name *</label>
                        <input id="contact-name" type="text" name="name" required placeholder="Raj Sharma"
                          value={form.name} onChange={handleChange} className={inputClass} />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-[#3A6080] uppercase tracking-wider mb-1.5 block">Phone *</label>
                        <input id="contact-phone" type="tel" name="phone" required placeholder="+91 98765 43210"
                          value={form.phone} onChange={handleChange} className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#3A6080] uppercase tracking-wider mb-1.5 block">Email Address</label>
                      <input id="contact-email" type="email" name="email" placeholder="raj@example.com"
                        value={form.email} onChange={handleChange} className={inputClass} />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#3A6080] uppercase tracking-wider mb-1.5 block">Product of Interest</label>
                      <select id="contact-product" name="product" value={form.product} onChange={handleChange} className={inputClass}>
                        <option value="">Select a product...</option>
                        <option>Premium Teak Wood</option>
                        <option>Plywood Sheets</option>
                        <option>Solid Timber Logs</option>
                        <option>Rosewood Planks</option>
                        <option>Bamboo Stalks</option>
                        <option>MDF Boards</option>
                        <option>Walnut Wood Boards</option>
                        <option>Mahogany Panels</option>
                        <option>Cedar Wood Planks</option>
                        <option>Pine Wood Planks</option>
                        <option>Oak Timber Boards</option>
                        <option>Engineered Hardwood Flooring</option>
                        <option>Other / Custom</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-[#3A6080] uppercase tracking-wider mb-1.5 block">Message *</label>
                      <textarea id="contact-message" name="message" required rows={4}
                        placeholder="Tell us about your requirements — quantity, size, grade, etc."
                        value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} />
                    </div>
                    <button id="contact-submit-btn" type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                      style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                      {WA_ICON} Send via WhatsApp
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
