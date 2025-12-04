import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Crown } from 'lucide-react';

const Gallery = () => {
  const trophies = [
    { src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", rarity: "LEGENDARY", title: "THE ORIGIN" },
    { src: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800", rarity: "RARE", title: "LAN PARTY" },
    { src: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800", rarity: "COMMON", title: "SETUP" },
    { src: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800", rarity: "EPIC", title: "CONCERT" },
    { src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800", rarity: "RARE", title: "ESPORTS" },
    { src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=800", rarity: "LEGENDARY", title: "VR ZONE" }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'LEGENDARY': return 'border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]';
      case 'EPIC': return 'border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]';
      case 'RARE': return 'border-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.5)]';
      default: return 'border-gray-500';
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="flex justify-center items-center gap-4 mb-4">
          <Trophy className="w-12 h-12 text-yellow-400" />
          <h1 className="font-retro text-4xl md:text-6xl text-white">TROPHY ROOM</h1>
          <Trophy className="w-12 h-12 text-yellow-400" />
        </div>
        <p className="font-modern text-gray-400 text-lg">UNLOCKED MEMORIES & ACHIEVEMENTS</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {trophies.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`relative group bg-gray-900 rounded-lg overflow-hidden border-4 ${getRarityColor(item.rarity)}`}
          >
            {/* Rarity Badge */}
            <div className="absolute top-2 right-2 z-10 bg-black/80 px-2 py-1 rounded border border-white/20">
              <span className={`font-retro text-[10px] ${
                item.rarity === 'LEGENDARY' ? 'text-yellow-400' : 
                item.rarity === 'EPIC' ? 'text-purple-400' : 
                item.rarity === 'RARE' ? 'text-blue-400' : 'text-gray-400'
              }`}>
                {item.rarity}
              </span>
            </div>

            <div className="aspect-video overflow-hidden">
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-4 bg-black/90 border-t-2 border-gray-800">
              <h3 className="font-retro text-white text-sm mb-1">{item.title}</h3>
              <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                <div className="bg-retro-primary h-full w-full animate-pulse" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
