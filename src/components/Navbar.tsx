/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FullLogo, LogoIcon } from './Logo';

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems = [
    { name: 'Hành trình', href: '#journey' },
    { name: 'Sứ mệnh', href: '#why' },
    { name: 'Thành quả', href: '#stats' },
    { name: 'Bác sĩ', href: '#doctors' },
    { name: 'Thư viện', href: '#gallery' },
    { name: 'Báo chí', href: '#press' },
    { name: 'Lịch trình', href: '#schedule' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 120;
      for (const item of menuItems) {
        const id = item.href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const id = href.substring(1);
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
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 flex items-center ${
          isScrolled
            ? 'glass-panel shadow-md h-20 lg:h-[88px] border-b border-white/20'
            : 'bg-transparent h-20 lg:h-[96px] border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-none px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 flex items-center justify-between h-full">
          {/* Logo Brand - Far Left */}
          <a
            id="nav-logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center shrink-0 cursor-pointer"
          >
            <FullLogo className="h-10 lg:h-11 xl:h-12 2xl:h-[52px] w-auto transition-all duration-200" />
          </a>

          {/* Desktop Navigation - Centered horizontally */}
          <div className="hidden lg:flex items-center justify-center flex-1 min-w-0 px-2 lg:px-4 xl:px-6">
            <nav id="desktop-nav" className="flex items-center gap-3 lg:gap-4 xl:gap-6 2xl:gap-8">
              {menuItems.map((item) => {
                const id = item.href.substring(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative py-1 text-sm lg:text-[15px] xl:text-[16px] 2xl:text-[18px] font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 group ${
                      isActive
                        ? 'text-primary font-bold'
                        : 'text-slate-700 hover:text-primary'
                    }`}
                  >
                    <span>{item.name}</span>
                    {/* Hover and Active Underline Effect */}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[2.5px] bg-primary rounded-full transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Action buttons - Far Right */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              id="navbar-contact-btn"
              href="tel:0388498969"
              className="flex items-center justify-center gap-2 px-[20px] h-[48px] bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white text-[16px] font-semibold rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-[18px] h-[18px] shrink-0" />
              <span>Liên hệ</span>
            </a>
            <button
              id="navbar-cta-btn"
              onClick={onOpenBooking}
              className="flex items-center justify-center gap-2 px-[24px] h-[48px] bg-gradient-to-r from-primary to-secondary hover:shadow-md hover:scale-[1.02] active:scale-[0.98] text-white text-[16px] font-semibold rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-[18px] h-[18px] shrink-0" />
              <span>Đăng ký khám</span>
            </button>
          </div>

          {/* Hamburger Menu Icon */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Quick action button for mobile */}
            <button
              id="navbar-cta-btn-mobile"
              onClick={onOpenBooking}
              className="sm:hidden flex items-center justify-center p-2.5 bg-primary text-white rounded-full shadow hover:bg-opacity-90 active:scale-95 transition-all cursor-pointer"
              aria-label="Đăng ký nhanh"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-slate-700 hover:text-primary hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
              aria-label="Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-dark/60 backdrop-blur-sm lg:hidden"
            />

            {/* Slide-out Drawer */}
            <motion.div
              id="mobile-drawer-container"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-full bg-white shadow-2xl p-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                  <div className="flex items-center">
                    <FullLogo size="sm" />
                  </div>
                  <button
                    id="close-drawer-btn"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all cursor-pointer"
                    aria-label="Đóng menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav id="mobile-nav-links" className="space-y-1.5">
                  {menuItems.map((item) => {
                    const id = item.href.substring(1);
                    const isActive = activeSection === id;
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                          isActive
                            ? 'bg-primary/10 text-primary'
                            : 'text-slate-600 hover:text-primary hover:bg-slate-50'
                        }`}
                      >
                        {item.name}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="border-t border-slate-100 pt-6 space-y-4">
                <a
                  id="drawer-hotline"
                  href="tel:0388498969"
                  className="flex items-center justify-center gap-2 py-3 border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Tổng đài: 0388 498 969</span>
                </a>
                <button
                  id="drawer-cta-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm rounded-xl shadow-md hover:brightness-150 transition-all text-center cursor-pointer"
                >
                  Đăng ký khám miễn phí
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
