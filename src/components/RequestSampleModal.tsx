import { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

const RequestSampleModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('General Inquiry');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      setIsOpen(true);
      setIsSuccess(false);
      const customEvent = e as CustomEvent;
      if (customEvent.detail?.product) {
        setSelectedProduct(customEvent.detail.product);
      } else {
        setSelectedProduct('General Inquiry');
      }
      document.body.style.overflow = 'hidden';
    };
    
    window.addEventListener('open-sample-modal', handleOpen);
    return () => window.removeEventListener('open-sample-modal', handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => setIsSuccess(false), 300);
    document.body.style.overflow = 'auto';
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '');
    formData.append("subject", "New Sample Request - KIR Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      const data = await response.json();
      
      if (data.success) {
        setIsSuccess(true);
      } else {
        alert("Something went wrong. Please try again or email us directly.");
      }
    } catch (error) {
      console.error(error);
      alert("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal}></div>
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-up">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-warm-gray/50">
          <h2 className="text-xl font-bold text-primary-dark">Request a Free Sample</h2>
          <button onClick={closeModal} className="text-gray-400 hover:text-black transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-12 animate-fade-up">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary-dark mb-2">Request Received!</h3>
              <p className="text-charcoal mb-6">We'll process your sample request and get in touch within 24 hours regarding shipping details.</p>
              <button 
                onClick={closeModal}
                className="px-6 py-3 bg-black text-white rounded font-medium hover:bg-neutral-800 transition-colors"
              >
                Return to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Full Name *</label>
                  <input name="name" required type="text" className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Company *</label>
                  <input name="company" required type="text" className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Email Address *</label>
                  <input name="email" required type="email" className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Phone *</label>
                  <input name="phone" required type="tel" className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Product Interested In *</label>
                  <select 
                    name="product"
                    required 
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black appearance-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Acoustic Wall Panels">Acoustic Wall Panels</option>
                    <option value="Ceiling Panels">Ceiling Panels</option>
                    <option value="Glasswool Roll">Glasswool Roll</option>
                    <option value="MLV / Vinyl Sheet">MLV / Vinyl Sheet</option>
                    <option value="Acoustic Boards">Acoustic Boards</option>
                    <option value="PET Acoustic Panels">PET Acoustic Panels</option>
                    <option value="Modular Pods">Modular Pods</option>
                    <option value="Custom Solutions">Custom Solutions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">Quantity Required (Optional)</label>
                  <input name="quantity" type="text" placeholder="e.g. 500 sq.m" className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-charcoal mb-1">Project Details / Message</label>
                <textarea name="message" rows={3} required className="w-full px-3 py-2 bg-warm-gray border border-gray-200 rounded text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black placeholder-gray-400" placeholder="Tell us about your project..."></textarea>
              </div>

              <div className="pt-2">
                <button disabled={isSubmitting} type="submit" className="w-full py-3 bg-black text-white font-bold rounded hover:bg-neutral-800 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed">
                  <span className="relative z-10">{isSubmitting ? 'Sending...' : 'Request Free Sample'}</span>
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestSampleModal;
