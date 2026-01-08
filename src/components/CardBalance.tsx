'use client';

interface CardBalanceProps {
  balance: number;
  maxLimit: number;
}

export default function CardBalance({ balance, maxLimit }: CardBalanceProps) {
  const available = maxLimit - balance;

  return (
    <div className="flex gap-4 mb-4">
      <div className="flex-1 bg-card rounded-xl p-4 shadow-sm">
        <div className="text-[13px] text-secondary font-medium mb-1">Card Balance</div>
        <div className="text-2xl font-bold text-primary mb-0.5">${balance.toFixed(2)}</div>
        <div className="text-xs text-tertiary">${available.toFixed(2)} Available</div>
      </div>

      <div className="flex-1 bg-card rounded-xl p-4 shadow-sm">
        <div className="text-[13px] text-secondary font-medium mb-1">No Payment Due</div>
        <div className="text-sm text-primary mt-2">
          You've paid your September balance.
        </div>
      </div>
    </div>
  );
}
