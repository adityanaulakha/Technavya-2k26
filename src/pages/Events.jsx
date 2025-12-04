import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { events } from '../data/events';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';

const categories = ["ALL", "ROBOTICS", "CODING", "GAMING", "CREATIVE", "MANAGEMENT"];

const getCategory = (event) => {
  const title = event.title.toUpperCase();
  if (title.includes("ROBO") || title.includes("MECHATHON") || title.includes("LINE") || title.includes("DRONE") || title.includes("RISING")) return "ROBOTICS";
  if (title.includes("WEB") || title.includes("CODE") || title.includes("AGENT") || title.includes("PROMPT") || title.includes("PENTEST") || title.includes("DATA")) return "CODING";
  if (title.includes("BGMI") || title.includes("GAME") || title.includes("QUANTATHON")) return "GAMING";
  if (title.includes("DESIGN") || title.includes("STORY") || title.includes("POSTER") || title.includes("WALK") || title.includes("MUSICAL")) return "CREATIVE";
  if (title.includes("MARKET") || title.includes("SHARK") || title.includes("PANEL") || title.includes("TREASURE")) return "MANAGEMENT";
  return "OTHER";
};

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState("ALL");

  const filteredEvents = events.filter(event => {
    if (filter === "ALL") return true;
    return getCategory(event) === filter;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-retro text-4xl md:text-5xl text-retro-primary mb-4">
          MISSION SELECT
        </h1>
        <p className="text-gray-400 font-modern text-lg mb-8">
          CHOOSE YOUR BATTLEGROUND
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 font-retro text-xs md:text-sm border-2 transition-all duration-300
                ${filter === cat 
                  ? 'bg-retro-primary text-black border-retro-primary shadow-[0_0_10px_rgba(57,255,20,0.5)]' 
                  : 'bg-transparent text-gray-400 border-gray-700 hover:border-retro-primary hover:text-white'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <EventCard 
              event={event} 
              onClick={() => setSelectedEvent(event)}
            />
          </motion.div>
        ))}
      </div>

      <EventModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
};

export default Events;
