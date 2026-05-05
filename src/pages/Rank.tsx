import React from 'react';
import { Timer, Star, Bolt, ChevronUp, ChevronDown, Minus } from 'lucide-react';
import { Card } from '@/src/components/ui/Shared';
import { cn } from '@/src/lib/utils';

export default function Rank() {
  const leaderboard = [
    { rank: 1, name: 'Chidi O.', title: 'Master Scholar', xp: '24,100', trend: 'flat', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyt1AhnhoFUiFFn9ikECnRlGdW_tSsOeamE3RUbh-RWC0iO3l6hVleMv4t7R0qvTO-NuC1QBU8wGp1tmFR4DGLitDjqduZpzN3wsn0HduKfqF7qB33cYlFRTfPoKa0zKwH4F7OeTQwncOZdzIqazCxFt_JS7fCS3HcT5UqpLjuqSed3gRtYIxDGchagrb5Cg26_gklK2Ra9kJwAeTtH2lRSzkvQCdP_hGKWTEU5iLVfpJg7jXV9p1Un9fZFMERBmcU4B2Sw66d4nD2' },
    { rank: 2, name: 'Amina Y.', title: 'Rising Star', xp: '23,850', trend: 'up', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRBz0EbcgWb7ZaMprXJi9sKA706_bUgO1wF8a2iXZwVhxCAsRfF6-KDRhe1G8AEVgMR3GV5HY-wY36Y8obk45h_zwF9wPY0zOEER8AHq8Rgd6i9t3LGDyPH8msPbHmhJrXKgOSF7b0E0AmzFC59nnJduUQvPXl9tKhCaE8puN-5I3lefFGkwB5sUxforgKH0VGNlpmKRvanqs4QaSGmd-kFy_Z7qPxT7rjVT54tChB09CFe_6eQOrSbBWhb-QUV7i6gxXXjxULcnil' },
    { rank: 3, name: 'Nnamdi K.', title: 'Study Buff', xp: '23,500', trend: 'down', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAehGjfgruuEmMtSw1IAWdhdC6QMtTUaqlpHEB6UCiJElMkKSEOK3HUMd9WeeRsH3KgG6bApbgggcnzHuZEYELH-0BLPIxErVVafxNDPwVaoG7vG51X021HKHaJ9LpoaQzU8CqM1T288S5_LIR-xOWQZAmQ-f32DcAHuDnLD7ySsBNHc811PEkhWmhrYyey4RHztKpl2Ke-wwpOb3m3Cewgrs3a3RtxO5dwMcbbw0ajhk9jLZoCqoCjWvAVvNsmUS_WY70LZqCNMgmY' },
  ];

  return (
    <div className="px-5 flex flex-col gap-8 pb-32">
      <h1 className="text-3xl font-bold mt-4 text-primary">Rankings</h1>

      <Card className="flex items-center justify-between border-outline-variant/30 bg-surface shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-tertiary-fixed/20 rounded-full blur-2xl -mr-16 -mt-16" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center shadow-sm">
            <Timer className="text-on-tertiary-container" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold">Weekly Challenge</h2>
            <p className="text-sm font-semibold text-on-surface-variant mt-1">Time left: <span className="text-secondary font-bold">2d 4h</span></p>
          </div>
        </div>
      </Card>

      <nav className="flex w-full bg-surface-container p-1 rounded-2xl">
        {['National', 'State', 'Friends'].map((tab, idx) => (
          <button
            key={tab}
            className={cn(
              "flex-1 flex items-center justify-center h-11 text-sm font-bold rounded-xl transition-all",
              idx === 0 ? "bg-white text-primary shadow-sm" : "text-on-surface-variant"
            )}
          >
            {tab}
          </button>
        ))}
      </nav>

      <section className="bg-primary text-on-primary rounded-3xl p-8 flex flex-col items-center text-center shadow-xl border-b-2 border-primary-container relative overflow-hidden">
        <div className="absolute left-[-20%] top-[-20%] w-[150px] h-[150px] border border-white/10 rounded-full" />
        <Star className="text-tertiary-fixed mb-4" size={48} fill="currentColor" />
        <h2 className="text-3xl font-bold mb-2 relative z-10">You are #452</h2>
        <p className="text-primary-fixed relative z-10 opacity-90 text-lg">Top 5% in Nigeria</p>
        <div className="mt-6 bg-white/10 backdrop-blur-md rounded-full px-5 py-2.5 flex items-center gap-2 relative z-10">
          <Bolt size={18} fill="currentColor" className="text-tertiary-fixed" />
          <span className="font-bold text-lg">12,450 XP</span>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        {leaderboard.map((user) => (
          <div 
            key={user.rank}
            className={cn(
              "rounded-2xl p-4 flex items-center gap-4 border shadow-sm",
              user.rank === 1 ? "bg-white border-tertiary-container/30" : "bg-surface-container-lowest border-outline-variant/10"
            )}
          >
            <div className={cn(
              "w-8 flex justify-center text-xl font-bold",
              user.rank === 1 ? "text-tertiary" : "text-outline"
            )}>
              {user.rank}
            </div>
            <div className={cn(
              "w-12 h-12 rounded-full overflow-hidden shrink-0",
              user.rank === 1 ? "border-2 border-tertiary-container" : "border border-outline-variant"
            )}>
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-on-surface truncate">{user.name}</p>
              <p className="text-xs text-on-surface-variant truncate">{user.title}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-bold text-on-surface">{user.xp} XP</span>
              {user.trend === 'up' && <ChevronUp className="text-green-600" size={16} />}
              {user.trend === 'down' && <ChevronDown className="text-red-600" size={16} />}
              {user.trend === 'flat' && <Minus className="text-primary/40" size={16} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
