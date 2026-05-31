import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // API Routes
  app.post("/api/consult", async (req, res) => {
    try {
      const { name, dob, gender, goal } = req.body;
      
      const promptData = `Họ tên: ${name} | Ngày sinh: ${dob} | Giới tính: ${gender} | Mục tiêu: ${goal}`;
      const prompt = `
Bạn là một chuyên gia cao cấp về đá quý (Gemologist) và bậc thầy phong thủy năng lượng của thương hiệu "THE KING GEMS".
Nhiệm vụ của bạn là phân tích:
${promptData}

Yêu cầu nội dung (BẮT BUỘC TUÂN THỦ):
1. **Thiên Can, Địa Chi & Cung Mệnh:** (Sử dụng H2: ## 1. Bản Mệnh & Ngũ Hành). Phân tích Thiên can, Địa chi, Ngũ hành, Cung mệnh dựa trên ngày sinh.
2. **Màu sắc & Năng lượng:** (Sử dụng H2: ## 2. Năng Lượng & Màu Sắc Thu Hút). Giải thích màu sinh vượng.
3. **Đá Quý Định Mệnh (${goal}):** (Sử dụng H2: ## 3. Đá Quý Chuyên Trị Mục Tiêu). Dựa trên ngũ hành và mục tiêu.
Quy tắc đá quý BẮT BUỘC theo ngũ hành:
- Hành Hỏa: Ruby (Vua đá quý), Garnet đỏ, Spinel đỏ, Carnelian.
- Hành Thủy: Sapphire xanh, Tanzanite, Aquamarine, Amethyst.
- Hành Mộc: Emerald, Jade, Tourmaline xanh, Peridot.
- Hành Kim: Diamond, Sapphire trắng, Topaz, Citrine vàng.
- Hành Thổ: Tiger Eye, Jasper, Amber, Citrine vàng nâu.

Tư vấn 2 nhóm đá:
- **Xa xỉ:** (Luôn đề cập Ruby nếu có thể bổ trợ, vinh danh Ruby là Vua).
- **Phổ thông:** Đá bán quý giải quyết triệt để "${goal}".
4. **Hướng dẫn sử dụng chi tiết:** (Sử dụng H2: ## 4. Hướng Dẫn Kích Hoạt Năng Lượng). Gợi ý kích thước đá, đeo tay trái/phải, thời điểm sử dụng.
5. **Mạng xã hội:** Tạo content ngắn, sang trọng để khách chia sẻ FB/TikTok kèm hashtag #NgũHànhĐáQuý #TheKingGems #RubyKing

Tone of Voice: Sang trọng, huyền bí, đẳng cấp VIP hoàng gia. Tone màu đỏ ruby, vàng kim.

Bạn phải trả về JSON đúng cấu trúc sau (không có text nào nằm ngoài JSON):
{
  "consultation": "...Tất cả nội dung bài tư vấn bằng Markdown...",
  "gemstones": [
     {
       "name": "Tên loại đá",
       "image_prompt": "Prompt tiếng anh siêu chi tiết (tiếng Anh) để sinh ảnh macro chân thực của viên đá trên nền đen sang trọng",
       "history": "Lịch sử/Độ hiếm",
       "properties": "Năng lượng biểu tượng",
       "sources": "Nguồn gốc khai thác",
       "care": "Cách thanh tẩy"
     }
  ],
  "socialPost": "Caption FB/TikTok sang trọng ngắn gọn kèm Hashtag"
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              consultation: { type: Type.STRING },
              socialPost: { type: Type.STRING },
              gemstones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    image_prompt: { type: Type.STRING },
                    history: { type: Type.STRING },
                    properties: { type: Type.STRING },
                    sources: { type: Type.STRING },
                    care: { type: Type.STRING }
                  },
                  required: ["name", "image_prompt", "history", "properties", "sources", "care"]
                }
              }
            },
            required: ["consultation", "gemstones", "socialPost"]
          }
        }
      });

      const textResponse = response.text || "{}";
      const data = JSON.parse(textResponse);
      res.json(data);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: "Lỗi tạo nội dung từ AI." });
    }
  });

  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt } = req.body;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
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
        res.json({ base64 });
      } else {
        res.status(500).json({ error: 'Không thể tạo ảnh' });
      }
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: 'Lỗi server khi tạo ảnh' });
    }
  });

  app.post("/api/scan", async (req, res) => {
    try {
      const { imageBase64 } = req.body;
      const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const mimeType = imageBase64.match(/^data:(image\/\w+);base64,/)?.[1] || "image/jpeg";

      const prompt = `Bạn là chuyên gia giám định ngọc học (Gemologist) tại THE KING GEMS. Phân tích hình ảnh đá quý này, trả về bằng tiếng Việt.
Trả về định dạng JSON theo schema sau (không chứa thông tin nào khác):
{
  "stoneType": "Tên loại đá dự đoán (VD: Ruby, Sapphire, Spinel...)",
  "origin": "Tự nhiên hay Nhân tạo (Phân tích mức độ nghi ngờ/cơ sở dự đoán)",
  "grade": "Dự đoán cấp độ đá (Tiêu chuẩn 4C cơ bản: Màu sắc, Độ trong, Giác cắt, Trọng lượng)",
  "details": "Phân tích chi tiết bề mặt, độ trong, tạp chất, hiệu ứng quang học (nếu có)."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: [
          {
            role: 'user',
            parts: [
              { text: prompt },
              { 
                inlineData: {
                  data: base64Data,
                  mimeType: mimeType
                }
              }
            ]
          }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              stoneType: { type: Type.STRING },
              origin: { type: Type.STRING },
              grade: { type: Type.STRING },
              details: { type: Type.STRING }
            },
            required: ["stoneType", "origin", "grade", "details"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: "Lỗi phân tích hình ảnh đá quý." });
    }
  });

  app.post("/api/video-script", async (req, res) => {
    try {
      const { topic, platform } = req.body;
      
      const prompt = `Bạn là Giám đốc Marketing Phong thủy cao cấp (CMO) của thương hiệu "THE KING GEMS". 
Tạo kịch bản quay video phân tích/bán hàng (Script) CỰC KỲ VIRAL, SANG TRỌNG, THUYẾT PHỤC.
Chủ đề / Sản phẩm: ${topic}
Nền tảng: ${platform} (TikTok, Facebook Reels, Luxury Ad)

Trả về JSON đúng cấu trúc sau:
{
  "title": "Tiêu đề video giật gân, khơi ngợi tò mò",
  "hook": "Câu hook 3 giây đầu tiên để giữ chân người xem",
  "script": [
    { "time": "0-3s", "visual": "Góc quay, hiệu ứng hình ảnh mong muốn", "audio": "Lời thoại, hiệu ứng âm thanh" }
  ],
  "callToAction": "Lời kêu gọi hành động quyết liệt nhưng tinh tế sang trọng",
  "hashtags": "Các hashtag phù hợp (#TheKingGems...)"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              hook: { type: Type.STRING },
              script: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    time: { type: Type.STRING },
                    visual: { type: Type.STRING },
                    audio: { type: Type.STRING }
                  },
                  required: ["time", "visual", "audio"]
                }
              },
              callToAction: { type: Type.STRING },
              hashtags: { type: Type.STRING }
            },
            required: ["title", "hook", "script", "callToAction", "hashtags"]
          }
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (err: any) {
      console.error(err);
      res.status(500).json({ error: "Lỗi tạo kịch bản video." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
