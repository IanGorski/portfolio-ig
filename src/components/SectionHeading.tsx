"use client";
import { motion, Variants } from 'framer-motion';
import React from 'react';

export type SectionHeadingProps = {
  text: string;
  tag?: 'h1' | 'h2' | 'h3';
  splitByChar?: boolean;
  withLine?: boolean; // línea superior estilo Idea 9
  gradient?: 'none' | 'cool' | 'warm';
  className?: string;
  asSpanClassName?: string; // clases extra para cada span
  delayChildren?: number;
  stagger?: number;
  badge?: string; // texto opcional encima (Idea 14)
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
  align = 'left'
}) => {
  const Tag: React.ElementType = tag;

  const gradientClass = gradient === 'cool'
    ? 'gradient-animado'
    : gradient === 'warm'
      ? 'gradient-animado-warm'
      : '';

  return (
    <div className={`section-heading-wrapper ${align === 'center' ? 'items-center text-center' : 'items-start'} flex flex-col gap-2 w-full`}>      
      {badge && (
        <span className="category-badge" aria-label="badge">{badge}</span>
      )}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.7 }}
        variants={baseVariants}
        custom={{ delayChildren, stagger }}
        className={`${withLine ? 'section-heading-line' : ''} ${align === 'center' ? 'items-center' : ''}`}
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
        {withLine && <span className="line-bar" aria-hidden="true" />}
      </motion.div>
    </div>
  );
};

export default SectionHeading;
