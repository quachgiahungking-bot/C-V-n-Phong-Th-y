import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, Upload, Loader2, Info, ChevronRight, Share2, Copy, Download, Facebook } from 'lucide-react';

interface ScanResult {
  stoneType: string;
  origin: string;
  grade: string;
  details: string;
}

export function Scanner() {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (file) {
       if (file.size > 5 * 1024 * 1024) {
         setError("Kích thước ảnh quá lớn (Tối đa 5MB)");
         return;
       }
       const reader = new FileReader();
       reader.onloadend = () => setImage(reader.result as string);
       reader.readAsDataURL(file);
       setResult(null);
       setError(null);
     }
  };

  const performScan = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: image.split(',')[1] || image })
      });
      if (!res.ok) throw new Error("Gặp lỗi trong quá trình quét ảnh.");
      const data = await res.json();
      setResult(data);
    } catch(err:any) {
      setError(err.message || "Không thể phân tích ảnh.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      const text = `Kết Quả Giám Định THE KING GEMS:\n- Loại Đá: ${result.stoneType}\n- Tính Chất: ${result.origin}\n- Phân Cấp: ${result.grade}\n- Chi Tiết: ${result.details}`;
      navigator.clipboard.writeText(text);
      alert("Đã copy đánh giá vào khay nhớ tạm!");
    }
  };

  const handleDownload = () => {
     if (result) {
        const text = `Kết Quả Giám Định THE KING GEMS:\n\n- Loại Đá: ${result.stoneType}\n- Tính Chất: ${result.origin}\n- Phân Cấp: ${result.grade}\n- Chi Tiết: ${result.details}`;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'scan_da_quy.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
     }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12">
      <div className="text-center mb-10">
         <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex p-4 rounded-full bg-[#E2C073]/10 text-[#E2C073] mb-6 border border-[#E2C073]/30">
            <Scan size={36} />
         </motion.div>
         <h2 className="text-4xl font-serif font-bold text-[#E2C073] mb-4">Mắt Thần Giám Định AI (Alpha)</h2>
         <p className="text-[#a0a0a0] max-w-2xl mx-auto text-sm">Hệ thống thị giác máy tính phân tích cấu trúc tinh thể, nhận diện đá quý độc quyền từ hệ thống The King Gems.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="glass-panel p-8 rounded-[2rem] border-[#DC143C]/20 flex flex-col items-center justify-center relative min-h-[400px]">
            {image ? (
               <div className="relative w-full h-full min-h-[300px] rounded-2xl overflow-hidden border border-white/10 group">
                  <img src={image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Scanned gem" />
                  {loading && (
                     <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10 text-[#DC143C]">
                        <Scan className="animate-pulse mb-4" size={48} />
                        <span className="text-sm font-bold uppercase tracking-widest text-[#E2C073] animate-pulse">Đang Phân Tích Quang Học...</span>
                        <div className="w-full h-1 bg-[#DC143C]/20 absolute top-1/2 overflow-hidden">
                           <motion.div className="h-full bg-[#DC143C] shadow-[0_0_20px_#DC143C]" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }} />
                        </div>
                     </div>
                  )}
                  {!loading && (
                     <div className="absolute bottom-4 right-4 z-20">
                        <label className="bg-black/80 hover:bg-[#DC143C] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer transition-all border border-white/20">
                           <Upload size={14} className="inline mr-2"/> Đổi Ảnh
                           <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                     </div>
                  )}
               </div>
            ) : (
               <label className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-[#d4af37]/30 hover:border-[#d4af37] rounded-3xl cursor-pointer transition-colors bg-white/5 hover:bg-white/10 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent pointer-events-none"></div>
                 <Upload size={48} className="text-[#d4af37]/50 group-hover:text-[#d4af37] mb-6 transition-colors" />
                 <span className="text-[#a0a0a0] font-medium tracking-wide uppercase text-sm mb-2 group-hover:text-white transition-colors">Tải Ảnh Lên Để Phân Tích</span>
                 <span className="text-xs text-[#555]">Hỗ trợ: JPG, PNG, WEBP (Max 5MB)</span>
                 <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
               </label>
            )}

            {image && !loading && !result && (
               <button onClick={performScan} className="w-full mt-6 bg-[#E2C073] hover:bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-sm">
                 Gửi Tín Hiệu Nhận Diện <ChevronRight size={18}/>
               </button>
            )}

            {error && <p className="text-red-400 mt-4 text-sm bg-red-900/20 p-3 rounded-lg border border-red-500/20 w-full text-center">{error}</p>}
         </div>

         <div className="glass-panel p-8 rounded-[2rem] border-[#E2C073]/20 relative overflow-hidden min-h-[400px]">
            <h3 className="text-[#E2C073] font-serif text-2xl font-bold mb-8 tracking-wide">Kết Quả Giám Định AI</h3>
            
            <AnimatePresence mode="wait">
               {result ? (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                     <div>
                       <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Danh Tính & Dòng Đá</span>
                       <p className="text-xl font-serif text-white font-bold mt-1 text-[#DC143C]">{result.stoneType}</p>
                     </div>
                     <div className="h-[1px] bg-white/10 w-full"></div>
                     <div>
                       <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Tính Chất (Real or Fake)</span>
                       <p className="text-lg font-medium text-[#E2C073] mt-1">{result.origin}</p>
                     </div>
                     <div className="h-[1px] bg-white/10 w-full"></div>
                     <div>
                       <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Phân Cấp Đá (Dự Đoán 4C)</span>
                       <p className="text-gray-300 mt-1 leading-relaxed">{result.grade}</p>
                     </div>
                     <div className="h-[1px] bg-white/10 w-full"></div>
                     <div className="bg-[#DC143C]/5 border border-[#DC143C]/20 p-4 rounded-xl">
                       <span className="text-xs uppercase tracking-widest text-[#DC143C] font-bold flex items-center gap-2 mb-2"><Info size={14}/> Phân Tích Chuyên Sâu</span>
                       <p className="text-[#a0a0a0] text-sm leading-relaxed">{result.details}</p>
                     </div>

                     <div className="flex gap-3 pt-6 border-t border-white/10">
                        <button onClick={handleCopy} className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white flex items-center justify-center gap-2 transition-all">
                          <Copy size={14}/> Copy
                        </button>
                        <button onClick={handleDownload} className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white flex items-center justify-center gap-2 transition-all">
                          <Download size={14}/> Download
                        </button>
                     </div>
                  </motion.div>
               ) : (
                  <div className="h-full flex flex-col items-center justify-center text-[#555] space-y-4 pt-10">
                     <Scan size={64} strokeWidth={1} />
                     <p className="uppercase tracking-widest text-sm font-bold">Chờ Dữ Liệu Thị Giác</p>
                  </div>
               )}
            </AnimatePresence>
         </div>
      </div>
    </div>
  );
}
