import DecisionCard from '../DecisionCard';

export default function DecisionCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      <DecisionCard
        title="Limited Edition Sneakers"
        description="Your favorite brand just dropped new sneakers. They're awesome, but do you really need them?"
        cost={120}
        emotionLevel="high"
        type="temptation"
        onAccept={() => console.log('Bought sneakers')}
        onDecline={() => console.log('Passed on sneakers')}
      />
      <DecisionCard
        title="Side Hustle Opportunity"
        description="A neighbor needs help with yard work this weekend. Easy money!"
        benefit={50}
        type="opportunity"
        onAccept={() => console.log('Accepted job')}
        onDecline={() => console.log('Declined job')}
      />
      <DecisionCard
        title="Unexpected Car Repair"
        description="Your car needs a new battery. This can't wait."
        cost={150}
        type="expense"
        onAccept={() => console.log('Paid for repair')}
        onDecline={() => console.log('Ignored repair')}
      />
      <DecisionCard
        title="Coffee Date"
        description="Friends are going out for coffee. It's only $6, but it adds up..."
        cost={6}
        emotionLevel="medium"
        type="temptation"
        onAccept={() => console.log('Got coffee')}
        onDecline={() => console.log('Stayed home')}
      />
    </div>
  );
}
