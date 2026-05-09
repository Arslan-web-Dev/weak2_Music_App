import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress, duration, currentTime, onSeek }) => {
  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeek = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const width = bounds.width;
    const percentage = (x / width) * 100;
    onSeek(Math.min(Math.max(percentage, 0), 100));
  };

  return (
    <div className="w-full space-y-1.5 md:space-y-2">
      <div 
        className="progress-bar-container group h-1.5 md:h-2"
        onClick={handleSeek}
      >
        <motion.div 
          className="progress-bar-fill relative"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-3 md:h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      </div>
      <div className="flex justify-between text-[10px] md:text-xs text-white/50 font-medium">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
