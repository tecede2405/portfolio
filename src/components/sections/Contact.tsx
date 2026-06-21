// src/components/sections/Contact.tsx
"use client";

import { useForm } from "react-hook-form";
import { ArrowRight, Send } from "lucide-react";
import { useState } from "react";

// Khai báo mảng chứa thông tin các kênh liên hệ thực tế của bạn
const contactChannels = [
  { name: 'Zalo', value: '0396759360' },
  { name: 'Facebook', value: 'Phan Quang Thoại (tecede)' },
  { name: 'Email', value: 'thoaixd123@gmail.com' }
];

export default function Contact() {
  const { register, handleSubmit, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    setMessage("");
    
    try {
      // Gọi xuống Backend API của Next.js
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setMessage("Gửi thành công! Chúng tôi sẽ liên hệ sớm.");
        reset(); // Xóa trắng form
      } else {
        setMessage("Có lỗi xảy ra, vui lòng thử lại.");
      }
    } catch (error) {
      setMessage("Lỗi kết nối máy chủ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* CỘT TRÁI: Text và Kênh liên hệ */}
        <div>
          <span className="text-[#00ff9d] text-xs font-bold tracking-[0.2em] mb-6 block uppercase">
            BẮT ĐẦU DỰ ÁN
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-12">
            Chọn kênh liên hệ. 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff7e67] to-[#ff5a78] italic">
              Chúng tôi phản hồi trong dưới 1 giờ trong giờ hành chính.
            </span>
          </h2>

          <div className="space-y-4">
            {/* Vòng lặp map hiển thị mảng contactChannels */}
            {contactChannels.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between p-5 rounded-2xl border border-[#1e293b] bg-[#0f172a]/50 hover:bg-[#1e293b]/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Send size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 font-bold tracking-wider mb-1 uppercase">{channel.name}</div>
                    <div className="text-sm text-white font-medium">{channel.value}</div>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-500 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* CỘT PHẢI: Form Liên Hệ */}
        <div className="bg-[#121214] border border-white/10 rounded-3xl p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-white">Bắt đầu dự án</h3>
            <span className="text-xs text-gray-500 font-mono">~</span>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] text-gray-400 font-bold tracking-wider mb-2">HỌ TÊN *</label>
                <input {...register("name", { required: true })} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Tên đầy đủ của bạn" />
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 font-bold tracking-wider mb-2">EMAIL *</label>
                <input type="email" {...register("email", { required: true })} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="nguyenvana@gmail.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] text-gray-400 font-bold tracking-wider mb-2">CÔNG TY</label>
                <input {...register("company")} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Không bắt buộc" />
              </div>
              <div>
                <label className="block text-[10px] text-gray-400 font-bold tracking-wider mb-2">DỊCH VỤ *</label>
                <select {...register("service")} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors appearance-none">
                  <option value="Web Design">Thiết kế Website</option>
                  <option value="Development">Phát triển, update phần mềm</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-gray-400 font-bold tracking-wider mb-2">HÃY CHIA SẺ VỀ DỰ ÁN CỦA BẠN *</label>
              <textarea {...register("message", { required: true })} rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors resize-none" placeholder="Mục tiêu, tiến độ, link tham khảo — tất cả đều hữu ích." />
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button disabled={isSubmitting} type="submit" className="bg-[#3b82f6] hover:bg-blue-600 disabled:bg-gray-600 text-white px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors">
                {isSubmitting ? "Đang gửi..." : "Gửi"}
                {!isSubmitting && <ArrowRight size={16} />}
              </button>
              <span className="text-[11px] text-gray-500">Phản hồi có thể chậm trong giờ làm việc. Inbox facebook hoặc zalo để được phản hồi nhanh nhất</span>
            </div>
            
            {/* Thông báo kết quả */}
            {message && <p className="text-sm text-[#00ff9d] mt-4">{message}</p>}
          </form>
        </div>

      </div>
    </section>
  );
}