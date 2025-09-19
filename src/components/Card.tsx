"use client";
import { motion } from 'framer-motion';
import { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  padding?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
  animate?: boolean;
  hoverable?: boolean;
}

export default function Card({ 
  variant = 'default', 
  padding = 'md', 
  children, 
  className = '', 
  animate = true,
  hoverable = false,
  ...props 
}: CardProps) {
  const baseStyles = "rounded-xl transition-all duration-300 ease-out";
  
  const variants = {
    default: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm",
    elevated: "bg-white dark:bg-zinc-900 shadow-lg hover:shadow-xl border border-zinc-100 dark:border-zinc-800",
    outlined: "bg-transparent border-2 border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600",
    glass: "bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-white/20 dark:border-white/10"
  };
  
  const paddings = {
    sm: "p-4",
    md: "p-6",
    lg: "p-8"
  };

  const hoverStyles = hoverable ? "hover:scale-[1.02] hover:shadow-lg cursor-pointer" : "";
  
  const combinedClassName = `${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`;

  if (animate) {
    return (
      <motion.div
        className={combinedClassName}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        whileHover={hoverable ? { 
          scale: 1.02,
          transition: { type: "spring", stiffness: 400, damping: 17 }
        } : {}}
        whileTap={hoverable ? { scale: 0.98 } : {}}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={combinedClassName} {...props}>
      {children}
    </div>
  );
}