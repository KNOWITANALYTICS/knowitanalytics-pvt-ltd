import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    course: 'Data Analytics (3-4 Months)',
    timing: '9:30 AM - 1:00 PM (5 Days/Week)',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hello Knowit Analytics! My name is ${formData.fullName || 'a student'}. I want to book a Free 2-Day Demo for ${formData.course} (9:30 AM - 1:00 PM) at your Mansarovar center.`
    );
    window.open(`https://wa.me/918949459908?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
                Admissions & Inquiries
              </div>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Claim Your Free 2-Day Demo Seat
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Attend classroom sessions from 9:30 AM to 1:00 PM without paying first. First 5 students also receive flat 5% off, plus referral & test score discounts!
              </p>

              {/* Direct Info Cards */}
              <div className="mt-8 space-y-4">
                {/* Phone */}
                <a
                  href="tel:+918949459908"
                  className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-700 flex items-start gap-4 hover:border-sky-300 dark:hover:border-sky-600 transition-colors shadow-2xs group"
                >
                  <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 group-hover:bg-sky-100 transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Admissions Helpline
                    </div>
                    <div className="font-heading text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      +91 8949459908
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Mon–Sat: 9:00 AM – 7:30 PM
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:knowitanalytics@gmail.com"
                  className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-700 flex items-start gap-4 hover:border-sky-300 dark:hover:border-sky-600 transition-colors shadow-2xs group"
                >
                  <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 group-hover:bg-sky-100 transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Direct Email
                    </div>
                    <div className="font-heading text-base font-bold text-slate-900 dark:text-white mt-0.5 break-all">
                      knowitanalytics@gmail.com
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Response within 2 hours
                    </div>
                  </div>
                </a>

                {/* Address */}
                <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-700 flex items-start gap-4 shadow-2xs">
                  <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Center Address
                    </div>
                    <div className="font-heading text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                      4/11, SFS, Agarwal Farm, Mansarovar, Jaipur, Rajasthan | 302020
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-8 p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-between">
              <div>
                <div className="font-heading font-bold text-emerald-950 dark:text-emerald-200 text-sm">
                  Prefer WhatsApp chat?
                </div>
                <div className="text-xs text-emerald-700 dark:text-emerald-300">
                  Chat directly with our admissions counselor.
                </div>
              </div>
              <button
                onClick={handleWhatsAppDirect}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-colors cursor-pointer shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-9 shadow-md">
              <div className="mb-6">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Reserve Your Free 2-Day Classroom Demo
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Attend without paying first · 9:30 AM – 1:00 PM (5 days a week) · Strict 8–10 student batches.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 px-4 text-center bg-sky-50/60 dark:bg-slate-900/60 rounded-xl border border-sky-100 dark:border-slate-700">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Demo Seat Reserved!
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-6">
                    Thank you, <strong className="text-slate-900 dark:text-white">{formData.fullName}</strong>. Your Free 2-Day Demo inquiry for <strong className="text-slate-900 dark:text-white">{formData.course}</strong> has been logged. Our faculty will call you at <strong className="text-slate-900 dark:text-white">{formData.phone}</strong> to confirm your center visit.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm Faster via WhatsApp</span>
                    </button>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          course: 'Data Analytics (3-4 Months)',
                          timing: '9:30 AM - 1:00 PM (5 Days/Week)',
                          notes: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      Submit Another Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 text-xs text-rose-700 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-lg flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Mobile Number * (Calling / WhatsApp)
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 8949459908"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@gmail.com"
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Course Interest
                      </label>
                      <select
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                      >
                        <option value="Data Analytics (3-4 Months)">Data Analytics (3–4 Months)</option>
                        <option value="Data Science & ML (5-6 Months)">Data Science & ML (5–6 Months)</option>
                        <option value="Both / Need Counselor Guidance">Need Counselor Guidance to Decide</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Class Timing Preference
                    </label>
                    <select
                      value={formData.timing}
                      onChange={(e) => setFormData({ ...formData, timing: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                      <option value="9:30 AM - 1:00 PM (5 Days/Week)">Regular Batch: 9:30 AM – 1:00 PM (30m break, 5 days/wk)</option>
                      <option value="Weekend Professional Batch">Weekend Professional Batch (Sat & Sun)</option>
                      <option value="Flexible Schedule">Discuss with Counselor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Current Background / Questions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Fresher / Working professional. Would like to claim early bird 5% discount."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg shadow-sm transition-all cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>Processing your booking...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-sky-400 dark:text-white" />
                          <span>Claim Free 2-Day Demo & Early Bird Offer</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-center text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                    🔒 No upfront payment required. Experience the classroom teaching quality first.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
