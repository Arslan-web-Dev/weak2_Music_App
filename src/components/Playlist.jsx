import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Music, Play, Pause, ListMusic } from 'lucide-react';

const Playlist = ({ songs, currentSongIndex, isPlaying, onSelectSong }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSongs = useMemo(() => {
    if (!searchTerm.trim()) return songs;
    return songs.filter(song => 
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [songs, searchTerm]);

  return (
    <div className="flex flex-col h-full glass-card overflow-hidden">
      <div className="p-4 md:p-6 border-b border-white/10 bg-white/5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
            <ListMusic size={22} className="text-neon-purple" />
            Playlist
          </h3>
          <span className="text-xs text-white/40 font-medium">
            {filteredSongs.length} {filteredSongs.length === 1 ? 'song' : 'songs'}
          </span>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-neon-blue transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for tracks or artists..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue/20 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 md:p-4 space-y-1">
        <AnimatePresence mode='popLayout'>
          {filteredSongs.map((song) => {
            const songIdxInMain = songs.indexOf(song);
            const isActive = songIdxInMain === currentSongIndex;
            
            return (
              <motion.div
                key={song.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => onSelectSong(songIdxInMain)}
                className={`flex items-center gap-3 md:gap-4 p-2.5 md:p-3 rounded-xl cursor-pointer transition-all group relative overflow-hidden ${
                  isActive ? 'bg-white/10 border border-white/10 shadow-lg' : 'hover:bg-white/5'
                }`}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <motion.div 
                    layoutId="active-bar"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-neon-blue"
                  />
                )}

                <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                  <img 
                    src={song.cover} 
                    alt={song.title} 
                    className={`w-full h-full object-cover rounded-lg transition-transform duration-500 ${isActive ? 'scale-90' : 'group-hover:scale-110'}`}
                  />
                  {isActive && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
                      {isPlaying ? (
                        <div className="flex gap-0.5 items-end h-3 md:h-4">
                          <motion.div className="w-0.5 md:w-1 bg-neon-blue rounded-full" animate={{ height: [4, 12, 6] }} transition={{ repeat: Infinity, duration: 0.6 }} />
                          <motion.div className="w-0.5 md:w-1 bg-neon-blue rounded-full" animate={{ height: [8, 4, 10] }} transition={{ repeat: Infinity, duration: 0.5 }} />
                          <motion.div className="w-0.5 md:w-1 bg-neon-blue rounded-full" animate={{ height: [6, 10, 4] }} transition={{ repeat: Infinity, duration: 0.7 }} />
                        </div>
                      ) : (
                        <Play size={16} fill="white" className="text-white" />
                      )}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-semibold truncate transition-colors ${isActive ? 'text-neon-blue' : 'text-white group-hover:text-neon-purple'}`}>
                    {song.title}
                  </h4>
                  <p className="text-xs text-white/40 truncate">{song.artist}</p>
                </div>

                <div className="text-xs text-white/20 font-medium md:group-hover:text-white/50 transition-colors">
                  {song.duration}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {filteredSongs.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-white/20"
          >
            <Music size={40} className="mx-auto mb-3 opacity-10" />
            <p className="text-sm">No tracks found matching your search</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Playlist;
