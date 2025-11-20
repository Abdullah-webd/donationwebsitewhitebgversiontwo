'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function Card({ 
  children, 
  className = '', 
  hover = true,
  delay = 0 
}: CardProps) {
  return (
    <motion.div
      className={`glass-card p-8 ${hover ? 'card-hover' : ''} ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      viewport={{ once: true }}
      whileHover={hover ? { y: -8 } : {}}
    >
      {children}
    </motion.div>
  );
}