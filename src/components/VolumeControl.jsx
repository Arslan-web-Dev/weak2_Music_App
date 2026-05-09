import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';

const VolumeControl = ({ volume, isMuted, onVolumeChange, onToggleMute }) => {
  const handleVolumeChange = (e) => {
    onVolumeChange(parseFloat(e.target.value));
  };

  return (
    <div className="flex items-center gap-3 group">
      <button 
        onClick={onToggleMute}
        className="text-white/70 hover:text-white transition-colors"
      >
        {isMuted || volume === 0 ? (
          <VolumeX size={20} />
        ) : volume < 0.5 ? (
          <Volume1 size={20} />
        ) : (
          <Volume2 size={20} />
        )}
      </button>
      
      <div className="relative w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <motion.div 
          className="h-full bg-gradient-to-r from-neon-purple to-neon-blue"
          initial={{ width: 0 }}
          animate={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default VolumeControl;
