// src/components/layout/Header.tsx
"use client";

import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-blue-500">
            Tecede
          </span>
          <span className="text-white font-bold text-xl tracking-wide">
            Ts
          </span>
        </Link>

        {/* 2. Navigation Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link href="#process" className="hover:text-white transition-colors duration-300">Quy trình</Link>
          <Link href="#services" className="hover:text-white transition-colors duration-300">Dịch vụ</Link>
          <Link href="#projects" className="hover:text-white transition-colors duration-300">Dự án</Link>
          <Link href="#contact" className="hover:text-white transition-colors duration-300">Liên hệ</Link>
        </nav>

        {/* 3. Actions */}
        <div className="flex items-center gap-5">
          {/* Nút Call to action */}
          <Link href="#contact">
          <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-all duration-300">
            Bắt đầu dự án
          </button>
          </Link>
        </div>

      </div>
    </header>
  );
}