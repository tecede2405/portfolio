// src/components/sections/Projects.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Mock data: Đã thêm 'image' và 'path'
const projects = [
  {
    id: 1,
    badge: "WEB XEM PHIM",
    title: "Tecede",
    description: "Web xem phim và nghe nhạc đã bao gồm phần xử lý backend được viết bằng Reactjs.",
    year: "2024",
    image: "https://i.ibb.co/bRJ89fmj/nh-ch-p-m-n-h-nh-2026-06-21-175917.webp",
    path: "https://tecede.netlify.app/",
    badgeColor: "bg-purple-600/20 text-purple-400 border-purple-500/30",
    bgCard: "bg-[#181124]"
  },
  {
    id: 2,
    badge: "UTH MOBILE SHOP",
    title: "Shop Mobile",
    description: "Shop mobile được viết bằng Reactjs + Nodejs Express bao gồm đầy đủ các chức năng cơ bản và có thể mở rộng tích hợp.",
    year: "2025",
    image: "https://i.ibb.co/vNRzjfk/nh-ch-p-m-n-h-nh-2026-06-21-175822.webp", 
    path: "https://uthmobileshop.vercel.app/", 
    badgeColor: "bg-blue-600/20 text-blue-400 border-blue-500/30",
    bgCard: "bg-[#0f172a]"
  },
  {
    id: 3,
    badge: "GIÁO DỤC",
    title: "Educstian Platform",
    description: "Nền tảng học trực tuyến với khóa học, hồ sơ giảng viên và thanh toán đa tiền tệ.",
    year: "2023",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
    path: "https://educstian.com", 
    badgeColor: "bg-red-600/20 text-red-400 border-red-500/30",
    bgCard: "bg-[#271511]"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Phần Header của Section */}
        <div className="mb-16">
          <span className="text-[#3b82f6] text-xs font-bold tracking-[0.2em] mb-6 block uppercase">
            D Ự  Á N  T I Ê U  B I Ể U
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Sản phẩm chúng tôi đã xây dựng. 
            <span className="text-[#3b82f6] italic">
              Cho khách hàng thật.
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Một vài dự án gần đây — từ thương mại điện tử đến SaaS, mỗi sản phẩm được thiết kế, phát triển và tối ưu trọn gói bởi đội ngũ Grex.
          </p>
        </div>

        {/* Lưới Dự án */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`${project.bgCard} rounded-3xl border border-white/10 overflow-hidden group hover:border-white/20 transition-colors duration-300 flex flex-col`}
            >
              {/* VÙNG ẢNH DỰ ÁN */}
              <div className="relative w-full h-56 bg-black/50 overflow-hidden">
                {/* Ảnh thật */}
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                />
                
                {/* Badge đè lên ảnh (Vẫn giữ nguyên để nổi bật) */}
                <div className={`absolute top-4 left-4 border px-3 py-1 rounded-md text-[10px] font-bold tracking-wider ${project.badgeColor} backdrop-blur-md z-10`}>
                  {project.badge}
                </div>
              </div>

              {/* Phần Nội dung */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                {/* Footer của Card: Năm & Nút Xem (Có gắn Link mở Tab mới) */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs font-mono text-gray-500">{project.year}</span>
                  
                  {/* Thay href bằng project.path và mở tab mới với target="_blank" */}
                  <Link 
                    href={project.path} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                  >
                    Xem demo
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}