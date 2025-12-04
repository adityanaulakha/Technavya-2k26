import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Message Sent! Game On!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-retro text-xs text-retro-primary mb-2">PLAYER NAME</label>
        <input
          type="text"
          required
          className="w-full bg-black border-2 border-gray-700 p-3 text-white focus:border-retro-primary focus:outline-none font-modern transition-colors"
          placeholder="Enter your name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      
      <div>
        <label className="block font-retro text-xs text-retro-primary mb-2">EMAIL ADDRESS</label>
        <input
          type="email"
          required
          className="w-full bg-black border-2 border-gray-700 p-3 text-white focus:border-retro-primary focus:outline-none font-modern transition-colors"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
      </div>
      
      <div>
        <label className="block font-retro text-xs text-retro-primary mb-2">MESSAGE</label>
        <textarea
          required
          rows="4"
          className="w-full bg-black border-2 border-gray-700 p-3 text-white focus:border-retro-primary focus:outline-none font-modern transition-colors"
          placeholder="Type your message..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full bg-retro-primary text-black font-retro py-4 border-2 border-transparent hover:border-white hover:bg-transparent hover:text-white transition-all"
      >
        SEND MESSAGE
      </motion.button>
    </form>
  );
};

export default ContactForm;
