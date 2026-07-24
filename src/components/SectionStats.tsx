/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { statisticsData } from '../data';

export default function SectionStats() {
  return (
    <section
      id="stats"
      className="py-20 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full font-bold mb-4">
            <Award className="w-8 h-8" />
            <span>04 . Trạm Dừng Vision Bus</span>
          </div>
          <h3 className="font-extrabold font-heading text-dark tracking-tight">
            Trạm Dừng Vision Bus
          </h3>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statisticsData.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-slate-100 flex flex-col justify-center items-center text-center shadow-sm"
            >
              <div className="font-black text-primary mb-2">
                {stat.value.toLocaleString('vi-VN')}{stat.suffix}
              </div>

              <h4 className="font-bold text-dark font-heading">
                {stat.label}
              </h4>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

