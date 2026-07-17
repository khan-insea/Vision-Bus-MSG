/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Play, ArrowRight, MousePointerClick, Star, Shield, Users } from 'lucide-react';
import { heroLandscape } from '../assets/images';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-gradient-to-b from-[#e8f6f0] to-[#f4faf7]"
    >
      {/* Wave shape overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_-5px_10px_rgba(0,155,78,0.02)]"
        >
          <path
            d="M0,128L80,117.3C160,107,320,85,480,90.7C640,96,800,128,960,138.7C1120,149,1280,139,1360,133.3L1440,128L1440,180L1360,180C1280,180,1120,180,960,180C800,180,640,180,480,180C320,180,160,180,80,180L0,180Z"
            fill="#F4FAF7"
          />
        </svg>
      </div>

      {/* Abstract light rays / halo waves representing visual spectrum */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-primary/10 to-transparent blur-3xl pointer-events-none animate-pulse duration-10000" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-accent/8 to-transparent blur-2xl pointer-events-none animate-pulse duration-7000" />

      {/* Floating interactive background circles */}
      <div className="absolute top-20 right-10 w-4 h-4 rounded-full bg-secondary/30 blur-[1px] animate-bounce duration-5000" />
      <div className="absolute bottom-40 left-10 w-6 h-6 rounded-full bg-accent/20 blur-[2px] animate-bounce duration-8000 delay-1000" />
      <div className="absolute top-1/3 left-10 w-3 h-3 rounded-full bg-primary/20 blur-[1px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text panel (6 cols) */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Tag label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-xs font-bold text-primary tracking-wide uppercase border border-primary/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Hành Trình Nhân Văn 2026
            </motion.div>

            {/* Core Titles */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-7xl font-extrabold font-heading text-dark leading-none tracking-tight"
              >
                VISION <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">BUS</span>
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-slate-700 tracking-tight"
              >
                Sáng mắt – Sáng cả niềm tin
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-600 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed"
            >
              Mang dịch vụ chăm sóc mắt kỹ thuật cao và tiêu chuẩn quốc tế đến gần hơn với bà con Tây Nam Bộ, thông qua những chuyến xe khám lưu động chuyên nghiệp của Bệnh viện Mắt Sài Gòn Kiên Giang.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                id="hero-cta-booking"
                onClick={onOpenBooking}
                className="group flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm rounded-full shadow-lg hover:shadow-primary/25 hover:brightness-105 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <MousePointerClick className="w-4.5 h-4.5" />
                <span>Khám miễn phí ngay</span>
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-cta-journey"
                onClick={() => scrollToSection('journey')}
                className="flex items-center gap-2 px-7 py-3.5 bg-white border border-slate-200 hover:border-primary hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-full shadow-sm active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <Play className="w-4 h-4 text-primary fill-primary/10" />
                <span>Xem hành trình</span>
              </button>
            </motion.div>

            {/* Small Trust badging */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/50 max-w-lg text-xs"
            >
              <div className="flex items-center gap-1.5 text-slate-500">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-[10px] leading-tight">Mắt Sài Gòn Bảo Trợ</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Users className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-[10px] leading-tight">12.500+ Bà Con Đã Khám</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 shrink-0" />
                <span className="font-semibold text-[10px] leading-tight">Y Khoa Chuẩn 5 Sao</span>
              </div>
            </motion.div>

          </div>

          {/* Interactive Bus Visual panel (5 cols) */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[400px]">
            {/* Background glowing frame */}
            <div className="absolute w-[360px] h-[360px] md:w-[420px] md:h-[420px] bg-white rounded-full shadow-xl flex items-center justify-center p-8 z-0">
              <div className="w-full h-full rounded-full border-4 border-dashed border-primary/20 animate-spin duration-40000 absolute" />
              {/* Unsplash countryside vignette placeholder */}
              <div className="w-full h-full rounded-full overflow-hidden relative border-8 border-slate-50">
                <img
                  src={heroLandscape}
                  alt="Kiên Giang Việt Nam countryside landscape"
                  className="w-full h-full object-cover scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </div>
            </div>

            {/* DRIVING VISION BUS ANIMATION overlay */}
            <motion.div
              id="hero-bus-model"
              initial={{ x: 180, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.3 }}
              className="absolute z-10 bottom-8 flex flex-col items-center"
            >
              {/* Bus silhouette Card */}
              <div className="relative bg-gradient-to-r from-primary to-secondary text-white px-6 py-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/20 select-none cursor-grab active:cursor-grabbing hover:scale-105 transition-transform duration-300">
                {/* Visual driver cabin */}
                <div className="absolute top-2.5 left-2.5 w-1.5 h-1.5 bg-accent rounded-full animate-ping" />
                
                {/* Windshield */}
                <div className="w-12 h-14 bg-sky-200/20 backdrop-blur-sm rounded-xl flex items-center justify-center overflow-hidden border border-white/10 shrink-0">
                  <div className="w-2 h-10 bg-white/20 -skew-x-12 animate-pulse" />
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[9px] font-bold bg-white text-primary px-1.5 py-0.5 rounded-md leading-none">
                      68B-030.00
                    </span>
                    <span className="text-[9px] uppercase tracking-wider font-extrabold text-accent">Vision Bus KG</span>
                  </div>
                  <h4 className="font-bold text-xs font-heading mt-1">XE KHÁM MẮT LƯU ĐỘNG</h4>
                  <p className="text-[10px] text-white/80 leading-tight">Bệnh viện Mắt Sài Gòn Kiên Giang</p>
                </div>

                {/* Rotating wheel representation underneath */}
                <div className="absolute -bottom-2 left-10 flex gap-12">
                  <div className="w-5 h-5 bg-dark border-2 border-white rounded-full flex items-center justify-center animate-spin duration-300">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                  </div>
                  <div className="w-5 h-5 bg-dark border-2 border-white rounded-full flex items-center justify-center animate-spin duration-300">
                    <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                  </div>
                </div>
              </div>

              {/* Gentle vibration wave beneath */}
              <span className="text-[10px] text-slate-500 font-bold tracking-widest mt-6 uppercase flex items-center gap-1 animate-pulse">
                <span>⚡</span> Xe Đang Lăn Bánh <span>⚡</span>
              </span>
            </motion.div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12">
          <button
            id="hero-scroll-btn"
            onClick={() => scrollToSection('journey')}
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-primary transition-colors duration-200 cursor-pointer"
            aria-label="Cuộn xuống"
          >
            <span className="text-[10px] font-bold tracking-widest uppercase">Cuộn để khám phá</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-5 h-8 border-2 border-slate-300 rounded-full flex justify-center p-1"
            >
              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
            </motion.div>
          </button>
        </div>

      </div>
    </section>
  );
}
