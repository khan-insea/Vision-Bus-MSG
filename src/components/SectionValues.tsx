/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Cpu, Sparkles, Check, Bookmark } from 'lucide-react';
import { coreValues } from '../data';
import { expertValue, techValue, caringValue } from '../assets/images';

const iconMap: Record<string, React.ComponentType<any>> = {
  Award,
  Cpu,
  Sparkles
};

export default function SectionValues() {
  return (
    <section
      id="values"
      className="py-24 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <Bookmark className="w-3.5 h-3.5" />
            <span>04 . Sự Khác Biệt Bền Vững</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Điều Gì Tạo Nên Sự Khác Biệt?
          </h3>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-2xl mx-auto">
            Vision Bus không chỉ mang y tế đến gần hơn với cộng đồng. Chúng tôi mang theo <strong className="text-primary font-bold">chuyên môn, công nghệ và trách nhiệm</strong> để bảo vệ thị lực, gìn giữ cơ hội và lưu giữ những điều quý giá nhất của mỗi cuộc đời.
          </p>
        </div>

        {/* Zigzag Layout */}
        <div className="space-y-16">
          {coreValues.map((value, idx) => {
            const IconComponent = iconMap[value.icon] || Award;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={value.title}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Block (7 cols) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-7 space-y-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${value.color} text-white flex items-center justify-center shadow-md shrink-0`}>
                      <IconComponent className="w-5.5 h-5.5" />
                    </div>
                    <h4 className="text-2xl font-bold text-dark font-heading tracking-tight">
                      Giá trị cốt lõi: {value.title}
                    </h4>
                  </div>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-semibold">
                    {value.description}
                  </p>

                  <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-primary to-accent" />
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed pl-2">
                      {value.detail}
                    </p>
                  </div>

                  {/* Benefit checklist */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-600 font-medium pl-1">
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>Quy trình chuẩn y khoa</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>An tâm, an toàn tuyệt đối</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>Hỗ trợ bảo hiểm đầy đủ</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>Chăm sóc trọn đời sau khám</span>
                    </li>
                  </ul>
                </motion.div>

                {/* Visual Card / Illustration Block (5 cols) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className={`lg:col-span-5 relative ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative p-2.5 bg-white rounded-3xl shadow-lg border border-slate-100 overflow-hidden group">
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                      {/* Using thematic placeholders for Expert, Tech, Caring */}
                      <img
                        src={
                          idx === 0
                            ? expertValue
                            : idx === 1
                            ? techValue
                            : caringValue
                        }
                        alt={`Vision Bus ${value.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
