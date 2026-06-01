import React, { useState } from 'react';
import { AuthProvider } from './components/FirebaseProvider';
import { Nav } from './components/Nav';
import { Consultation } from './components/Consultation';
import { RubyVIP } from './components/RubyVIP';
import { Scanner } from './components/Scanner';
import { VideoAI } from './components/VideoAI';
import { GemstoneMap } from './components/GemstoneMap';
import { DailyHoroscope } from './components/DailyHoroscope';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function HomeLanding({ setActiveTab }: { setActiveTab: (t: string) => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 pointer-events-none mix-blend-luminosity"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505] pointer-events-none"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DC143C]/30 bg-[#DC143C]/5 text-[#DC143C] text-xs font-bold uppercase tracking-widest mb-8">
           <Sparkles size={14} /> AI Feng Shui Master
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif text-white font-bold tracking-tighter mb-6 leading-tight drop-shadow-2xl">
          THIÊN BÀN <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-[#DC143C] to-red-900">ĐÁ QUÝ</span>
        </h1>
        
        <p className="text-[#a0a0a0] max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-12">
          Hệ thống AI phân tích bát tự tứ trụ, thiên can địa chi chuyên sâu. 
          Kiến tạo năng lượng thu hút tài lộc, danh vọng và tình duyên thông qua Cố Vấn Đá Quý Phong Thủy thuật toán độc quyền.
        </p>

        <button 
          onClick={() => setActiveTab('CONSULT')}
          className="bg-white text-black hover:bg-[#E2C073] px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-sm flex items-center gap-3 transition-all mx-auto group shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(226,192,115,0.3)] mb-16"
        >
           Khai Mở Bản Mệnh <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18}/>
        </button>

        <DailyHoroscope />
      </motion.div>
    </div>
  );
}

function MainLayout() {
  const [activeTab, setActiveTab] = useState('HOME');

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 relative min-h-screen">
      <Nav activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto mt-4 relative z-10">
         <AnimatePresence mode="wait">
            <motion.div
               key={activeTab}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.4 }}
            >
               {activeTab === 'HOME' && <HomeLanding setActiveTab={setActiveTab} />}
               {activeTab === 'CONSULT' && <Consultation />}
               {activeTab === 'SCAN' && <Scanner />}
               {activeTab === 'MAP' && <GemstoneMap />}
               {activeTab === 'VIDEO' && <VideoAI />}
               {activeTab === 'RUBY_VIP' && <RubyVIP />}
               {activeTab === 'KNOWLEDGE' && (
                  <div className="text-center py-32 text-[#a0a0a0] font-serif italic text-xl">
                     Học viện kiến thức đang được cập nhật...
                  </div>
               )}
            </motion.div>
         </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
