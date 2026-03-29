import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

import { Member, ViewState } from "./types";
import { MEMBERS as INITIAL_MEMBERS } from "./data";
import { membersApi, authApi } from "./api";

import ParticleBackground from "./components/ParticleBackground";
import CursorGlow from "./components/CursorGlow";
import MainView from "./components/MainView";
import TeamView from "./components/TeamView";
import ProfileView from "./components/ProfileView";
import LoginModal from "./components/LoginModal";
import Button from "./components/Button";

import * as Icons from "lucide-react";
const { LogIn, LogOut, User } = Icons;

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch members from API on mount
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const data = await membersApi.getAll();
        setMembers(data);
      } catch (error) {
        console.error('Failed to fetch members, using fallback data:', error);
        setMembers(INITIAL_MEMBERS);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const [view, setView] = useState<ViewState>("HOME");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  // Auth
  const [currentUser, setCurrentUser] = useState<Member | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleExplore = () => setView("TEAM");

  const handleSelectMember = (member: Member) => {
    const fullData = members.find((m) => m.id === member.id) || member;
    setSelectedMember(fullData);
    setView("PROFILE");
  };

  const handleBackToTeam = () => {
    setSelectedMember(null);
    setView("TEAM");
  };

  const handleBackToMain = () => setView("HOME");

  const handleLogin = async (username: string, password?: string) => {
    try {
      const response = await authApi.login(username, password || '');
      setCurrentUser(response.user);
      setIsLoginOpen(false);
      setSelectedMember(response.user);
      setView("PROFILE");
    } catch (error: any) {
      alert(error.message || 'Login failed');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedMember(null);
    setView("HOME");
  };

  const handleUpdateMember = async (updated: Member) => {
    try {
      await membersApi.update(updated.id, updated);
      setMembers((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));

      if (currentUser?.id === updated.id) {
        setCurrentUser(updated);
      }

      setSelectedMember(updated);
    } catch (error) {
      console.error('Failed to update member:', error);
      alert('Failed to update member. Please try again.');
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-x-hidden text-[#EDEDED] bg-[#0A0A0A]">
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-[#C49A48] border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[#A1A1AA] text-sm uppercase tracking-widest">Loading EDTA</p>
          </div>
        </div>
      )}

      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParticleBackground />
        <CursorGlow />
      </div>

      {/* TOP BAR */}
      <div className="absolute top-0 right-0 p-6 z-20 flex items-center gap-4">
        {currentUser ? (
          <div className="flex items-center gap-4 bg-[#18181B]/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/5">
            <button
              onClick={() => {
                setSelectedMember(currentUser);
                setView("PROFILE");
              }}
              className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            >
              <User size={16} className="text-[#C49A48]" />
              <span className="text-sm font-bold">{currentUser.name}</span>
            </button>

            <div className="w-[1px] h-4 bg-white/10"></div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors"
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        ) : (
          view !== "PROFILE" && (
            <Button
              variant="outline"
              onClick={() => setIsLoginOpen(true)}
              className="!py-2 !px-5 !text-xs flex items-center gap-2 font-bold uppercase tracking-wider bg-black/50 backdrop-blur-sm border-white/10"
            >
              <LogIn size={14} /> Member Login
            </Button>
          )
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence mode="wait">
          {view === "HOME" && (
            <MainView key="main" onExplore={handleExplore} />
          )}

          {view === "TEAM" && (
            <TeamView
              key="team"
              members={members}
              onSelectMember={handleSelectMember}
              onBack={handleBackToMain}
            />
          )}

          {view === "PROFILE" && selectedMember && (
            <ProfileView
              key="profile"
              member={selectedMember}
              onBack={handleBackToTeam}
              isEditable={currentUser?.id === selectedMember.id}
              onUpdate={handleUpdateMember}
              onLogout={handleLogout}
            />
          )}
        </AnimatePresence>
      </div>

      {/* LOGIN MODAL */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;
