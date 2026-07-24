/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { HeartHandshake } from 'lucide-react';
import { galleryBus } from '../assets/images';

export default function SectionJourney() {
  return (
    <section
      id="journey"
      className="py-24 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>02 . Hành Trình Mang Ánh Sáng</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Hành Trình Mang Ánh Sáng
          </h3>
        </div>

        {/* Concise Emotional Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 space-y-6 text-left max-w-4xl mx-auto"
        >
          <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
            <p className="text-lg font-bold text-primary">
              Có những ánh nhìn dần mờ đi theo năm tháng...
            </p>
            <p>
              Có những hành trình đến bệnh viện còn xa hơn cả hy vọng của bà con nghèo vùng hải đảo hay ngõ hẻm miền Tây.
            </p>
            <p>
              Vision Bus đồng hành cùng đội ngũ bác sĩ Bệnh viện Mắt Sài Gòn Kiên Giang mang dịch vụ nhãn khoa hiện đại đến tận địa phương, giúp hàng ngàn người giữ lại ánh sáng và những khoảnh khắc vô giá bên gia đình.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden aspect-[16/9] mt-8 border border-slate-100 shadow-md relative group">
            <img
              src={galleryBus}
              alt="Hành trình xe Vision Bus"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 text-white text-xs sm:text-sm font-bold">
              Chuyến xe lưu động Vision Bus bánh lăn trên mọi nẻo đường miền Tây
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
