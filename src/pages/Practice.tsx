import React from 'react';
import { Target, Play, GraduationCap, Microscope, FlaskConical, Zap, BookOpen, FileText } from 'lucide-react';
import { Card, ProgressBar } from '@/src/components/ui/Shared';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

export default function Practice() {
  const subjects = [
    { title: 'Mathematics', topics: 'Algebra, Geometry & Calculus', mastery: 62, icon: GraduationCap, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-100', text: 'text-blue-600' },
    { title: 'Biology', topics: 'Cytology & Genetics', mastery: 45, icon: Microscope, color: 'from-emerald-400 to-emerald-600', bg: 'bg-emerald-100', text: 'text-emerald-600' },
    { title: 'Chemistry', topics: 'Atomic Structure', mastery: 78, icon: FlaskConical, color: 'from-purple-400 to-purple-600', bg: 'bg-purple-100', text: 'text-purple-600' },
    { title: 'Use of English', topics: 'Comprehension & Grammar', mastery: 85, icon: BookOpen, color: 'from-rose-400 to-rose-600', bg: 'bg-rose-100', text: 'text-rose-600' },
  ];

  return (
    <div className="px-5 flex flex-col gap-8">
      <div className="mt-4">
        <h1 className="text-3xl font-bold">Practice Hub</h1>
        <p className="text-on-surface-variant mt-2 text-lg">Select a subject to start your practice session.</p>
      </div>

      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group cursor-pointer active:scale-[0.99] transition-all">
        <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary-fixed/20 rounded-full blur-2xl" />
        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-tertiary">
              <Zap size={14} fill="currentColor" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Suggested for you</span>
            </div>
            <h2 className="text-xl font-bold">Chemistry - Atomic Structure</h2>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex-1 bg-surface-container px-4 py-2.5 rounded-xl border border-outline-variant/30 flex items-center justify-between sm:justify-start gap-4">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase">Target:</span>
              <span className="text-xl font-bold text-primary">85</span>
            </div>
            <button className="w-14 h-14 bg-primary text-on-primary rounded-xl flex items-center justify-center shadow-press active:translate-y-1 active:border-b-0">
               <Play size={24} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        <button className="px-5 h-11 rounded-full bg-primary-container text-on-primary-container font-bold flex items-center gap-2 shrink-0">
          <GraduationCap size={18} /> Practice Mode
        </button>
        <button className="px-5 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-medium flex items-center gap-2 shrink-0">
          <Zap size={18} /> Speed Drill
        </button>
        <button className="px-5 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-medium flex items-center gap-2 shrink-0">
          <FileText size={18} /> Exam Mode
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map((sub) => (
          <Card key={sub.title} className="flex flex-col justify-between min-h-[200px] relative overflow-hidden group cursor-pointer active:scale-[0.98] transition-transform">
             <div className={cn("absolute inset-0 bg-gradient-to-br opacity-5 z-0", sub.bg)} />
             <div className="relative z-10">
               <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", sub.bg, sub.text)}>
                 <sub.icon size={28} />
               </div>
               <h3 className="text-xl font-bold">{sub.title}</h3>
               <p className="text-sm text-on-surface-variant mt-1">{sub.topics}</p>
             </div>
             <div className="relative z-10 mt-6 space-y-2">
               <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                 <span>Mastery</span>
                 <span className="text-on-surface">{sub.mastery}%</span>
               </div>
               <div className="h-3 w-full bg-primary/10 rounded-full overflow-hidden">
                 <motion.div
                   initial={{ width: 0 }}
                   animate={{ width: `${sub.mastery}%` }}
                   className={cn("h-full rounded-full bg-gradient-to-r", sub.color)}
                 />
               </div>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
