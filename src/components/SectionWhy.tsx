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
      className="py-24 bg-white relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>03 . Vì Sao Vision Bus Ra Đời?</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Vì Sao Vision Bus Ra Đời?
          </h3>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed max-w-2xl mx-auto">
            Mỗi chuyến xe là một sứ mệnh rút ngắn khoảng cách y tế, mang cơ hội thăm khám nhãn khoa chất lượng cao đến tận tay bà con vùng sông nước.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featureCards.map((card, idx) => {
            const IconComponent = iconMap[card.icon] || HelpCircle;

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -8 }}
                className="bg-bg-custom rounded-3xl p-6 sm:p-8 border border-slate-100 flex flex-col items-center text-center gap-5 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0 border border-slate-100 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <IconComponent className="w-8 h-8 stroke-[2.2]" />
                </div>
                <h4 className="text-lg font-bold text-dark font-heading leading-snug">
                  {card.title}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Vision Bus Quote */}
        <div className="mt-16 text-center max-w-3xl mx-auto bg-primary/5 rounded-3xl p-6 sm:p-8 border border-primary/10 shadow-sm">
          <p className="text-sm sm:text-base font-bold text-primary italic leading-relaxed">
            "Vision Bus - Bởi mỗi đôi mắt sáng là một cuộc đời trọn vẹn hơn."
          </p>
        </div>

      </div>
    </section>
  );
}
