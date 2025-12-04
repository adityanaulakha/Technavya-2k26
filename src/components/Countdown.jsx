import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const TimeUnit = ({ value, label }) => (
  <div className="flex flex-col items-center mx-2 md:mx-4">
    <div className="bg-gray-900 border-2 border-retro-primary text-retro-primary font-retro text-xl md:text-3xl p-3 md:p-4 min-w-[60px] md:min-w-[80px] text-center shadow-[0_0_10px_rgba(57,255,20,0.3)]">
      {String(value).padStart(2, '0')}
    </div>
    <span className="text-xs md:text-sm text-gray-400 mt-2 font-modern tracking-wider">{label}</span>
  </div>
);

TimeUnit.propTypes = {
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-01-30T00:00:00');

    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center mt-8 mb-12">
      <TimeUnit value={timeLeft.days} label="DAYS" />
      <div className="text-retro-primary font-retro text-xl md:text-3xl mb-6">:</div>
      <TimeUnit value={timeLeft.hours} label="HRS" />
      <div className="text-retro-primary font-retro text-xl md:text-3xl mb-6">:</div>
      <TimeUnit value={timeLeft.minutes} label="MIN" />
      <div className="text-retro-primary font-retro text-xl md:text-3xl mb-6">:</div>
      <TimeUnit value={timeLeft.seconds} label="SEC" />
    </div>
  );
};

export default Countdown;
