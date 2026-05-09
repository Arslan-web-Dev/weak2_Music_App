import React from 'react';
import { motion } from 'framer-motion';
import ReactPlayer from 'react-player';
import ProgressBar from './ProgressBar';
import Controls from './Controls';
import VolumeControl from './VolumeControl';

const Player = ({ audioProps }) => {
  const playerRef = React.useRef(null);
  const { 
    currentSong, 
    isPlaying, 
    progress, 
    duration, 
    currentTime, 
    volume, 
    isMuted, 
    isShuffle, 
    repeatMode,
    togglePlay, 
    nextSong, 
    prevSong, 
    setVolume, 
    toggleMute, 
    toggleShuffle, 
    toggleRepeat,
    onProgress,
    onDuration,
    onEnded
  } = audioProps;

  const handleSeek = (percentage) => {
    if (playerRef.current) {
      playerRef.current.seekTo(percentage / 100, 'fraction');
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto p-6 md:p-8 glass-card neon-glow relative">
      {/* Off-screen ReactPlayer for real audio streaming */}
      <div className="fixed -left-[10000px] -top-[10000px]">
        <ReactPlayer
          ref={playerRef}
          url={currentSong.source?.url || currentSong.url}
          playing={isPlaying}
          volume={isMuted ? 0 : volume}
          onProgress={onProgress}
          onDuration={onDuration}
          onEnded={onEnded}
          onError={(e) => console.error("Playback Error:", e)}
          width="320px"
          height="180px"
          config={{
            youtube: {
              playerVars: { 
                autoplay: 1,
                controls: 0,
                modestbranding: 1,
                rel: 0,
                origin: window.location.origin
              }
            }
          }}
        />
      </div>

      {/* Album Art */}
      <div className="relative w-48 h-48 md:w-64 md:h-64 mb-6 md:mb-8">
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl relative z-10"
        >
          <img 
            src={currentSong.cover} 
            alt={currentSong.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-neon-purple/20 blur-3xl rounded-full scale-125 -z-10" />
        
        {/* Animated Equalizer Overlay */}
        {isPlaying && (
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1 items-end h-8 z-20">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 bg-neon-blue rounded-full"
                animate={{ height: [8, 24, 12, 32, 16][i % 5] }}
                transition={{
                  duration: 0.5 + Math.random(),
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="text-center mb-6 md:mb-8 w-full px-4">
        <motion.h2 
          key={currentSong.title}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xl md:text-2xl font-bold mb-1 truncate"
        >
          {currentSong.title}
        </motion.h2>
        <motion.p 
          key={currentSong.artist}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-white/50 text-sm md:text-base font-medium"
        >
          {currentSong.artist}
        </motion.p>
      </div>

      {/* Progress Bar */}
      <div className="w-full mb-6 md:mb-8">
        <ProgressBar 
          progress={progress}
          duration={duration}
          currentTime={currentTime}
          onSeek={handleSeek}
        />
      </div>

      {/* Controls */}
      <div className="w-full mb-6 md:mb-8">
        <Controls 
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onNext={nextSong}
          onPrev={prevSong}
          isShuffle={isShuffle}
          onToggleShuffle={toggleShuffle}
          repeatMode={repeatMode}
          onToggleRepeat={toggleRepeat}
        />
      </div>

      {/* Volume (Hidden on small mobile, visible on medium up) */}
      <div className="w-full flex justify-center md:flex">
        <VolumeControl 
          volume={volume}
          isMuted={isMuted}
          onVolumeChange={setVolume}
          onToggleMute={toggleMute}
        />
      </div>
    </div>
  );
};

export default Player;
