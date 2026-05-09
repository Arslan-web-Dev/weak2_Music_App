import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';
import useAudio from '../hooks/useAudio';
import Player from '../components/Player';
import Playlist from '../components/Playlist';
import { songs as localSongs } from '../data/songs'; // Fallback

const Home = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const audioProps = useAudio(songs.length > 0 ? songs : localSongs);

  useEffect(() => {
    const fetchSongs = async () => {
      const { data, error } = await supabase
        .from('songs')
        .select('*')
        .order('id', { ascending: true });

      if (error) {
        console.error('Error fetching songs:', error);
        setSongs(localSongs); // Use local fallback if Supabase table doesn't exist yet
      } else if (data && data.length > 0) {
        setSongs(data);
      } else {
        setSongs(localSongs);
      }
      setLoading(false);
    };

    fetchSongs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 md:pt-28 pb-6 md:pb-12 px-4 md:px-8 lg:px-12 relative overflow-x-hidden">
      {/* Background Orbs - Adjusted for mobile */}
      <div className="absolute top-[-5%] right-[-10%] w-[70%] md:w-[40%] h-[40%] bg-neon-purple/20 blur-[60px] md:blur-[120px] rounded-full animate-pulse-slow -z-10" />
      <div className="absolute bottom-[-5%] left-[-10%] w-[70%] md:w-[40%] h-[40%] bg-neon-blue/20 blur-[60px] md:blur-[120px] rounded-full animate-pulse-slow -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-6 md:gap-8 relative z-10">
        {/* Main Player Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 flex flex-col items-center w-full"
        >
          <Player audioProps={audioProps} />
        </motion.div>

        {/* Playlist Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-5 h-[450px] md:h-[600px] w-full"
        >
          <Playlist 
            songs={songs.length > 0 ? songs : localSongs}
            currentSongIndex={audioProps.currentSongIndex}
            isPlaying={audioProps.isPlaying}
            onSelectSong={audioProps.setCurrentSongIndex}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
