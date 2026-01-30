
import React from 'react';
import { Service } from '../types';
import { LegalIcon, AccountingIcon, HVACIcon, RealEstateIcon } from './Icons';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
}

export const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'legal': return <LegalIcon className="w-12 h-12" />;
      case 'accounting': return <AccountingIcon className="w-12 h-12" />;
      case 'hvac': return <HVACIcon className="w-12 h-12" />;
      case 'realestate': return <RealEstateIcon className="w-12 h-12" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container mx-auto px-4">
        <button 
          onClick={onBack}
          className="mb-12 flex items-center text-slate-500 hover:text-amber-600 font-bold uppercase tracking-widest text-sm transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/2">
            <div className="bg-amber-600/10 text-amber-600 w-24 h-24 rounded-3xl flex items-center justify-center mb-8">
              {getIcon(service.icon)}
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-slate-900 mb-8 leading-tight">
              {service.title}
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10">
              {service.longDescription}
            </p>

            <div className="mb-12">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600 mb-6">Key Benefits</h3>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-slate-700 font-medium">
                    <svg className="w-6 h-6 text-amber-500 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <button className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-amber-600 transition-all shadow-xl hover:shadow-amber-600/30">
              Schedule a Consultation
            </button>
          </div>

          <div className="lg:w-1/2 w-full sticky top-40">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5]">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/95 backdrop-blur-sm rounded-3xl shadow-lg border border-white/20">
                <div className="text-slate-900 font-bold text-lg mb-2">Service Excellence</div>
                <p className="text-slate-500 text-sm">Professional expertise tailored to the unique needs of the Carrollton community.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
