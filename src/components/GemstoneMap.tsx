import React from 'react';
import { MapPin, Navigation, Compass, Diamond } from 'lucide-react';
import { motion } from 'framer-motion';

const MINES = [
  {
    id: 1,
    name: "Mỏ Ngọc Lục Yên",
    location: "Yên Bái",
    type: "Ruby, Sapphire, Spinel",
    desc: "Vùng đất trứ danh tại Việt Nam, sản sinh ra những viên Ruby sao đỏ rực rỡ và Spinel màu sắc tuyệt lộng lẫy, được thế giới săn lùng cực độ.",
    coords: "22°06'N 104°45'E",
    color: "from-red-500 to-red-800"
  },
  {
    id: 2,
    name: "Mỏ Ngọc Yên Thế",
    location: "Lục Yên - Yên Bái",
    type: "Huyết Bồ Câu (Ruby), Spinel",
    desc: "Chợ ngọc và các bãi đào Yên Thế nổi tiếng là trái tim của thủ phủ đá quý Lục Yên, nguồn cung cấp ngọc quý lớn nhất của vùng.",
    coords: "22°05'N 104°46'E",
    color: "from-pink-600 to-red-600"
  },
  {
    id: 3,
    name: "Hồ Thác Bà - Tân Hương",
    location: "Yên Bái",
    type: "Corundum",
    desc: "Mỏ đá sa khoáng nổi tiếng. Những bãi đào lộ thiên và sâu trong trầm tích mang lại nhiều đá bán quý cũng như Corundum khối lượng lớn.",
    coords: "21°44'N 105°01'E",
    color: "from-blue-600 to-indigo-900"
  }
];

export function GemstoneMap() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-12">
      <div className="text-center mb-16">
         <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex p-4 rounded-full bg-emerald-900/40 text-emerald-400 mb-6 border border-emerald-500/30">
            <Compass size={36} />
         </motion.div>
         <h2 className="text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600 mb-4 tracking-wider">Huyết Mạch Đá Quý Việt Nam</h2>
         <p className="text-[#a0a0a0] max-w-2xl mx-auto text-sm">Bản đồ các mỏ khai thác ngọc học trứ danh trên dải đất hình chữ S.</p>
      </div>

      {/* Abstract Map Visualization */}
      <div className="relative glass-panel rounded-[2.5rem] border border-white/10 p-8 md:p-12 overflow-hidden bg-black/40">
         {/* Background pattern */}
         <div className="absolute inset-0 opacity-[0.03] pattern-grid-lg overlay"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-3xl max-h-[800px] border border-white/5 rounded-full pointer-events-none border-dashed opacity-20"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 max-w-xl max-h-[600px] border border-white/10 rounded-full pointer-events-none opacity-20"></div>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {MINES.map((mine, index) => (
              <motion.div 
                key={mine.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-[#0a0a0a]/80 border border-white/10 backdrop-blur-md rounded-3xl p-8 hover:-translate-y-2 hover:border-white/30 transition-all duration-500 group relative overflow-hidden"
              >
                 <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${mine.color} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none`}></div>
                 
                 <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:bg-white/10 transition-colors">
                       <MapPin size={24} />
                    </div>
                    <div>
                       <h3 className="font-bold text-lg text-white font-serif">{mine.name}</h3>
                       <span className="text-xs uppercase tracking-widest text-[#E2C073] font-bold">{mine.location}</span>
                    </div>
                 </div>

                 <p className="text-sm text-gray-400 leading-relaxed mb-8 min-h-[80px]">{mine.desc}</p>
                 
                 <div className="pt-6 border-t border-white/5">
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Toạ độ vệ tinh</span>
                       <span className="text-xs font-mono text-gray-300">{mine.coords}</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Loại ngọc</span>
                       <span className="text-xs font-bold text-[#E2C073] flex items-center gap-1 justify-end"><Diamond size={10}/> {mine.type}</span>
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}
