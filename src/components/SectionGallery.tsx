/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, X, ChevronLeft, ChevronRight, Eye, Grid } from 'lucide-react';
import { galleryItems } from '../data';
import { GalleryItem } from '../types';

export default function SectionGallery() {
  const [activeTab, setActiveTab] = useState<string>('tất cả');
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>(galleryItems);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const tabs = [
    'tất cả',
    'khám và tầm soát',
    'hoạt động bác sĩ',
    'người dân tham gia',
    'địa phương',
    'hậu trường',
    'khoảnh khắc đáng nhớ'
  ];

  useEffect(() => {
    if (activeTab === 'tất cả') {
      setFilteredItems(galleryItems);
    } else {
      setFilteredItems(galleryItems.filter(item => item.category === activeTab));
    }
  }, [activeTab]);

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIndex);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setLightboxIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems]);

  const handleImageLoad = (id: string) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="gallery"
      className="py-24 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <Image className="w-3.5 h-3.5" />
            <span>06 . Thư Viện Hình Ảnh</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Khoảnh Khắc Của Niềm Tin
          </h3>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            Ghi lại những nụ cười, giọt nước mắt hạnh phúc và những dặm đường không mỏi của đoàn xe Vision Bus cứu giúp thị lực cộng đồng.
          </p>
        </div>

        {/* Tab Navigation Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`tab-btn-${tab.replace(/\s+/g, '-')}`}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-200 capitalize cursor-pointer ${
                activeTab === tab
                  ? 'bg-primary text-white shadow-md shadow-primary/20 scale-102'
                  : 'bg-white border border-slate-100 hover:border-slate-300 text-slate-500 hover:text-dark'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid Layout */}
        <motion.div
          id="gallery-grid"
          layout
          className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const isLoaded = loadedImages[item.id];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIndex(index)}
                  className="break-inside-avoid relative bg-white rounded-3xl overflow-hidden border border-slate-100 p-2.5 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-auto">
                    {/* Skeleton loader state */}
                    {!isLoaded && (
                      <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
                        <Grid className="w-8 h-8 text-slate-300 animate-spin" />
                      </div>
                    )}
                    
                    <img
                      src={item.image}
                      alt={item.title}
                      onLoad={() => handleImageLoad(item.id)}
                      className={`w-full object-cover rounded-xl group-hover:scale-103 transition-transform duration-500 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      referrerPolicy="no-referrer"
                    />

                    {/* Overlay effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                      <span className="text-[9px] uppercase font-bold text-accent tracking-widest mb-1">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-xs text-white font-heading leading-tight flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" /> {item.title}
                      </h4>
                      <p className="text-[10px] text-slate-300 leading-normal mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search / Filter Fallback */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-slate-400 text-sm">Chưa có hình ảnh nào được cập nhật trong danh mục này.</p>
          </div>
        )}

      </div>

      {/* Lightbox Slider (AnimatePresence) */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/95 backdrop-blur-md p-4">
            <button
              id="close-lightbox-btn"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-55 p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer"
              aria-label="Đóng"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Button */}
            <button
              id="prev-lightbox-btn"
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-55 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer"
              aria-label="Trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Content Display Card */}
            <motion.div
              id="lightbox-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full flex flex-col items-center justify-center"
            >
              <div className="max-h-[75vh] max-w-full overflow-hidden rounded-2xl shadow-2xl relative">
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-h-[75vh] object-contain mx-auto rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Slide Detail Overlay info at bottom */}
              <div className="text-center mt-5 text-white max-w-xl px-4">
                <span className="text-xs uppercase tracking-widest text-accent font-extrabold">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="font-bold text-lg sm:text-xl font-heading mt-1">
                  {filteredItems[lightboxIndex].title}
                </h4>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                  {filteredItems[lightboxIndex].description}
                </p>
                <div className="text-[10px] text-white/40 mt-3 font-mono">
                  Hình ảnh {lightboxIndex + 1} / {filteredItems.length}
                </div>
              </div>
            </motion.div>

            {/* Right Button */}
            <button
              id="next-lightbox-btn"
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-55 p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all cursor-pointer"
              aria-label="Sau"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
