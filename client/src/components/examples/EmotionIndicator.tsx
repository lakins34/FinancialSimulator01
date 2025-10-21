import EmotionIndicator from '../EmotionIndicator';

export default function EmotionIndicatorExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <EmotionIndicator
        emotion="happy"
        message="Great job saving this week!"
      />
      <EmotionIndicator
        emotion="stressed"
        message="Unexpected expenses are tough"
      />
      <EmotionIndicator
        emotion="excited"
        message="You're so close to your goal!"
      />
      <EmotionIndicator
        emotion="neutral"
        message="Keep making smart choices"
      />
    </div>
  );
}
