import { useState } from 'react';
import { ADDRESS, MAPS_LINK, DIRECTIONS_LINK, PHONE_DISPLAY, PHONE_TEL } from '../config';
import { MapPin, Phone, Mail, Plus, Minus } from 'lucide-react';
import { useScene3D } from '../three/sceneState';

const Contact = () => {
  const scene = useScene3D();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '');
    formData.append("subject", "New General Inquiry - KIR Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsSuccess(true);
        e.currentTarget.reset();
      } else {
        setError("Something went wrong. Please try again or email us directly.");
      }
    } catch (error) {
      console.error(error);
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setIsSuccess(false), 5000);
    }
  };

  const faqs = [
    { q: "What are your standard lead times?", a: "3–4 Weeks" },
    { q: "Do you provide physical samples?", a: "Yes, we ship comprehensive sample kits via DHL/FedEx to architects and developers globally. Sample costs are fully refundable against your first commercial order." },
    { q: "What are your payment terms for international orders?", a: "Standard terms are 30% T/T advance and 70% against the copy of the Bill of Lading (B/L). LC at sight is accepted for orders exceeding $50,000." },
    { q: "Do you offer installation support?", a: "While we do not provide on-site installation outside India, we provide detailed technical drawings, installation guides, and video support. Our products are designed for straightforward installation by local contractors." }
  ];

  return (
    <div className="w-full pt-20">
      {/* HERO */}
      <section className={`${scene ? 'py-28 md:py-36 text-primary-dark' : 'text-white py-20 bg-primary-dark bg-grain'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up relative z-10">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto ${scene ? 'text-primary-dark' : '!text-white'}`}>Let's Engineer Your Next Acoustic Environment.</h1>
          <p className={`max-w-2xl mx-auto text-lg ${scene ? 'text-charcoal' : 'text-gray-400'}`}>
            Connect with our export specialists for specifications, pricing, and logistics.
          </p>
        </div>
      </section>

      {/* CONTACT FORM & INFO */}
      <section className="py-24 bg-neutral-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Request a Quote</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Full Name</label>
                    <input name="name" required type="text" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Company</label>
                    <input name="company" required type="text" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Email Address</label>
                    <input name="email" required type="email" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Phone / WhatsApp</label>
                    <input name="phone" required type="tel" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Country</label>
                    <input name="country" required type="text" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Product Interest</label>
                    <select name="product" className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black appearance-none">
                      <option>Acoustic Wall Panels</option>
                      <option>Ceiling Panels</option>
                      <option>Sound Insulation</option>
                      <option>PET Acoustic Panels</option>
                      <option>Custom/OEM Solutions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Project Details & Volume Estimate</label>
                  <textarea name="message" required rows={4} className="w-full px-4 py-3 bg-warm-gray border border-gray-200 rounded focus:outline-none focus:border-black focus:ring-1 focus:ring-black placeholder-gray-400" placeholder="Tell us about your project requirements..."></textarea>
                </div>

                {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
                <button disabled={isSubmitting} type="submit" className="w-full py-4 bg-black text-white font-bold rounded hover:bg-neutral-800 transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  {isSubmitting ? 'Sending...' : (isSuccess ? 'Message Sent Successfully!' : 'Send Inquiry')}
                </button>
              </form>
            </div>

            {/* Info & Map */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-primary-dark mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-100 text-black rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-dark text-lg">Headquarters & Manufacturing</h4>
                      <p className="text-charcoal mt-1">KIR Enterprises, {ADDRESS}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-100 text-black rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-dark text-lg">Export Division</h4>
                      <a href="mailto:exports@kirenterprises.com" className="text-black hover:underline mt-1 block font-medium">exports@kirenterprises.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-100 text-black rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary-dark text-lg">Global Sales</h4>
                      <a href={`tel:${PHONE_TEL}`} className="text-charcoal mt-1 block hover:text-black hover:underline">{PHONE_DISPLAY}</a>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <h4 className="font-bold text-primary-dark text-lg mb-2">Business Hours</h4>
                    <p className="text-charcoal text-sm">Monday - Friday: 9:00 AM - 6:00 PM (IST)</p>
                    <p className="text-black text-sm font-medium mt-1">Our team accommodates UK/Europe timezone meetings upon request.</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-xl border border-gray-200 overflow-hidden bg-warm-gray">
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="group relative block h-52 overflow-hidden" aria-label="Open our location in Google Maps">
                  <img src="/images/about_factory.jpg" alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-4">
                    <span className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center shadow-lg"><MapPin size={22} /></span>
                    <span className="bg-white px-4 py-2 rounded shadow-md font-medium text-primary-dark text-sm">View on Google Maps</span>
                  </div>
                </a>
                <div className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between bg-white">
                  <p className="text-sm text-charcoal">{ADDRESS}</p>
                  <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-center px-4 py-2 bg-black text-white text-sm font-medium rounded hover:bg-neutral-800 transition-colors">
                    Get Directions
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section className="py-24 bg-warm-gray">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary-dark mb-4">Frequently Asked Questions</h2>
            <p className="text-charcoal">Common questions regarding our export processes and products.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all duration-200">
                <button 
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold text-primary-dark pr-8">{faq.q}</span>
                  {openFaq === index ? <Minus className="text-black flex-shrink-0" size={20} /> : <Plus className="text-black flex-shrink-0" size={20} />}
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-charcoal text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
