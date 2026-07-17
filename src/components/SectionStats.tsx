/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Award, Compass, HeartPulse, Sparkles } from 'lucide-react';
import { statisticsData } from '../data';

// Custom CountUp hook / component to run counter animation on scroll
function Counter({ value, duration = 2000, suffix = '' }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = value;
    const range = end - start;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      // Ease out quad
      const easedRatio = progressRatio * (2 - progressRatio);
      const currentCount = Math.floor(start + range * easedRatio);

      setCount(currentCount);

      if (progress < duration) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, value, duration]);

  const formatNumber = (num: number) => {
    return num.toLocaleString('vi-VN');
  };

  return (
    <span ref={elementRef} className="tabular-nums">
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

export default function SectionStats() {
  const icons = [Compass, Award, HeartPulse, Sparkles];

  return (
    <section
      id="stats"
      className="py-24 bg-white relative overflow-hidden border-b border-slate-50 scroll-mt-20"
    >
      {/* Visual background textures */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-slate-50 to-transparent pointer-events-none" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#5AA9E6]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#00B4D8]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>03 . Những Con Số Biết Nói</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Thành Quả Của Niềm Tin
          </h3>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            Mỗi con số là một mảnh ghép ánh sáng, đánh dấu chặng đường nỗ lực bền bỉ mang hạnh phúc trọn vẹn đến với bà con.
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {statisticsData.map((stat, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50/75 rounded-3xl p-8 border border-slate-100 flex flex-col justify-between items-center text-center group hover:bg-white hover:shadow-xl hover:border-white transition-all duration-300"
              >
                {/* Floating mini icon */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary/15 to-secondary/10 text-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5" />
                </div>

                <div>
                  {/* Dynamic animating count */}
                  <div className="text-4xl sm:text-5xl font-extrabold font-heading text-primary leading-none tracking-tight mb-3">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>

                  <h4 className="text-sm font-bold text-dark font-heading mb-1.5 leading-snug">
                    {stat.label}
                  </h4>

                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
