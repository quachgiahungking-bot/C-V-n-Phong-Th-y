import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Moon, Sun, Star, Loader2 } from 'lucide-react';

const ZODIAC_SIGNS = [
  "Bạch Dương (Aries)",
  "Kim Ngưu (Taurus)",
  "Song Tử (Gemini)",
  "Cự Giải (Cancer)",
  "Sư Tử (Leo)",
  "Xử Nữ (Virgo)",
  "Thiên Bình (Libra)",
  "Bọ Cạp (Scorpio)",
  "Nhân Mã (Sagittarius)",
  "Ma Kết (Capricorn)",
  "Bảo Bình (Aquarius)",
  "Song Ngư (Pisces)"
];

export function DailyHoroscope() {
  const [dob, setDob] = useState('');
  const [sign, setSign] = useState(ZODIAC_SIGNS[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{horoscope: string, luckyColor: string, gemstone: string} | null>(null);

  const fetchHoroscope = async () => {
    if (!dob) return;
    setLoading(true);
    try {
      const res = await fetch('/api/horoscope', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dob, sign })
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-16 text-left">
      <div className="glass-panel rounded-[2rem] p-8 border border-white/10 relative overflow-hidden bg-black/40 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-purple-800/20 rounded-full blur-[80px] pointer-events-none"></div>
        
        <h3 className="text-2xl font-serif text-white mb-6 flex items-center gap-3">
          <Moon className="text-indigo-400" />
          Thông Điệp Vũ Trụ Hàng Ngày
        </h3>

        {!result ? (
          <div className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold block">Ngày Sinh</label>
                <input 
                  type="date" 
                  value={dob}
                  onChange={e => setDob(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E2C073] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-gray-500 font-bold block">Cung Hoàng Đạo</label>
                <select 
                  value={sign}
                  onChange={e => setSign(e.target.value)}
                  className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#E2C073] transition-colors appearance-none"
                >
                  {ZODIAC_SIGNS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <button
              onClick={fetchHoroscope}
              disabled={loading || !dob}
              className="w-full bg-gradient-to-r from-indigo-900 to-purple-900 hover:from-indigo-800 hover:to-purple-800 text-white rounded-xl py-4 font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-white/10"
            >
              {loading ? <Loader2 className="animate-spin" size={16} /> : <Star size={16} />}
              Đọc Trải Bài Năng Lượng
            </button>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 space-y-6"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <p className="text-gray-300 text-sm leading-relaxed italic border-l-2 border-indigo-500 pl-4">
                  "{result.horoscope}"
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <span className="text-[10px] uppercase text-gray-500 tracking-widest block mb-1">Màu May Mắn</span>
                  <span className="text-sm text-indigo-300 font-bold">{result.luckyColor}</span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <span className="text-[10px] uppercase text-gray-500 tracking-widest block mb-1">Đá Quý Hộ Mệnh</span>
                  <span className="text-sm text-[#E2C073] font-bold">{result.gemstone}</span>
                </div>
              </div>

              <button
                onClick={() => setResult(null)}
                className="text-xs text-gray-500 hover:text-white uppercase tracking-widest underline decoration-white/30 underline-offset-4"
              >
                Tra Cứu Lại
              </button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}
