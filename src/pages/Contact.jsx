import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="font-retro text-4xl md:text-5xl text-white mb-12 text-center">
          CONTACT <span className="text-retro-primary">SUPPORT</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gray-900/50 p-6 border-l-4 border-retro-primary">
              <h3 className="font-retro text-lg text-white mb-4">HQ LOCATION</h3>
              <div className="flex items-start space-x-4 text-gray-400">
                <MapPin className="w-6 h-6 text-retro-primary shrink-0" />
                <p className="font-modern">GLA University,<br/>Mathura, Uttar Pradesh</p>
              </div>
            </div>

            <div className="bg-gray-900/50 p-6 border-l-4 border-retro-secondary">
              <h3 className="font-retro text-lg text-white mb-4">COMM CHANNELS</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-gray-400">
                  <Mail className="w-6 h-6 text-retro-secondary" />
                  <span className="font-modern">contact@technavya.com</span>
                </div>
                <div className="flex items-center space-x-4 text-gray-400">
                  <Phone className="w-6 h-6 text-retro-secondary" />
                  <span className="font-modern">+91 98765 43210</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
