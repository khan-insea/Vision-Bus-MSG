/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Ticket, ArrowRight, Hourglass } from 'lucide-react';
import { stationsTimeline } from '../data';

interface SectionNextStationsProps {
  onOpenBookingWithStation: (stationId: string) => void;
}

export default function SectionNextStations({ onOpenBookingWithStation }: SectionNextStationsProps) {
  return (
    <section
      id="schedule"
      className="py-24 bg-bg-custom relative overflow-hidden scroll-mt-20"
    >
      {/* Background visual shapes */}
      <div className="absolute top-0 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-2xl pointer-events-none animate-pulse duration-10000" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold tracking-wide uppercase mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>08 . Lịch Trình Hoạt Động</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold font-heading text-dark tracking-tight leading-tight">
            Trạm Dừng Kế Tiếp
          </h3>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">
            Hãy tra cứu thời gian chiếc xe Vision Bus cập bến địa phương bạn để sắp xếp đăng ký nhận vé khám kịp thời.
          </p>
        </div>

        {/* Timeline structure */}
        <div className="relative border-l border-slate-200/80 ml-4 sm:ml-6 space-y-10 pl-6 sm:pl-10 text-left">
          {stationsTimeline.map((station, idx) => {
            const isCurrent = station.status === 'current';
            
            return (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative"
              >
                {/* Visual Timeline Dot indicator */}
                <span className="absolute -left-[45px] sm:-left-[53px] top-1.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white border border-slate-200 shadow-sm">
                  {isCurrent ? (
                    <span className="relative flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                    </span>
                  ) : (
                    <Calendar className="w-4 h-4 text-slate-400" />
                  )}
                </span>

                {/* Card Container */}
                <div className={`bg-white rounded-3xl p-6 sm:p-8 border shadow-sm transition-all duration-300 hover:shadow-xl ${
                  isCurrent ? 'border-primary/45 ring-4 ring-primary/5 bg-gradient-to-r from-white to-primary/2' : 'border-slate-100'
                }`}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    
                    {/* Event main description */}
                    <div className="space-y-3 max-w-xl">
                      {/* Active Status Header pill */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                          <Hourglass className="w-3.5 h-3.5" />
                          <span>{station.date}</span>
                        </span>

                        {isCurrent ? (
                          <span className="text-[10px] font-bold text-white bg-red-500 px-2.5 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                            Đang diễn ra tuần này
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                            Sắp diễn ra
                          </span>
                        )}
                      </div>

                      {/* Station Location Title */}
                      <h4 className="text-lg sm:text-xl font-bold text-dark font-heading leading-tight flex items-start gap-2">
                        <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <span>{station.location}</span>
                      </h4>

                      {/* Station specifics */}
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                        {station.details}
                      </p>

                      {/* Live slots counter */}
                      <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 pt-1.5">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-secondary" />
                          <span>Giới hạn tối đa: 300 lượt</span>
                        </div>
                        <div className="flex items-center gap-1 text-primary">
                          <Ticket className="w-4 h-4" />
                          <span>Còn trống: {station.slotsAvailable} vé mời</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Register CTA button */}
                    <div className="shrink-0 flex items-center md:self-center">
                      <button
                        id={`timeline-register-btn-${station.id}`}
                        onClick={() => onOpenBookingWithStation(station.id)}
                        className={`group flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold shadow-md tracking-wider transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? 'bg-gradient-to-r from-primary to-secondary text-white hover:brightness-105 hover:shadow-primary/20'
                            : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary hover:bg-slate-50'
                        }`}
                      >
                        <span>Đăng ký tham gia</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
