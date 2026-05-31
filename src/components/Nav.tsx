import React from 'react';
import { useAuth } from './FirebaseProvider';
import { Gem, LogIn, LogOut, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export function Nav({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) {
  const { user, signInGoogle, logOut } = useAuth();

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#DC143C]/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* BRAND */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setActiveTab('HOME')}
        >
          <div className="p-2 bg-[#DC143C]/10 rounded-full border border-[#DC143C]/30 text-[#DC143C] group-hover:bg-[#DC143C] group-hover:text-black transition-all">
             <Gem size={20} />
          </div>
          <div>
            <h1 className="text-white font-serif font-bold text-lg tracking-[0.2em] uppercase">The King Gems</h1>
            <p className="text-[#DC143C] text-[9px] uppercase tracking-[0.3em] font-semibold">AI Feng Shui Engine</p>
          </div>
        </div>

        {/* TABS (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
           {[
             { id: 'CONSULT', label: 'Cố Vấn AI' },
             { id: 'SCAN', label: 'AI Scan' },
             { id: 'RUBY_VIP', label: 'Ruby King' },
             { id: 'MAP', label: 'Bản Đồ Mỏ' },
             { id: 'VIDEO', label: 'AI Video' },
             { id: 'KNOWLEDGE', label: 'Học Viện' }
           ].map(tab => (
             <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs uppercase tracking-widest font-bold transition-all relative ${activeTab === tab.id ? 'text-[#E2C073]' : 'text-gray-500 hover:text-white'}`}
             >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="navIndicator" className="absolute -bottom-6 left-0 right-0 h-[2px] bg-[#E2C073]" />
                )}
             </button>
           ))}
        </div>

        {/* AUTH */}
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-xs text-[#a0a0a0] font-medium tracking-wide">
                Kính chào, <strong className="text-white">{user.displayName || user.email}</strong>
              </span>
              <button 
                onClick={logOut}
                className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#DC143C] rounded-full transition-all"
                title="Đăng xuất"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button 
              onClick={signInGoogle}
              className="bg-[#DC143C]/10 hover:bg-[#DC143C]/20 border border-[#DC143C]/50 text-[#DC143C] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all"
            >
              <LogIn size={14} /> VIP Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
