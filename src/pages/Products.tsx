import { useState } from 'react';
import { Link } from 'react-router-dom';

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

  const filteredProducts = activeCategory === 'All' 
    ? productsData 
    : productsData.filter(p => p.category === activeCategory);

  return (
    <div className="w-full pt-20">
      {/* SECTION 1: HERO */}
      <section className="bg-neutral-white py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-dark mb-4">Complete Acoustic Systems. Custom Specifications.</h1>
          <p className="text-charcoal max-w-2xl mx-auto text-lg">
            Engineered materials for precise sound control in commercial spaces.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gray-400 to-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-10"></div>
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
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
                    <Link to="/contact" className="flex items-center justify-center gap-2 w-full py-2.5 border border-gray-200 text-charcoal text-sm font-medium rounded hover:bg-gray-50 transition-colors">
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
