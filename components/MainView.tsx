import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

interface MainViewProps {
  onExplore: () => void;
}

const MainView: React.FC<MainViewProps> = ({ onExplore }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
      className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 text-center"
    >
      <h1 className="font-serif italic text-7xl md:text-9xl font-medium tracking-tight text-[#EDEDED] mb-8 animate-float">
        EDTA
      </h1>
      <p className="max-w-2xl text-[#A1A1AA] text-lg md:text-xl font-light mb-12 leading-relaxed">
         <br className="hidden md:block"/>
        Click Explore to view the team.
      </p>
      <Button onClick={onExplore} className="!bg-[#EDEDED] hover:!bg-white text-[#0A0A0A] !px-10 !py-4 shadow-xl shadow-white/5">
        Explore
      </Button>
    </motion.div>
  );
};

export default MainView;