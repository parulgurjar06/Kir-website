import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Thin reading-progress bar plus a back-to-top button. */
const ScrollUI = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 h-0.5 bg-black z-[60] origin-left" style={{ width: `${progress * 100}%` }} />
      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-black text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-800 ${
          progress > 0.15 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
};

export default ScrollUI;
