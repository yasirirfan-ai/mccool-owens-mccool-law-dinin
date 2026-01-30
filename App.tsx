
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { ServiceShowcase } from './components/ServiceShowcase';
import { ServiceDetail } from './components/ServiceDetail';
import { SERVICES } from './constants';

const App: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Auto-scroll to top when service changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedServiceId]);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId);

  if (selectedService) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <ServiceDetail 
          service={selectedService} 
          onBack={() => setSelectedServiceId(null)} 
        />
        <Contact />
        <footer className="bg-slate-900 py-12 border-t border-slate-800">
          <div className="container mx-auto px-4 text-center">
            <div className="font-serif text-2xl font-bold text-white mb-4">McCool Owens & McCool</div>
            <div className="text-xs text-slate-400 font-medium uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} McCool Owens & McCool. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        
        {/* Story Section */}
        <section id="about" className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 relative">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1521791136364-798a7bc0d267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=100" alt="Professional Consultation" className="w-full h-auto" />
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -z-0"></div>
                <div className="absolute -top-10 -left-10 w-48 h-48 bg-slate-900/5 rounded-full blur-2xl -z-0"></div>
              </div>
              <div className="md:w-1/2">
                <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Founded in Excellence</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-slate-900">Decades of Expertise</h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  McCool Owens & McCool began as a dream to serve Carrollton both in the courtroom and at the dining table. We believe that professional excellence and community service go hand-in-hand. Whether it's complex litigation or precise accounting, our multi-talented team is here for you.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-3xl font-bold text-amber-600">1,000+</h4>
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Happy Clients</p>
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-amber-600">Carrollton</h4>
                    <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Proud Home</p>
                  </div>
                </div>
                <a href="#services" className="inline-flex items-center text-slate-900 font-bold hover:text-amber-600 transition-colors">
                  Explore our range of services
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <ServiceShowcase onSelectService={(id) => setSelectedServiceId(id)} />

        <Menu />
        
        {/* Community Impact Section */}
        <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6">A Legacy of Versatility</h3>
            <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg font-light">
              From high-stakes legal defense to maintaining local infrastructure, we are the cornerstone of Carrollton's professional landscape.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Appliance Repair', 'Architectural Design', 'Monuments', 'Veterinary Clinics'].map((s) => (
                <span key={s} className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Reviews />
        <Contact />
      </main>

      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <div className="font-serif text-2xl font-bold text-slate-900 mb-4">McCool Owens & McCool</div>
          <p className="text-slate-500 text-sm max-w-lg mx-auto mb-8">
            Providing top-tier professional services and community support. Proudly serving Pickens County, Alabama.
          </p>
          <div className="text-xs text-slate-400 font-medium uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} McCool Owens & McCool. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
