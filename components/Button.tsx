import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'outline';
}

const Button: React.FC<ButtonProps> = ({ children, onClick, className = '', variant = 'primary' }) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium text-sm md:text-base cursor-pointer transition-all duration-300 tracking-wide";
  const variants = {
    // Primary: White/Light Grey on Dark (Standard inverse for dark mode)
    primary: "bg-[#EDEDED] text-[#0A0A0A] shadow-[0_8px_20px_rgba(0,0,0,0.3)] border border-transparent hover:bg-white hover:scale-105",
    // Outline: Light Border and Text
    outline: "bg-transparent text-[#EDEDED] border border-[#EDEDED]/20 hover:bg-[#EDEDED]/10 hover:border-[#EDEDED]/50"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;