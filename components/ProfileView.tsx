import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Member, Project } from '../types';
import Button from './Button';
import { Instagram, ArrowLeft, ExternalLink, Save, X, Plus, Trash2, Edit3, KeyRound, Upload, Eye, EyeOff, LogOut } from 'lucide-react';

interface ProfileViewProps {
  member: Member;
  onBack: () => void;
  isEditable?: boolean;
  onUpdate?: (member: Member) => void;
  onLogout?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ member, onBack, isEditable = false, onUpdate, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Member>(member);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setFormData(member);
  }, [member]);

  const calculateAge = (dob: string): number => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProjectChange = (index: number, field: keyof Project, value: string) => {
    const newProjects = [...(formData.projects || [])];
    newProjects[index] = { ...newProjects[index], [field]: value };
    setFormData(prev => ({ ...prev, projects: newProjects }));
  };

  const handleAddProject = () => {
    const newProject: Project = { title: 'New Project', description: 'Project description...', link: '' };
    setFormData(prev => ({ ...prev, projects: [...(prev.projects || []), newProject] }));
  };

  const handleDeleteProject = (index: number) => {
    const newProjects = [...(formData.projects || [])];
    newProjects.splice(index, 1);
    setFormData(prev => ({ ...prev, projects: newProjects }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (onUpdate) {
      onUpdate(formData);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(member);
    setIsEditing(false);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-y-auto custom-scrollbar bg-[#000000]/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="min-h-full w-full flex items-center justify-center p-0 md:p-8">
        {/* Card Container - Unified scrolling */}
        <motion.div 
          className="w-full max-w-6xl bg-[#0A0A0A] md:rounded-[32px] border border-white/10 flex flex-col md:flex-row relative overflow-hidden"
          initial={{ scale: 0.98, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          
          {/* === SIDEBAR / HEADER SECTION === */}
          <div className="w-full md:w-[380px] lg:w-[420px] bg-[#121212] p-6 md:p-10 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-white/10 shrink-0 z-20 relative">
            
            {/* Back Button (Unified) */}
            {!isEditable && (
              <button 
                  onClick={onBack} 
                  className="text-[#EDEDED] w-fit hover:opacity-70 transition-opacity flex items-center gap-3 group cursor-pointer mb-2"
                  title="Back to Team"
              >
                  <div className="p-2 bg-[#18181B] border border-white/10 rounded-full group-hover:border-[#EDEDED] transition-colors shadow-sm">
                      <ArrowLeft size={20} />
                  </div>
                  <span className="font-serif italic font-medium text-lg text-[#A1A1AA] group-hover:text-[#EDEDED] transition-colors">Back to Team</span>
              </button>
            )}

            {/* Sticky Wrapper for Sidebar Content on Large Screens */}
            <div className="md:sticky md:top-10 flex flex-col gap-6">

                {/* Profile Image */}
                <div className="relative w-full aspect-[3/4] md:aspect-square lg:aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shrink-0 group bg-black mx-auto border border-white/5">
                   <motion.img 
                      layoutId={`image-${member.id}`}
                      src={formData.image} 
                      alt={member.name}
                      className="w-full h-full object-cover transition-all duration-700 ease-in-out"
                   />
                   {isEditing && (
                     <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-100 transition-opacity backdrop-blur-[2px]">
                        <label className="cursor-pointer flex flex-col items-center justify-center text-white gap-2 hover:scale-105 transition-transform">
                            <div className="p-3 bg-white/10 rounded-full border border-white/20">
                              <Upload size={24} />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-widest text-shadow">Upload Photo</span>
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={handleImageUpload} 
                              className="hidden"
                            />
                        </label>
                     </div>
                   )}
                </div>

                {/* Name & Role */}
                <div className="flex flex-col text-center w-full">
                   {isEditing ? (
                     <input 
                      name="name" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      className="text-2xl md:text-3xl font-serif italic font-bold bg-[#18181B] border border-white/10 rounded px-2 py-1 text-white w-full mb-2 text-center"
                     />
                   ) : (
                     <motion.h2 layoutId={`name-${member.id}`} className="text-3xl md:text-4xl font-serif italic font-medium text-[#EDEDED] leading-tight">
                       {member.name}
                     </motion.h2>
                   )}

                   {isEditing ? (
                     <input 
                      name="role" 
                      value={formData.role} 
                      onChange={handleInputChange} 
                      className="text-sm font-sans font-bold text-[#A1A1AA] bg-[#18181B] border border-white/10 rounded px-2 py-1 w-full mt-2 text-center"
                     />
                   ) : (
                     <div className="text-[#A1A1AA] font-sans text-xs uppercase tracking-widest mt-2">{member.role}</div>
                   )}
                </div>

                {/* Details */}
                <div className="flex flex-col gap-4 w-full mt-auto">
                   <div className="flex items-center justify-between text-sm text-[#A1A1AA] py-3 border-t border-white/10">
                      <span className="font-serif italic">Age</span>
                      {isEditing ? (
                        <input 
                            type="date" 
                            name="dob" 
                            value={formData.dob} 
                            onChange={handleInputChange} 
                            className="bg-[#18181B] border border-white/10 text-white rounded px-2 py-1 text-right text-xs"
                        />
                      ) : (
                        <span className="font-sans font-bold text-[#EDEDED]">{calculateAge(formData.dob)}</span>
                      )}
                   </div>
                   
                   {isEditing ? (
                     <div className="flex flex-col gap-4 text-sm text-[#A1A1AA]">
                       <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#EDEDED]">Instagram URL</span>
                          <input name="instagram" value={formData.instagram} onChange={handleInputChange} className="bg-[#18181B] border border-white/10 text-white rounded px-2 py-2 w-full"/>
                       </div>
                       
                       {/* Password Section */}
                       <div className="p-4 bg-[#18181B] rounded-xl border border-white/10 shadow-sm">
                          <div className="flex items-center gap-2 mb-2 text-[#C49A48]">
                              <KeyRound size={16} />
                              <span className="font-serif italic font-bold text-[#EDEDED]">Security</span>
                          </div>
                          <label className="text-xs font-bold text-[#71717A] uppercase tracking-wider mb-1 block">New Password</label>
                          <div className="relative">
                            <input 
                                type={showPassword ? "text" : "password"}
                                name="password" 
                                value={formData.password || ''} 
                                onChange={handleInputChange} 
                                placeholder="Enter new password" 
                                className="bg-[#0A0A0A] border border-white/10 text-white rounded-lg pl-3 pr-10 py-2 w-full focus:border-[#C49A48] outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#EDEDED] transition-colors"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                       </div>
                     </div>
                   ) : (
                      <Button variant="primary" onClick={() => window.open(member.instagram, '_blank')} className="w-full flex items-center justify-center gap-2 bg-[#EDEDED] text-[#0A0A0A] hover:bg-white">
                          <Instagram size={18} /> Instagram
                      </Button>
                   )}
                   
                   {/* Logout Button (For Logged In Users) */}
                   {isEditable && (
                     <Button 
                        variant="outline" 
                        onClick={onLogout} 
                        className="w-full flex items-center justify-center gap-2 border-red-900/50 text-red-400 hover:bg-red-950/20 hover:border-red-800 hover:text-red-300 mt-2"
                     >
                        <LogOut size={16} /> Logout
                     </Button>
                   )}
                </div>
            </div>
          </div>


          {/* === MAIN CONTENT SECTION === */}
          <div className="flex-1 flex flex-col relative bg-[#0A0A0A]">
            
            {/* Header Actions (Edit/Save) - Sticky Top */}
            <div className="sticky top-0 left-0 w-full p-6 pl-6 md:pl-12 flex gap-3 z-30 bg-[#0A0A0A]/95 backdrop-blur-sm justify-start border-b border-white/5 transition-all">
               <div className="flex gap-2">
                  {isEditable && !isEditing && (
                    <Button onClick={() => setIsEditing(true)} className="!py-2 !px-4 flex items-center gap-2 !bg-[#18181B] hover:!bg-[#27272A] !text-[#EDEDED] !shadow-none !border !border-white/10 !text-xs uppercase tracking-wider font-bold">
                      <Edit3 size={14} /> <span className="hidden md:inline">Edit Profile</span>
                    </Button>
                  )}
                  {isEditing && (
                    <>
                      <Button onClick={handleCancel} className="!py-2 !px-4 !bg-red-900/20 !text-red-400 hover:!bg-red-900/30 !shadow-none !border !border-red-900/30 !text-xs font-bold uppercase tracking-wider">
                        <X size={14} className="mr-1" /> Cancel
                      </Button>
                      <Button onClick={handleSave} className="!py-2 !px-4 !bg-[#EDEDED] text-[#0A0A0A] flex items-center gap-2 !text-xs font-bold uppercase tracking-wider hover:!bg-white">
                        <Save size={14} className="mr-1" /> Save
                      </Button>
                    </>
                  )}
               </div>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-12 pt-4 md:pt-8 pb-24">
              
              {/* About Section */}
              <div className="mb-12">
                <h3 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#71717A] mb-6">About</h3>
                {isEditing ? (
                  <textarea 
                    name="about" 
                    value={formData.about} 
                    onChange={handleInputChange} 
                    rows={6}
                    className="w-full bg-[#18181B] border border-white/10 rounded-xl p-5 text-[#EDEDED] text-lg font-serif leading-relaxed focus:outline-none focus:border-[#C49A48]"
                  />
                ) : (
                  <p className="text-[#EDEDED] text-xl md:text-2xl font-serif leading-relaxed">
                    <span className="text-6xl float-left mr-3 mt-[-10px] font-serif italic text-[#C49A48]">“</span>
                    {member.about}
                  </p>
                )}
              </div>

              {/* Projects Section */}
              <div>
                <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                  <h3 className="text-xl font-serif italic font-medium text-[#EDEDED]">
                    Selected Works
                  </h3>
                  {isEditing && (
                    <button onClick={handleAddProject} className="text-xs flex items-center gap-1 bg-[#18181B] hover:bg-[#27272A] px-3 py-1.5 rounded-full transition-colors text-[#EDEDED] font-bold uppercase tracking-wider border border-white/10">
                      <Plus size={12} /> Add
                    </button>
                  )}
                </div>

                <div className="grid gap-6">
                  {formData.projects && formData.projects.length > 0 ? (
                    formData.projects.map((project, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`relative group rounded-2xl transition-all duration-300 ${isEditing ? 'border border-dashed border-[#C49A48]/30 bg-[#C49A48]/5 p-6' : 'bg-[#18181B] hover:bg-[#27272A] border border-white/5 p-6 md:p-8'}`}
                      >
                        {isEditing ? (
                          <div className="flex flex-col gap-3">
                            <div className="flex gap-2">
                               <input 
                                 value={project.title} 
                                 onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                                 placeholder="Project Title"
                                 className="flex-1 bg-[#0A0A0A] border border-white/10 rounded px-3 py-2 text-[#EDEDED] font-bold text-sm"
                               />
                               <button onClick={() => handleDeleteProject(index)} className="p-2 bg-red-900/20 text-red-400 rounded hover:bg-red-900/40">
                                 <Trash2 size={16}/>
                               </button>
                            </div>
                            <textarea 
                               value={project.description} 
                               onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                               placeholder="Project Description"
                               rows={2}
                               className="w-full bg-[#0A0A0A] border border-white/10 rounded px-3 py-2 text-sm text-[#A1A1AA]"
                            />
                            <input 
                               value={project.link} 
                               onChange={(e) => handleProjectChange(index, 'link', e.target.value)}
                               placeholder="Project URL"
                               className="w-full bg-[#0A0A0A] border border-white/10 rounded px-3 py-2 text-xs text-blue-400"
                            />
                          </div>
                        ) : (
                          <a 
                            href={project.link || '#'} 
                            target="_blank" 
                            rel="noreferrer" 
                            className={`block ${!project.link ? 'pointer-events-none' : ''}`}
                          >
                            <div className="flex justify-between items-baseline mb-3">
                              <h4 className="font-sans font-bold text-lg tracking-tight text-[#EDEDED] group-hover:text-[#C49A48] transition-colors">
                                {project.title}
                              </h4>
                              {project.link && (
                                <ExternalLink size={16} className="text-[#52525B] group-hover:text-[#EDEDED] transition-colors" />
                              )}
                            </div>
                            <p className="text-sm md:text-base text-[#A1A1AA] leading-relaxed font-light">
                              {project.description}
                            </p>
                          </a>
                        )}
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-[#52525B] text-center italic py-8 border border-dashed border-white/10 rounded-xl text-sm">
                      No projects listed yet.
                    </div>
                  )}
                </div>
              </div>
              
               {/* Mobile: Back Button at bottom of content - HIDDEN if isEditable (Logged In) */}
               {!isEditable && (
                   <div className="mt-12 md:hidden">
                      <Button variant="outline" onClick={onBack} className="w-full flex justify-center items-center gap-2 border-white/10 text-[#A1A1AA]">
                          <ArrowLeft size={16} /> Back to Team
                      </Button>
                   </div>
               )}

            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProfileView;