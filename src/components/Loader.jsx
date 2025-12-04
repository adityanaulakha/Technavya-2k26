import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('INITIALIZING SYSTEM...');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    const textTimer = setInterval(() => {
      const texts = [
        'LOADING ASSETS...',
        'CONNECTING TO MAINFRAME...',
        'DECRYPTING PROTOCOLS...',
        'RENDERING WORLD...',
        'SYSTEM READY'
      ];
      setText(texts[Math.floor(Math.random() * texts.length)]);
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(textTimer);
    };
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center font-retro text-retro-primary"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-64 md:w-96 mb-8">
        <div className="h-2 bg-gray-900 border border-gray-700 p-1">
          <motion.div 
            className="h-full bg-retro-primary shadow-[0_0_10px_rgba(57,255,20,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="text-xs md:text-sm tracking-widest animate-pulse">
        {text} <span className="inline-block w-2 h-4 bg-retro-primary ml-1 animate-blink"/>
      </div>

      <div className="absolute bottom-8 text-[10px] text-gray-600 font-modern">
        TECHNAVYA 2K26 // SYSTEM BOOT
      </div>
    </motion.div>
  );
};

Loader.propTypes = {
  onLoadingComplete: PropTypes.func.isRequired,
};

export default Loader;
