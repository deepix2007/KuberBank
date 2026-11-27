import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Banknote, ShieldAlert } from 'lucide-react';
import { BankAccount, ReceiptData } from '../../types/banking';
import { computeNoteBreakdown, formatINR } from '../../data/demoAccounts';
import { AtmReceiptCard } from './AtmReceiptCard';

interface AtmWithdrawProps {
  account: BankAccount;
  onWithdraw: (amount: number) => ReceiptData | null;
  onBack: () => void;
}

const PRESET_AMOUNTS = [500, 1000, 2000, 5000, 10000, 20000];

export const AtmWithdraw: React.FC<AtmWithdrawProps> = ({
  account,
  onWithdraw,
  onBack,
}) => {
  const [selectedAmount, setSelectedAmount] = useState<string>('2000');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const numericAmount = Number(selectedAmount);
  const isInsufficient = numericAmount > account.balance;
  const exceedsLimit = numericAmount > account.dailyWithdrawalLimit;
  const invalidMultiple =
    !Number.isFinite(numericAmount) ||
    numericAmount <= 0 ||
    numericAmount % 100 !== 0;

  const previewBreakdown =
    !invalidMultiple && !isInsufficient && !exceedsLimit
      ? computeNoteBreakdown(numericAmount)
      : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onWithdraw(numericAmount);
    if (res) {
      setReceipt(res);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15A]" />
          <span>Back to Menu</span>
        </button>

        <div className="text-right">
          <p className="text-xs text-[#172B45]/60">Available Balance</p>
          <p className="text-base font-mono tabular-nums font-bold text-[#172B45]">
            {formatINR(account.balance)}
          </p>
        </div>
      </div>

      {receipt ? (
        <div className="space-y-4">
          <AtmReceiptCard receipt={receipt} onClose={() => setReceipt(null)} />
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setReceipt(null)}
              className="px-5 py-2.5 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer"
            >
              Make Another Withdrawal
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
            >
              Return to ATM Menu
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B45]/10 shadow-sm">
          <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#172B45]/10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
                CASH WITHDRAWAL
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
                Select or Enter Withdrawal Amount
              </h2>
              <p className="text-xs sm:text-sm text-[#172B45]/65 mt-1">
                Multiples of ₹100 only · Single transaction limit{' '}
                {formatINR(account.dailyWithdrawalLimit)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center shrink-0">
              <Banknote className="w-5 h-5 text-[#172B45]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Preset Denominations */}
            <div>
              <p className="text-xs font-semibold text-[#172B45] mb-2.5">
                Quick Cash Selection
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {PRESET_AMOUNTS.map((amt) => {
                  const isActive = Number(selectedAmount) === amt;
                  const disabledAmt = amt > account.balance;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedAmount(String(amt))}
                      className={`py-3 px-4 rounded-xl border font-mono tabular-nums text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#172B45] text-[#F8F6F0] border-[#172B45] shadow-sm'
                          : disabledAmt
                          ? 'bg-[#F8F6F0]/60 text-[#172B45]/45 border-[#172B45]/10 hover:border-[#172B45]/25'
                          : 'bg-[#F8F6F0] text-[#172B45] border-[#172B45]/15 hover:border-[#C5A15A] hover:bg-white'
                      }`}
                    >
                      ₹{amt.toLocaleString('en-IN')}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Amount Input */}
            <div>
              <label
                htmlFor="withdraw-amount"
                className="block text-xs font-semibold text-[#172B45] mb-1.5"
              >
                Or Enter Custom Amount (INR)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono font-bold text-[#A6833E]">
                  ₹
                </span>
                <input
                  id="withdraw-amount"
                  type="number"
                  min={100}
                  step={100}
                  value={selectedAmount}
                  onChange={(e) => setSelectedAmount(e.target.value)}
                  placeholder="Enter amount in multiples of 100"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 font-mono tabular-nums text-lg font-semibold text-[#172B45] focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                />
              </div>
            </div>

            {/* Inline Warnings for Insufficient Balance or Limit */}
            {selectedAmount !== '' && isInsufficient && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-center gap-2.5 text-sm text-red-900">
                <ShieldAlert className="w-4 h-4 text-red-700 shrink-0" />
                <span>
                  Insufficient balance. Your available balance is{' '}
                  <strong className="font-mono tabular-nums">
                    {formatINR(account.balance)}
                  </strong>
                  .
                </span>
              </div>
            )}

            {selectedAmount !== '' && !isInsufficient && exceedsLimit && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-center gap-2.5 text-sm text-amber-950">
                <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                  Exceeds single-withdrawal limit of{' '}
                  <strong className="font-mono tabular-nums">
                    {formatINR(account.dailyWithdrawalLimit)}
                  </strong>
                  .
                </span>
              </div>
            )}

            {/* Cash Note Preview */}
            {previewBreakdown.length > 0 && (
              <div className="rounded-xl bg-[#F8F6F0] border border-[#172B45]/10 p-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#172B45]/75">
                  Estimated Currency Dispatch
                </span>
                <div className="flex flex-wrap gap-2">
                  {previewBreakdown.map((item) => (
                    <span
                      key={item.denomination}
                      className="text-xs font-mono tabular-nums bg-white border border-[#C5A15A]/40 rounded-lg px-2.5 py-1 text-[#172B45] font-medium"
                    >
                      ₹{item.denomination} × {item.count}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm sm:text-base font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
            >
              <ArrowUpRight className="w-4 h-4 text-[#C5A15A]" />
              <span>
                Withdraw{' '}
                {Number.isFinite(numericAmount) && numericAmount > 0
                  ? formatINR(numericAmount)
                  : 'Cash'}
              </span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
