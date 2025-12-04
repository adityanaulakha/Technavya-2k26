import React from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, Trophy, Users, AlertCircle } from 'lucide-react';

const EventModal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-gray-900 border-2 border-retro-primary w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-[0_0_30px_rgba(57,255,20,0.2)]"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-gray-900/95 border-b border-gray-800 p-6 flex justify-between items-start z-10">
            <div>
              <h2 className="font-retro text-xl md:text-2xl text-white mb-2">{event.title}</h2>
              <div className="flex flex-wrap gap-4 text-sm font-modern text-gray-400">
                <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {event.date}</span>
                <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {event.time}</span>
                <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {event.venue}</span>
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Description */}
            <section>
              <h3 className="font-retro text-sm text-retro-primary mb-3">MISSION BRIEF</h3>
              <p className="text-gray-300 font-modern leading-relaxed">{event.description}</p>
            </section>

            {/* Prize */}
            {event.prize !== "N/A" && (
              <section className="bg-yellow-900/20 border border-yellow-700/50 p-4 rounded">
                <div className="flex items-center text-yellow-400 font-retro text-sm">
                  <Trophy className="w-5 h-5 mr-3" />
                  PRIZE POOL: {event.prize}
                </div>
              </section>
            )}

            {/* Rules */}
            {event.rules && (
              <section>
                <h3 className="font-retro text-sm text-retro-secondary mb-3 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-2" /> RULES OF ENGAGEMENT
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-400 font-modern text-sm">
                  {event.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Coordinators */}
            {event.coordinators && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-retro text-xs text-gray-500 mb-3">FACULTY COMMANDERS</h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {event.coordinators.faculty.map((name, idx) => (
                      <li key={idx}>{name}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-retro text-xs text-gray-500 mb-3">SQUAD LEADERS</h3>
                  <ul className="space-y-1 text-sm text-gray-300">
                    {event.coordinators.student.map((name, idx) => (
                      <li key={idx}>{name}</li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-900 p-6 border-t border-gray-800">
            <button className="w-full py-3 bg-retro-primary text-black font-retro text-sm hover:bg-white transition-colors">
              INITIATE REGISTRATION
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

EventModal.propTypes = {
  event: PropTypes.shape({
    title: PropTypes.string.isRequired,
    date: PropTypes.string,
    time: PropTypes.string,
    venue: PropTypes.string,
    description: PropTypes.string,
    prize: PropTypes.string,
    rules: PropTypes.arrayOf(PropTypes.string),
    coordinators: PropTypes.shape({
      faculty: PropTypes.arrayOf(PropTypes.string),
      student: PropTypes.arrayOf(PropTypes.string),
    }),
  }),
  onClose: PropTypes.func.isRequired,
};

export default EventModal;
