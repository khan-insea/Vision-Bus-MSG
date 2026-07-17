/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Eye, MapPin, Activity, Heart, HelpCircle } from 'lucide-react';
import { featureCards } from '../data';

const iconMap: Record<string, React.ComponentType<any>> = {
  Eye,
  MapPin,
  Activity,
  Heart
};

export default function SectionWhy() {
  return (
    <section
      id="why"
      className="py-20 bg-gradient-to-b from-[#f4faf7] to-[#e8f6f0] relative overflow-hidden scroll-mt-20"
    >
      {/* Decorative vectors */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            <span>02 . Sứ Mệnh Vì Cộng Đồng</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Vì Sao Vision Bus Ra Đời?
          </h3>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            Hơn cả một chương trình khám bệnh, đây là tiếng nói của trách nhiệm xã hội nhằm nâng cao chất lượng sống và xóa bỏ rào cản y tế.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((card, idx) => {
            const IconComponent = iconMap[card.icon] || HelpCircle;
            
            // Assign custom icon colors based on card theme
            const iconColorClass = [
              'bg-primary/10 text-primary',
              'bg-secondary/15 text-[#0A66C2]',
              'bg-accent/10 text-accent',
              'bg-red-50 text-red-500'
            ][idx % 4];

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl border border-slate-100/80 transition-shadow duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${iconColorClass}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h4 className="text-lg font-bold text-dark font-heading leading-snug mb-3">
                    {card.title}
                  </h4>
                  
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Arrow hint indicator */}
                <div className="mt-6 pt-4 border-t border-slate-50 flex items-center text-xs font-semibold text-primary hover:text-dark transition-colors">
                  <span>Tìm hiểu thêm</span>
                  <span className="ml-1.5 transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
