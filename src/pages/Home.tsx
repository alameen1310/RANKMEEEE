import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Brain, Trophy, Play, Zap, Flame, Star } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { Card, Button } from '@/src/components/ui/Shared';

export default function Home() {
  const { user } = useApp();

  return (
    <div className="px-5 flex flex-col gap-6">
      <section className="flex justify-between items-end mt-1">
        <div>
          <p className="text-on-surface-variant text-sm">Welcome back,</p>
          <h2 className="text-3xl font-bold text-primary tracking-tight">Amara!</h2>
        </div>
        <div className="flex items-center gap-1.5 bg-tertiary-fixed text-on-tertiary-fixed px-3.5 py-1.5 rounded-full shadow-sm border border-tertiary/10">
          <Flame size={18} fill="currentColor" className="text-secondary" />
          <span className="text-sm font-bold">{user.streak} Day Streak</span>
        </div>
      </section>

      <Card className="bg-primary-container text-on-primary-container flex flex-col md:flex-row gap-6 items-center justify-between overflow-hidden shadow-xl border-none p-6">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />
        <div className="z-10 flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <Star size={16} fill="currentColor" className="text-secondary-fixed-dim" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary-fixed">Today's Focus</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight leading-tight">Use of English & Biology</h3>
          <p className="text-sm font-medium text-primary-fixed-dim max-w-[280px] leading-relaxed">Complete 2 modules to maintain your streak and boost your rank.</p>
        </div>
        <div className="z-10 relative w-24 h-24 shrink-0 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#ffb690" strokeWidth="10" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.45)} strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-white font-display font-bold text-2xl">45%</span>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <button className="glass-panel flex flex-col items-center justify-center p-5 gap-3 rounded-2xl shadow-sm active:translate-y-px transition-all">
          <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-sm">
            <Brain size={22} fill="currentColor" className="opacity-90" />
          </div>
          <span className="text-sm font-bold text-on-surface">Daily Quiz</span>
        </button>
        <button className="glass-panel flex flex-col items-center justify-center p-5 gap-3 rounded-2xl shadow-sm active:translate-y-px transition-all">
          <div className="w-11 h-11 rounded-full bg-error-container text-on-error text-error flex items-center justify-center shadow-sm">
            <TrendingUp size={22} strokeWidth={2.5} />
          </div>
          <span className="text-sm font-bold text-on-surface">Weak Topics</span>
        </button>
      </div>

      <Card className="bg-surface-container-low flex justify-between items-center border-outline-variant/30">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">National Rank</p>
          <h4 className="text-2xl font-bold text-primary">Top 5%</h4>
          <p className="text-xs text-tertiary flex items-center gap-1">
            <TrendingUp size={12} /> 2% this week
          </p>
        </div>
        <div className="w-14 h-14 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container shadow-sm">
          <Trophy size={32} />
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-bold px-1">Continue Learning</h3>
        <Card className="flex flex-col md:flex-row gap-4 items-start md:items-center relative bg-white border-outline-variant/20 hover:border-primary/30 transition-colors">
          <div className="w-full md:w-28 h-28 rounded-xl bg-surface-container-high overflow-hidden shrink-0 relative shadow-inner">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXkp4Z-jQ0iTpAFQGQX5tWFGf-v2-KHFfAz9gZc5DaRd438xDzC3OtJKCTW09wx2sEz4piFiv0BBrOTSNA4ChD_oTuvJWue9V9NC6IpriPqKBsFq9oBlLWyIdIWOiRy0l_Ov4bEv0QrfJL4d0T4wcCLBWNxb1_oUQg4We7yE2-fhaOTJi6OnOI5l8F2vpsu0ur_GVl4DqIcFL_SjPRiJJpafgpvtB3yN0pdnhCfzCdSczl90suYLoFRd9TJ-QYsnNLI0S3pU5Xp20F" 
              alt="Biology" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-bottom p-2" />
          </div>
          <div className="flex-1 w-full flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">BIOLOGY</span>
              <span className="text-[10px] font-semibold text-on-surface-variant">60% Done</span>
            </div>
            <h4 className="text-xl font-bold text-on-surface">Photosynthesis Process</h4>
            <div className="w-full h-2.5 bg-primary/10 rounded-full overflow-hidden shadow-inner">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "60%" }}
                 className="h-full bg-primary rounded-full" 
               />
            </div>
          </div>
          <Button variant="primary" size="sm" className="w-full md:w-auto h-12 shadow-press">
            <Play size={18} fill="currentColor" className="mr-2" /> Resume
          </Button>
        </Card>
      </div>
    </div>
  );
}
