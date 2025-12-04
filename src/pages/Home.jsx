import React, { useState, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { events } from '../data/events';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';
import Countdown from '../components/Countdown';
import { ArrowRight, ChevronDown, Gamepad2, Music, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const aboutRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // Select top 3 events with highest prizes for highlights
  // Select top events, prioritizing Mechathon and excluding RC Racing as per request
  const mechathon = events.find(e => e.title === "Mechathon");
  const otherHighPrizeEvents = events
    .filter(e => e.prize !== "N/A" && e.title !== "Mechathon" && !e.title.includes("RC Racing"))
    .sort((a, b) => {
      const prizeA = parseInt(a.prize.replace(/[^0-9]/g, ''));
      const prizeB = parseInt(b.prize.replace(/[^0-9]/g, ''));
      return prizeB - prizeA;
    })
    .slice(0, 2);

  const highlightedEvents = [mechathon, ...otherHighPrizeEvents];

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden">
      {/* Timeline Progress Bar */}
      <motion.div 
        className="fixed left-4 md:left-10 top-0 bottom-0 w-1 bg-gray-800 z-0 hidden md:block"
        style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-retro-primary via-retro-secondary to-retro-accent" />
      </motion.div>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center relative z-10 px-4">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-20"
        >
          <h1 className="font-retro text-4xl md:text-7xl lg:text-8xl mb-4 text-transparent bg-clip-text bg-gradient-to-r from-retro-primary to-retro-secondary drop-shadow-[0_0_10px_rgba(57,255,20,0.5)] animate-pulse">
            TECHNAVYA
          </h1>
          <h2 className="font-retro text-2xl md:text-4xl text-white mb-8 tracking-widest">
            2K26
          </h2>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-20 font-modern text-lg md:text-2xl text-gray-300 mb-8 max-w-3xl"
        >
          <p className="mb-2">LEVEL UP YOUR SKILLS</p>
          <p className="text-retro-accent font-bold tracking-wider">EVOLUTION OF GAMES</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="relative z-20"
        >
          <Countdown />
        </motion.div>

        <motion.button
          onClick={scrollToAbout}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative z-20 px-8 py-4 bg-transparent text-retro-primary font-retro text-sm md:text-base border-2 border-retro-primary hover:bg-retro-primary hover:text-black transition-all duration-300 group"
        >
          <span className="animate-blink">PRESS START</span>
          <div className="absolute inset-0 bg-retro-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 text-gray-500"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      <div className="container mx-auto px-4 md:pl-24 py-12 space-y-32 relative z-10">
        
        {/* LEVEL 1: 8-BIT ERA (About) */}
        <section ref={aboutRef} className="relative">
          <div className="absolute -left-4 md:-left-[3.25rem] top-0 w-8 h-8 bg-black border-2 border-retro-primary rounded-full flex items-center justify-center z-20">
            <Gamepad2 className="w-4 h-4 text-retro-primary" />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900/80 border-4 border-retro-primary p-8 shadow-[8px_8px_0px_0px_rgba(57,255,20,0.5)]"
            >
              <h3 className="font-retro text-xs text-retro-primary mb-2">LEVEL 1</h3>
              <h2 className="font-retro text-2xl md:text-4xl text-white mb-6">THE GENESIS</h2>
              <p className="text-gray-300 font-modern leading-relaxed mb-4">
                &quot;Techना&quot; – The Annual Technical Fest 2026. Like the first pixel on a screen, 
                every great innovation starts with a spark. Join us as we celebrate the journey 
                from 8-bit classics to the immersive realities of tomorrow.
              </p>
              <p className="text-gray-400 font-modern text-sm">
                MISSION: Unleash potential, share ideas, and tackle real-world challenges.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-64 md:h-80 bg-black border-2 border-gray-800 flex items-center justify-center overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(57,255,20,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[gradient_3s_linear_infinite]" />
              <div className="font-retro text-6xl text-gray-800 group-hover:text-retro-primary transition-colors duration-500">
                1998
              </div>
            </motion.div>
          </div>
        </section>

        {/* LEVEL 2: CONSOLE ERA (University) */}
        <section className="relative">
          <div className="absolute -left-4 md:-left-[3.25rem] top-0 w-8 h-8 bg-black border-2 border-retro-secondary rounded-full flex items-center justify-center z-20">
            <GraduationCap className="w-4 h-4 text-retro-secondary" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2 bg-gray-900/80 border-4 border-retro-secondary p-8 shadow-[-8px_8px_0px_0px_rgba(255,0,255,0.5)]"
            >
              <h3 className="font-retro text-xs text-retro-secondary mb-2">LEVEL 2</h3>
              <h2 className="font-retro text-2xl md:text-4xl text-white mb-6">THE ARENA</h2>
              <p className="text-gray-300 font-modern leading-relaxed mb-4">
                GLA UNIVERSITY. A NAAC A+ Accredited fortress of knowledge. 
                Home to over 23,000+ players leveling up in Engineering, Management, 
                and Pharmacy.
              </p>
              <ul className="text-gray-400 font-modern text-sm space-y-2">
                <li className="flex items-center"><span className="w-2 h-2 bg-retro-secondary mr-2" /> NIRF Ranked 48th (Pharmacy)</li>
                <li className="flex items-center"><span className="w-2 h-2 bg-retro-secondary mr-2" /> UGC Recognized</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:order-1 relative h-64 md:h-80 bg-black border-2 border-gray-800 flex items-center justify-center overflow-hidden"
            >
               <div className="font-retro text-6xl text-gray-800 hover:text-retro-secondary transition-colors duration-500">
                GLAU
              </div>
            </motion.div>
          </div>
        </section>

        {/* LEVEL 3: FUTURE ERA (Musical Night) */}
        <section className="relative">
          <div className="absolute -left-4 md:-left-[3.25rem] top-0 w-8 h-8 bg-black border-2 border-retro-accent rounded-full flex items-center justify-center z-20">
            <Music className="w-4 h-4 text-retro-accent" />
          </div>

          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-retro-accent/30 rounded-xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h3 className="font-retro text-xs text-retro-accent mb-4">BONUS LEVEL</h3>
              <h2 className="font-retro text-3xl md:text-6xl text-white mb-6 text-shadow-neon">MUSICAL NIGHT</h2>
              <p className="font-modern text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                Where Tech, Music, and the Cosmos Unite. Live Bands. Spinning DJs. 
                The ultimate celebration to conclude the saga.
              </p>
              <div className="inline-flex items-center gap-4 text-retro-accent font-retro text-sm border border-retro-accent px-6 py-3 rounded bg-black/50 backdrop-blur">
                <span>31 JAN 2026</span>
                <span>•</span>
                <span>KC GROUND</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* TOP QUESTS */}
        <section className="relative pt-12">
           <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-retro text-2xl md:text-4xl text-white mb-2">TOP QUESTS</h2>
              <p className="font-modern text-gray-400">HIGH REWARD MISSIONS</p>
            </div>
            <Link to="/events" className="group flex items-center text-retro-primary hover:text-white transition-colors font-retro text-xs md:text-sm border border-retro-primary px-4 py-2 rounded hover:bg-retro-primary hover:text-black">
              VIEW ALL <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlightedEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <EventCard 
                  event={event} 
                  onClick={() => setSelectedEvent(event)} 
                />
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      <EventModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
};

export default Home;
