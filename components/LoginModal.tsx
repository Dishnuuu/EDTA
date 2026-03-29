import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { X, Lock, User } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (username: string, password?: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username, password);
    setUsername('');
    setPassword('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/90 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
            animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
            exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
            className="fixed top-1/2 left-1/2 w-[90%] md:w-full max-w-md z-[70]"
          >
            <div className="bg-[#121212] border border-white/10 p-10 rounded-3xl shadow-2xl relative text-center">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-[#52525B] hover:text-[#EDEDED] transition-colors"
              >
                <X size={20} />
              </button>

              <h2 className="text-3xl font-serif italic text-[#EDEDED] mb-2 text-center">Team Login</h2>
              <p className="text-[#A1A1AA] text-center mb-8 text-sm font-light">Access your profile settings.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#EDEDED] uppercase tracking-widest block text-center">Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#52525B]" />
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. Eshaan"
                      className="w-full bg-[#18181B] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-[#EDEDED] outline-none focus:border-[#C49A48] focus:bg-[#27272A] transition-all text-center placeholder:text-center placeholder:text-[#52525B]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#EDEDED] uppercase tracking-widest block text-center">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#52525B]" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-[#18181B] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-[#EDEDED] outline-none focus:border-[#C49A48] focus:bg-[#27272A] transition-all text-center placeholder:text-center placeholder:text-[#52525B]"
                      required
                    />
                  </div>
                </div>

                <Button className="w-full mt-6 shadow-none justify-center">
                  Login
                </Button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;