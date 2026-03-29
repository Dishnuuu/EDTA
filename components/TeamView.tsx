import React from 'react';
import { motion } from 'framer-motion';
import { Member } from '../types';
import Button from './Button';
import { ArrowLeft } from 'lucide-react';

interface TeamViewProps {
  members: Member[];
  onSelectMember: (member: Member) => void;
  onBack: () => void;
}

const TeamView: React.FC<TeamViewProps> = ({ members, onSelectMember, onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.3 } }}
      className="absolute inset-0 flex flex-col items-center justify-start pt-20 md:pt-28 p-4 z-10 overflow-y-auto custom-scrollbar bg-[#0A0A0A]"
    >
      <div className="w-full max-w-6xl flex flex-col items-center">
        <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif italic text-5xl md:text-7xl text-[#EDEDED] mb-4 text-center"
        >
            EDTA
        </motion.h2>
        <p className="text-[#A1A1AA] font-light mb-12 text-center max-w-lg">
            A collective of digital artisans. Select a team member to explore their portfolio.
        </p>

        {/* Grid Container */}
        <div className="w-full pb-12 px-4 flex justify-center">
            <motion.div 
                className="flex flex-wrap gap-8 items-stretch justify-center w-full"
                initial="hidden"
                animate="show"
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.15 }
                    }
                }}
            >
                {members.map((member) => (
                    <motion.div
                        key={member.id}
                        layoutId={`card-container-${member.id}`}
                        variants={{
                            hidden: { opacity: 0, y: 40 }, 
                            show: { 
                                opacity: 1, 
                                y: 0,
                                transition: {
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 20
                                }
                            }
                        }}
                        whileHover={{ y: -8, transition: { duration: 0.2 } }}
                        onClick={() => onSelectMember(member)}
                        className="flex flex-col items-center bg-[#18181B] p-6 rounded-2xl cursor-pointer border border-[#ffffff]/10 hover:border-[#ffffff]/20 shadow-none hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 w-[240px] group"
                    >
                        <motion.div className="overflow-hidden rounded-xl w-full aspect-square mb-6 bg-[#000]">
                            <motion.img 
                                layoutId={`image-${member.id}`}
                                src={member.image} 
                                alt={member.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                            />
                        </motion.div>
                        <motion.div 
                             layoutId={`name-${member.id}`}
                             className="font-serif font-bold text-[#EDEDED] text-xl text-center mb-1 group-hover:text-accent transition-colors"
                        >
                            {member.name}
                        </motion.div>
                        <p className="text-xs uppercase tracking-widest text-[#71717A] font-medium">{member.role}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>

        <div className="mt-auto flex flex-col items-center gap-6 pb-12">
            <Button onClick={() => window.open('https://www.instagram.com/edtaaa.hub/', '_blank')} className="bg-[#EDEDED] text-[#0A0A0A]">
                Visit EDTA Instagram
            </Button>
            
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#EDEDED] transition-colors text-sm font-medium"
            >
                <ArrowLeft size={16} /> Back to Main
            </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamView;