import React, { useState } from 'react';
import { ArrowDownLeft, ArrowLeft, Wallet } from 'lucide-react';
import { BankAccount, ReceiptData } from '../../types/banking';
import { formatINR } from '../../data/demoAccounts';
import { AtmReceiptCard } from './AtmReceiptCard';

interface AtmDepositProps {
  account: BankAccount;
  onDeposit: (amount: number) => ReceiptData | null;
  onBack: () => void;
}

const DEPOSIT_PRESETS = [1000, 2000, 5000, 10000, 25000, 50000];

export const AtmDeposit: React.FC<AtmDepositProps> = ({
  account,
  onDeposit,
  onBack,
}) => {
  const [amountInput, setAmountInput] = useState<string>('5000');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const numericAmount = Number(amountInput);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onDeposit(numericAmount);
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
          <p className="text-xs text-[#172B45]/60">Current Balance</p>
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
              Deposit More Cash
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
                CASH DEPOSIT
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
                Deposit Cash into Account
              </h2>
              <p className="text-xs sm:text-sm text-[#172B45]/65 mt-1">
                Accepted in multiples of ₹100 · Maximum ₹2,00,000 per transaction
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5 text-[#172B45]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <p className="text-xs font-semibold text-[#172B45] mb-2.5">
                Quick Deposit Presets
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DEPOSIT_PRESETS.map((amt) => {
                  const isActive = Number(amountInput) === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setAmountInput(String(amt))}
                      className={`py-3 px-4 rounded-xl border font-mono tabular-nums text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#172B45] text-[#F8F6F0] border-[#172B45] shadow-sm'
                          : 'bg-[#F8F6F0] text-[#172B45] border-[#172B45]/15 hover:border-[#C5A15A] hover:bg-white'
                      }`}
                    >
                      ₹{amt.toLocaleString('en-IN')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="deposit-amount"
                className="block text-xs font-semibold text-[#172B45] mb-1.5"
              >
                Or Enter Deposit Amount (INR)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono font-bold text-[#A6833E]">
                  ₹
                </span>
                <input
                  id="deposit-amount"
                  type="number"
                  min={100}
                  step={100}
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Enter amount in multiples of 100"
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 font-mono tabular-nums text-lg font-semibold text-[#172B45] focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                />
              </div>
            </div>

            {Number.isFinite(numericAmount) &&
              numericAmount > 0 &&
              numericAmount % 100 === 0 &&
              numericAmount <= 200000 && (
                <div className="rounded-xl bg-[#F8F6F0] border border-[#172B45]/10 p-4 flex items-center justify-between text-sm">
                  <span className="text-[#172B45]/75">
                    Updated Balance After Deposit
                  </span>
                  <span className="font-mono tabular-nums font-bold text-[#A6833E]">
                    {formatINR(account.balance + numericAmount)}
                  </span>
                </div>
              )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm sm:text-base font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
            >
              <ArrowDownLeft className="w-4 h-4 text-[#C5A15A]" />
              <span>
                Deposit{' '}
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
