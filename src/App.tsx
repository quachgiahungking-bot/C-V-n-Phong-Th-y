import { useState } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import Markdown from 'react-markdown';
import { Sparkles, Loader2, Gem, Image as ImageIcon, Share2, Copy, Download, CheckCircle2, X, Info } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Gemstone {
  name: string;
  image_prompt: string;
  history: string;
  properties: string;
  sources: string;
  care: string;
}

interface AnalysisResult {
  consultation: string;
  gemstones: Gemstone[];
}

function ShareActionBar({ resultContent }: { resultContent: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Cố Vấn Đá Quý Phong Thuỷ - THEKINGGEMS',
          text: 'Khám phá tinh thể định mệnh dựa trên bản mệnh của bạn từ THEKINGGEMS:',
          url: window.location.href,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownload = () => {
    const blob = new Blob([resultContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ket_qua_tu_van_thekinggems.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full">
      <button 
        type="button"
        onClick={handleShare}
        className="flex-1 bg-[#1a1a1a]/80 hover:bg-[#2a2a2a] border border-[#d4af37]/30 hover:border-[#d4af37]/80 text-[#E2C073] py-4 px-4 rounded-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-[11px] sm:text-xs font-bold shadow-lg"
      >
        <Share2 size={18} /> Chia Sẻ
      </button>
      <button 
        type="button"
        onClick={handleCopyLink}
        className="flex-1 bg-[#1a1a1a]/80 hover:bg-[#2a2a2a] border border-[#d4af37]/30 hover:border-[#d4af37]/80 text-[#E2C073] py-4 px-4 rounded-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-[11px] sm:text-xs font-bold shadow-lg"
      >
        {copied ? <CheckCircle2 size={18} className="text-green-400" /> : <Copy size={18} />}
        {copied ? 'Đã Sao Chép' : 'Copy Link'}
      </button>
      <button 
        type="button"
        onClick={handleDownload}
        className="flex-1 bg-[#1a1a1a]/80 hover:bg-[#2a2a2a] border border-[#d4af37]/30 hover:border-[#d4af37]/80 text-[#E2C073] py-4 px-4 rounded-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest text-[11px] sm:text-xs font-bold shadow-lg"
      >
        <Download size={18} /> Lưu Kết Quả
      </button>
    </div>
  );
}

function GemstoneCard({ gemstone }: { gemstone: Gemstone }) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const generateImage = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: gemstone.image_prompt }],
        },
      });
      let base64 = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          base64 = part.inlineData.data;
          break;
        }
      }
      if (base64) {
        setImageUrl(`data:image/png;base64,${base64}`);
      } else {
        setError('Không thể tạo ảnh. Vui lòng thử lại.');
      }
    } catch (err: any) {
      setError(err?.message || 'Lỗi tạo ảnh. Hệ thống ưu tiên VIP đang quá tải.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div 
        className="bg-black/60 border border-[#d4af37]/30 rounded-2xl p-5 flex flex-col gap-4 shadow-lg backdrop-blur-sm hover:border-[#d4af37]/60 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#d4af37]/10 transition-all duration-500 cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#d4af37]/10 rounded-full border border-[#d4af37]/20">
            <Gem size={20} className="text-[#E2C073]" />
          </div>
          <h4 className="text-[#E2C073] font-serif text-xl font-bold tracking-wide">{gemstone.name}</h4>
        </div>
        
        {imageUrl ? (
          <div className="relative group overflow-hidden rounded-xl border border-[#d4af37]/20">
            <img src={imageUrl} alt={gemstone.name} referrerPolicy="no-referrer" className="w-full h-auto aspect-square object-cover shadow-md transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-[#d4af37] font-semibold tracking-wider text-sm border border-[#d4af37] px-4 py-2 rounded-full backdrop-blur-md">Premium Quality</span>
            </div>
          </div>
        ) : (
          <div className="w-full aspect-square bg-[#0a0a0a]/50 rounded-xl border border-white/5 flex items-center justify-center flex-col gap-3 p-6 text-center shadow-inner">
              {loading ? (
                  <>
                    <Loader2 size={36} className="animate-spin text-[#d4af37]" />
                    <p className="text-[#a0a0a0] text-xs font-medium tracking-wide">Đang chế tác hình ảnh...</p>
                  </>
              ) : (
                  <>
                    <ImageIcon size={36} className="text-[#444]" strokeWidth={1} />
                    <p className="text-[#777] text-xs leading-relaxed max-w-[200px]">Trải nghiệm hình ảnh chân thực được tái tạo bởi AI dành riêng cho VIP.</p>
                  </>
              )}
              {error && <p className="text-red-400/90 text-xs mt-2 border border-red-500/20 bg-red-900/10 px-3 py-1.5 rounded-lg">{error}</p>}
          </div>
        )}

        <div className="flex flex-col gap-2 w-full mt-auto pt-2" onClick={(e) => e.stopPropagation()}>
           {(!imageUrl && !loading) && (
              <button onClick={(e) => { e.stopPropagation(); generateImage(); }} className="w-full bg-gradient-to-r from-[#bf953f] via-[#b38728] to-[#aa771c] text-black text-sm font-bold py-3 px-4 rounded-xl hover:brightness-110 flex items-center justify-center gap-2 shadow-lg shadow-[#d4af37]/10 transition-all uppercase tracking-wider">
                <Sparkles size={16} /> Xem Ảnh AI (VIP)
              </button>
           )}
           <button onClick={() => setShowModal(true)} className="w-full bg-white/5 border border-white/10 text-[#bbb] hover:text-[#E2C073] hover:border-[#E2C073]/30 text-xs font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
             <Info size={14} /> TÌM HIỂU CHI TIẾT
           </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6" onClick={(e) => { e.stopPropagation(); setShowModal(false); }}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md"></div>
          
          <div 
            className="relative bg-[#0d0d0d] border border-[#d4af37]/30 rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-[#d4af37]/10 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 text-[#a0a0a0] hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
              {imageUrl ? (
                <div className="w-full md:w-1/3 shrink-0 rounded-2xl overflow-hidden border border-[#d4af37]/20 shadow-lg">
                  <img src={imageUrl} alt={gemstone.name} referrerPolicy="no-referrer" className="w-full h-auto aspect-square object-cover" />
                </div>
              ) : (
                <div className="w-full md:w-1/3 aspect-square bg-[#1a1a1a] rounded-2xl border border-white/5 flex items-center justify-center text-[#444]">
                  <Gem size={48} strokeWidth={1} />
                </div>
              )}
              
              <div className="w-full">
                <h3 className="text-[#E2C073] font-serif text-3xl font-bold tracking-wide mb-6">{gemstone.name}</h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                       <span className="w-4 h-[1px] bg-[#d4af37]"></span> Lịch sử & Nguồn gốc
                    </h4>
                    <p className="text-[#a0a0a0] text-sm leading-relaxed">{gemstone.history}</p>
                  </div>

                  <div>
                    <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                       <span className="w-4 h-[1px] bg-[#d4af37]"></span> Tính chất Phong Thuỷ
                    </h4>
                    <p className="text-[#a0a0a0] text-sm leading-relaxed">{gemstone.properties}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                         <span className="w-4 h-[1px] bg-[#d4af37]"></span> Khai thác
                      </h4>
                      <p className="text-[#a0a0a0] text-sm leading-relaxed">{gemstone.sources}</p>
                    </div>

                    <div>
                      <h4 className="text-white text-xs uppercase tracking-widest font-bold mb-2 flex items-center gap-2">
                         <span className="w-4 h-[1px] bg-[#d4af37]"></span> Bảo quản
                      </h4>
                      <p className="text-[#a0a0a0] text-sm leading-relaxed">{gemstone.care}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Nữ');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const prompt = `
Bạn là một chuyên gia cao cấp về đá quý (Gemologist) và bậc thầy phong thủy năng lượng. 
Nhiệm vụ của bạn là phân tích ngày tháng năm sinh và giới tính để đưa ra tư vấn chính xác nhất về trang sức đá quý.

Ngày sinh: ${dob} | Giới tính: ${gender}

Yêu cầu nội dung (BẮT BUỘC TUÂN THỦ NGHIÊM NGẶT):
1. **Tổng quan mệnh lý:** (Sử dụng H2: ## 1. Phân tích bản mệnh). Ngắn gọn về tính cách, bản mệnh, ngũ hành, cung phi.
2. **Màu sắc may mắn:** (Sử dụng H2: ## 2. Màu sắc & Đá quý phù hợp). Màu tương sinh, tương hợp thu hút tài lộc.
3. **Loại đá quý định mệnh (Phân cấp tài chính):** Nằm trong mục 2. Chia 2 nhóm:
   - **Đá quý cao cấp/xa xỉ:** 2-3 loại (vd: Kim cương, Ruby, Sapphire...). In đậm tên đá.
   - **Đá bán quý/phổ thông (Giá phải chăng):** Đề xuất cụ thể 2-3 loại. In đậm tên đá và nêu bật lợi ích phong thủy chuyên biệt (vd: Thạch anh tóc vàng hút tài lộc, Mã não đỏ tiếp sinh khí, Topaz xanh mang bình an...).
4. **Giá trị & Năng lượng:** (Sử dụng H2: ## 3. Giá trị và Năng lượng tâm linh).
5. **Lời khuyên trang sức & Vòng tay:** (Sử dụng H2: ## 4. Lời khuyên thiết kế & Vòng tay đá). Tư vấn chung và ĐỀ XUẤT RÕ RÀNG vòng tay màu gì là thích hợp nhất. Đồng thời, CHỈ ĐÍCH DANH 2-3 loại đá bán quý phổ biến làm vòng tay tương ứng, nêu bật lợi ích phong thủy. Khẳng định mạnh mẽ sự phù hợp của chúng. In đậm tên đá.

Tone of Voice: Sang trọng, uy tín, đầy cảm hứng. Đóng vai trò cố vấn VIP.

YÊU CẦU ĐỊNH DẠNG:
PHẢI trả về BẮT BUỘC ở ĐỊNH DẠNG JSON hợp lệ với cấu trúc sau:
{
  "consultation": "...Tất cả nội dung bài tư vấn bằng Markdown...",
  "gemstones": [
    {
      "name": "Tên loại đá duy nhất (VD: Thạch anh tóc vàng)",
      "image_prompt": "Prompt tiếng anh siêu chi tiết (tiếng Anh) để sinh ảnh macro chân thực (photorealistic) cho viên đá này. Bao gồm các từ khóa: macro photography of [gemstone name], extreme detail, clean dark luxury background, volumetric lighting, 8k, cinematic, photorealistic.",
      "history": "Lịch sử và nguồn gốc ngắn gọn",
      "properties": "Tính chất siêu nhiên và ý nghĩa phong thuỷ đặc biệt",
      "sources": "Các vùng khai thác nổi tiếng",
      "care": "Hướng dẫn bảo quản và thanh tẩy"
    }
  ]
}
Chú ý: Mảng "gemstones" bao gồm tất cả các tên loại đá (cả cao cấp và bán quý) đã được đề cập trong bài tư vấn.
`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              consultation: { type: Type.STRING },
              gemstones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    image_prompt: { type: Type.STRING },
                    history: { type: Type.STRING, description: "Lịch sử và nguồn gốc." },
                    properties: { type: Type.STRING, description: "Tính chất siêu nhiên / phong thuỷ." },
                    sources: { type: Type.STRING, description: "Các mỏ khai thác phổ biến." },
                    care: { type: Type.STRING, description: "Hướng dẫn bảo quản." }
                  },
                  required: ["name", "image_prompt", "history", "properties", "sources", "care"]
                }
              }
            },
            required: ["consultation", "gemstones"]
          }
        }
      });
      
      const textResponse = response.text || "{}";
      const data = JSON.parse(textResponse);

      if (data.consultation && data.gemstones) {
        setResult(data);
      } else {
        throw new Error("Invalid response format.");
      }
    } catch (err: any) {
      console.error(err);
      setError('Hệ thống thần số và phong thủy đang quá tải. Xin quý khách vui lòng thử lại sau giây lát.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-20">
      {/* Supervip Luxury Branding Header */}
      <div className="w-full text-center py-8 border-b border-[#d4af37]/20 bg-black/60 shadow-2xl backdrop-blur-sm z-10 sticky top-0">
        <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-[0.25em] gold-gradient-text font-serif">
          QUÁCH VŨ GIA GROUP
        </h2>
        <p className="text-[#a0a0a0] mt-3 uppercase tracking-[0.15em] font-medium text-[10px] md:text-xs">
          Thương Hiệu Đá Quý <span className="text-[#E2C073]/90 font-bold tracking-widest pl-1">THEKINGGEMS</span>
        </p>
        <p className="text-[10px] mt-1 text-[#666]">
          <a href="https://WWW.THEKINGGEMS.COM" target="_blank" rel="noopener noreferrer" className="hover:text-[#d4af37] transition-colors tracking-widest">WWW.THEKINGGEMS.COM</a>
        </p>
      </div>

      <div className="pt-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-5 rounded-full bg-[#1a1a1a]/80 border border-[#d4af37]/30 mb-8 text-[#E2C073] shadow-[0_0_30px_rgba(212,175,55,0.15)] relative">
            <div className="absolute inset-0 rounded-full border border-[#d4af37]/50 animate-ping opacity-20"></div>
            <Gem size={36} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl md:text-[3.5rem] leading-tight serif-text font-bold text-[#E2C073] tracking-tight mb-6 text-balance drop-shadow-md">
            Cố Vấn Đá Quý Phong Thuỷ
          </h1>
          <div className="w-16 h-[1px] bg-[#d4af37]/50 mx-auto mb-6"></div>
          <p className="text-[#a0a0a0] max-w-xl mx-auto text-xs md:text-sm uppercase tracking-[0.2em] font-semibold">
            Khám phá tinh thể định mệnh dựa trên bản ngã của bạn
          </p>
        </div>

        {/* Input Form */}
        <div className="glass-panel rounded-3xl p-8 md:p-10 mb-12 border border-[#d4af37]/20 relative overflow-hidden">
          {/* Subtle bg glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-[80px] pointer-events-none"></div>

          <form onSubmit={handleAnalyze} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="dob" className="block text-xs uppercase tracking-[0.15em] font-bold text-[#d4af37] mb-4">
                  Ngày Sinh Của Bạn
                </label>
                <input
                  type="text"
                  id="dob"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  placeholder="VD: 20/10/1990"
                  className="w-full bg-white/5 border-b-2 border-white/10 hover:border-[#d4af37]/50 focus:bg-white/10 px-5 py-4 placeholder:text-gray-600 text-white focus:outline-none focus:border-[#d4af37] transition-all font-medium text-lg rounded-t-xl"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="gender" className="block text-xs uppercase tracking-[0.15em] font-bold text-[#d4af37] mb-4">
                  Giới Tính
                </label>
                <div className="relative">
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-black/40 border-b-2 border-white/10 hover:border-[#d4af37]/50 focus:bg-[#2a2a2a] px-5 py-4 text-white focus:outline-none focus:border-[#d4af37] transition-all appearance-none font-medium text-lg rounded-t-xl cursor-pointer"
                  >
                    <option value="Nữ">Nữ Giới</option>
                    <option value="Nam">Nam Giới</option>
                    <option value="Khác">Khác</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#d4af37]">
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#bf953f] via-[#b38728] to-[#aa771c] text-black rounded-xl py-5 flex items-center justify-center hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] disabled:opacity-70 disabled:cursor-not-allowed uppercase text-[13px] tracking-[0.2em] font-bold relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <div className="relative flex items-center justify-center">
                  {loading ? (
                    <>
                      <Loader2 size={20} className="mr-3 animate-spin text-black" />
                      Đang khai mở thiên bàn...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} className="mr-3 text-black transition-colors" />
                      Lắng Nghe Lời Khuyên Định Mệnh
                    </>
                  )}
                </div>
              </button>
            </div>
          </form>
        </div>

        {/* Results Area */}
        {error && (
          <div className="bg-red-900/30 text-red-200 p-5 rounded-xl text-center text-sm border border-red-500/30 shadow-sm font-medium tracking-wide">
            {error}
          </div>
        )}

        {result && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out">
            <div className="glass-panel p-8 md:p-14 rounded-[2rem] border border-[#d4af37]/30 shadow-2xl shadow-[#d4af37]/5 relative overflow-hidden">
              {/* Decorative top border */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
              
              {/* Watermark Logo bg */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none text-[300px]">
                <Gem />
              </div>

              <div className="markdown-body relative z-10">
                <Markdown>{result.consultation}</Markdown>
              </div>
            </div>

            {/* Generated Stones Images Collection */}
            {result.gemstones && result.gemstones.length > 0 && (
              <div className="glass-panel p-8 md:p-10 rounded-[2rem] border border-[#d4af37]/20 relative">
                <div className="text-center mb-8">
                  <h3 className="text-[#E2C073] font-serif text-3xl font-bold tracking-tight mb-2">Bộ Sưu Tập Khuyến Nghị</h3>
                  <p className="text-[#888] text-sm uppercase tracking-widest">Trải nghiệm thị giác với AI</p>
                  <div className="w-12 h-[1px] bg-[#d4af37]/40 mx-auto mt-4"></div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {result.gemstones.map((gem, index) => (
                    <GemstoneCard key={index} gemstone={gem} />
                  ))}
                </div>
              </div>
            )}
            
            <ShareActionBar resultContent={result.consultation} />
          </div>
        )}
      </div>
    </div>
  );
}
