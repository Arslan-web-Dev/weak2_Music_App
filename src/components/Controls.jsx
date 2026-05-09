import React from 'react';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle, 
  Repeat, 
  Repeat1 
} from 'lucide-react';

const Controls = ({ 
  isPlaying, 
  onTogglePlay, 
  onNext, 
  onPrev, 
  isShuffle, 
  onToggleShuffle, 
  repeatMode, 
  onToggleRepeat 
}) => {
  return (
    <div className="flex items-center justify-center gap-4 md:gap-6">
      <button 
        onClick={onToggleShuffle}
        className={`p-2 transition-colors ${isShuffle ? 'text-neon-blue' : 'text-white/40 hover:text-white/70'}`}
      >
        <Shuffle size={18} className="md:w-5 md:h-5" />
      </button>

      <button 
        onClick={onPrev}
        className="p-2 text-white/70 hover:text-white transition-all hover:scale-110 active:scale-90"
      >
        <SkipBack size={24} className="md:w-7 md:h-7" fill="currentColor" />
      </button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onTogglePlay}
        className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-[0_0_15px_rgba(255,255,255,0.2)] md:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-shadow"
      >
        {isPlaying ? (
          <Pause size={28} className="md:w-8 md:h-8" fill="currentColor" />
        ) : (
          <Play size={28} className="md:w-8 md:h-8 ml-1" fill="currentColor" />
        )}
      </motion.button>

      <button 
        onClick={onNext}
        className="p-2 text-white/70 hover:text-white transition-all hover:scale-110 active:scale-90"
      >
        <SkipForward size={24} className="md:w-7 md:h-7" fill="currentColor" />
      </button>

      <button 
        onClick={onToggleRepeat}
        className={`p-2 transition-colors ${repeatMode !== 'none' ? 'text-neon-purple' : 'text-white/40 hover:text-white/70'}`}
      >
        {repeatMode === 'one' ? <Repeat1 size={18} className="md:w-5 md:h-5" /> : <Repeat size={18} className="md:w-5 md:h-5" />}
      </button>
    </div>
  );
};

export default Controls;
