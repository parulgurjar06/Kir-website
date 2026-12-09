import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, MessageCircle, Box, Image as ImageIcon } from 'lucide-react';
import Reveal from '../components/Reveal';
import { whatsappLink } from '../config';
import { useScene3D } from '../three/sceneState';

const ProductViewer = lazy(() => import('../three/ProductViewer'));

export const productsData = [
  {
    id: 1,
    name: 'Acoustic Wall Panels',
    category: 'Panels',
    desc: 'Fabric-wrapped modular panels for superior sound absorption.',
    specs: ['NRC 0.85', 'Fire Class A', 'Custom sizes'],
    image: '/images/wall_panels.jpg',
  },
  {
    id: 2,
    name: 'Ceiling Panels',
    category: 'Ceilings',
    desc: 'Suspended systems, concealed grids, and acoustic baffles.',
    specs: ['600×600/1200mm', 'Humidity resistant', 'NRC 0.90'],
    image: '/images/ceiling_panels.jpg',
  },
  {
    id: 3,
    name: 'Glasswool Roll',
    category: 'Insulation',
    desc: 'High-density thermal and acoustic insulation rolls.',
    specs: ['Excellent thermal resistance', 'Non-combustible', 'Lightweight'],
    image: '/images/glasswool_roll.png',
  },
  {
    id: 4,
    name: 'MLV / Vinyl Sheet',
    category: 'Insulation',
    desc: 'Mass Loaded Vinyl for superior sound transmission loss.',
    specs: ['STC ratings > 50', 'High Density', 'Roll dimensions'],
    image: '/images/mlv_roll.png',
  },
  {
    id: 5,
    name: 'Acoustic Boards',
    category: 'Panels',
    desc: 'MDF core, perforated, and slotted wooden designs.',
    specs: ['Thickness 12–25mm', 'Perforation patterns', 'FSC Certified'],
    image: '/images/acoustic_boards.png',
  },
  {
    id: 6,
    name: 'PET Acoustic Panels',
    category: 'Eco-Friendly',
    desc: 'Recycled polyester, eco-friendly, and colorful options.',
    specs: ['100% recyclable', 'NRC 0.80', '12 colors'],
    image: '/images/pet_panels.png',
  },
  {
    id: 7,
    name: 'Custom Solutions',
    category: 'Bespoke',
    desc: 'Bespoke CNC cutting, branded panels, and unique shapes.',
    specs: ['Fully customizable designs', '2–4 week turnaround', 'Technical drawings'],
    image: '/images/custom_acoustic.jpg',
  },
  {
    id: 8,
    name: 'Modular Pods',
    category: 'Modular Pods',
    desc: 'Pre-fabricated, soundproof modular pods for open offices.',
    specs: ['Integrated ventilation', 'Acoustic glass', 'Plug & play'],
    image: '/images/modular_pod.png',
  },
];

const categories = ['All', 'Panels', 'Ceilings', 'Insulation', 'Modular Pods', 'Eco-Friendly', 'Bespoke'];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const [query, setQuery] = useState('');
  const [quickView, setQuickView] = useState<(typeof productsData)[number] | null>(null);
  const scene = useScene3D();
  const [showPhoto, setShowPhoto] = useState(false);

  const q = query.trim().toLowerCase();
  const filteredProducts = productsData.filter(
    (p) =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      (!q || `${p.name} ${p.desc} ${p.category} ${p.specs.join(' ')}`.toLowerCase().includes(q))
  );

  useEffect(() => {
    if (!quickView) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setQuickView(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', onKey);
    };
  }, [quickView]);

  return (
    <div className="w-full pt-20">
      {/* SECTION 1: HERO */}
      <section className={scene ? 'py-24 md:py-32' : 'bg-neutral-white py-16 border-b border-gray-200'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${scene ? 'max-w-3xl mx-auto' : ''} text-primary-dark`}>Complete Acoustic Systems. Custom Specifications.</h1>
          <p className={`max-w-2xl mx-auto text-lg text-charcoal`}>
            Engineered materials for precise sound control in commercial spaces.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="py-8 bg-white sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-md mx-auto mb-5">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search panels, NRC, insulation…"
              aria-label="Search products"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-warm-gray border border-transparent focus:bg-white focus:border-black focus:outline-none text-sm transition-colors"
            />
          </div>
          <div className="flex overflow-x-auto pb-4 hide-scrollbar gap-2 sm:justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-primary-dark text-white'
                    : 'bg-warm-gray text-charcoal hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="py-16 bg-neutral-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, i) => (
              <Reveal key={product.id} delay={(i % 3) * 80} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 border border-gray-100 flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-400 to-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-10"></div>
                <div className="h-56 overflow-hidden relative cursor-pointer" onClick={() => { setShowPhoto(false); setQuickView(product); }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <span className="absolute inset-x-0 bottom-0 py-2 text-center text-xs font-medium text-white bg-black/60 translate-y-full group-hover:translate-y-0 transition-transform duration-300">{scene ? 'View in 3D' : 'Quick view'}</span>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-primary-dark">{product.name}</h3>
                    <span className="text-xs bg-warm-gray text-gray-500 px-2 py-1 rounded font-accent uppercase">
                      {product.category}
                    </span>
                  </div>
                  <p className="text-sm text-charcoal mb-4 flex-grow">{product.desc}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-accent">Technical Highlights</h4>
                    <ul className="space-y-1">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="text-sm text-primary-dark flex items-center before:content-[''] before:w-1 before:h-1 before:bg-black before:rounded-full before:mr-2">
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 mt-auto relative z-20">
                    <button onClick={() => window.dispatchEvent(new CustomEvent('open-sample-modal', { detail: { product: product.name } }))} className="flex items-center justify-center gap-2 w-full py-2.5 bg-black text-white text-sm font-medium rounded hover:bg-neutral-800 transition-colors shadow-md hover:shadow-lg">
                      Request Sample
                    </button>
                    <button onClick={() => { setShowPhoto(false); setQuickView(product); }} className="flex items-center justify-center gap-2 w-full py-2.5 border border-gray-200 text-charcoal text-sm font-medium rounded hover:bg-gray-50 transition-colors">
                      {scene ? 'View in 3D' : 'Quick View'}
                    </button>
                    <Link to="/contact" className="hidden items-center justify-center gap-2 w-full py-2.5 border border-gray-200 text-charcoal text-sm font-medium rounded hover:bg-gray-50 transition-colors">
                      Request Quote
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-xl font-semibold text-primary-dark mb-2">No products match your search.</p>
              <p className="text-charcoal mb-6">Can't find what you need? We build custom solutions.</p>
              <button onClick={() => { setQuery(''); setActiveCategory('All'); }} className="px-6 py-2.5 bg-black text-white rounded text-sm font-medium hover:bg-neutral-800 transition-colors">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {quickView && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-up" onClick={() => setQuickView(null)} role="dialog" aria-modal="true" aria-label={quickView.name}>
          <div className="relative bg-white rounded-xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setQuickView(null)} aria-label="Close" className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow">
              <X size={18} />
            </button>
            <div className="relative w-full h-72 md:h-full md:min-h-[26rem] bg-[#0d0d10]">
              {scene && !showPhoto ? (
                <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center text-xs text-gray-500">Loading 3D…</div>}>
                  <ProductViewer id={quickView.id} />
                </Suspense>
              ) : (
                <img src={quickView.image} alt={quickView.name} className="absolute inset-0 w-full h-full object-cover" />
              )}
              {scene && (
                <>
                  <button
                    onClick={() => setShowPhoto((v) => !v)}
                    className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 text-white text-xs backdrop-blur hover:bg-black/80"
                  >
                    {showPhoto ? <><Box size={14} /> 3D view</> : <><ImageIcon size={14} /> Photo</>}
                  </button>
                  {!showPhoto && <span className="absolute bottom-3 right-3 text-[11px] text-white/50 pointer-events-none">Drag to rotate · scroll to zoom</span>}
                </>
              )}
            </div>
            <div className="p-6 md:p-8 flex flex-col">
              <span className="self-start text-xs bg-warm-gray text-gray-500 px-2 py-1 rounded font-accent uppercase mb-3">{quickView.category}</span>
              <h3 className="text-2xl font-bold text-primary-dark mb-2">{quickView.name}</h3>
              <p className="text-charcoal mb-5">{quickView.desc}</p>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-accent">Technical Highlights</h4>
              <ul className="space-y-1.5 mb-8">
                {quickView.specs.map((spec) => (
                  <li key={spec} className="text-sm text-primary-dark flex items-center before:content-[''] before:w-1 before:h-1 before:bg-black before:rounded-full before:mr-2">{spec}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <button onClick={() => { const name = quickView.name; setQuickView(null); window.dispatchEvent(new CustomEvent('open-sample-modal', { detail: { product: name } })); }} className="w-full py-3 bg-black text-white font-medium rounded hover:bg-neutral-800 transition-colors">
                  Request Free Sample
                </button>
                <a href={whatsappLink(`Hi, I'm interested in ${quickView.name}. Could you share pricing and specifications?`)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3 border border-gray-300 text-primary-dark font-medium rounded hover:bg-gray-50 transition-colors">
                  <MessageCircle size={18} /> Ask on WhatsApp
                </a>
                <Link to="/contact" onClick={() => setQuickView(null)} className="text-center text-sm text-charcoal hover:text-black underline underline-offset-4">Request a quote</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
