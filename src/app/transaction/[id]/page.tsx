import transactionsData from '../../../data/transactions.json';
import { Transaction } from '../../../types';
import { formatDetailDateTime } from '../../../utils/dateFormat';
import BackButton from '../../../components/BackButton';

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
        <BackButton />
      </div>

      <div className="text-5xl font-bold text-center mb-2 text-primary">${transaction.amount.toFixed(2)}</div>
      <div className="text-center text-[15px] text-secondary mb-1">{transaction.transactionName}</div>
      <div className="text-center text-[13px] text-tertiary mb-8">{formattedDateTime}</div>

      <div className="bg-card rounded-xl p-4 shadow-sm">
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
