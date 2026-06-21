// Đường dẫn: src/app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // <-- CHÍNH DÒNG NÀY GỌI TAILWIND CSS ĐẤY!

import Header from '@/src/components/layout/Header';
import Footer from '@/src/components/layout/Footer';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tecede Solution",
  description: "Thiết kế & Phát triển Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Bắt buộc phải có thẻ html
    <html lang="vi" suppressHydrationWarning className="scroll-smooth">
      {/* Bắt buộc phải có thẻ body */}
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`} suppressHydrationWarning>
        
        <Header />
        
        <div className="pt-20">
          {children}
        </div>

        <Footer />
        
      </body>
    </html>
  );
}