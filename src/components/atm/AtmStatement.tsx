import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  FileText,
  Printer,
} from 'lucide-react';
import { BankAccount } from '../../types/banking';
import { formatDateTime, formatINR } from '../../data/demoAccounts';

interface AtmStatementProps {
  account: BankAccount;
  onBack: () => void;
}

type FilterType = 'all' | 'credit' | 'debit';

export const AtmStatement: React.FC<AtmStatementProps> = ({
  account,
  onBack,
}) => {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTransactions = account.transactions.filter((tx) => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15A]" />
          <span>Back to Menu</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-xs font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4 text-[#C5A15A]" />
          <span>Print Statement</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B45]/10 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#172B45]/10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              MINI STATEMENT
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
              Recent Account Activity
            </h2>
            <p className="text-xs sm:text-sm text-[#172B45]/65 mt-0.5">
              {account.holderName} · Available Balance:{' '}
              <span className="font-mono tabular-nums font-semibold text-[#172B45]">
                {formatINR(account.balance)}
              </span>
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter transactions"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F8F6F0] border border-[#172B45]/10 self-start"
          >
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'credit', label: 'Credits' },
                { key: 'debit', label: 'Debits' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#172B45] text-[#F8F6F0] shadow-sm'
                    : 'text-[#172B45]/70 hover:text-[#172B45]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="rounded-xl bg-[#F8F6F0] border border-[#172B45]/10 p-8 text-center">
            <FileText className="w-8 h-8 text-[#C5A15A] mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#172B45]">
              No matching transactions found
            </p>
            <p className="text-xs text-[#172B45]/60 mt-1">
              Try switching the filter tab to view all recent entries.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#172B45]/10">
            {filteredTransactions.map((tx) => {
              const { date, time } = formatDateTime(tx.date);
              const isCredit = tx.type === 'credit';

              return (
                <div
                  key={tx.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        isCredit
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#F8F6F0] border-[#172B45]/15 text-[#172B45]'
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#172B45]">
                        {tx.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#172B45]/60 mt-1">
                        <span>{date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{time}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{tx.referenceId}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tx.channel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right pl-13 sm:pl-0 shrink-0">
                    <p
                      className={`text-sm sm:text-base font-mono tabular-nums font-bold ${
                        isCredit ? 'text-emerald-700' : 'text-[#172B45]'
                      }`}
                    >
                      {isCredit ? '+ ' : '- '}
                      {formatINR(tx.amount)}
                      <span className="ml-1.5 text-[11px] font-sans font-semibold">
                        {isCredit ? 'CR' : 'DR'}
                      </span>
                    </p>
                    <p className="text-xs font-mono tabular-nums text-[#172B45]/55 mt-0.5">
                      Bal: {formatINR(tx.balanceAfter)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
