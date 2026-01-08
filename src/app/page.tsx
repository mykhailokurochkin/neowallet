import CardBalance from '../components/CardBalance';
import DailyPoints from '../components/DailyPoints';
import TransactionList from '../components/TransactionList';
import { getDailyPoints } from '../utils/dailyPoints';
import transactionsData from '../data/transactions.json';
import { Transaction } from '../types';

export default function Home() {
  const cardBalance = Math.random() * 1500;
  const maxLimit = 1500;

  const dailyPoints = getDailyPoints();

  const transactions = transactionsData as Transaction[];

  return (
    <main className="px-4 pt-6 pb-2 max-w-lg mx-auto flex flex-col gap-4">
      <CardBalance balance={cardBalance} maxLimit={maxLimit} />
      <DailyPoints points={dailyPoints.displayValue} />
      <TransactionList transactions={transactions} maxItems={10} />
    </main>
  );
}
