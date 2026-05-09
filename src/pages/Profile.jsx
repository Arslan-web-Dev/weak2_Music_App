import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import { User, Mail, Music, Calendar, LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (!user) return (
    <div className="min-h-screen bg-primary flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-neon-blue border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const fullName = user.user_metadata?.full_name || 'Sonic User';
  const email = user.email;
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-neon-purple/20 blur-[120px] rounded-full animate-pulse-slow -z-10" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-neon-blue/20 blur-[120px] rounded-full animate-pulse-slow -z-10" />

      <div className="max-w-2xl mx-auto relative z-10">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Player
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-12 neon-glow overflow-hidden relative"
        >
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-8 md:mb-12">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center shadow-2xl relative z-10">
                <User size={48} className="text-white md:w-16 md:h-16" />
              </div>
              <div className="absolute inset-0 bg-white/10 blur-xl rounded-full scale-110" />
            </div>

            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tighter mb-2">{fullName}</h1>
              <p className="text-neon-blue text-sm md:text-base font-medium flex items-center justify-center md:justify-start gap-2">
                <Music size={18} />
                Vibe Master
              </p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3 text-white/40 mb-2">
                <Mail size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Email</span>
              </div>
              <p className="font-medium">{email}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3 text-white/40 mb-2">
                <Calendar size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Joined</span>
              </div>
              <p className="font-medium">{joinDate}</p>
            </div>
          </div>

          {/* Stats/Bio Placeholder */}
          <div className="space-y-4 mb-8 md:mb-12">
            <h3 className="text-lg font-bold mb-4">Account Stats</h3>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              <div className="p-3 md:p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <div className="text-xl md:text-2xl font-bold text-neon-purple">50</div>
                <div className="text-[8px] md:text-[10px] text-white/40 uppercase font-bold tracking-widest mt-1">Tracks</div>
              </div>
              <div className="p-3 md:p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <div className="text-xl md:text-2xl font-bold text-neon-blue">12</div>
                <div className="text-[8px] md:text-[10px] text-white/40 uppercase font-bold tracking-widest mt-1">Playlists</div>
              </div>
              <div className="p-3 md:p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                <div className="text-xl md:text-2xl font-bold text-white">4.5h</div>
                <div className="text-[8px] md:text-[10px] text-white/40 uppercase font-bold tracking-widest mt-1">Time</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center md:justify-start">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 font-bold hover:bg-red-500/20 transition-all shadow-lg"
            >
              <LogOut size={20} />
              Sign Out
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
