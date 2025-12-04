import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { Shield, Zap, Star } from 'lucide-react';

const SponsorTier = ({ title, icon: Icon, color, sponsors }) => (
  <div className="mb-16">
    <div className="flex items-center justify-center mb-8">
      <Icon className={`w-8 h-8 md:w-12 md:h-12 mr-4 ${color}`} />
      <h2 className={`font-retro text-2xl md:text-4xl ${color} text-shadow-neon`}>{title}</h2>
      <Icon className={`w-8 h-8 md:w-12 md:h-12 ml-4 ${color}`} />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {sponsors.map((sponsor, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05, rotate: 1 }}
          className="bg-gray-900/80 border-2 border-gray-700 p-8 flex flex-col items-center justify-center aspect-video relative group overflow-hidden"
        >
          <div className={`absolute inset-0 bg-${color}/5 opacity-0 group-hover:opacity-100 transition-opacity`} />
          <div className="text-2xl font-modern text-gray-300 group-hover:text-white transition-colors relative z-10">
            {sponsor}
          </div>
          {/* Decorative corners */}
          <div className={`absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 ${color}`} />
          <div className={`absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 ${color}`} />
          <div className={`absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 ${color}`} />
          <div className={`absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 ${color}`} />
        </motion.div>
      ))}
    </div>
  </div>
);

SponsorTier.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
  color: PropTypes.string.isRequired,
  sponsors: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const Sponsors = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="font-retro text-4xl md:text-6xl text-white mb-4">ALLIANCE PARTNERS</h1>
        <p className="font-modern text-gray-400 text-lg">POWERING THE REVOLUTION</p>
      </motion.div>

      <SponsorTier 
        title="PLATINUM TIER" 
        icon={Star} 
        color="text-yellow-400" 
        sponsors={["TechGiant Corp", "Future Systems", "Cyberdyne"]} 
      />

      <SponsorTier 
        title="GOLD TIER" 
        icon={Zap} 
        color="text-retro-primary" 
        sponsors={["Pixel Arts", "Neon Logic", "DataFlow", "Quantum Soft"]} 
      />

      <SponsorTier 
        title="SILVER TIER" 
        icon={Shield} 
        color="text-gray-400" 
        sponsors={["BitWise", "NetSecure", "CloudNine", "RoboTech", "GameGrid"]} 
      />
    </div>
  );
};

export default Sponsors;
