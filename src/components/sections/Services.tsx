// src/components/sections/Services.tsx
"use client";

import { motion } from "framer-motion";
import { Palette, Code2, TrendingUp, Settings } from "lucide-react";
import Image from "next/image";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Phần Tiêu đề */}
        <div className="max-w-3xl mb-20">
          <span className="text-[#ff7e67] text-xs font-bold tracking-[0.2em] mb-6 block">
            D Ị C H  V Ụ
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Demo nhanh chóng. 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b18cff] to-[#ff7e67] italic pr-2">
              Không gián đoạn bàn giao.
            </span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
            Hầu hết các agency chỉ ghép dịch vụ lại với nhau. Chúng tôi xây dựng chúng như một hệ thống liền mạch — để thiết kế, code và chiến lược thứ hạng cùng nói một ngôn ngữ.
          </p>
        </div>

        {/* Lưới 4 Thẻ Dịch vụ - Tăng gap-6 space-y-6 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 space-y-6">
          
          {/* Card 1: Thiết kế Website */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#1c1414] rounded-3xl p-0 border border-white/5 flex flex-col md:flex-row group overflow-hidden"
          >
            {/* Phần Văn bản (Trái, 40%) */}
            <div className="md:w-2/5 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-[#ff7e67]/20 flex items-center justify-center text-[#ff7e67]">
                    <Palette size={24} />
                  </div>
                  <span className="text-gray-500 font-mono text-sm">/ 01</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Thiết kế Website</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">Hệ thống thương hiệu, design tokens và giao diện hoàn hảo từng pixel — bàn giao sẵn sàng cho production.</p>
              </div>
              <ul className="text-gray-400 text-xs font-medium grid grid-cols-2 gap-x-4 gap-y-2 mt-auto">
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Hệ thống thiết kế</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Bố cục responsive</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Đặc tả chuyển động</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Nhận diện thương hiệu</li>
              </ul>
            </div>

            {/* Phần Preview (Phải, 60%, nền tối hơn) */}
            <div className="md:w-3/5 p-8 flex flex-col gap-6 bg-[#121214] rounded-b-3xl md:rounded-l-none md:rounded-r-3xl">
              {/* Mockup Ảnh Thiết kế */}
              <div className="w-full h-48 rounded-xl border border-white/10 mt-auto relative overflow-hidden">
                <Image
                  src="https://i.ibb.co/rGphv088/nh-ch-p-m-n-h-nh-2026-06-21-204953.webp"
                  alt="Website Design"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
              </div>
              
              {/* Khối DESIGN.SPEC mờ bên dưới */}
              <div className="w-full bg-black/50 rounded-xl border border-white/10 p-4 mt-auto relative z-10 font-mono text-xs">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/5">
                  <span className="text-gray-400">DESIGN.SPEC</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#0066FF]"></span> --color-brand</div>
                  <span className="text-gray-500">#0066FF</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#BABABA]"></span> --color-ink</div>
                  <span className="text-gray-500">#BABABA</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#00DD84]"></span> --color-success</div>
                  <span className="text-gray-500">#00DD84</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Phát triển */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#121214] rounded-3xl p-0 border border-white/5 flex flex-col md:flex-row group overflow-hidden"
          >
            {/* Phần Văn bản */}
            <div className="md:w-2/5 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-300 border border-white/10">
                    <Code2 size={24} />
                  </div>
                  <span className="text-gray-500 font-mono text-sm">/ 02</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Phát triển</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">Full-stack với React.js frontend và Node.js backend. Kiến trúc Cloud mở rộng tốt, LCP dưới 1 giây, deploy mượt mà.</p>
              </div>
              <ul className="text-gray-400 text-xs font-medium grid grid-cols-2 gap-x-4 gap-y-2 mt-auto">
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> React + TypeScript</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Triển khai Edge</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Tích hợp API</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Testing & CI</li>
              </ul>
            </div>

            {/* Phần Preview - Tech Stack */}
            <div className="md:w-3/5 p-8 flex flex-col gap-6 bg-[#0a0a0a] rounded-b-3xl md:rounded-l-none md:rounded-r-3xl">
              {/* Mockup code preview lớn bên trên */}
              <div className="w-full h-48 rounded-xl border border-white/10 mt-auto relative overflow-hidden">
                <Image
                  src="https://i.ibb.co/rGphv088/nh-ch-p-m-n-h-nh-2026-06-21-204953.webp"
                  alt="Code Mockup"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Khối tech stack dot list nhỏ bên dưới, chiếm 60% */}
              <div className="w-full bg-black/50 rounded-xl border border-white/10 p-4 mt-auto relative z-10 font-mono text-xs text-gray-500 overflow-hidden">
                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5 text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> DEV.SPEC
                </div>
                <ul className="text-gray-300 text-xs font-medium space-y-1 mt-auto grid grid-cols-2">
                  <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Framework: React + TypeScript</li>
                  <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Backend: Node.js (Express)</li>
                  <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Database: PostgreSQL</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Card 3: SEO */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#121214] rounded-3xl p-0 border border-white/5 flex flex-col md:flex-row group overflow-hidden"
          >
            {/* Phần Văn bản */}
            <div className="md:w-2/5 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-gray-300 border border-white/10">
                    <TrendingUp size={24} />
                  </div>
                  <span className="text-gray-500 font-mono text-sm">/ 03</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Tối ưu</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">Tối ưu kỹ thuật, schema, kiến trúc nội dung.</p>
              </div>
              <ul className="text-gray-400 text-xs font-medium grid grid-cols-2 gap-x-4 gap-y-2 mt-auto">
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Core Web Vitals</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Schema & metadata</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Chiến lược nội dung</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Search Console</li>
              </ul>
            </div>

            {/* Phần Preview - Chart/Specs */}
            <div className="md:w-3/5 p-8 flex flex-col gap-6 bg-[#0a0a0a] rounded-b-3xl md:rounded-l-none md:rounded-r-3xl">
              {/* Mockup Ảnh Chart */}
              <div className="w-full h-48 rounded-xl border border-white/10 mt-auto relative overflow-hidden">
                <Image
                  src="https://i.ibb.co/rGphv088/nh-ch-p-m-n-h-nh-2026-06-21-204953.webp"
                  alt="Chart Preview"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Khối SEO.SPEC nhỏ bên dưới */}
              <div className="w-full bg-black/50 rounded-xl border border-white/10 p-4 mt-auto relative z-10 font-mono text-xs">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/5 gap-2">
                  <span className="text-gray-400">SEO.SPEC</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Position</div>
                  <span>#1.2</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Impressions</div>
                  <span>+248%</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> CTR</div>
                  <span>+18.4%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Quản trị Ứng dụng */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#1c1424] rounded-3xl p-0 border border-[#b18cff]/20 flex flex-col md:flex-row group overflow-hidden relative"
          >
            {/* Ánh sáng tím mờ ở góc */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#b18cff]/20 blur-[80px] rounded-full pointer-events-none" />
            
            {/* Phần Văn bản */}
            <div className="md:w-2/5 p-8 flex flex-col justify-between relative z-10">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-[#b18cff]/20 flex items-center justify-center text-[#b18cff]">
                    <Settings size={24} />
                  </div>
                  <span className="text-gray-500 font-mono text-sm">/ 04</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Quản trị ứng dụng</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-8">Giám sát server liên tục.</p>
              </div>
              <ul className="text-gray-400 text-xs font-medium grid grid-cols-2 gap-x-4 gap-y-2 mt-auto">
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Giám sát 24/7</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Cập nhật bảo mật</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Ngân sách hiệu năng</li>
                <li className="flex items-center gap-2"><span className="text-gray-600">•</span> Lộ trình tính năng</li>
              </ul>
            </div>
            
            {/* Phần Preview - Server Status */}
            <div className="md:w-3/5 p-8 flex flex-col gap-6 bg-[#121214] rounded-b-3xl md:rounded-l-none md:rounded-r-3xl relative z-10">
              {/* Mockup Ảnh Server */}
              <div className="w-full h-48 rounded-xl border border-white/10 mt-auto relative overflow-hidden">
                <Image
                  src="https://i.ibb.co/rGphv088/nh-ch-p-m-n-h-nh-2026-06-21-204953.webp"
                  alt="Server Status Preview"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Khối status mờ */}
              <div className="w-full bg-black/50 rounded-xl border border-white/10 p-4 mt-auto relative z-10 font-mono text-xs">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/5">
                  <span className="text-gray-400">MANAGE.SPEC</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> api.tecede.io</div>
                  <span>200 OK</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> cdn.s3.aws</div>
                  <span>200 OK</span>
                </div>
                <div className="flex justify-between items-center py-1 text-gray-300 gap-2">
                  <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> db.cluster</div>
                  <span className="text-yellow-400">14ms</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}