// src/components/CountdownTimer.jsx

import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

function CountdownTimer({ expiryDate }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(expiryDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];
  Object.keys(timeLeft).forEach(interval => {
    if (!timeLeft[interval] && interval !== 'days') {
      return;
    }
    timerComponents.push(
      <span key={interval}>
        {timeLeft[interval]} {interval.substring(0, 1)}
      </span>
    );
  });
  
  if (!timerComponents.length) {
    return <span className="text-red-500 text-xs font-bold">Sale Ended</span>;
  }

  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-red-400 bg-red-900/50 backdrop-blur-sm px-2 py-1 rounded-full">
      <Timer size={14} />
      {timeLeft.days > 0 && <span>{timeLeft.days}d</span>}
      <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
      <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
      <span>{String(timeLeft.seconds).padStart(2, '0')}s</span>
    </div>
  );
}

export default CountdownTimer;