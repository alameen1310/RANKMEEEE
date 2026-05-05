import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Dumbbell, Calendar, Trophy as RankIcon, User, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useApp } from '@/src/context/AppContext';

export default function Shell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { user } = useApp();
  const isLandingFlow = location.pathname.includes('/onboarding') || location.pathname === '/';

  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: Dumbbell, label: 'Practice', path: '/practice' },
    { icon: Calendar, label: 'Planner', path: '/planner' },
    { icon: RankIcon, label: 'Rank', path: '/rank' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar for Dashboard/Internal Pages */}
      {!isLandingFlow && (
        <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 h-16 bg-white/80 backdrop-blur-lg border-b border-indigo-100/20 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmSzmJsQSWBD9MumlvrEKCxrM1UahX4aw30LK9cxSjM6ngZPqEvPRfy9cn6S8FVoqTyPqOcPcRlMriK9nqbMyYZzmzJwCRYaOhNizhirEawpH3wHVO86HyMDk7f7LhQ3VQxQdeNLgA9O8x7Cj2JtLjB-hpa9Z5JE9XT5zHLSppy4aQvZEt1-eN-lvnhLZ4-GOpxUG_O441RjFsl07LpERYn9EG1A3OBuzT14y0lwQ8D3KRYTjL3e_8a9oDV4e0TOj1jN9McOxIBko8" 
                alt="Amara" 
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-display font-semibold text-xl text-primary">RankMe</h1>
          </div>
          <button className="relative w-10 h-10 flex items-center justify-center rounded-full text-primary hover:bg-primary/5 transition-all active:scale-95">
            <Bell size={24} />
            <span className="absolute top-1.5 right-1.5 bg-error text-on-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-surface">7</span>
          </button>
        </header>
      )}

      {/* Main Content */}
      <main className={cn(
        "flex-1 flex flex-col",
        !isLandingFlow && "pt-16 pb-24"
      )}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Nav for Logged In Users */}
      {!isLandingFlow && (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-3 pb-safe bg-white/80 backdrop-blur-xl border-t border-indigo-100/50 shadow-[0_-4px_12px_rgba(55,48,163,0.08)] rounded-t-2xl">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex flex-col items-center justify-center min-w-[64px] min-h-[44px] transition-all duration-300",
                isActive ? "text-primary scale-110 font-bold" : "text-on-surface-variant hover:text-primary"
              )}
            >
              <item.icon size={24} strokeWidth={location.pathname === item.path ? 2.5 : 2} />
              <span className="font-display text-[10px] font-medium mt-1">{item.label}</span>
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-dot"
                  className="w-1 h-1 bg-primary rounded-full mt-1" 
                />
              )}
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
