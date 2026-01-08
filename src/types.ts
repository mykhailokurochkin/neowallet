export interface Transaction {
  id: string;
  type: 'payment' | 'credit';
  amount: number;
  transactionName: string;
  transactionDescription: string;
  date: string;
  pending?: boolean;
  authorizedUser?: string;
  icon: string;
  status?: string;
  cardDetails?: string;
}

export interface CardBalance {
  maxLimit: number;
  currentBalance: number;
  available: number;
}

export interface DailyPoints {
  points: number;
  displayValue: string;
}

export interface Season {
  name: 'spring' | 'summer' | 'autumn' | 'winter';
  startMonth: number;
  startDay: number;
}
