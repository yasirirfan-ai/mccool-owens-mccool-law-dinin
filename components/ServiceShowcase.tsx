
import React from 'react';
import { SERVICES } from '../constants';
import { LegalIcon, AccountingIcon, HVACIcon, RealEstateIcon } from './Icons';

interface ServiceShowcaseProps {
  onSelectService: (id: string) => void;
}

export const ServiceShowcase: React.FC<ServiceShowcaseProps> = ({ onSelectService }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'legal': return <LegalIcon className="w-10 h-10" />;
      case 'accounting': return <AccountingIcon className="w-10 h-10" />;
      case 'hvac': return <HVACIcon className="w-10 h-10" />;
      case 'realestate': return <RealEstateIcon className="w-10 h-10" />;
      default: return null;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-bold uppercase tracking-widest text-sm">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-slate-900">Professional Services</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-6"></div>
          <p className="mt-8 text-slate-600 max-w-2xl mx-auto">
            From the courtroom to your mechanical room, we provide excellence across multiple industries in Carrollton.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-10 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
              onClick={() => onSelectService(service.id)}
            >
              <div className="bg-slate-900 text-amber-500 w-20 h-20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
                {getIcon(service.icon)}
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {service.shortDescription}
              </p>
              <button 
                className="flex items-center text-amber-600 font-bold uppercase tracking-widest text-xs group-hover:text-slate-900 transition-colors"
              >
                Learn More
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
