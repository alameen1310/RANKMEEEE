import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, FileText, Library, BookOpen, ChevronLeft, Check, Microscope, FlaskConical, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Button, ProgressBar } from '@/src/components/ui/Shared';
import { useApp, ExamType } from '@/src/context/AppContext';
import { cn } from '@/src/lib/utils';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const { setUser } = useApp();
  const navigate = useNavigate();

  const [onboardData, setOnboardData] = useState({
    exam: 'JAMB' as ExamType,
    score: 280,
    subjects: [] as string[],
    goal: '1h',
    confidenceLevels: {} as Record<string, string>,
  });

  const nextStep = () => {
    if (step < 5) setStep(step + 1);
    else {
      setUser(prev => ({ ...prev, onboardingComplete: true }));
      navigate('/dashboard');
    }
  };

  const prevStep = () => step > 1 && setStep(step - 1);

  return (
    <div className="flex-1 flex flex-col bg-surface overflow-y-auto">
      <header className="pt-8 pb-4 px-5 flex flex-col gap-4 shrink-0">
        <div className="flex items-center justify-between">
          <button onClick={prevStep} className="w-11 h-11 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-colors">
            <ChevronLeft size={24} />
          </button>
          <span className="font-sans text-sm font-semibold text-outline">Step {step} of 5</span>
          <div className="w-11" />
        </div>
        <ProgressBar progress={(step / 5) * 100} />
      </header>

      <main className="flex-grow px-5 py-6 flex flex-col gap-8">
        {step === 1 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold text-on-background leading-tight">Let's build your path to success.</h1>
              <p className="text-lg text-on-surface-variant">What exam are you preparing for?</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { id: 'JAMB', icon: GraduationCap, label: 'JAMB' },
                { id: 'WAEC', icon: FileText, label: 'WAEC' },
                { id: 'Post-UTME', icon: Library, label: 'Post-UTME' },
                { id: 'NECO', icon: BookOpen, label: 'NECO' }
              ].map((exam) => (
                <button
                  key={exam.id}
                  onClick={() => setOnboardData({ ...onboardData, exam: exam.id as ExamType })}
                  className={`group relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 ${
                    onboardData.exam === exam.id 
                    ? 'border-primary bg-primary-fixed/20 shadow-lg' 
                    : 'border-outline-variant bg-white hover:border-primary/50'
                  }`}
                >
                  {onboardData.exam === exam.id && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  )}
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 shadow-inner ${
                    onboardData.exam === exam.id ? 'bg-primary text-white' : 'bg-surface-container-high text-on-surface-variant'
                  }`}>
                    <exam.icon size={28} />
                  </div>
                  <span className={`text-lg font-semibold ${onboardData.exam === exam.id ? 'text-primary' : 'text-on-surface'}`}>{exam.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col gap-12 text-center">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tight">What is your target score?</h1>
              <p className="text-lg text-on-surface-variant px-4">Setting a goal helps Astra AI personalize your study intensity.</p>
            </div>
            
            <div className="relative w-full max-w-[280px] aspect-square mx-auto rounded-[32px] bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl flex flex-col items-center justify-center">
               <span className="text-7xl font-bold text-primary tracking-tighter">{onboardData.score}</span>
               <span className="text-sm font-semibold text-on-surface-variant mt-2 uppercase tracking-widest">{onboardData.exam} SCORE</span>
            </div>

            <div className="w-full px-4 space-y-6">
              <input 
                type="range" 
                min="0" max="400" 
                value={onboardData.score}
                onChange={(e) => setOnboardData({ ...onboardData, score: parseInt(e.target.value) })}
                className="w-full h-3 bg-primary/10 rounded-full appearance-none cursor-pointer accent-primary" 
              />
              <div className="flex justify-between text-xs font-semibold text-outline px-1">
                <span>0</span>
                <span>200</span>
                <span>400</span>
              </div>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight">Choose your subjects.</h1>
              <p className="text-lg text-on-surface-variant">Select the 4 subjects you will be taking.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { id: 'Mathematics', icon: GraduationCap, label: 'Mathematics' },
                { id: 'English', icon: BookOpen, label: 'English' },
                { id: 'Physics', icon: FlaskConical, label: 'Physics' },
                { id: 'Biology', icon: Microscope, label: 'Biology' },
                { id: 'Chemistry', icon: FlaskConical, label: 'Chemistry' },
                { id: 'Economics', icon: TrendingUp, label: 'Economics' },
              ].map((subject) => {
                const isSelected = onboardData.subjects.includes(subject.id);
                return (
                  <button
                    key={subject.id}
                    onClick={() => {
                        const newSubs = isSelected 
                            ? onboardData.subjects.filter(s => s !== subject.id)
                            : [...onboardData.subjects, subject.id];
                        
                        const newConfidence = { ...onboardData.confidenceLevels };
                        if (!isSelected && !newConfidence[subject.id]) {
                          newConfidence[subject.id] = 'Med';
                        }

                        setOnboardData({ 
                          ...onboardData, 
                          subjects: newSubs,
                          confidenceLevels: newConfidence
                        });
                    }}
                    className={`group relative flex flex-col items-center justify-center p-4 min-h-[140px] rounded-2xl border-2 transition-all ${
                      isSelected 
                      ? 'border-primary bg-primary-fixed/30 shadow-lg' 
                      : 'border-outline-variant bg-white hover:border-primary/40'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                    <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center mb-3 shadow-inner",
                        isSelected ? 'bg-white text-primary' : 'bg-surface-container-high text-on-surface-variant'
                    )}>
                      <subject.icon size={24} />
                    </div>
                    <span className="text-sm font-bold text-center leading-tight">{subject.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-center text-xs font-bold text-on-surface-variant">{onboardData.subjects.length} of 4 selected</p>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col gap-8">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight">How do you study?</h1>
              <p className="text-on-surface-variant">Tell us about your routine so we can build your plan.</p>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-lg font-bold">Daily study goal</h2>
              <div className="grid grid-cols-2 gap-4">
                {['30m', '1h', '2h', '4h+'].map(goal => (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    key={goal}
                    onClick={() => setOnboardData({...onboardData, goal})}
                    className={cn(
                      "flex flex-col items-center justify-center h-28 rounded-[24px] border-2 transition-all",
                      onboardData.goal === goal ? "bg-white border-primary shadow-lg ring-4 ring-primary/5" : "bg-surface-container-low border-outline-variant hover:border-outline"
                    )}
                  >
                    <BookOpen size={24} className={onboardData.goal === goal ? "text-primary mb-2" : "text-outline mb-2"} />
                    <span className={cn("font-bold", onboardData.goal === goal ? "text-primary" : "text-on-surface")}>{goal}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold">Current confidence level</h2>
              {onboardData.subjects.length > 0 ? (
                onboardData.subjects.map(sub => (
                  <div key={sub} className="bg-white border border-outline-variant/30 rounded-2xl p-4 shadow-sm">
                     <h3 className="text-sm font-bold mb-4">{sub}</h3>
                     <div className="flex bg-surface-container p-1 rounded-xl">
                       {['Low', 'Med', 'High'].map(level => {
                         const currentLevel = onboardData.confidenceLevels[sub] || 'Med';
                         const isActive = level === currentLevel;
                         return (
                           <button 
                             key={level} 
                             onClick={() => setOnboardData({
                               ...onboardData, 
                               confidenceLevels: { ...onboardData.confidenceLevels, [sub]: level }
                             })}
                             className={cn(
                               "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
                               isActive ? "bg-white text-primary shadow-sm border border-outline-variant/20" : "text-on-surface-variant hover:bg-white/50"
                             )}
                           >
                             {level}
                           </button>
                         );
                       })}
                     </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center glass-panel rounded-2xl border-dashed border-2">
                  <p className="text-sm text-on-surface-variant">Please select subjects in the previous step to set your confidence levels.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {step === 5 && (
          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex flex-col gap-12 items-center text-center">
            <div className="mt-8 relative rounded-2xl overflow-hidden shadow-xl bg-surface-container-low aspect-[4/3] w-full">
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070" 
                alt="Adventure" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            </div>

            <div className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Ready to see where you stand?</h1>
              <p className="text-on-surface-variant px-2">A quick 10-minute diagnostic test helps RankMe identify your weak spots instantly.</p>
            </div>

            <div className="w-full space-y-4 mt-auto">
              <Button fullWidth onClick={nextStep}>Start Diagnostic Test</Button>
              <button 
                onClick={nextStep}
                className="w-full py-3 text-primary font-bold hover:bg-surface-container transition-colors rounded-xl"
              >
                Skip for Now
              </button>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="p-5 bg-background/90 backdrop-blur-md sticky bottom-0 border-t border-surface-container-highest shrink-0">
        <Button onClick={nextStep} fullWidth>
          Continue
        </Button>
      </footer>
    </div>
  );
}
