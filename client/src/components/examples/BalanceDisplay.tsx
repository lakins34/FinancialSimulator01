import BalanceDisplay from '../BalanceDisplay';

export default function BalanceDisplayExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <BalanceDisplay balance={1250} change={150} />
      <BalanceDisplay balance={890} change={-50} />
    </div>
  );
}
