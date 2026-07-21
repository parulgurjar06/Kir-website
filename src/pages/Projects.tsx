import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const projectsData = [
  {
    id: 1,
    sector: 'Corporate Offices',
    title: 'Global Tech HQ, London',
    challenge: 'High reverberation in open-plan workspaces and lack of speech privacy in meeting rooms.',
    solution: 'Integrated PET acoustic baffles and fabric-wrapped wall panels tailored to brand colors.',
    products: 'PET Panels, Acoustic Wall Panels',
    result: 'Reduced RT60 to 0.6s, enhancing focus and privacy.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    sector: 'Education',
    title: 'City University Library',
    challenge: 'Need for high sound absorption in a massive atrium without disrupting natural light.',
    solution: 'Suspended custom acoustic clouds and perforated acoustic boards on lower walls.',
    products: 'Acoustic Boards, Ceiling Panels',
    result: 'Maintained a quiet, study-conducive environment for 500+ students.',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    sector: 'Hospitality',
    title: 'Grand Plaza Hotel',
    challenge: 'Lobby area generated echo, diminishing the luxury experience for guests.',
    solution: 'Seamless installation of fire-rated slotted wooden acoustic boards blending with the aesthetic.',
    products: 'Custom Solutions, Acoustic Boards',
    result: 'Warm, inviting acoustic environment aligning with the premium brand.',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    sector: 'Recording Studios',
    title: 'SoundWave Studios',
    challenge: 'Total sound isolation required for live rooms adjacent to the control room.',
    solution: 'High-density sound insulation layers combined with custom broadband absorbers.',
    products: 'Sound Insulation, Wall Panels',
    result: 'Achieved STC 65+ rating, ensuring zero sound bleed.',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    sector: 'Healthcare',
    title: 'Metro Wellness Clinic',
    challenge: 'Patient confidentiality at risk due to sound transmission between consultation rooms.',
    solution: 'Installation of mass-loaded barriers in partition walls and humidity-resistant ceiling tiles.',
    products: 'Ceiling Panels, Sound Insulation',
    result: 'HIPAA/GDPR-compliant speech privacy across all rooms.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    sector: 'Commercial Buildings',
    title: 'Central Shopping Arcade',
    challenge: 'Loud background noise causing fatigue for shoppers and retail staff.',
    solution: 'Large-scale deployment of economical, high-NRC suspended ceiling systems.',
    products: 'Ceiling Panels',
    result: 'Comfortable acoustic climate leading to increased dwell times.',
    image: 'https://images.unsplash.com/photo-1519567281027-11c020f5c18c?auto=format&fit=crop&w=800&q=80'
  }
];

const Projects = () => {
  return (
    <div className="w-full pt-20">
      {/* HERO */}
      <section className="bg-primary-dark text-white py-20 bg-grain relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Acoustic Performance. Proven in Practice.</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Explore how KIR Enterprises solves complex acoustic challenges across diverse sectors globally.
          </p>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="py-24 bg-neutral-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <div key={project.id} className="group relative bg-black rounded-xl overflow-hidden cursor-pointer h-[450px] md:h-[600px] shadow-lg">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent pointer-events-none"></div>
                
                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-end">
                  <div className="transform translate-y-16 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md text-white text-xs font-accent font-bold tracking-wider uppercase mb-4 rounded border border-white/20">{project.sector}</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">{project.title}</h2>
                    
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <div className="space-y-4 mb-6">
                        <div>
                          <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-accent">The Challenge</h4>
                          <p className="text-gray-200 text-sm">{project.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-accent">The Result</h4>
                          <p className="text-white text-sm font-medium">{project.result}</p>
                        </div>
                        <p className="text-xs text-gray-400 italic">Products: {project.products}</p>
                      </div>
                      
                      <Link to="/contact" className="inline-flex items-center text-white text-sm font-bold hover:text-gray-300 transition-colors uppercase tracking-wide">
                        Discuss Similar Project <ArrowRight size={16} className="ml-2" />
                      </Link>
                    </div>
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

export default Projects;
