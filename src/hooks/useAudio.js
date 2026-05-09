import { useState, useEffect, useCallback } from 'react';

const useAudio = (songs) => {
  const [currentSongIndex, setCurrentSongIndex] = useState(() => {
    const saved = localStorage.getItem('lastPlayedIndex');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(() => {
    const saved = localStorage.getItem('playerVolume');
    return saved ? parseFloat(saved) : 0.7;
  });
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none');

  const currentSong = (songs && songs.length > 0) ? (songs[currentSongIndex] || songs[0]) : { title: 'Loading...', artist: '', cover: '', duration: '0:00' };

  useEffect(() => {
    localStorage.setItem('lastPlayedIndex', currentSongIndex);
  }, [currentSongIndex]);

  useEffect(() => {
    localStorage.setItem('playerVolume', volume);
  }, [volume]);

  const togglePlay = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const nextSong = useCallback(() => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setCurrentSongIndex(randomIndex);
    } else {
      setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    }
    setIsPlaying(true);
  }, [isShuffle, songs.length]);

  const prevSong = useCallback(() => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  }, [songs.length]);

  const onProgress = useCallback((state) => {
    setCurrentTime(state.playedSeconds);
    setProgress(state.played * 100);
  }, []);

  const onDuration = useCallback((d) => {
    setDuration(d);
  }, []);

  const onEnded = useCallback(() => {
    if (repeatMode === 'one') {
      // Repeat logic handled by ReactPlayer might need state reset
      setProgress(0);
      setCurrentTime(0);
    } else {
      nextSong();
    }
  }, [repeatMode, nextSong]);

  const seek = useCallback((value) => {
    // This will be handled by the Player component passing the value back to ReactPlayer
    // But we need a way to trigger the seek in ReactPlayer.
    // We'll add a 'seekTo' state or just handle it via a ref in Player.jsx.
    // For now, let's assume Player.jsx handles the UI and we provide the percentage.
    setProgress(value);
  }, []);

  const toggleMute = useCallback(() => setIsMuted(!isMuted), [isMuted]);
  const toggleShuffle = useCallback(() => setIsShuffle(!isShuffle), [isShuffle]);
  const toggleRepeat = useCallback(() => {
    setRepeatMode(prev => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowRight') {
        nextSong();
      } else if (e.code === 'ArrowLeft') {
        prevSong();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlay, nextSong, prevSong]);

  return {
    currentSong,
    currentSongIndex,
    isPlaying,
    progress,
    duration,
    currentTime,
    volume,
    isMuted,
    isShuffle,
    repeatMode,
    setCurrentSongIndex,
    setIsPlaying,
    togglePlay,
    nextSong,
    prevSong,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat,
    onProgress,
    onDuration,
    onEnded
  };
};

export default useAudio;
