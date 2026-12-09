import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useScene3D } from '../three/sceneState';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Export', path: '/export' },
    { name: 'Contact', path: '/contact' },
  ];

  const scene3d = useScene3D();
  const isHome = location.pathname === '/';
  // With the bright 3D theme the bar is always dark-on-light; the legacy photo hero is dark.
  const onDark = !scene3d && isHome && !isScrolled;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? (onDark ? 'bg-black/55 backdrop-blur-md border-b border-white/10 py-3' : 'glass shadow-sm py-3') : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <img 
              src="/images/logo.png" 
              alt="KIR Enterprises" 
              className={`h-12 w-auto transition-all ${onDark ? 'invert filter brightness-0' : ''}`} 
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors py-1 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-current after:transition-all after:duration-300 ${
                    active ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  } ${onDark ? 'text-gray-100 hover:text-white' : 'text-charcoal hover:text-black'}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <Link 
              to="/contact" 
              className={`px-5 py-2.5 rounded text-sm font-medium transition-transform hover:scale-105 ${
                onDark ? 'bg-white text-primary-dark' : 'bg-black text-white hover:bg-neutral-800'
              }`}
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${onDark ? 'text-white' : 'text-primary-dark'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl h-screen flex flex-col pt-8">
          <div className="px-4 space-y-6">
            {navLinks.map((link, index) => (
              <div 
                key={link.name}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Link
                  to={link.path}
                  className="block text-2xl font-semibold text-primary-dark hover:text-black"
                >
                  {link.name}
                </Link>
              </div>
            ))}
            <div className="pt-6 animate-fade-up" style={{ animationDelay: `${navLinks.length * 100}ms` }}>
              <Link
                to="/contact"
                className="block text-center w-full bg-black text-white px-5 py-3 rounded font-medium hover:bg-neutral-800 transition-colors"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
