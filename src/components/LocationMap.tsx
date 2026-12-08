import React from 'react';
import { MapPin, Navigation, Clock, Bus, Train, CheckCircle } from 'lucide-react';

export const LocationMap: React.FC = () => {
  const address = '4/11, SFS, Agarwal Farm, Mansarovar, Jaipur, Rajasthan | 302020';
  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=4%2F11%2C+SFS%2C+Agarwal+Farm%2C+Mansarovar%2C+Jaipur%2C+Rajasthan+302020';

  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Map & Landmark Card */}
          <div className="lg:col-span-7 bg-slate-900 dark:bg-slate-850 rounded-2xl overflow-hidden border border-slate-800 text-white p-6 sm:p-8 flex flex-col justify-between shadow-lg relative">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/80 px-3 py-1 rounded-md mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>Prime Jaipur Location</span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
                Convenient Campus at Agarwal Farm, Mansarovar
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Centrally situated at Agarwal Farm, Mansarovar, easily accessible from all parts of Jaipur via Metro, City Bus, and personal vehicle.
              </p>

              {/* Transit connections */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1">
                    <Train className="w-4 h-4" />
                    <span>Jaipur Metro Access</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    5-7 mins drive from Mansarovar Metro Station
                  </div>
                </div>

                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1">
                    <Bus className="w-4 h-4" />
                    <span>Bus & Auto Connectivity</span>
                  </div>
                  <div className="text-xs text-slate-300">
                    Direct walking distance from Agarwal Farm Market bus stop
                  </div>
                </div>
              </div>

              {/* Exact Address Box */}
              <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    Center Address
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {address}
                  </div>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-900 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions on Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Center Amenities & Visiting Guidelines */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-heading font-bold text-lg mb-3">
                <Clock className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <span>Center Visiting Hours</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 mb-4">
                <li className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Monday – Friday</span>
                  <span className="font-semibold text-slate-900 dark:text-white">09:00 AM – 07:30 PM</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Saturday</span>
                  <span className="font-semibold text-slate-900 dark:text-white">09:30 AM – 06:00 PM</span>
                </li>
                <li className="flex justify-between py-1">
                  <span className="font-medium text-slate-800 dark:text-slate-200">Sunday</span>
                  <span className="font-semibold text-sky-700 dark:text-sky-400">By Prior Appointment</span>
                </li>
              </ul>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                💡 Walk-ins are welcome for lab tours and syllabus counseling.
              </div>
            </div>

            {/* Classroom Facilities */}
            <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xs">
              <div className="font-heading font-bold text-base text-slate-900 dark:text-white mb-3">
                Classroom Infrastructure
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Dedicated Workstations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>High-Speed Optical WiFi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Dual Projection Lab</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>100% Power Backup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
