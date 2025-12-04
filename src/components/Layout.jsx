import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-retro-bg text-white font-modern selection:bg-retro-primary selection:text-black">
      <Navbar />
      <main className="flex-grow relative overflow-hidden">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
             style={{
               backgroundImage: 'linear-gradient(rgba(57, 255, 20, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(57, 255, 20, 0.1) 1px, transparent 1px)',
               backgroundSize: '40px 40px'
             }}>
        </div>
        
        <div className="relative z-10">
            <Outlet />
        </div>
      </main>
      
      <footer className="bg-black border-t-4 border-retro-primary py-12 font-retro text-xs md:text-sm relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-8 animate-pulse text-retro-primary text-xl md:text-2xl">
            INSERT COIN TO CONTINUE
          </div>
          
          <div className="flex justify-center gap-8 mb-8">
            {['INSTAGRAM', 'LINKEDIN', 'DISCORD'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="text-gray-500 hover:text-white hover:underline decoration-retro-secondary underline-offset-4 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>

          <p className="text-gray-600">
            © 2026 TECHNAVYA | GLA UNIVERSITY | LEVEL 26
          </p>
        </div>
        
        {/* Background Scanline for Footer */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
      </footer>
    </div>
  );
};

export default Layout;
