import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Loader2, Play, Sparkles, Copy, Smartphone, Monitor } from 'lucide-react';

interface VideoScript {
  title: string;
  hook: string;
  script: { time: string; visual: string; audio: string }[];
  callToAction: string;
  hashtags: string;
}

export function VideoAI() {
  const [topic, setTopic] = useState('Khám phá viên Ruby huyết bồ câu 5 carat');
  const [platform, setPlatform] = useState('TikTok');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VideoScript | null>(null);
  const [error, setError] = useState<string | null>(null);

  const performGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/video-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform })
      });
      if (!res.ok) throw new Error("Gặp lỗi trong quá trình tạo kịch bản.");
      const data = await res.json();
      setResult(data);
    } catch(err:any) {
      setError(err.message || "Không thể tạo kịch bản.");
    } finally {
      setLoading(false);
    }
  };

  const copyScript = () => {
     if (result) {
        const text = `KỊCH BẢN VIDEO [${platform}]\n\nTIÊU ĐỀ: ${result.title}\nHOOK: ${result.hook}\n\nKỊCH BẢN:\n${result.script.map(s => `[${s.time}] Hình: ${s.visual}\nThoại/Nhạc: ${s.audio}`).join('\n\n')}\n\nCTA: ${result.callToAction}\nHASHTAG: ${result.hashtags}`;
        navigator.clipboard.writeText(text);
        alert("Đã copy kịch bản!");
     }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12">
      <div className="text-center mb-10">
         <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex p-4 rounded-full bg-[#1877F2]/10 text-[#1877F2] mb-6 border border-[#1877F2]/30">
            <Video size={36} />
         </motion.div>
         <h2 className="text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#1877F2] to-[#00f2fe] mb-4">Video Creator Studio</h2>
         <p className="text-[#a0a0a0] max-w-2xl mx-auto text-sm">Cỗ máy AI tạo kịch bản video viral sang trọng dành riêng cho mảng trang sức đá quý cao cấp.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="md:col-span-1 glass-panel p-8 rounded-[2rem] border-white/10 flex flex-col h-fit">
            <form onSubmit={performGenerate} className="space-y-6">
               <div>
                 <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Sản Phẩm / Chủ Đề</label>
                 <textarea
                   value={topic}
                   onChange={e => setTopic(e.target.value)}
                   className="w-full bg-black/40 border-b border-white/20 focus:border-[#1877F2] px-4 py-3 text-white focus:outline-none transition-all rounded-t-lg min-h-[120px] resize-none"
                   placeholder="Nhập thông tin sản phẩm muốn làm video..."
                   required
                 />
               </div>
               <div>
                 <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">Định Dạng (Nền Tảng)</label>
                 <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setPlatform('TikTok')} className={`py-4 rounded-xl flex flex-col items-center gap-2 border transition-all ${platform === 'TikTok' ? 'border-[#00f2fe] bg-[#00f2fe]/10 text-[#00f2fe]' : 'border-white/10 text-gray-500 hover:text-white hover:bg-white/5'}`}>
                      <Smartphone size={24}/> TikTok
                    </button>
                    <button type="button" onClick={() => setPlatform('Luxury Ad (Ngang)')} className={`py-4 rounded-xl flex flex-col items-center gap-2 border transition-all ${platform === 'Luxury Ad (Ngang)' ? 'border-[#E2C073] bg-[#E2C073]/10 text-[#E2C073]' : 'border-white/10 text-gray-500 hover:text-white hover:bg-white/5'}`}>
                      <Monitor size={24}/> FB Ad
                    </button>
                 </div>
               </div>
               
               <button type="submit" disabled={loading} className="w-full bg-[#1877F2] hover:bg-[#1877F2]/80 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-xs mt-4">
                  {loading ? <><Loader2 size={16} className="animate-spin"/> Sản xuất kịch bản...</> : <><Sparkles size={16}/> Khởi tạo Viral Video</>}
               </button>
            </form>
         </div>

         <div className="md:col-span-2 glass-panel p-8 md:p-10 rounded-[2rem] border-white/10 relative overflow-hidden min-h-[500px]">
            <AnimatePresence mode="wait">
               {result ? (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                     <div className="flex items-start justify-between border-b border-white/10 pb-6">
                        <div>
                           <span className="bg-[#1877F2]/20 text-[#1877F2] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#1877F2]/30">{platform} Script</span>
                           <h3 className="text-2xl font-bold text-white mt-4">{result.title}</h3>
                        </div>
                        <button onClick={copyScript} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"><Copy size={16}/></button>
                     </div>

                     <div className="bg-[#DC143C]/10 border border-[#DC143C]/20 p-5 rounded-xl border-l-[4px] border-l-[#DC143C]">
                        <span className="text-[10px] uppercase font-bold text-[#DC143C] tracking-widest mb-1 block">The Hook (0-3s)</span>
                        <p className="font-medium text-white italic">"{result.hook}"</p>
                     </div>

                     <div className="space-y-4">
                        <span className="text-xs uppercase font-bold text-gray-400 tracking-widest">Chi Tiết Cảnh Quay</span>
                        {result.script.map((scene, i) => (
                          <div key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-6 bg-black/40 p-5 rounded-xl border border-white/5">
                            <div className="sm:w-20 shrink-0 text-[#E2C073] font-mono text-xs font-bold pt-1">{scene.time}</div>
                            <div className="flex-1 space-y-3">
                               <div>
                                  <span className="text-[10px] uppercase text-gray-500 font-bold block mb-1">Góc Quay (Visual)</span>
                                  <p className="text-sm text-gray-300">{scene.visual}</p>
                               </div>
                               <div>
                                  <span className="text-[10px] uppercase text-gray-500 font-bold block mb-1">Âm Thanh/Thoại (Audio)</span>
                                  <p className="text-sm text-[#00f2fe] font-medium">{scene.audio}</p>
                               </div>
                            </div>
                          </div>
                        ))}
                     </div>

                     <div className="bg-[#00f2fe]/5 border border-[#00f2fe]/20 p-5 rounded-xl text-center">
                        <span className="text-[10px] uppercase font-bold text-[#00f2fe] tracking-widest mb-2 block">Call to Action</span>
                        <p className="text-white font-bold text-lg">{result.callToAction}</p>
                     </div>

                     <div className="text-xs text-gray-500 font-mono text-center break-words">{result.hashtags}</div>
                  </motion.div>
               ) : (
                  <div className="h-full flex flex-col items-center justify-center text-[#555] space-y-4 absolute inset-0">
                     <Play size={64} strokeWidth={1} className="ml-2" />
                     <p className="uppercase tracking-widest text-sm font-bold max-w-[200px] text-center leading-relaxed">Studio kịch bản đang chờ lệnh</p>
                  </div>
               )}
            </AnimatePresence>
         </div>
      </div>
    </div>
  );
}
