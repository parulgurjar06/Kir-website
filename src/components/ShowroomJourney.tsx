import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productsData } from '../pages/Products';
import { sceneState, stopSide, useScene3D, useIsMobile } from '../three/sceneState';

const N = productsData.length;

/**
 * Scroll-driven 3D showroom. The section is tall; while it is pinned the WebGL
 * camera (see three/Backdrop) flies from product to product and these captions
 * crossfade in sync. Without WebGL it degrades to a plain product grid.
 */
const ShowroomJourney = () => {
  const enabled = useScene3D();
  const mobile = useIsMobile();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = Math.max(r.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-r.top / total, 0), 1);
      const inView = r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4;
      sceneState.journeyTarget = inView ? 1 : 0;
      sceneState.progressTarget = p;
      setProgress(p);
      setActive(Math.round(p * (N - 1)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      sceneState.journeyTarget = 0;
      sceneState.progressTarget = 0;
    };
  }, [enabled]);

  if (!enabled) {
    return (
      <section className="py-24 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">Complete Acoustic Systems</h2>
            <p className="text-charcoal max-w-2xl mx-auto">Explore our range of technically superior acoustic materials designed for commercial applications.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((p) => (
              <Link key={p.id} to="/products" className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow">
                <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative" style={{ height: `${N * 90 + 110}vh` }} aria-label="Product showroom">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* heading */}
        <div className="absolute top-24 inset-x-0 text-center px-4 pointer-events-none">
          <p className="font-accent text-xs uppercase tracking-[0.3em] text-gray-500 mb-2">The KIR showroom</p>
          <h2 className="text-2xl md:text-4xl font-bold text-primary-dark">Walk through our range</h2>
        </div>

        {/* captions */}
        {productsData.map((p, i) => {
          const on = i === active;
          const side = stopSide(i); // model on right → caption on left
          return (
            <div
              key={p.id}
              aria-hidden={!on}
              className={`absolute transition-all duration-500 ease-out ${
                on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
              } ${
                mobile
                  ? 'inset-x-4 bottom-10'
                  : `top-1/2 -translate-y-1/2 w-[28rem] max-w-[40vw] ${side === 1 ? 'left-[7vw]' : 'right-[7vw]'}`
              }`}
            >
              <div className="rounded-2xl border border-gray-200 bg-white/85 backdrop-blur-md shadow-xl p-6 md:p-8 text-primary-dark">
                <span className="font-accent text-xs tracking-widest text-gray-500">{String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')} · {p.category.toUpperCase()}</span>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold text-primary-dark">{p.name}</h3>
                <p className="mt-2 text-sm md:text-base text-charcoal leading-relaxed">{p.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.specs.map((s) => (
                    <li key={s} className="text-xs px-2.5 py-1 rounded-full border border-gray-300 text-charcoal">{s}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    tabIndex={on ? 0 : -1}
                    onClick={() => window.dispatchEvent(new CustomEvent('open-sample-modal', { detail: { product: p.name } }))}
                    className="px-5 py-2.5 bg-primary-dark text-white rounded text-sm font-bold hover:bg-neutral-800 transition-colors"
                  >
                    Request Sample
                  </button>
                  <Link tabIndex={on ? 0 : -1} to="/products" className="inline-flex items-center gap-1 px-4 py-2.5 text-sm text-charcoal hover:text-black">
                    Full range <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* progress rail */}
        <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 pointer-events-none">
          {productsData.map((p, i) => (
            <span key={p.id} className={`block w-1.5 rounded-full transition-all duration-300 ${i === active ? 'h-6 bg-primary-dark' : 'h-1.5 bg-gray-300'}`} />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 h-0.5 bg-primary-dark/70" style={{ width: `${progress * 100}%` }} />
        <p className={`absolute bottom-4 inset-x-0 text-center text-xs text-gray-400 font-accent tracking-widest transition-opacity ${progress < 0.03 ? 'opacity-100' : 'opacity-0'}`}>SCROLL TO EXPLORE</p>
      </div>
    </section>
  );
};

export default ShowroomJourney;
