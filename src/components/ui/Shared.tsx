import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-on-primary shadow-press border-b-2 border-on-primary-fixed active:border-b-0 active:translate-y-1",
      secondary: "bg-surface-container-low text-on-surface hover:bg-surface-container-high",
      glass: "glass-panel text-primary shadow-ambient active:translate-y-px",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm",
      md: "h-14 px-6 text-base font-semibold",
      lg: "h-16 px-8 text-lg font-bold",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary/20",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      />
    );
  }
);

export const Card = ({ children, className, glass = false }: { children: React.ReactNode, className?: string, glass?: boolean }) => (
  <div className={cn(
    "rounded-2xl p-lg shadow-ambient border border-outline-variant/20",
    glass ? "glass-panel" : "bg-surface-container-lowest",
    className
  )}>
    {children}
  </div>
);

export const ProgressBar = ({ progress, className }: { progress: number, className?: string }) => (
  <div className={cn("w-full h-3 bg-surface-container-highest rounded-full overflow-hidden", className)}>
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      className="h-full bg-primary rounded-full relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]" />
    </motion.div>
  </div>
);
