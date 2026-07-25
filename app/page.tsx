'use client';

import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Zap,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Share2,
  Sparkles,
  ArrowRight,
  Building2,
  Lock,
  ChevronDown
} from 'lucide-react';
import { MARKET_OPTIONS, REFERRAL_OPTIONS, waitlistSchema } from '@/lib/validations';

interface SuccessData {
  fullName: string;
  contact: string;
  position: number;
  totalCount: number;
  referralCode: string;
  mode: string;
}

export default function WaitlistPage() {
  // Form State
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [market, setMarket] = useState<string>(MARKET_OPTIONS[0]);
  const [referralSource, setReferralSource] = useState<string>(REFERRAL_OPTIONS[0]);

  // Validation & UI State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('https://waitlist.malcredit.ph');

  // Fetch initial total count on mount and set location URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
    async function fetchStats() {
      try {
        const res = await fetch('/api/waitlist');
        if (res.ok) {
          const data = await res.json();
          if (typeof data.totalCount === 'number') {
            setTotalCount(data.totalCount);
          }
        }
      } catch {
        // Silently preserve default count
      }
    }
    fetchStats();
  }, []);

  // Real-time client-side field validation helper
  const validateField = (name: string, value: string) => {
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const formData = {
      fullName,
      contact,
      market,
      referralSource
    };

    // Client side Zod validation
    const result = waitlistSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.details) {
          setErrors(data.details);
        } else {
          setServerError(data.error || 'Failed to submit registration. Please try again.');
        }
        setIsSubmitting(false);
        return;
      }

      // Success
      setSuccessData(data.data);
      if (data.data.totalCount) {
        setTotalCount(data.data.totalCount);
      }
    } catch (err: unknown) {
      console.error('Waitlist submission error:', err);
      setServerError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyReferralLink = () => {
    const link = `${shareUrl}?ref=${successData?.referralCode || 'EARLY'}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden flex flex-col justify-between">
      {/* Dynamic Ambient Background Elements */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-600/10 blur-[130px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[150px] animate-pulse-slow" />
        <div className="absolute top-[35%] right-[15%] w-[350px] h-[350px] rounded-full bg-cyan-600/5 blur-[120px]" />
      </div>

      {/* Main Content Wrap */}
      <div className="relative z-10">
        {/* Navigation / Header */}
        <header className="w-full border-b border-slate-800/60 bg-slate-950/40 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-lg shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <span className="font-bold text-lg text-white tracking-tight">MAL CREDIT</span>
                <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  🇵🇭 PHILIPPINES
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Pilot Waitlist Open</span>
            </div>
          </div>
        </header>

        {/* Main Section */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-20">
          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Next-Generation Micro-Lending & SME Growth Capital</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-6">
              Empowering Filipino Businesses & Individuals with{' '}
              <span className="emerald-gradient-text">Fair Digital Credit</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto">
              Skip traditional bank delays. Mal Credit provides transparent, fast SME growth capital and flexible personal financing across the Philippines. Zero hidden fees.
            </p>

            {/* Social Proof Counter */}
            <div className="mt-8 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-300">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>
                Join <strong className="text-emerald-400">{totalCount.toLocaleString()}</strong> SME owners & applicants in priority queue
              </span>
            </div>
          </div>

          {/* Registration Form / Success Card Grid */}
          <div className="max-w-xl mx-auto">
            {successData ? (
              /* Success Confirmation Card */
              <div className="glass-panel rounded-2xl p-6 sm:p-8 text-center emerald-glow animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-center mx-auto mb-5 text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">You&apos;re on the List!</h2>
                <p className="text-slate-300 text-sm sm:text-base mb-6">
                  Mabuhay, <strong className="text-white">{successData.fullName}</strong>! We&apos;ve reserved your priority access spot.
                </p>

                {/* Queue Position Pill */}
                <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-4 mb-6">
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Your Priority Queue Position</div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400">#{successData.position}</div>
                  <div className="text-xs text-slate-400 mt-1">Out of {successData.totalCount} early applicants</div>
                </div>

                {/* Referral Code Box */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6">
                  <div className="text-xs text-slate-400 font-medium mb-2">Share your referral link to skip ahead in line:</div>
                  <div className="flex items-center justify-between bg-slate-900 border border-slate-700/80 rounded-lg p-2.5">
                    <span className="font-mono text-xs sm:text-sm text-emerald-300 truncate mr-2">
                      {shareUrl}?ref={successData.referralCode}
                    </span>
                    <button
                      onClick={copyReferralLink}
                      className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold text-xs px-3 py-1.5 rounded-md transition-colors"
                      type="button"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" /> Instant Notification on Launch
                  </span>
                </div>
              </div>
            ) : (
              /* Signup Form */
              <div className="glass-panel rounded-2xl p-6 sm:p-8">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Reserve Priority Early Access</h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Sign up now to qualify for reduced rates and zero processing fees during pilot launch.
                  </p>
                </div>

                {serverError && (
                  <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block text-red-200">Submission Error</strong>
                      {serverError}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Full Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. Juan Dela Cruz"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        validateField('fullName', e.target.value);
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border text-white placeholder-slate-500 focus:outline-none transition-all text-sm ${
                        errors.fullName
                          ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Contact Info (Email or Phone) */}
                  <div>
                    <label htmlFor="contact" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Email or Mobile Phone <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="contact"
                      name="contact"
                      type="text"
                      inputMode="email"
                      autoComplete="email"
                      required
                      placeholder="juan@example.ph or +63 917 123 4567"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        validateField('contact', e.target.value);
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border text-white placeholder-slate-500 focus:outline-none transition-all text-sm ${
                        errors.contact
                          ? 'border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                          : 'border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500'
                      }`}
                    />
                    {errors.contact ? (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.contact}
                      </p>
                    ) : (
                      <p className="mt-1 text-[11px] text-slate-400">
                        We respect your privacy. Used solely for waitlist status &amp; loan eligibility update.
                      </p>
                    )}
                  </div>

                  {/* Market Region Selection */}
                  <div>
                    <label htmlFor="market" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      Target Market Region / Credit Segment <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="market"
                        name="market"
                        required
                        value={market}
                        onChange={(e) => setMarket(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm appearance-none pr-10"
                      >
                        {MARKET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-slate-900 text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Referral Source Selection */}
                  <div>
                    <label htmlFor="referralSource" className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">
                      How Did You Hear About Us? <span className="text-emerald-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="referralSource"
                        name="referralSource"
                        required
                        value={referralSource}
                        onChange={(e) => setReferralSource(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm appearance-none pr-10"
                      >
                        {REFERRAL_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-slate-900 text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-bold text-base emerald-glow-btn flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        <span>Securing Spot...</span>
                      </>
                    ) : (
                      <>
                        <span>Join Priority Waitlist</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-4 pt-4 border-t border-slate-800/80 text-center flex items-center justify-center gap-2 text-xs text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-Bit SSL Encrypted &amp; Data Privacy Compliant</span>
                </div>
              </div>
            )}
          </div>

          {/* Product Benefits Section */}
          <div className="mt-20 sm:mt-28">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3">
                Why Filipino Businesses Choose Mal Credit
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Designed to eliminate friction, lengthy approval loops, and punitive hidden fees.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">3-Minute Qualification</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Submit digital verification with standard PH ID. Algorithmic underwriting gives instant initial decision.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Zero Surprise Fees</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Transparent fixed interest rates. Clear repayment terms with zero early settlement penalties.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Tailored SME &amp; Personal Capital</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  From inventory financing to working capital loans ranging from ₱10,000 up to ₱500,000+.
                </p>
              </div>
            </div>
          </div>

          {/* Regional Pilot Coverage Banner */}
          <div className="mt-16 sm:mt-24 glass-panel rounded-2xl p-6 sm:p-10 text-center">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                Expanding Across Key Philippine Economic Hubs
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6">
                Pilot allocations reserved for SMEs &amp; borrowers in Metro Manila, Metro Cebu, Metro Davao, Clark, Iloilo, and Cagayan de Oro.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['Metro Manila', 'Metro Cebu', 'Metro Davao', 'Clark & Subic', 'Iloilo City', 'Cagayan de Oro'].map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-emerald-300 text-xs font-medium"
                  >
                    📍 {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/60 bg-slate-950 py-8 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-slate-300">Mal Credit Philippines</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="/sitemap.xml" className="hover:text-emerald-400 transition-colors">Sitemap</a>
            <a href="/robots.txt" className="hover:text-emerald-400 transition-colors">Robots.txt</a>
            <span className="text-slate-400">Data Privacy Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
