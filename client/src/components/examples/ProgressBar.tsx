import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 max-w-2xl">
      <ProgressBar current={1250} target={3000} goalName="Dream Trip" />
      <ProgressBar current={4500} target={5000} goalName="Start Business" />
    </div>
  );
}
