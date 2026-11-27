import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Wifi } from 'lucide-react';

interface DebitCardVisualProps {
  onOpenAtm: () => void;
}

export const DebitCardVisual: React.FC<DebitCardVisualProps> = ({ onOpenAtm }) => {
  return (
    <div className="relative w-full max-w-[500px] mx-auto lg:ml-auto">
      {/* Architectural ivory & gold backdrop frame */}
      <div className="relative rounded-3xl bg-white border border-[#172B45]/10 p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(23,43,69,0.16)]">
        {/* Subtle top gold accent rule */}
        <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#172B45]/10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              KUBER BANK ATM TERMINAL
            </p>
            <p className="text-sm font-medium text-[#172B45] mt-0.5">
              Instant Self-Service Access
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#172B45]/70">
            <ShieldCheck className="w-4 h-4 text-[#C5A15A]" />
            <span>256-Bit Encrypted</span>
          </div>
        </div>

        {/* Luxury Kuber Bank Debit Card */}
        <motion.div
          whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={onOpenAtm}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenAtm();
            }
          }}
          aria-label="Open Kuber Bank ATM Simulator with demo card"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#172B45] via-[#1C3554] to-[#0F1E32] text-[#F8F6F0] p-6 sm:p-7 shadow-[0_20px_40px_-12px_rgba(23,43,69,0.45)] border border-[#C5A15A]/45 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
        >
          {/* Decorative geometric gold arcs */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 240"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
            preserveAspectRatio="none"
          >
            <circle
              cx="340"
              cy="40"
              r="130"
              stroke="#C5A15A"
              strokeWidth="1"
              fill="none"
            />
            <circle
              cx="340"
              cy="40"
              r="90"
              stroke="#C5A15A"
              strokeWidth="0.75"
              fill="none"
            />
            <path
              d="M0 190 Q 160 130 400 205"
              stroke="#C5A15A"
              strokeWidth="0.9"
              fill="none"
            />
          </svg>

          {/* Card Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-[#C5A15A]/15 border border-[#C5A15A]/60 flex items-center justify-center">
                <span className="text-xs font-bold text-[#C5A15A]">K</span>
              </div>
              <div>
                <span className="text-sm font-bold tracking-wide text-[#F8F6F0]">
                  KUBER BANK
                </span>
                <span className="block text-[10px] tracking-widest text-[#C5A15A] font-medium">
                  PRIVILEGE RESERVE
                </span>
              </div>
            </div>
            <Wifi className="w-5 h-5 text-[#C5A15A] rotate-90" aria-hidden="true" />
          </div>

          {/* EMV Gold Chip */}
          <div className="relative z-10 mt-6 mb-5 flex items-center justify-between">
            <div
              className="w-11 h-8 rounded-md bg-gradient-to-br from-[#E2C686] via-[#C5A15A] to-[#9E7C38] border border-[#F8F6F0]/30 shadow-inner relative overflow-hidden"
              aria-hidden="true"
            >
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#172B45]/35" />
              <div className="absolute inset-y-0 left-1/3 w-[1px] bg-[#172B45]/35" />
              <div className="absolute inset-y-0 right-1/3 w-[1px] bg-[#172B45]/35" />
            </div>
            <span className="text-xs font-medium text-[#F8F6F0]/70 group-hover:text-[#C5A15A] transition-colors">
              Tap card to launch ATM →
            </span>
          </div>

          {/* Card Number */}
          <div className="relative z-10 font-mono tabular-nums text-lg sm:text-xl tracking-[0.16em] text-[#F8F6F0] font-medium">
            4532 8910 3421 7804
          </div>

          {/* Card Footer */}
          <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-wider text-[#F8F6F0]/55">
                CARD HOLDER
              </p>
              <p className="text-sm font-semibold tracking-wide text-[#F8F6F0] mt-0.5">
                AARAV SHARMA
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] tracking-wider text-[#F8F6F0]/55">
                VALID THRU
              </p>
              <p className="text-sm font-mono tabular-nums font-medium text-[#C5A15A] mt-0.5">
                09/29
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom quick-test summary strip */}
        <div className="mt-6 pt-5 border-t border-[#172B45]/10 grid grid-cols-3 gap-4 text-left">
          <div>
            <p className="text-xs text-[#172B45]/60">Demo Card</p>
            <p className="text-xs font-mono tabular-nums font-semibold text-[#172B45] mt-0.5">
              4532 •••• 7804
            </p>
          </div>
          <div>
            <p className="text-xs text-[#172B45]/60">Demo PIN</p>
            <p className="text-xs font-mono tabular-nums font-semibold text-[#172B45] mt-0.5">
              1234
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#172B45]/60">Sample Balance</p>
            <p className="text-xs font-mono tabular-nums font-semibold text-[#A6833E] mt-0.5">
              ₹1,48,500
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
