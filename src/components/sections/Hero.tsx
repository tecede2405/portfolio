// src/components/sections/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-12 overflow-hidden bg-[#0a0a0a]">
      {/* Hiệu ứng Đèn Neon mờ (Glow Effect) ở nền đằng sau */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* KHỐI BÊN TRÁI: TEXT & BUTTONS */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          {/* Badge nhỏ xinh phía trên */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-gray-300 w-fit mb-6">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            STUDIO KỸ THUẬT SỐ TOÀN DIỆN
          </div>

          {/* Tiêu đề chính to bản, đổ màu Gradient đúng chữ */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.15] tracking-tight mb-6">
            Chúng tôi&ensp; 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff7e67] to-[#ff5a78]">
              thiết kế, phát triển website&ensp;
            </span>
             theo yêu cầu,&ensp; 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b18cff] to-[#8644ff]">
              tư vấn giá cả hợp lí.
            </span>
          </h1>

          {/* Đoạn mô tả ngắn */}
          <p className="text-base sm:text-lg text-gray-400 max-w-xl mb-10 leading-relaxed">
            Tại Tecede Solution bạn có thể thuê thiết kế web theo yêu cầu hoặc mua mã nguồn sẵn có demo, chúng tôi đảm bảo sẽ tư vấn cho bạn từ a-z demo chức năng cốt khi làm xong ở mọi giai đoạn.
          </p>

          {/* Cặp nút kêu gọi hành động (CTA Buttons) */}
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-[#3b82f6] hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center gap-2 group transition-all duration-300 shadow-lg shadow-blue-600/20">
              Bắt đầu dự án
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="bg-transparent hover:bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm flex items-center gap-2 transition-all duration-300">
              Xem dịch vụ
              <ArrowRight size={16} className="text-gray-500" />
            </button>
          </div>
        </motion.div>

        {/* KHỐI BÊN PHẢI: MOCKUP DASHBOARD CÔNG NGHỆ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full aspect-[4/3] lg:aspect-square flex items-center justify-center"
        >
          {/* Card Dashboard Lớn phía sau */}
          <div className="w-[85%] aspect-[16/10] bg-[#121214] border border-white/10 rounded-2xl p-4 shadow-2xl relative overflow-hidden backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
              </div>
              <span className="text-[10px] text-gray-600 font-mono">Dashboard Analytics</span>
            </div>
            {/* Giả lập các cột số liệu */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[ {label: "Revenue", val: "$2.8M"}, {label: "Users", val: "124K"}, {label: "Orders", val: "18.5K"}, {label: "Tickets", val: "642"} ].map((item, i) => (
                <div key={i} className="bg-white/[0.02] border border-white/5 p-2 rounded-lg">
                  <span className="text-[9px] text-gray-500 block mb-0.5">{item.label}</span>
                  <span className="text-xs font-bold text-white font-mono">{item.val}</span>
                </div>
              ))}
            </div>
            {/* Khung vẽ biểu đồ lượn sóng bằng CSS Gradient */}
            <div className="w-full h-24 bg-gradient-to-t from-blue-600/5 to-purple-600/10 rounded-xl relative border border-white/5 overflow-hidden">
              <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                <path d="M0,80 Q100,20 200,60 T400,40 L400,100 L0,100 Z" fill="url(#chart-grad)" opacity="0.3"/>
                <path d="M0,80 Q100,20 200,60 T400,40" fill="none" stroke="#8644ff" strokeWidth="2"/>
                <defs>
                  <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8644ff" stopOpacity="0.5"/>
                    <stop offset="100%" stopColor="#8644ff" stopOpacity="0"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Card Nhỏ Phía Trước xếp đè lên góc dưới bên phải */}
          <div className="absolute bottom-[10%] right-[5%] w-[65%] aspect-[16/10] bg-[#18181b]/90 border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-md transform translate-y-4 hover:translate-y-2 transition-transform duration-500">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[10px] font-bold text-emerald-400 font-mono tracking-wider">PERFORMANCE</span>
            </div>
            <h4 className="text-white text-sm font-bold mb-1">Sub-second LCP</h4>
            <p className="text-[11px] text-gray-400">Optimized fully for Search Engines and Core Web Vitals default score.</p>
            <div className="mt-3 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{ duration: 1.5, delay: 0.8 }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" 
              />
            </div>
            <span className="text-[9px] text-emerald-400 font-mono block mt-1 text-right font-bold">98% Performance Score</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}