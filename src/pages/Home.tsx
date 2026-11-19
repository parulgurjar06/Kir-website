import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Globe, Cog, ArrowRight, Star, MessageCircle, Phone } from 'lucide-react';
import { productsData } from './Products';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../config';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';

const Home = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const submitInquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const fd = new FormData();
    fd.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '');
    fd.append('subject', 'New Quick Inquiry - KIR Website');
    fd.append('email', email);
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success) { setStatus('done'); setEmail(''); } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/hero_bg.jpg" 
            alt="Acoustic Panel Installation" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-primary-dark/70 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16 animate-fade-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-5xl mx-auto">
            Advanced Acoustic Solutions for Modern Spaces
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto font-light">
            India-manufactured. Globally certified. Engineered for architects, contractors, and developers who refuse to compromise on acoustic performance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-sample-modal'))} className="w-full sm:w-auto px-8 py-4 bg-white text-primary-dark rounded text-lg font-bold hover:bg-neutral-200 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              Request Sample
            </button>
            <Link to="/products" className="w-full sm:w-auto px-8 py-4 border-2 border-white/50 text-white rounded text-lg font-medium hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              Explore Products
            </Link>
          </div>
        </div>

        {/* Trust Bar below hero */}
        <div className="absolute bottom-0 w-full bg-black/30 backdrop-blur-md border-t border-white/20 py-4 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-white text-sm font-accent font-medium">
            <span className="flex items-center gap-2"><ShieldCheck size={18} /> ISO 9001 Certified</span>
            <span className="flex items-center gap-2"><Globe size={18} /> UK Export Ready</span>
            <span className="flex items-center gap-2"><Cog size={18} /> Custom OEM</span>
            <span className="flex items-center gap-2"><Star size={18} /> 15+ Years Experience</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { end: 15, suffix: '+', label: 'Years Experience' },
            { end: 12, suffix: '+', label: 'Countries Served' },
            { end: 4, suffix: '', label: 'Continents' },
            { end: 500, suffix: '+', label: 'Projects Delivered' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <p className="text-4xl md:text-5xl font-bold font-accent text-primary-dark"><CountUp end={stat.end} suffix={stat.suffix} /></p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500 font-accent">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-24 bg-neutral-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">Engineered silence. Delivered globally.</h2>
              <p className="text-charcoal mb-8 text-lg leading-relaxed">
                We design and manufacture premium acoustic panels and building materials that control sound and elevate architectural aesthetics.
              </p>
              <div className="p-6 bg-warm-gray rounded-lg border-l-4 border-black">
                <p className="text-2xl font-bold text-primary-dark mb-1">Serving 12+ countries across 4 continents</p>
                <p className="text-sm text-gray-500 uppercase font-accent tracking-wider">Proven Export Reliability</p>
              </div>
            </Reveal>
            <Reveal delay={150} className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl group">
              <img 
                src="/images/about_factory.jpg" 
                alt="Precision Manufacturing" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary-dark/10"></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: PRODUCT CATEGORIES */}
      <section className="py-24 bg-warm-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">Complete Acoustic Systems</h2>
            <p className="text-charcoal max-w-2xl mx-auto">Explore our range of technically superior acoustic materials designed for commercial applications.</p>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productsData.map((product, i) => (
              <Reveal key={i} delay={(i % 3) * 100} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl border border-transparent hover:border-gray-200 !transition-[box-shadow,transform,opacity,border-color] hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.desc}</p>
                  <Link to="/products" className="text-black font-medium flex items-center text-sm hover:text-neutral-600">
                    View Details <ArrowRight size={16} className="ml-1 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY KIR */}
      <section className="py-24 bg-primary-dark text-white bg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why KIR Enterprises</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">The preferred acoustic solutions partner for commercial developers across the UK and Europe.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Precision Manufacturing', desc: 'Advanced CNC, automated lines ensuring exact tolerances.', icon: <Cog size={32} /> },
              { title: 'Export Compliance', desc: 'CE marking, UKCA ready, with full technical documentation.', icon: <ShieldCheck size={32} /> },
              { title: 'Custom Engineering', desc: 'OEM, bulk supply, and bespoke dimensional capabilities.', icon: <Cog size={32} /> },
              { title: 'Logistics Mastery', desc: 'FCL/LCL, customs support, and seamless door-to-door delivery.', icon: <Globe size={32} /> },
            ].map((feature, i) => (
              <Reveal key={i} delay={i * 100} className="p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm hover:border-gray-500 hover:bg-gray-900 hover:-translate-y-1">
                <div className="text-white mb-4">{feature.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-neutral-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">From enquiry to installation in four steps</h2>
            <p className="text-charcoal max-w-2xl mx-auto">A simple, transparent process built for architects, contractors and procurement teams.</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: '01', t: 'Share your brief', d: 'Send drawings, quantities or just an idea. We respond within one business day.' },
              { n: '02', t: 'Get samples & quote', d: 'Physical samples ship worldwide; sample cost is refundable against your first order.' },
              { n: '03', t: 'Manufacture', d: 'Production on precision lines with in-house quality checks. Typical lead time 3–4 weeks.' },
              { n: '04', t: 'Ship & support', d: 'FCL/LCL logistics, customs documents and installation guides included.' },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 100} className="group relative p-6 bg-white rounded-xl border border-gray-200 hover:border-black hover:-translate-y-1 hover:shadow-lg">
                <span className="font-accent text-5xl font-semibold text-gray-200 group-hover:text-black transition-colors duration-300">{step.n}</span>
                <h3 className="text-lg font-semibold mt-4 mb-2">{step.t}</h3>
                <p className="text-sm text-charcoal leading-relaxed">{step.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="py-24 bg-gradient-to-br from-[#1c1c1c] to-[#0a0a0a] border-t border-neutral-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to specify acoustic solutions for your next project?
          </h2>
          <p className="text-white/90 text-lg mb-10">
            Connect with our export team to discuss your requirements, request samples, or get a detailed quote.
          </p>
          {status === 'done' ? (
            <p role="status" className="text-white text-lg font-medium">Thank you! Our export team will reach out shortly.</p>
          ) : (
            <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto" onSubmit={submitInquiry}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="px-6 py-4 rounded text-white bg-neutral-900 border border-neutral-800 font-medium w-full focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button disabled={status === 'sending'} className="px-8 py-4 bg-white text-black rounded font-bold hover:bg-neutral-200 transition-colors whitespace-nowrap disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
              </button>
            </form>
          )}
          {status === 'error' && <p role="alert" className="mt-4 text-sm text-red-400">Couldn't send right now. Please try WhatsApp or call us instead.</p>}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-gray-300">
            <a href={whatsappLink('Hi, I would like to discuss an acoustic project.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors"><MessageCircle size={16} /> Chat on WhatsApp</a>
            <span className="hidden sm:inline text-gray-600">|</span>
            <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-white transition-colors"><Phone size={16} /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
