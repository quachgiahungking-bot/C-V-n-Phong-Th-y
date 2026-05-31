import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles, AlertTriangle } from 'lucide-react';

const RUBIES = [
  {
    name: "Huyết Bồ Câu (Pigeon Blood)",
    origin: "Myanmar (Burma)",
    desc: "Sắc đỏ rực rỡ mang dải phổ quang tinh khiết nhất. Biểu tượng tối cao của quyền hạn và dòng dõi hoàng gia.",
    energy: "Kích hoạt luân xa gốc mạnh mẽ, thu hút vượng khí, tài lộc đỉnh cao.",
    rarity: "Cực Hiếm",
    tag: "KING",
    color: "from-red-600 to-red-900"
  },
  {
    name: "Ruby Sao Huyền Bí (Star Ruby)",
    origin: "Sri Lanka / Myanmar",
    desc: "Hiện tượng quang học hiếm gặp tạo ra nến sao sáu cánh kỳ diệu chạy dọc trên bề mặt.",
    energy: "Kết nối tâm linh sâu sắc, bảo vệ năng lượng bản thể, định hướng tầm nhìn.",
    rarity: "Hiếm",
    tag: "LEGEND",
    color: "from-pink-600 to-red-800"
  },
  {
    name: "Ruby Mozambique",
    origin: "Nam Phi",
    desc: "Dòng Ruby hiện đại với độ trong suốt cực cao và màu đỏ base cam sang trọng.",
    energy: "Phá vỡ bế tắc rào cản, thúc đẩy sự nghiệp kinh doanh bứt phá mạnh mẽ.",
    rarity: "Quý giá",
    tag: "PREMIUM",
    color: "from-red-500 to-red-700"
  }
];

export function RubyVIP() {
  return (
    <div className="w-full max-w-6xl mx-auto py-12">
      <div className="text-center mb-20">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center justify-center p-6 rounded-full bg-gradient-to-br from-[#DC143C]/20 to-black border border-[#DC143C]/50 text-[#DC143C] mb-8 relative ruby-glow"
        >
          <Crown size={48} strokeWidth={1} />
        </motion.div>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-[#DC143C] to-red-900 tracking-tighter mb-6"
        >
          THE KING OF GEMS
        </motion.h1>
        <p className="text-[#E2C073] uppercase tracking-[0.3em] font-semibold text-sm md:text-base max-w-2xl mx-auto">
          "Giọt máu hoàng gia - Biểu tượng quyền lực trường tồn"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {RUBIES.map((ruby, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#DC143C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-xl pointer-events-none"></div>
            
            <div className="relative glass-panel ruby-border rounded-3xl overflow-hidden h-full flex flex-col hover:-translate-y-4 transition-transform duration-500 z-10">
              <div className={`h-64 w-full bg-gradient-to-br ${ruby.color} opacity-20 relative flex items-center justify-center overflow-hidden`}>
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                   className="absolute w-[150%] h-[150%] bg-[#DC143C] mix-blend-overlay blur-3xl opacity-30" 
                 />
                 <Crown size={40} className="text-white/50 z-10 mix-blend-overlay" />
                 <div className="absolute inset-0 bg-black/40"></div>
                 
                 <span className="absolute top-4 right-4 bg-black/80 text-[#E2C073] text-xs font-bold uppercase tracking-widest px-4 py-2 border border-[#E2C073]/30 rounded-full flex items-center gap-2 backdrop-blur-md">
                    <Sparkles size={12}/> {ruby.tag}
                 </span>
              </div>
              
              <div className="p-8 flex flex-col grow">
                <h3 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-[#DC143C] transition-colors">{ruby.name}</h3>
                <p className="text-[#E2C073] text-xs uppercase tracking-widest font-semibold mb-6">Mỏ: {ruby.origin}</p>
                
                <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">{ruby.desc}</p>
                
                <div className="mt-auto">
                  <div className="bg-[#1a0505] border border-[#DC143C]/20 rounded-xl p-4 mb-4">
                    <h4 className="text-[#DC143C] text-xs uppercase font-bold tracking-widest mb-2">Thạch Lực (Energy)</h4>
                    <p className="text-[#d1d1d1] text-xs leading-relaxed">{ruby.energy}</p>
                  </div>
                  <div className="flex justify-between items-center text-xs uppercase font-bold tracking-widest mt-6 pt-6 border-t border-white/5">
                    <span className="text-gray-500">Độ Hiếm</span>
                    <span className="text-[#E2C073]">{ruby.rarity}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 p-8 md:p-12 glass-panel border-[#E2C073]/30 rounded-3xl flex flex-col md:flex-row items-center gap-10">
         <div className="p-6 bg-black/50 rounded-full border border-[#E2C073]/20 text-[#E2C073]">
           <AlertTriangle size={32} />
         </div>
         <div>
            <h3 className="text-2xl font-serif text-[#E2C073] mb-4">Tuyệt Mật Ngũ Hành Về Ruby</h3>
            <p className="text-[#a0a0a0] leading-relaxed max-w-3xl">
              Nhiều người lầm tưởng "Mệnh Hỏa mới đeo được hóa đỏ (Ruby)". Đây là khái niệm cổ hủ. Ruby là Vua của đá quý, mang năng lượng Dương Hỏa cực mạnh. Người mệnh Thủy (khi cần danh vọng), người mệnh Kim (khi cần quyền lực lãnh đạo) hoàn toàn có thể sử dụng Ruby dạng điểm xuyết nếu được phối hợp đúng Cung Mệnh và Bát Tự. 
            </p>
         </div>
      </div>
    </div>
  );
}
