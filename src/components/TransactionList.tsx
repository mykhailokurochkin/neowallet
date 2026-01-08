import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuildingColumns,
  faStore,
  faBullseye,
  faWifi,
  faCartShopping,
  faBasketShopping,
  faMugHot,
  faTv,
  faChevronRight
} from '@fortawesome/free-solid-svg-icons';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import { Transaction } from '../types';
import { formatTransactionDate } from '../utils/dateFormat';
import { getRandomIconColor } from '../utils/iconGenerator';

const iconMap: { [key: string]: any } = {
  'apple': faApple,
  'building-columns': faBuildingColumns,
  'store': faStore,
  'bullseye': faBullseye,
  'wifi': faWifi,
  'cart-shopping': faCartShopping,
  'basket-shopping': faBasketShopping,
  'mug-hot': faMugHot,
  'tv': faTv,
};

interface TransactionListProps {
  transactions: Transaction[];
  maxItems?: number;
}

export default function TransactionList({ transactions, maxItems = 10 }: TransactionListProps) {
  const displayTransactions = transactions.slice(0, maxItems);

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm">
      <h2 className="text-lg font-bold mb-4 text-primary">Latest Transactions</h2>
      <div className="flex flex-col">
        {displayTransactions.map((transaction, index) => {
          const icon = iconMap[transaction.icon] || faBuildingColumns;
          const iconColor = getRandomIconColor(transaction.id);
          const formattedDate = formatTransactionDate(transaction.date);
          const isLast = index === displayTransactions.length - 1;

          return (
            <Link href={`/transaction/${transaction.id}`} key={transaction.id}>
              <div className={`flex items-center py-3 -mx-2 px-2 rounded-lg cursor-pointer hover:bg-black/5 active:bg-black/10 transition-colors duration-200 ${!isLast ? 'border-b border-border' : ''}`}>
                <div
                  className="w-11 h-11 rounded-[10px] flex items-center justify-center mr-3 flex-shrink-0 text-white text-xl"
                  style={{ backgroundColor: iconColor }}
                >
                  <FontAwesomeIcon icon={icon} className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="text-[15px] font-semibold text-primary">{transaction.transactionName}</span>
                    <span className={`text-[15px] font-semibold whitespace-nowrap ml-2 ${transaction.type === 'payment' ? 'text-positive' : 'text-primary'}`}>
                      {transaction.type === 'payment' && '+'}${transaction.amount.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <span className="text-[13px] text-secondary whitespace-nowrap overflow-hidden text-ellipsis">
                      {transaction.pending && <span className="font-medium">Pending - </span>}
                      {transaction.authorizedUser && `${transaction.authorizedUser} - `}
                      {transaction.transactionDescription}
                    </span>
                    <span className="text-[13px] text-tertiary whitespace-nowrap ml-2">{formattedDate}</span>
                  </div>
                </div>

                <FontAwesomeIcon icon={faChevronRight} className="ml-2 text-tertiary text-sm flex-shrink-0 w-3 h-3" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
