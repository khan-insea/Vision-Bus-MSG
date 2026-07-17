/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote, HeartHandshake, Eye } from 'lucide-react';
import { galleryBus } from '../assets/images';

export default function SectionJourney() {
  return (
    <section
      id="journey"
      className="py-20 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>01 . Hành Trình Nhân Văn</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Hành Trình Mang Ánh Sáng
          </h3>
          <p className="text-slate-500 text-sm mt-2">
            Rút ngắn khoảng cách y khoa để hồi sinh những hy vọng bị lãng quên.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Emotional Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Soft backdrop decorator */}
            <div className="relative p-6 sm:p-8 bg-white rounded-3xl shadow-sm border border-slate-100 flex gap-4">
              <span className="text-primary/10 absolute top-4 right-6 pointer-events-none">
                <Quote className="w-20 h-20 fill-current rotate-180" />
              </span>

              <div className="space-y-4 z-10">
                <p className="text-slate-700 font-semibold text-base sm:text-lg leading-relaxed italic border-l-4 border-primary pl-4">
                  “Có những ánh nhìn dần mờ đi theo năm tháng. Có những hành trình đến bệnh viện còn xa hơn cả hy vọng.”
                </p>
                
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Và rồi, chiếc xe <strong className="text-primary font-bold">Vision Bus</strong> bắt đầu lăn bánh. Mang theo các y bác sĩ hàng đầu, trang thiết bị di động tân tiến và cả niềm tin bền bỉ, chúng tôi vượt qua những dặm đường xa để thắp sáng hy vọng giữ lại nguồn ánh sáng quý giá của bà con miền Tây.
                </p>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Chúng tôi tin rằng, mỗi đôi mắt được giữ lại ánh sáng là một cuộc đời được giữ lại trọn vẹn những khoảnh khắc quý giá nhất bên những người thân yêu. Không ai phải chịu cảnh mù lòa chỉ vì khoảng cách địa lý.
                </p>
              </div>
            </div>

            {/* Quick value badges */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-xs text-dark">Khám Chuyên Khoa</h5>
                  <p className="text-[10px] text-slate-500">Chuẩn bệnh viện 5 sao</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-xs text-dark">Miễn Phí 100%</h5>
                  <p className="text-[10px] text-slate-500">Vì lợi ích cộng đồng</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: High Quality Card Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 bg-white rounded-[28px] p-6 sm:p-8 border border-slate-100/80 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col gap-6 sm:gap-8"
          >
            {/* 1. Một hàng thống kê gồm hai card */}
            <div className="grid grid-cols-2 gap-4">
              {/* Card 1 */}
              <div className="bg-[#00B14F]/5 rounded-[18px] sm:rounded-[20px] p-4 text-left border border-[#00B14F]/10 shadow-sm transition-all duration-300 hover:shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-[#00B14F] block tracking-tight">15+</span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-snug mt-1">Huyện thị Kiên Giang</span>
                <span className="text-[10px] sm:text-xs text-slate-500 block leading-normal mt-0.5">Được đặt khám miễn phí</span>
              </div>

              {/* Card 2 */}
              <div className="bg-[#00B14F]/5 rounded-[18px] sm:rounded-[20px] p-4 text-left border border-[#00B14F]/10 shadow-sm transition-all duration-300 hover:shadow-md">
                <span className="text-3xl sm:text-4xl font-black text-[#00B14F] block tracking-tight">500.000+</span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 block leading-snug mt-1">Người dân Việt Nam</span>
                <span className="text-[10px] sm:text-xs text-slate-500 block leading-normal mt-0.5">Đã được chăm sóc thị lực</span>
              </div>
            </div>

            {/* 2. Hình ảnh lớn */}
            <div className="rounded-[24px] overflow-hidden aspect-[16/10] shadow-sm border border-slate-100/60 bg-slate-50 relative group">
              <img
                src={galleryBus}
                alt="Xe Vision Bus"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* 3. Sau hình ảnh là phần TIÊU CHUẨN QUỐC TẾ */}
            <div className="space-y-2 text-left">
              <h4 className="text-xs sm:text-sm font-extrabold text-[#00B14F] tracking-widest uppercase mb-1">
                TIÊU CHUẨN QUỐC TẾ
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Trang thiết bị đo khúc xạ và khám mắt thế hệ mới giúp chẩn đoán chính xác, nhanh chóng và mang đến trải nghiệm khám chuyên nghiệp.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
