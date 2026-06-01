import React, { useEffect, useState } from 'react';
import { MapPin, Compass, Diamond, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon in react
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom gem icon
const gemIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2765/2765507.png', // A simple gem icon
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

const MINES = [
  {
    id: 1,
    name: "Mỏ Ngọc Lục Yên",
    location: "Yên Bái",
    type: "Ruby, Sapphire, Spinel",
    desc: "Vùng đất trứ danh tại Việt Nam, sản sinh ra những viên Ruby sao đỏ rực rỡ và Spinel lấp lánh, được thế giới săn lùng.",
    lat: 22.1,
    lng: 104.75,
    coords: "22°06'N 104°45'E",
    color: "from-red-500 to-red-800"
  },
  {
    id: 2,
    name: "Mỏ Ngọc Yên Thế",
    location: "Lục Yên - Yên Bái",
    type: "Huyết Bồ Câu (Ruby), Spinel",
    desc: "Chợ ngọc và các bãi đào Yên Thế nổi tiếng là trái tim của thủ phủ đá quý Lục Yên, nguồn cung cấp ngọc quý lớn nhất của vùng.",
    lat: 22.0833,
    lng: 104.7667,
    coords: "22°05'N 104°46'E",
    color: "from-pink-600 to-red-600"
  },
  {
    id: 3,
    name: "Mỏ Quỳ Châu",
    location: "Nghệ An",
    type: "Ruby, Sapphire, Thạch Anh",
    desc: "Bãi sa khoáng nổi tiếng một thời, nơi từng xuất hiện những viên Ruby khối lượng khủng và chất lượng cao.",
    lat: 19.5,
    lng: 105.0833,
    coords: "19°30'N 105°05'E",
    color: "from-blue-600 to-indigo-900"
  },
  {
    id: 4,
    name: "Đắk Nông (Mỏ Bauxite & Bán Quý)",
    location: "Tây Nguyên",
    type: "Sapphire, Peridot",
    desc: "Tây Nguyên chứa đựng nhiều khoáng sản đá quý xen lẫn trong bazan cổ, nổi tiếng với thạch anh lam và peridot lục.",
    lat: 12.0167,
    lng: 107.8167,
    coords: "12°01'N 107°49'E",
    color: "from-emerald-500 to-green-800"
  }
];

export function GemstoneMap() {
  const [activeMine, setActiveMine] = useState(MINES[0]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-12">
      <div className="text-center mb-8">
         <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex p-4 rounded-full bg-emerald-900/40 text-emerald-400 mb-6 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <Compass size={36} />
         </motion.div>
         <h2 className="text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600 mb-4 tracking-wider">Bản Đồ Địa Chất Đá Quý</h2>
         <p className="text-[#a0a0a0] max-w-2xl mx-auto text-sm">Khám phá vị trí các mỏ ngọc học trứ danh trên dải đất hình chữ S và thông tin địa chất đi kèm.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Interactive Map */}
        <div className="lg:col-span-2 glass-panel rounded-[2.5rem] border border-white/10 overflow-hidden bg-black/40 h-[600px] shadow-2xl relative">
            <div className="absolute top-4 left-4 z-[400] bg-black/80 backdrop-blur border border-white/10 p-3 rounded-2xl pointer-events-none">
              <span className="text-xs uppercase font-bold text-[#E2C073] flex items-center gap-2"><MapPin size={14}/> GPS Tracking Active</span>
            </div>
            <MapContainer 
                center={[16.047079, 108.206230]} 
                zoom={5} 
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', zIndex: 1 }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors | <a href="https://carto.com/">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                
                {MINES.map(mine => (
                  <Marker 
                    key={mine.id} 
                    position={[mine.lat, mine.lng]} 
                    icon={gemIcon}
                    eventHandlers={{
                      click: () => setActiveMine(mine),
                    }}
                  >
                    <Popup className="custom-popup">
                       <div className="text-black font-sans">
                         <h3 className="font-bold text-base border-b pb-1 mb-1 font-serif">{mine.name}</h3>
                         <p className="text-xs text-gray-700">{mine.location}</p>
                       </div>
                    </Popup>
                  </Marker>
                ))}
            </MapContainer>
        </div>

        {/* Info Panel */}
        <div className="flex flex-col gap-6">
            <motion.div 
               key={activeMine.id}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-[#0a0a0a]/80 border border-white/10 backdrop-blur-md rounded-3xl p-8 flex-1 relative overflow-hidden"
            >
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${activeMine.color} rounded-full blur-[90px] opacity-20 pointer-events-none`}></div>
                
                <h3 className="text-3xl font-serif text-white font-bold mb-2 leading-tight">{activeMine.name}</h3>
                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs uppercase tracking-widest text-[#E2C073] font-bold mb-8">
                   {activeMine.location}
                </span>

                <div className="space-y-6">
                   <div>
                       <div className="flex items-center gap-2 mb-2">
                           <Info size={16} className="text-gray-400" />
                           <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Đặc điểm khoáng chất</span>
                       </div>
                       <p className="text-sm text-gray-300 leading-relaxed min-h-[100px]">{activeMine.desc}</p>
                   </div>

                   <hr className="border-white/5" />

                   <div>
                       <span className="text-[10px] uppercase font-bold text-gray-500 tracking-widest block mb-2">Thông số khai thác</span>
                       <div className="space-y-3">
                           <div className="flex justify-between items-center bg-white/5 rounded-xl p-3">
                               <span className="text-xs text-gray-400">Toạ độ Vĩ/Kinh</span>
                               <span className="text-xs font-mono text-white">{activeMine.coords}</span>
                           </div>
                           <div className="flex justify-between items-center bg-white/5 rounded-xl p-3">
                               <span className="text-xs text-gray-400">Loại ngọc</span>
                               <span className="text-xs font-bold text-[#DC143C] flex items-center gap-1.5 whitespace-nowrap overflow-hidden text-ellipsis"><Diamond size={12}/> {activeMine.type}</span>
                           </div>
                       </div>
                   </div>
                </div>
            </motion.div>

            <div className="bg-[#050505] border border-white/5 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <h4 className="text-sm font-bold text-white mb-2 uppercase tracking-wider flex items-center gap-2"><MapPin size={16} className="text-[#E2C073]" /> Lựa chọn điểm đến</h4>
                <p className="text-xs text-gray-500 mb-4">Click vào các mỏ địa chất trên bản đồ để xem chi tiết thông số.</p>
                <div className="flex flex-wrap gap-2 relative z-10">
                   {MINES.map(mine => (
                       <button 
                         key={mine.id}
                         onClick={() => setActiveMine(mine)}
                         className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${activeMine.id === mine.id ? 'bg-[#E2C073]/20 border-[#E2C073]/50 text-[#E2C073]' : 'bg-transparent border-white/10 text-gray-400 hover:border-white/30'}`}
                       >
                           {mine.name}
                       </button>
                   ))}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}

