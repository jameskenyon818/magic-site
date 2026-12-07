import ClientLogoGrid from './ClientLogos';
import React from 'react';

const AustinTestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="w-full bg-black py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12">
          What Austin Clients Say
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 text-base mb-6">"James made our Austin corporate event unforgettable. His performance at the Austin Convention Center was the talk of the evening."</p>
            <div className="mt-auto">
              <div className="font-bold text-white">Sarah Miller</div>
              <div className="text-gray-400 text-sm">Event Coordinator, Austin Tech Summit</div>
            </div>
          </div>
          
          <div className="bg-gray-900 p-6 rounded-lg">
            <p className="text-gray-300 text-base mb-6">"Perfect entertainment for our SXSW networking event. James engaged everyone and created amazing conversations."</p>
            <div className="mt-auto">
              <div className="font-bold text-white">Mike Chen</div>
              <div className="text-gray-400 text-sm">Marketing Director, Austin Startup</div>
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

export default AustinTestimonialsSection;