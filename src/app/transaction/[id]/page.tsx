'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import transactionsData from '../../../data/transactions.json';
import { Transaction } from '../../../types';
import { formatDetailDateTime } from '../../../utils/dateFormat';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TransactionDetail({ params }: PageProps) {
  const { id } = await params;
  const transaction = (transactionsData as any[]).find((t: any) => t.id === id) as Transaction | undefined;

  if (!transaction) {
    return <div className="p-6 text-center">Transaction not found</div>;
  }

  const formattedDateTime = formatDetailDateTime(transaction.date);

  return (
    <div className="min-h-screen p-4 pt-6 max-w-lg mx-auto">
      <div className="flex items-center mb-6">
        <button
          className="w-8 h-8 flex items-center justify-center text-primary text-lg active:opacity-60 transition-opacity"
          onClick={() => window.history.back()}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
      </div>

      <div className="text-5xl font-bold text-center mb-2 text-primary">${transaction.amount.toFixed(2)}</div>
      <div className="text-center text-[15px] text-secondary mb-1">{transaction.transactionName}</div>
      <div className="text-center text-[13px] text-tertiary mb-8">{formattedDateTime}</div>

      <div className="bg-card rounded-xl p-4 shadow-sm mb-4">
        <div className="flex justify-between items-center py-3 border-b border-border">
          <span className="text-[15px] text-primary">Status</span>
          <span className="text-[15px] text-secondary">{transaction.status || 'Approved'}</span>
        </div>
        <div className="flex justify-between items-center py-3 border-b border-border">
          <span className="text-[15px] text-primary"></span>
          <span className="text-[15px] text-secondary text-right">{transaction.cardDetails || 'RBC Bank Debit Card'}</span>
        </div>
        <div className="flex justify-between items-center py-3">
          <span className="text-[15px] text-primary">Total</span>
          <span className="text-[15px] font-semibold text-primary">${transaction.amount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
