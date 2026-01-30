
import React from 'react';
import { REVIEWS } from '../constants';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">Client Feedbacks</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 relative">
              <div className="flex text-amber-500 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-slate-600'}`} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-300 italic mb-6 leading-relaxed">"{review.comment}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                  {review.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-100">{review.author}</h4>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-6">Have you visited us recently?</p>
          <button className="px-8 py-3 border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white rounded-xl font-bold transition-all">
            Write a Review
          </button>
        </div>
      </div>
    </section>
  );
};
