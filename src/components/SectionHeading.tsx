"use client";
import { motion, Variants } from 'framer-motion';
import React from 'react';
import styles from './styles/SectionHeading.module.css';

export type SectionHeadingProps = {
  text: string;
  tag?: 'h1' | 'h2' | 'h3';
  splitByChar?: boolean;
  withLine?: boolean; 
  gradient?: 'none' | 'cool' | 'warm';
  className?: string;
  asSpanClassName?: string; 
  delayChildren?: number;
  stagger?: number;
  badge?: string;
  align?: 'left' | 'center';
};

const baseVariants: Variants = {
  hidden: {},
  visible: (custom: { delayChildren?: number; stagger?: number }) => ({
    transition: {
      staggerChildren: custom.stagger ?? 0.035,
      delayChildren: custom.delayChildren ?? 0
    }
  })
};

const charVariants: Variants = {
  hidden: { opacity: 0, filter: 'blur(8px)', y: 40 },
  visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { type: 'spring', stiffness: 500, damping: 18 } }
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  text,
  tag = 'h2',
  splitByChar = true,
  withLine = false,
  gradient = 'none',
  className = '',
  asSpanClassName = '',
  delayChildren,
  stagger,
  badge,
  align = 'left' // Limpieza: eliminados comentarios innecesarios
}) => {
  const Tag: React.ElementType = tag;

  const gradientClass = gradient === 'cool'
    ? 'gradient-animado'
    : gradient === 'warm'
      ? 'gradient-animado-warm'
      : '';

  return (
    <div className={`${styles.wrapper} ${align === 'center' ? styles.center : styles.start}`}>
      {badge && (
        <span className="category-badge" aria-label="badge">{badge}</span>
      )}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.7 }}
        variants={baseVariants}
        custom={{ delayChildren, stagger }}
        className={`${withLine ? styles.withLine : ''} ${align === 'center' ? 'items-center' : ''}`}
      >
        <Tag className={`font-bold tracking-tight ${gradientClass} ${className}`}>
          {splitByChar
            ? text.split('').map((char, i) => (
              <motion.span
                key={i}
                variants={charVariants}
                style={char === ' ' ? { display: 'inline-block', width: '0.4em' } : {}}
                className={asSpanClassName}
              >{char}</motion.span>
            ))
            : text}
        </Tag>
        {withLine && <span className={`line-bar ${styles.line}`} aria-hidden="true" />}
      </motion.div>
    </div>
  );
};

export default SectionHeading;
