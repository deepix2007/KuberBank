import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Phone,
  ReceiptIndianRupee,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DebitCardVisual } from './DebitCardVisual';

interface LandingPageProps {
  onOpenAtm: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenAtm,
  onNavigateSection,
}) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: 'ATM & Debit Card Support',
    message: '',
  });
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError(null);

    if (!contactForm.name.trim()) {
      setContactError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactForm.email.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }
    if (contactForm.message.trim().length < 10) {
      setContactError('Please enter a brief message of at least 10 characters.');
      return;
    }

    setContactSubmitted(true);
    setContactForm({
      name: '',
      email: '',
      topic: 'ATM & Debit Card Support',
      message: '',
    });
  };

  return (
    <main>
      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#172B45]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#A6833E]">
                KUBER BANK INDIA · PERSONAL &amp; PRIVILEGE BANKING
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#172B45] leading-[1.1] max-w-xl">
                Banking Made Simple. Your Money, Your Control.
              </h1>

              <p className="text-base sm:text-lg text-[#172B45]/75 leading-relaxed max-w-xl">
                Experience secure, simple and seamless ATM banking with Kuber Bank.
                Manage cash withdrawals, instant deposits, balance enquiries, and
                PIN security in one refined self-service terminal.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenAtm}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm sm:text-base font-semibold hover:bg-[#223B5C] shadow-[0_12px_28px_-8px_rgba(23,43,69,0.45)] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F6F0]"
                >
                  <CreditCard className="w-5 h-5 text-[#C5A15A]" />
                  <span>Access ATM</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A15A]" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateSection('services')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white text-[#172B45] border border-[#172B45]/15 text-sm sm:text-base font-semibold hover:border-[#C5A15A] hover:bg-white/90 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
                >
                  <span>Explore Services</span>
                </button>
              </div>

              {/* Clean unboxed trust metadata */}
              <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#172B45]/65">
                <span>Zero-Fee Kuber ATMs</span>
                <span aria-hidden="true" className="text-[#C5A15A]">
                  ·
                </span>
                <span>Instant INR Ledger Updates</span>
                <span aria-hidden="true" className="text-[#C5A15A]">
                  ·
                </span>
                <span>4-Digit PIN Protection</span>
              </div>
            </motion.div>

            {/* Right Interactive Card Visual */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <DebitCardVisual onOpenAtm={onOpenAtm} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24 border-b border-[#172B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 sm:mb-14">
            <p className="text-xs font-semibold tracking-wider text-[#A6833E] mb-2">
              ATM &amp; SELF-SERVICE CAPABILITIES
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              Designed for effortless everyday banking.
            </h2>
            <p className="mt-3 text-base text-[#172B45]/75 leading-relaxed">
              Every Kuber Bank terminal combines institutional security with a calm,
              predictable workflow—putting withdrawals, deposits, and statements
              seconds away.
            </p>
          </div>

          {/* Primary 3 Feature Cards: Secure Banking, Quick Transactions, 24/7 Access */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-[#172B45]/10 shadow-[0_10px_30px_-14px_rgba(23,43,69,0.12)] flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-6 h-6 text-[#172B45]" />
                </div>
                <h3 className="text-xl font-bold text-[#172B45]">
                  Secure Banking
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#172B45]/75 leading-relaxed">
                  Multi-layer PIN verification, automatic session lockout after
                  repeated invalid attempts, and instant cardholder validation on
                  every transaction.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#172B45]/10 flex items-center justify-between text-xs font-semibold text-[#A6833E]">
                <span>01. PIN &amp; Card Guard</span>
                <Lock className="w-4 h-4" />
              </div>
            </motion.article>

            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-[#172B45]/10 shadow-[0_10px_30px_-14px_rgba(23,43,69,0.12)] flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-[#172B45]" />
                </div>
                <h3 className="text-xl font-bold text-[#172B45]">
                  Quick Transactions
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#172B45]/75 leading-relaxed">
                  Preset denomination cash withdrawals, instant cash deposits, and
                  real-time ledger balance updates with itemized digital ATM slips.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#172B45]/10 flex items-center justify-between text-xs font-semibold text-[#A6833E]">
                <span>02. Instant Settlement</span>
                <ReceiptIndianRupee className="w-4 h-4" />
              </div>
            </motion.article>

            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-[#172B45]/10 shadow-[0_10px_30px_-14px_rgba(23,43,69,0.12)] flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center mb-6">
                  <Clock className="w-6 h-6 text-[#172B45]" />
                </div>
                <h3 className="text-xl font-bold text-[#172B45]">
                  24/7 Access
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#172B45]/75 leading-relaxed">
                  Check available balances, review mini statements, and update your
                  4-digit ATM PIN anytime—day or night, across every Kuber terminal.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#172B45]/10 flex items-center justify-between text-xs font-semibold text-[#A6833E]">
                <span>03. Always-On Network</span>
                <KeyRound className="w-4 h-4" />
              </div>
            </motion.article>
          </div>

          {/* Interactive ATM Callout Strip */}
          <div className="mt-10 rounded-2xl bg-[#172B45] text-[#F8F6F0] p-7 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-md">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#C5A15A]">
                INTERACTIVE ATM SIMULATION
              </p>
              <h3 className="text-xl sm:text-2xl font-bold mt-1.5">
                Try all 6 ATM operations in our live terminal.
              </h3>
              <p className="text-sm sm:text-base text-[#F8F6F0]/75 mt-2">
                Log in with a demo card, withdraw or deposit INR, inspect your mini
                statement, or change your 4-digit PIN with full local persistence.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAtm}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#C5A15A] text-[#172B45] text-sm font-bold hover:bg-[#D9BA78] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Launch ATM Simulator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#172B45]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
                ABOUT KUBER BANK
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
                Trusted stewardship built for modern Indian banking.
              </h2>
              <p className="text-base text-[#172B45]/75 leading-relaxed">
                Headquartered in Nariman Point, Mumbai, Kuber Bank blends timeless
                private-banking discipline with responsive digital infrastructure. Our
                self-service ATM architecture is built so individuals and
                businesses can access liquidity with total clarity and confidence.
              </p>
              <p className="text-base text-[#172B45]/75 leading-relaxed">
                Every interaction—from instant denomination selection to
                tamper-evident mini statements—is engineered for zero ambiguity and
                clear auditability.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F8F6F0] p-6 border border-[#172B45]/10">
                <p className="text-3xl font-bold tabular-nums text-[#172B45]">
                  4,200+
                </p>
                <p className="text-sm font-semibold text-[#A6833E] mt-1">
                  ATM Terminals Across India
                </p>
                <p className="text-sm text-[#172B45]/70 mt-2">
                  Serving 28 states with zero-surcharge cash withdrawals for Kuber
                  cardholders.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F6F0] p-6 border border-[#172B45]/10">
                <p className="text-3xl font-bold tabular-nums text-[#172B45]">
                  99.98%
                </p>
                <p className="text-sm font-semibold text-[#A6833E] mt-1">
                  Network Availability (FY 2025–26)
                </p>
                <p className="text-sm text-[#172B45]/70 mt-2">
                  Monitored around the clock to ensure uninterrupted cash and
                  balance services.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F6F0] p-6 border border-[#172B45]/10">
                <p className="text-3xl font-bold tabular-nums text-[#172B45]">
                  ₹50,000
                </p>
                <p className="text-sm font-semibold text-[#A6833E] mt-1">
                  Privilege Daily Withdrawal Limit
                </p>
                <p className="text-sm text-[#172B45]/70 mt-2">
                  Flexible high-value cash access tailored for Privilege Savings and
                  Wealth accounts.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F6F0] p-6 border border-[#172B45]/10">
                <p className="text-3xl font-bold tabular-nums text-[#172B45]">
                  24 / 7
                </p>
                <p className="text-sm font-semibold text-[#A6833E] mt-1">
                  Dedicated Concierge Desk
                </p>
                <p className="text-sm text-[#172B45]/70 mt-2">
                  Immediate card assistance, PIN reset guidance, and dispute
                  resolution in under 2 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
                CONTACT &amp; BRANCH CONCIERGE
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
                Speak with Kuber Bank support anytime.
              </h2>
              <p className="text-base text-[#172B45]/75 leading-relaxed">
                Have questions about ATM limits, card replacement, or privilege
                accounts? Reach our Mumbai headquarters or send a direct inquiry.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#172B45]/10 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-[#C5A15A]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#172B45]">
                      Corporate Headquarters
                    </p>
                    <p className="text-sm text-[#172B45]/70">
                      Kuber House, Plot 18, Nariman Point, Mumbai 400021
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#172B45]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#C5A15A]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#172B45]">
                      24/7 Toll-Free ATM Helpline
                    </p>
                    <p className="text-sm font-mono tabular-nums text-[#172B45]/70">
                      1800-202-8500
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#172B45]/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#C5A15A]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#172B45]">
                      Client Care Email
                    </p>
                    <p className="text-sm text-[#172B45]/70">
                      concierge@kuberbank.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#172B45]/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C5A15A]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#172B45]">
                      Flagship ATM Lounges
                    </p>
                    <p className="text-sm text-[#172B45]/70">
                      Mumbai · Bengaluru · New Delhi · Chennai · Pune
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#172B45]/10 shadow-[0_14px_36px_-16px_rgba(23,43,69,0.12)]">
                <h3 className="text-xl font-bold text-[#172B45]">
                  Send an Inquiry
                </h3>
                <p className="text-sm text-[#172B45]/65 mt-1">
                  Our client desk responds within one business hour.
                </p>

                {contactSubmitted ? (
                  <div className="mt-6 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/50 p-6 space-y-3">
                    <div className="flex items-center gap-2.5 text-[#172B45] font-semibold">
                      <CheckCircle2 className="w-5 h-5 text-[#A6833E]" />
                      <span>Inquiry Received by Kuber Bank</span>
                    </div>
                    <p className="text-sm text-[#172B45]/75">
                      Thank you for reaching out. A Kuber Bank concierge specialist
                      will review your inquiry and contact you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="text-sm font-semibold text-[#172B45] underline decoration-[#C5A15A] underline-offset-4 hover:text-[#A6833E] cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="mt-6 space-y-5" noValidate>
                    {contactError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
                      >
                        {contactError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#172B45] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="e.g. Rohan Deshmukh"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 text-sm text-[#172B45] placeholder:text-[#172B45]/40 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#172B45] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm((p) => ({ ...p, email: e.target.value }))
                          }
                          placeholder="name@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 text-sm text-[#172B45] placeholder:text-[#172B45]/40 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#172B45] mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="contact-topic"
                        value={contactForm.topic}
                        onChange={(e) =>
                          setContactForm((p) => ({ ...p, topic: e.target.value }))
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 text-sm text-[#172B45] focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                      >
                        <option>ATM &amp; Debit Card Support</option>
                        <option>Privilege Savings Account</option>
                        <option>PIN &amp; Security Assistance</option>
                        <option>Branch Appointment</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#172B45] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm((p) => ({ ...p, message: e.target.value }))
                        }
                        placeholder="How can Kuber Bank assist you today?"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 text-sm text-[#172B45] placeholder:text-[#172B45]/40 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowRight className="w-4 h-4 text-[#C5A15A]" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#172B45] text-[#F8F6F0] py-12 border-t border-[#C5A15A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-[#F8F6F0]/15">
            <div>
              <BrandLogo variant="light" />
              <p className="text-xs text-[#F8F6F0]/65 mt-2">
                Banking Made Simple. Your Money, Your Control.
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-sm text-[#F8F6F0]/80">
              <button
                type="button"
                onClick={() => onNavigateSection('home')}
                className="hover:text-[#C5A15A] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('services')}
                className="hover:text-[#C5A15A] transition-colors cursor-pointer"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('about')}
                className="hover:text-[#C5A15A] transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="hover:text-[#C5A15A] transition-colors cursor-pointer"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={onOpenAtm}
                className="font-semibold text-[#C5A15A] hover:text-[#D9BA78] transition-colors cursor-pointer"
              >
                Access ATM
              </button>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#F8F6F0]/60">
            <p>© {new Date().getFullYear()} KUBER BANK. All rights reserved.</p>
            <p>
              Interactive ATM simulation using local browser storage for demonstration
              only.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
};
