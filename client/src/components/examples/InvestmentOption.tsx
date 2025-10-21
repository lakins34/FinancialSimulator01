import InvestmentOption from '../InvestmentOption';

export default function InvestmentOptionExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <InvestmentOption
        name="Savings Account"
        description="Safe and steady. Your money earns a small amount of interest each week."
        riskLevel="low"
        potentialReturn="2-3% per year"
        minInvestment={100}
        onInvest={() => console.log('Invested in savings')}
      />
      <InvestmentOption
        name="Stock Market"
        description="Higher potential returns, but values can go up or down. Risky but rewarding!"
        riskLevel="high"
        potentialReturn="5-15% per year"
        minInvestment={250}
        onInvest={() => console.log('Invested in stocks')}
      />
    </div>
  );
}
