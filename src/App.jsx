import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';

// Scroll to top on navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Inter', 'Poppins', sans-serif" }}>
      <Navbar />
      <ScrollToTop />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center text-center px-4 pt-24">
                <div>
                  <div className="text-8xl mb-6">🪵</div>
                  <h1
                    className="text-5xl font-bold text-[#0D2B3E] mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    404
                  </h1>
                  <p className="text-[#3A6080] mb-8">This page has gone back to the forest.</p>
                  <a
                    href="/"
                    className="px-6 py-3 rounded-full text-white text-sm font-semibold"
                    style={{ background: 'linear-gradient(135deg, #2A86B8, #1B6B96)' }}
                  >
                    Back to Home
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
