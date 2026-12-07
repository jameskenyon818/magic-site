import ClientLogoGrid from './ClientLogos';
import React from 'react';

const NewYorkTestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="w-full bg-black py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          What New York Clients Say
        </h2>
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 text-base mb-6">"James made our Manhattan corporate event unforgettable. His performance at the Javits Center was the highlight of our annual conference."</p>
            <div className="mt-auto">
              <div className="font-bold text-white">Michael Thompson</div>
              <div className="text-gray-400 text-sm">Event Director, NYC Financial Firm</div>
            </div>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 text-base mb-6">"Perfect entertainment for our Fashion Week networking event. James engaged everyone and created amazing conversations about our brand."</p>
            <div className="mt-auto">
              <div className="font-bold text-white">Sarah Chen</div>
              <div className="text-gray-400 text-sm">Marketing VP, NYC Fashion House</div>
            </div>
          </div>
        </div>
        
      </div>

      {/* Trusted by Industry Leaders Section */}
      <div className="mx-auto w-full max-w-[96rem] text-center">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">Trusted by industry leaders</h3>
        <p className="text-gray-300 mb-8">James has performed for some of the world's most recognizable brands and at exclusive corporate events.</p>
        
        <ClientLogoGrid />
      </div>
    </section>
  );
};

export default NewYorkTestimonialsSection;

