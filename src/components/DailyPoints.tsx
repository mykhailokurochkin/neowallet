interface DailyPointsProps {
  points: string;
}

export default function DailyPoints({ points }: DailyPointsProps) {
  return (
    <div className="bg-card rounded-xl p-4 shadow-sm">
      <div className="text-[13px] text-secondary font-medium mb-1">Daily Points</div>
      <div className="text-[28px] font-bold text-primary">{points}</div>
    </div>
  );
}
