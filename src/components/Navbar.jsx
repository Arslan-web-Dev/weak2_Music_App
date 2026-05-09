import React from 'react';
import { motion } from 'framer-motion';
import { Music2, User, LogOut } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-2.5 md:py-4 flex justify-between items-center bg-black/20 backdrop-blur-md border-b border-white/5">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 md:gap-2 cursor-pointer group"
      >
        <div className="w-7 h-7 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center shadow-lg shadow-neon-purple/20 group-hover:scale-110 transition-transform">
          <Music2 className="text-white" size={16} className="md:w-5 md:h-5" />
        </div>
        <span className="text-base md:text-xl font-bold tracking-tighter leading-none">SONIC<span className="text-neon-blue">VIBE</span></span>
      </motion.div>

      <div className="flex items-center gap-3 md:gap-6">
        <motion.a 
          whileHover={{ scale: 1.1 }}
          href="#" 
          className="hidden md:block text-white/60 hover:text-white transition-colors"
        >
          <FaGithub size={22} />
        </motion.a>
        
        <div className="flex items-center gap-2">
          <motion.div 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/profile')}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/10 flex items-center justify-center cursor-pointer hover:border-neon-blue transition-all bg-white/5 group"
            title="Profile"
          >
            <User size={18} className="text-white/70 group-hover:text-neon-blue transition-colors" />
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLogout}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-red-400 hover:border-red-400/30 transition-all shadow-sm"
            title="Logout"
          >
            <LogOut size={18} />
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
