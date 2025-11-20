'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: 'default' | 'glass' | 'gradient' | 'light';
  id?: string;
}

export default function Section({ 
  children, 
  className = '', 
  background = 'default',
  id 
}: SectionProps) {
  const getBackgroundClass = () => {
    switch (background) {
      case 'glass':
        return 'section-gradient backdrop-blur-xl border-y border-gray-100';
      case 'gradient':
        return 'bg-gradient-to-br from-purple-50 via-gray-50 to-pink-50';
      case 'light':
        return 'bg-gray-50/50';
      default:
        return '';
    }
  };

  return (
    <motion.section
      id={id}
      className={`section-padding ${getBackgroundClass()} ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <div className="container-width">
        {children}
      </div>
    </motion.section>
  );
}