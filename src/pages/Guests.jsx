import React from 'react';
import { motion } from 'framer-motion';
import { User, Music, Mic } from 'lucide-react';

const Guests = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-retro text-4xl md:text-6xl text-white mb-4">HALL OF FAME</h1>
        <p className="font-modern text-gray-400 text-lg">SPECIAL CHARACTERS & VIPs</p>
      </motion.div>

      {/* Dean's Message */}
      <section className="mb-24">
        <div className="bg-gray-900/80 border-l-4 border-retro-primary p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10">
            <User className="w-64 h-64 text-retro-primary" />
          </div>
          
          <div className="relative z-10">
            <h2 className="font-retro text-2xl md:text-3xl text-retro-primary mb-2">FROM THE DESK</h2>
            <h3 className="font-modern text-xl text-white mb-6">Dr. Himanshu Sharma - Dean Students’ Welfare</h3>
            
            <div className="font-modern text-gray-300 space-y-4 leading-relaxed max-w-4xl">
              <p>
                It gives me immense pleasure to invite you all to &quot;Techना&quot; – The Annual Technical Fest 2026. 
                Scheduled for the 30th and 31st of January 2026, this exciting event will bring together 
                visionary thinkers, aspiring innovators, and passionate tech enthusiasts on a vibrant platform.
              </p>
              <p>
                With a diverse range of competitions, workshops, and discussions, Techना is designed to 
                empower students to showcase their talents, exchange groundbreaking ideas, and solve 
                real-world challenges.
              </p>
              <p>
                On behalf of the Students&apos; Welfare team, I warmly invite you to join us in celebrating 
                the future of technology. Let’s come together for this exhilarating journey of discovery, 
                creativity, and excellence!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Musical Night Stars */}
      <section>
        <div className="flex items-center justify-center mb-12">
          <Music className="w-8 h-8 text-retro-secondary mr-4" />
          <h2 className="font-retro text-3xl md:text-5xl text-white text-center">MUSICAL NIGHT STARS</h2>
          <Mic className="w-8 h-8 text-retro-secondary ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Placeholder for Artist 1 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-black border-2 border-retro-secondary p-6 text-center group relative overflow-hidden"
          >
            <div className="aspect-[4/3] bg-gray-800 mb-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              <span className="font-retro text-6xl text-gray-700 group-hover:text-retro-secondary transition-colors">?</span>
            </div>
            <h3 className="font-retro text-2xl text-white mb-2">MYSTERY HEADLINER</h3>
            <p className="font-modern text-retro-secondary">LIVE BAND PERFORMANCE</p>
          </motion.div>

          {/* Placeholder for Artist 2 */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-black border-2 border-retro-accent p-6 text-center group relative overflow-hidden"
          >
            <div className="aspect-[4/3] bg-gray-800 mb-6 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              <span className="font-retro text-6xl text-gray-700 group-hover:text-retro-accent transition-colors">?</span>
            </div>
            <h3 className="font-retro text-2xl text-white mb-2">EDM SUPERSTAR</h3>
            <p className="font-modern text-retro-accent">DJ SET</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Guests;
