import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Markdown from 'react-markdown';
import { Sparkles, Loader2, Gem, Share2, Copy, Facebook, Instagram, Video, Share, Download } from 'lucide-react';
import { ConsultationResult, Gemstone } from '../types';
import { auth, db } from '../lib/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';

export function Consultation() {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Nữ');
  const [goal, setGoal] = useState('Tăng tài lộc');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConsultationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const saveConsultation = async (userId: string, data: ConsultationResult, promptData: string) => {
    try {
      const userRef = doc(db, 'users', userId);
      await setDoc(userRef, { fullName: name, dob, gender, goal, updatedAt: Date.now() }, { merge: true });
      
      await addDoc(collection(db, 'users', userId, 'consultations'), {
        userId,
        result: JSON.stringify(data),
        prompt: promptData,
        createdAt: Date.now()
      });
    } catch (err: any) {
      console.error('Save error: ', err);
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    const promptData = `Họ tên: ${name} | Ngày sinh: ${dob} | Giới tính: ${gender} | Mục tiêu: ${goal}`;

    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, dob, gender, goal })
      });
      
      if (!res.ok) {
         const errData = await res.json().catch(() => ({}));
         throw new Error(errData.details || errData.error || "Gặp lỗi trong quá trình phân tích.");
      }
      
      const data: ConsultationResult = await res.json();

      if (data.consultation && data.gemstones) {
        setResult(data);
        if (auth.currentUser) {
           await saveConsultation(auth.currentUser.uid, data, promptData);
        }
      } else {
        throw new Error("Dữ liệu không hợp lệ.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Hệ thống đang quá tải. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyResult = () => {
    if (result) {
      navigator.clipboard.writeText(result.consultation);
      alert("Đã copy kết quả tư vấn!");
    }
  };

  const handleDownloadResult = () => {
    if (result) {
      const blob = new Blob([result.consultation], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'thien_ban_ngu_hanh_thekinggems.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12">
       <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="glass-panel ruby-border rounded-[2rem] p-8 md:p-12 relative overflow-hidden"
       >
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#DC143C]/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
          
          <h2 className="text-3xl font-serif text-[#DC143C] font-bold mb-8 tracking-wide flex items-center gap-3">
             <Gem className="text-[#E2C073] animate-pulse" /> Thiên Bàn Ngũ Hành
          </h2>

          <form onSubmit={handleAnalyze} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] font-bold text-[#E2C073] mb-3">Họ Tên</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border-b border-[#DC143C]/30 focus:border-[#DC143C] px-4 py-3 text-white focus:outline-none transition-all rounded-t-lg"
                  placeholder="Quách Gia Hưng"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] font-bold text-[#E2C073] mb-3">Ngày Sinh</label>
                <input
                  type="text"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full bg-black/40 border-b border-[#DC143C]/30 focus:border-[#DC143C] px-4 py-3 text-white focus:outline-none transition-all rounded-t-lg"
                  placeholder="DD/MM/YYYY"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] font-bold text-[#E2C073] mb-3">Giới Tính</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-black/40 border-b border-[#DC143C]/30 focus:border-[#DC143C] px-4 py-3 text-white focus:outline-none transition-all appearance-none rounded-t-lg"
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] font-bold text-[#E2C073] mb-3">Mục Tiêu Thu Hút</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-black/40 border-b border-[#DC143C]/30 focus:border-[#DC143C] px-4 py-3 text-[#DC143C] font-semibold focus:outline-none transition-all appearance-none rounded-t-lg"
                >
                  <option value="Tăng tài lộc">Tăng Tài Lộc</option>
                  <option value="Sự nghiệp mạnh">Quyền Lực & Sự Nghiệp</option>
                  <option value="Tình duyên">Tình Duyên & Gia Đạo</option>
                  <option value="Chống năng lượng xấu">Sức Khỏe & Trừ Tà</option>
                </select>
              </div>
            </div>

            <button
               type="submit"
               disabled={loading}
               className="w-full mt-8 bg-gradient-to-r from-[#8a031e] via-[#DC143C] to-[#8a031e] hover:brightness-125 hover:shadow-[0_0_30px_rgba(220,20,60,0.5)] text-white font-bold py-5 rounded-2xl transition-all uppercase tracking-[0.2em] relative overflow-hidden group flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
               {loading ? <><Loader2 className="animate-spin" /> Đang Phân Tích Thiên Bàn...</> : <><Sparkles /> Tra Cứu Tinh Thể Định Mệnh</>}
            </button>
            {error && <p className="text-red-400 text-center mt-4 text-sm font-medium">{error}</p>}
          </form>
       </motion.div>

       <AnimatePresence>
         {result && (
           <motion.div 
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             className="space-y-12"
           >
              <div className="glass-panel ruby-border rounded-[2rem] relative z-10 overflow-hidden">
                 <div className="bg-[#3a0005]/40 border-b border-[#DC143C]/20 px-8 py-4 flex items-center justify-between">
                    <span className="text-xs uppercase font-bold text-[#E2C073] tracking-widest">Hồ Sơ Thiên Bàn</span>
                    <div className="flex gap-2">
                       <button onClick={handleCopyResult} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-all text-[10px] uppercase font-bold tracking-widest"><Copy size={14}/> Copy</button>
                       <button onClick={handleDownloadResult} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg text-gray-300 hover:text-white transition-all text-[10px] uppercase font-bold tracking-widest"><Download size={14}/> Save</button>
                    </div>
                 </div>
                 <div className="p-8 md:p-14 markdown-body text-balance">
                    <Markdown>{result.consultation}</Markdown>
                 </div>
              </div>

              {/* Social Content */}
              {result.socialPost && (
                <div className="glass-panel border-[#E2C073]/30 rounded-2xl p-8 bg-gradient-to-br from-black to-[#3a0005]/20">
                   <h3 className="text-[#E2C073] font-bold uppercase tracking-wider text-sm mb-6 flex items-center gap-3">
                     <Share size={18}/> Kịch Bản Viral Mạng Xã Hội & Lưu Trữ
                   </h3>
                   <div className="bg-black/60 p-6 rounded-xl border border-white/10 mb-6">
                      <p className="text-white whitespace-pre-line">{result.socialPost}</p>
                   </div>
                   <div className="flex flex-wrap gap-4">
                      <button className="flex-1 min-w-[150px] flex items-center justify-center gap-2 bg-[#1877F2]/20 hover:bg-[#1877F2]/40 text-[#1877F2] font-semibold py-3 px-6 rounded-xl transition-all text-xs uppercase tracking-widest"><Facebook size={16}/> Facebook</button>
                      <button className="flex-1 min-w-[150px] flex items-center justify-center gap-2 bg-[#0068FF]/20 hover:bg-[#0068FF]/40 text-[#0068FF] font-semibold py-3 px-6 rounded-xl transition-all text-xs uppercase tracking-widest"><Share2 size={16}/> Đăng Zalo</button>
                      <button className="flex-1 min-w-[150px] flex items-center justify-center gap-2 bg-gradient-to-r from-[#bc2a8d]/20 to-[#fbad50]/20 hover:from-[#bc2a8d]/40 hover:to-[#fbad50]/40 text-[#fbad50] font-semibold py-3 px-6 rounded-xl transition-all text-xs uppercase tracking-widest"><Instagram size={16}/> Instagram</button>
                      <button className="flex-1 min-w-[150px] flex items-center justify-center gap-2 bg-[#00f2fe]/10 hover:bg-[#00f2fe]/20 text-[#00f2fe] font-semibold py-3 px-6 rounded-xl transition-all text-xs uppercase tracking-widest"><Video size={16}/> TikTok</button>
                   </div>
                </div>
              )}
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  );
}
