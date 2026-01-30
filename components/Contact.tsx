
import React from 'react';
import { BUSINESS_INFO } from '../constants';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-[3rem] shadow-2xl overflow-hidden">
          {/* Info Side */}
          <div className="lg:w-1/2 p-10 lg:p-20 bg-slate-900 text-white">
            <h2 className="text-4xl font-serif font-bold mb-8">Visit the Chambers</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-amber-600 p-3 rounded-xl mr-5">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-amber-500">Address</h4>
                  <p className="text-slate-400 mt-1">{BUSINESS_INFO.address}, {BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.zip}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-600 p-3 rounded-xl mr-5">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-amber-500">Phone</h4>
                  <p className="text-slate-400 mt-1">{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-amber-600 p-3 rounded-xl mr-5">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-amber-500">Hours</h4>
                  <p className="text-slate-400 mt-1">Mon - Fri: {BUSINESS_INFO.hours.mon_fri}</p>
                  <p className="text-slate-400">Sat - Sun: {BUSINESS_INFO.hours.sat_sun}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-slate-800">
              <div className="flex gap-6">
                {/* Social icons placeholders */}
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">FB</a>
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">IG</a>
                <a href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors">TW</a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 p-10 lg:p-20">
            <h3 className="text-3xl font-serif font-bold text-slate-900 mb-8">Leave a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all" placeholder="Tell us what you're thinking..."></textarea>
              </div>
              <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-amber-600/30">
                Send Evidence
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
