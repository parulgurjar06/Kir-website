import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Globe, Cog, Star, MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../config';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import ShowroomJourney from '../components/ShowroomJourney';
import { useScene3D } from '../three/sceneState';

const Home = () => {
  const scene = useScene3D();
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
          {scene ? (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.35)_55%,transparent_100%)]"></div>
          ) : (
            <>
              <img
                src="/images/hero_bg.jpg"
                alt="Acoustic Panel Installation"
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-primary-dark/70 backdrop-blur-[2px]"></div>
            </>
          )}
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16 animate-fade-up">
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight max-w-5xl mx-auto ${scene ? 'text-primary-dark' : '!text-white'}`}>
            Advanced Acoustic Solutions for Modern Spaces
          </h1>
          <p className={`text-lg md:text-xl mb-10 max-w-3xl mx-auto ${scene ? 'text-charcoal font-normal' : 'text-gray-200 font-light'}`}>
            India-manufactured. Globally certified. Engineered for architects, contractors, and developers who refuse to compromise on acoustic performance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button onClick={() => window.dispatchEvent(new CustomEvent('open-sample-modal'))} className={`w-full sm:w-auto px-8 py-4 rounded text-lg font-bold transition-all duration-300 hover:scale-105 ${scene ? 'bg-primary-dark text-white hover:bg-neutral-800 shadow-lg' : 'bg-white text-primary-dark hover:bg-neutral-200 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]'}`}>
              Request Sample
            </button>
            <Link to="/products" className={`w-full sm:w-auto px-8 py-4 border-2 rounded text-lg font-medium transition-all duration-300 backdrop-blur-sm ${scene ? 'border-primary-dark/40 text-primary-dark bg-white/60 hover:border-primary-dark hover:bg-white' : 'border-white/50 text-white hover:border-white hover:bg-white/10'}`}>
              Explore Products
            </Link>
          </div>
        </div>

        {/* Trust Bar below hero */}
        {scene && (
          <p className="absolute bottom-24 inset-x-0 text-center text-[11px] tracking-[0.3em] text-gray-400 font-accent hidden md:block pointer-events-none">SCROLL · MOVE YOUR MOUSE</p>
        )}
        <div className={`absolute bottom-0 w-full backdrop-blur-md border-t py-4 hidden md:block ${scene ? 'bg-white/70 border-gray-200' : 'bg-black/30 border-white/20'}`}>
          <div className={`max-w-7xl mx-auto px-4 flex justify-between items-center text-sm font-accent font-medium ${scene ? 'text-primary-dark' : 'text-white'}`}>
            <span className="flex items-center gap-2"><ShieldCheck size={18} /> ISO 9001 Certified</span>
            <span className="flex items-center gap-2"><Globe size={18} /> UK Export Ready</span>
            <span className="flex items-center gap-2"><Cog size={18} /> Custom OEM</span>
            <span className="flex items-center gap-2"><Star size={18} /> 15+ Years Experience</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className={scene ? 'bg-white/75 backdrop-blur-md border-y border-gray-200' : 'bg-white border-b border-gray-200'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { end: 15, suffix: '+', label: 'Years Experience' },
            { end: 12, suffix: '+', label: 'Countries Served' },
            { end: 4, suffix: '', label: 'Continents' },
            { end: 500, suffix: '+', label: 'Projects Delivered' },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <p className={`text-4xl md:text-5xl font-bold font-accent text-primary-dark`}><CountUp end={stat.end} suffix={stat.suffix} /></p>
              <p className={`mt-2 text-xs uppercase tracking-widest font-accent text-gray-500`}>{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className={`py-24 ${scene ? 'bg-white/75 backdrop-blur-md' : 'bg-neutral-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className={`text-3xl md:text-4xl font-bold mb-6 text-primary-dark`}>Engineered silence. Delivered globally.</h2>
              <p className={`mb-8 text-lg leading-relaxed text-charcoal`}>
                We design and manufacture premium acoustic panels and building materials that control sound and elevate architectural aesthetics.
              </p>
              <div className={`p-6 rounded-lg border-l-4 bg-warm-gray border-black`}>
                <p className={`text-2xl font-bold mb-1 text-primary-dark`}>Serving 12+ countries across 4 continents</p>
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

      {/* SECTION 3: 3D SHOWROOM JOURNEY (falls back to a product grid without WebGL) */}
      <ShowroomJourney />

      {/* SECTION 5: WHY KIR */}
      <section className={`py-24 ${scene ? 'text-primary-dark' : 'text-white'} ${scene ? 'bg-warm-gray/80 backdrop-blur-md' : 'bg-primary-dark bg-grain'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${scene ? 'text-primary-dark' : '!text-white'}`}>Why KIR Enterprises</h2>
            <p className={`max-w-2xl mx-auto ${scene ? 'text-charcoal' : 'text-gray-400'}`}>The preferred acoustic solutions partner for commercial developers across the UK and Europe.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Precision Manufacturing', desc: 'Advanced CNC, automated lines ensuring exact tolerances.', icon: <Cog size={32} /> },
              { title: 'Export Compliance', desc: 'CE marking, UKCA ready, with full technical documentation.', icon: <ShieldCheck size={32} /> },
              { title: 'Custom Engineering', desc: 'OEM, bulk supply, and bespoke dimensional capabilities.', icon: <Cog size={32} /> },
              { title: 'Logistics Mastery', desc: 'FCL/LCL, customs support, and seamless door-to-door delivery.', icon: <Globe size={32} /> },
            ].map((feature, i) => (
              <Reveal key={i} delay={i * 100} className={`p-6 border rounded-lg backdrop-blur-sm hover:-translate-y-1 ${scene ? 'bg-white border-gray-200 hover:shadow-lg hover:border-gray-400' : 'border-gray-800 bg-gray-900/50 hover:border-gray-500 hover:bg-gray-900'}`}>
                <div className={`mb-4 ${scene ? 'text-primary-dark' : 'text-white'}`}>{feature.icon}</div>
                <h4 className={`text-lg font-semibold mb-2 ${scene ? 'text-primary-dark' : 'text-white'}`}>{feature.title}</h4>
                <p className={`text-sm leading-relaxed ${scene ? 'text-charcoal' : 'text-gray-400'}`}>{feature.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={`py-24 ${scene ? 'bg-white/75 backdrop-blur-md' : 'bg-neutral-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 text-primary-dark`}>From enquiry to installation in four steps</h2>
            <p className={`max-w-2xl mx-auto text-charcoal`}>A simple, transparent process built for architects, contractors and procurement teams.</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { n: '01', t: 'Share your brief', d: 'Send drawings, quantities or just an idea. We respond within one business day.' },
              { n: '02', t: 'Get samples & quote', d: 'Physical samples ship worldwide; sample cost is refundable against your first order.' },
              { n: '03', t: 'Manufacture', d: 'Production on precision lines with in-house quality checks. Typical lead time 3–4 weeks.' },
              { n: '04', t: 'Ship & support', d: 'FCL/LCL logistics, customs documents and installation guides included.' },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 100} className={`group relative p-6 rounded-xl border hover:-translate-y-1 hover:shadow-lg bg-white border-gray-200 hover:border-black`}>
                <span className={`font-accent text-5xl font-semibold transition-colors duration-300 text-gray-200 group-hover:text-black`}>{step.n}</span>
                <h3 className={`text-lg font-semibold mt-4 mb-2`}>{step.t}</h3>
                <p className={`text-sm leading-relaxed text-charcoal`}>{step.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className={`py-24 border-t ${scene ? 'border-gray-200' : 'border-neutral-800'} relative overflow-hidden ${scene ? 'bg-warm-gray/85 backdrop-blur-md' : 'bg-gradient-to-br from-[#1c1c1c] to-[#0a0a0a]'}`}>
        {!scene && <div className="absolute inset-0 bg-grain mix-blend-overlay"></div>}
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${scene ? 'text-primary-dark' : '!text-white'}`}>
            Ready to specify acoustic solutions for your next project?
          </h2>
          <p className={`text-lg mb-10 ${scene ? 'text-charcoal' : 'text-white/90'}`}>
            Connect with our export team to discuss your requirements, request samples, or get a detailed quote.
          </p>
          {status === 'done' ? (
            <p role="status" className={`text-lg font-medium ${scene ? 'text-primary-dark' : 'text-white'}`}>Thank you! Our export team will reach out shortly.</p>
          ) : (
            <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto" onSubmit={submitInquiry}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className={`px-6 py-4 rounded font-medium w-full focus:outline-none focus:ring-2 ${scene ? 'text-primary-dark bg-white border border-gray-300 focus:ring-primary-dark' : 'text-white bg-neutral-900 border border-neutral-800 focus:ring-white'}`}
              />
              <button disabled={status === 'sending'} className={`px-8 py-4 rounded font-bold transition-colors whitespace-nowrap disabled:opacity-60 ${scene ? 'bg-primary-dark text-white hover:bg-neutral-800' : 'bg-white text-black hover:bg-neutral-200'}`}>
                {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
              </button>
            </form>
          )}
          {status === 'error' && <p role="alert" className="mt-4 text-sm text-red-500">Couldn't send right now. Please try WhatsApp or call us instead.</p>}
          <div className={`mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm ${scene ? 'text-charcoal' : 'text-gray-300'}`}>
            <a href={whatsappLink('Hi, I would like to discuss an acoustic project.')} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 transition-colors ${scene ? 'hover:text-black' : 'hover:text-white'}`}><MessageCircle size={16} /> Chat on WhatsApp</a>
            <span className="hidden sm:inline text-gray-400">|</span>
            <a href={`tel:${PHONE_TEL}`} className={`inline-flex items-center gap-2 transition-colors ${scene ? 'hover:text-black' : 'hover:text-white'}`}><Phone size={16} /> {PHONE_DISPLAY}</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
