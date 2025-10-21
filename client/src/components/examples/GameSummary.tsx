import GameSummary from '../GameSummary';

export default function GameSummaryExample() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <GameSummary
        goalReached={true}
        goalName="Dream Trip to Europe"
        finalBalance={3200}
        goalAmount={3000}
        totalEarned={4500}
        totalSpent={1300}
        goodDecisions={18}
        poorDecisions={4}
        weeksPlayed={12}
        lessons={[
          "Small purchases add up quickly - tracking daily spending helps!",
          "Having an emergency fund prevents you from derailing your goals",
          "Investing early, even small amounts, can help you reach goals faster",
          "Saying no to impulse buys gets easier with practice"
        ]}
        onPlayAgain={() => console.log('Playing again')}
      />
    </div>
  );
}
