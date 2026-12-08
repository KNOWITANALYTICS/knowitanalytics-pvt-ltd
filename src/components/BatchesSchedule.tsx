import React from 'react';
import { Calendar, Clock, Coffee, Gift, Award, Users2, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface BatchesScheduleProps {
  onScrollTo: (id: string) => void;
}

export const BatchesSchedule: React.FC<BatchesScheduleProps> = ({ onScrollTo }) => {
  return (
    <section id="batches" className="py-20 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
            Class Schedule & Admissions
          </div>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Class Timings, Trial & Course Discounts
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Structured daily immersive classroom routine at our Mansarovar campus designed for deep practical skill mastery.
          </p>
        </div>

        {/* 1. Classes Routine & Schedule Banner */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            {/* Daily Timing */}
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                <Clock className="w-4 h-4" />
                <span>Class Timings</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-heading text-white">
                9:30 AM – 1:00 PM
              </div>
              <div className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                <Coffee className="w-3.5 h-3.5 text-amber-400" />
                <span>Includes 30-min practical break</span>
              </div>
            </div>

            {/* Weekly Schedule */}
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                <Calendar className="w-4 h-4" />
                <span>Weekly Schedule</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-heading text-white">
                5 Days a Week
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Monday to Friday daily classroom training
              </div>
            </div>

            {/* Batch Cap */}
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                <Users2 className="w-4 h-4" />
                <span>Batch Capacity</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-heading text-white">
                8–10 Students
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Personalized desk space & mentor guidance
              </div>
            </div>

            {/* 100% Job Assistance */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-sky-900/60 to-slate-800 border border-sky-600/40">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Career Guarantee</span>
              </div>
              <div className="text-xl sm:text-2xl font-bold font-heading text-white">
                100% Job Assistance
              </div>
              <div className="text-xs text-slate-300 mt-1">
                Mock rounds, ATS resume & interview referrals
              </div>
            </div>
          </div>
        </div>

        {/* 2. Trial & 3 Discount Tiers Grid (Requested Replacement) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card 1: Classroom Trial */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-sky-300/80 dark:border-sky-500/40 p-6 flex flex-col justify-between shadow-md relative overflow-hidden group hover:border-sky-500 transition-all">
            <div className="absolute top-0 right-0 bg-sky-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
              No Risk
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-2">
                Classroom Trial
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                Free 2-Day Demo
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Attend without paying first. Sit in on live classroom sessions, meet our mentors, see our teaching style, and evaluate our laboratory setup firsthand.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero Upfront Payment Required</span>
              </span>
            </div>
          </div>

          {/* Card 2: 1st Discount */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded mb-2">
                <Gift className="w-3.5 h-3.5" />
                <span>1st Offer</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                Early Bird 5% OFF
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                The first 5 students who register for any upcoming Data Analytics or Data Science batch receive an instant <strong>flat 5% discount</strong> on tuition.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                First 5 Students in each batch
              </span>
            </div>
          </div>

          {/* Card 3: 2nd Discount */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded mb-2">
                <Award className="w-3.5 h-3.5" />
                <span>2nd Offer</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                Merit Test Discount
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Course discount based on examination test score. Take our 20-minute analytical & reasoning evaluation at the center to unlock special merit concessions.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Performance-based fee waiver
              </span>
            </div>
          </div>

          {/* Card 4: 3rd Discount */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-emerald-300 dark:border-emerald-700/60 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded mb-2">
                <Users2 className="w-3.5 h-3.5" />
                <span>3rd Offer</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                10% Referral Discount
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                On referral, get a <strong>10% flat discount to BOTH</strong>. The student who refers and the new student enrolling both enjoy a 10% fee reduction!
              </p>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                10% OFF for Both Students
              </span>
            </div>
          </div>
        </div>

        {/* 3. Action Callout */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
              Ready to attend the Free 2-Day Classroom Demo?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
              Classes are held from <strong>9:30 AM to 1:00 PM (Monday to Friday)</strong> with 30-min break. Claim your demo seat or early bird 5% discount today!
            </p>
          </div>
          <button
            onClick={() => onScrollTo('contact')}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <span>Book Free 2-Day Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
