import GameStats from '../GameStats';

export default function GameStatsExample() {
  return (
    <div className="p-4 max-w-md">
      <GameStats
        week={8}
        totalWeeks={12}
        totalEarned={2400}
        totalSpent={1150}
        decisionsGood={15}
        decisionsRegret={3}
      />
    </div>
  );
}
