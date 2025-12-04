import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { MapPin, Trophy } from 'lucide-react';

const EventCard = ({ event, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      onClick={onClick}
      className="relative group bg-black border-2 border-gray-800 hover:border-retro-primary p-6 transition-colors duration-300 overflow-hidden flex flex-col h-full cursor-pointer"
    >
      {/* Glitch Effect Background (Optional) */}
      <div className="absolute inset-0 bg-retro-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        <h3 className="font-retro text-lg md:text-xl text-white mb-4 group-hover:text-retro-primary transition-colors">
          {event.title}
        </h3>
        
        <div className="mt-auto space-y-3">
          <div className="flex items-start space-x-2 text-gray-400 group-hover:text-gray-300">
            <MapPin className="w-5 h-5 shrink-0 text-retro-secondary" />
            <span className="text-sm font-modern">{event.venue}</span>
          </div>
          
          {event.prize !== "N/A" && (
            <div className="flex items-center space-x-2 text-yellow-400">
              <Trophy className="w-5 h-5 shrink-0" />
              <span className="text-sm font-modern font-bold">Prize: {event.prize}</span>
            </div>
          )}

          <div className="w-full mt-4 py-2 bg-gray-800 group-hover:bg-retro-primary text-white group-hover:text-black font-retro text-xs transition-colors border border-gray-600 group-hover:border-retro-primary text-center">
            VIEW DETAILS
          </div>
        </div>

        {/* Decorative Corner Pixels */}
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-retro-primary opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-retro-primary opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
};

EventCard.propTypes = {
  event: PropTypes.shape({
    title: PropTypes.string.isRequired,
    venue: PropTypes.string.isRequired,
    prize: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

export default EventCard;
