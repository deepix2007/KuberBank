import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Printer, X } from 'lucide-react';
import { ReceiptData } from '../../types/banking';
import { formatDateTime, formatINR } from '../../data/demoAccounts';

interface AtmReceiptCardProps {
  receipt: ReceiptData;
  onClose: () => void;
}

export const AtmReceiptCard: React.FC<AtmReceiptCardProps> = ({
  receipt,
  onClose,
}) => {
  const { date, time } = formatDateTime(receipt.timestamp);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-[#F8F6F0] border border-[#C5A15A]/50 p-6 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-dashed border-[#172B45]/20">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              KUBER BANK · ATM RECEIPT
            </p>
            <h4 className="text-base font-bold text-[#172B45]">
              {receipt.operation}
            </h4>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close receipt"
          className="p-1.5 rounded-lg text-[#172B45]/60 hover:text-[#172B45] hover:bg-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <dl className="py-4 space-y-2.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-[#172B45]/65">Reference ID</dt>
          <dd className="font-mono tabular-nums font-medium text-[#172B45]">
            {receipt.referenceId}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#172B45]/65">Date &amp; Time</dt>
          <dd className="font-mono tabular-nums text-[#172B45]">
            {date} · {time}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#172B45]/65">Card Number</dt>
          <dd className="font-mono tabular-nums text-[#172B45]">
            {receipt.maskedCard}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#172B45]/65">Card Holder</dt>
          <dd className="font-medium text-[#172B45]">{receipt.holderName}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[#172B45]/65">Terminal Branch</dt>
          <dd className="text-[#172B45]">{receipt.branchName}</dd>
        </div>

        {typeof receipt.amount === 'number' && (
          <div className="flex justify-between gap-4 pt-2 border-t border-dashed border-[#172B45]/15">
            <dt className="font-semibold text-[#172B45]">Transaction Amount</dt>
            <dd className="font-mono tabular-nums font-bold text-[#172B45]">
              {formatINR(receipt.amount)}
            </dd>
          </div>
        )}

        {receipt.notesBreakdown && receipt.notesBreakdown.length > 0 && (
          <div className="pt-2">
            <dt className="text-xs font-semibold text-[#172B45]/65 mb-1.5">
              Cash Notes Dispensed
            </dt>
            <dd className="flex flex-wrap gap-2">
              {receipt.notesBreakdown.map((item) => (
                <span
                  key={item.denomination}
                  className="text-xs font-mono tabular-nums bg-white border border-[#172B45]/15 rounded-lg px-2.5 py-1 text-[#172B45]"
                >
                  ₹{item.denomination} × {item.count}
                </span>
              ))}
            </dd>
          </div>
        )}

        <div className="flex justify-between gap-4 pt-2 border-t border-dashed border-[#172B45]/20">
          <dt className="font-semibold text-[#172B45]">Available Balance</dt>
          <dd className="font-mono tabular-nums font-bold text-[#A6833E]">
            {formatINR(receipt.availableBalance)}
          </dd>
        </div>
      </dl>

      <div className="pt-3 border-t border-[#172B45]/10 flex items-center justify-between gap-3">
        <span className="text-xs text-[#172B45]/55">
          Thank you for banking with KUBER BANK
        </span>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#172B45]/15 text-xs font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5 text-[#C5A15A]" />
          <span>Print Slip</span>
        </button>
      </div>
    </motion.div>
  );
};
