import GoalCard from '../GoalCard';
import travelGoal from '@assets/generated_images/Travel_goal_pixel_art_87400cb0.png';

export default function GoalCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <GoalCard
        id="1"
        title="Dream Trip"
        description="Visit Europe and explore new cultures"
        targetAmount={3000}
        imageUrl={travelGoal}
        isSelected={false}
        onClick={() => console.log('Trip goal selected')}
      />
      <GoalCard
        id="2"
        title="Start Business"
        description="Launch your own small business"
        targetAmount={5000}
        imageUrl={travelGoal}
        isSelected={true}
        onClick={() => console.log('Business goal selected')}
      />
      <GoalCard
        id="3"
        title="New Car"
        description="Buy your first car"
        targetAmount={8000}
        imageUrl={travelGoal}
        isSelected={false}
        onClick={() => console.log('Car goal selected')}
      />
    </div>
  );
}
