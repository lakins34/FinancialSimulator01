import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import GoalCard from "@/components/GoalCard";
import BalanceDisplay from "@/components/BalanceDisplay";
import ProgressBar from "@/components/ProgressBar";
import DecisionCard from "@/components/DecisionCard";
import EmotionIndicator from "@/components/EmotionIndicator";
import GameStats from "@/components/GameStats";
import InvestmentOption from "@/components/InvestmentOption";
import GameSummary from "@/components/GameSummary";
import WellbeingMeters from "@/components/WellbeingMeters";
import { Play, ChevronRight, Sun, Moon } from "lucide-react";

import travelGoal from "@assets/generated_images/Travel_goal_pixel_art_87400cb0.png";
import businessGoal from "@assets/generated_images/Business_goal_pixel_art_e310b744.png";
import carGoal from "@assets/generated_images/Car_goal_pixel_art_65f8fb99.png";
import collegeGoal from "@assets/generated_images/College_goal_pixel_art_494d8919.png";
import gamingGoal from "@assets/generated_images/Gaming_PC_goal_pixel_art_19ba510e.png";
import concertGoal from "@assets/generated_images/Concert_goal_pixel_art_fdd12e56.png";

type GamePhase = "intro" | "goal-selection" | "playing" | "decision" | "investment" | "summary";
type Emotion = "happy" | "stressed" | "excited" | "neutral";

interface Goal {
  id: string;
  title: string;
  description: string;
  targetAmount: number;
  imageUrl: string;
}

interface Decision {
  title: string;
  description: string;
  cost?: number;
  benefit?: number;
  emotionLevel?: "low" | "medium" | "high";
  type: "temptation" | "opportunity" | "expense" | "earning";
  happinessChange?: number;
  skillChange?: number;
  futureConsequence?: string;
}

const GOALS: Goal[] = [
  {
    id: "1",
    title: "Dream Trip",
    description: "Visit Europe and explore new cultures",
    targetAmount: 3000,
    imageUrl: travelGoal,
  },
  {
    id: "2",
    title: "Start Business",
    description: "Launch your own small business",
    targetAmount: 5000,
    imageUrl: businessGoal,
  },
  {
    id: "3",
    title: "New Car",
    description: "Buy your first car",
    targetAmount: 8000,
    imageUrl: carGoal,
  },
  {
    id: "4",
    title: "College Fund",
    description: "Save for higher education",
    targetAmount: 10000,
    imageUrl: collegeGoal,
  },
  {
    id: "5",
    title: "Gaming PC",
    description: "Build your dream gaming setup",
    targetAmount: 2000,
    imageUrl: gamingGoal,
  },
  {
    id: "6",
    title: "Concert Tickets",
    description: "See your favorite artist live",
    targetAmount: 500,
    imageUrl: concertGoal,
  },
];

const RECURRING_EXPENSES = [
  { name: "Rent/Room", cost: 400 },
  { name: "Groceries", cost: 80 },
  { name: "Phone Bill", cost: 35 },
  { name: "Transportation", cost: 45 },
];

const DECISIONS: Decision[] = [
  {
    title: "Limited Edition Sneakers",
    description: "Your favorite brand just dropped new sneakers. They're awesome, but do you really need them?",
    cost: 120,
    emotionLevel: "high",
    type: "temptation",
    happinessChange: 8,
  },
  {
    title: "Coffee Date",
    description: "Friends are going out for coffee. It's only $6, but it adds up... But your friends have been inviting you less lately.",
    cost: 6,
    emotionLevel: "medium",
    type: "temptation",
    happinessChange: 5,
    futureConsequence: "Maintaining friendships can lead to opportunities!",
  },
  {
    title: "Side Hustle Opportunity",
    description: "A neighbor needs help with yard work this weekend. Easy money, but you'll be tired!",
    benefit: 50,
    type: "opportunity",
    happinessChange: -3,
  },
  {
    title: "Unexpected Car Repair",
    description: "Your car needs a new battery. This can't wait.",
    cost: 150,
    type: "expense",
    happinessChange: -5,
  },
  {
    title: "New Video Game",
    description: "That game everyone's talking about just released. You've been waiting for this!",
    cost: 60,
    emotionLevel: "high",
    type: "temptation",
    happinessChange: 10,
  },
  {
    title: "Freelance Gig",
    description: "You can pick up some graphic design work online. It'll improve your skills too!",
    benefit: 100,
    type: "opportunity",
    skillChange: 1,
    happinessChange: -2,
  },
  {
    title: "Friend's Birthday Gift",
    description: "Your best friend's birthday is coming up. Skipping it might hurt the friendship.",
    cost: 35,
    emotionLevel: "medium",
    type: "temptation",
    happinessChange: 7,
    futureConsequence: "Good friends can help you in tough times!",
  },
  {
    title: "Broken Phone Screen",
    description: "You dropped your phone and the screen cracked. It's getting worse.",
    cost: 120,
    type: "expense",
  },
  {
    title: "Fast Food Craving",
    description: "You're tired of cooking. A burger and fries sound perfect right now.",
    cost: 12,
    emotionLevel: "low",
    type: "temptation",
  },
  {
    title: "Streaming Subscription",
    description: "New shows you want to watch just dropped on a streaming service.",
    cost: 15,
    emotionLevel: "medium",
    type: "temptation",
  },
  {
    title: "Medical Co-Pay",
    description: "You need to see a doctor for a health issue. The co-pay is required.",
    cost: 40,
    type: "expense",
  },
  {
    title: "Tutoring Opportunity",
    description: "You can tutor a younger student in your best subject. Builds teaching skills!",
    benefit: 60,
    type: "opportunity",
    skillChange: 1,
    happinessChange: 3,
  },
  {
    title: "Concert Tickets",
    description: "Your favorite artist is coming to town! It's expensive but you'll meet new people.",
    cost: 85,
    emotionLevel: "high",
    type: "temptation",
    happinessChange: 15,
    futureConsequence: "Networking at events can lead to opportunities!",
  },
  {
    title: "Bike Tire Puncture",
    description: "Your bike has a flat tire and you need it for transportation.",
    cost: 25,
    type: "expense",
  },
  {
    title: "Online Shopping Deal",
    description: "That thing you've been eyeing is 40% off today only!",
    cost: 45,
    emotionLevel: "high",
    type: "temptation",
  },
  {
    title: "Pet Sitting Job",
    description: "Your neighbor is going on vacation and needs someone to watch their dog. Fun and relaxing!",
    benefit: 75,
    type: "opportunity",
    happinessChange: 8,
  },
  {
    title: "Laptop Charger Broke",
    description: "Your laptop charger stopped working. You need it for school/work.",
    cost: 35,
    type: "expense",
  },
  {
    title: "Weekend Movie Night",
    description: "Friends are going to the movies and getting dinner. Declining too often strains friendships.",
    cost: 30,
    emotionLevel: "medium",
    type: "temptation",
    happinessChange: 6,
    futureConsequence: "Social connections matter for wellbeing!",
  },
  {
    title: "Parking Ticket",
    description: "You got a parking ticket. Ignoring it will add late fees.",
    cost: 50,
    type: "expense",
  },
  {
    title: "Deliver Food App",
    description: "You can deliver food in your free time. Good money but exhausting work.",
    benefit: 90,
    type: "opportunity",
    happinessChange: -5,
  },
  {
    title: "New Clothes",
    description: "The mall is having a sale. You could use some new outfits...",
    cost: 75,
    emotionLevel: "medium",
    type: "temptation",
  },
  {
    title: "School Supplies",
    description: "You need new notebooks and materials for classes.",
    cost: 30,
    type: "expense",
  },
  {
    title: "Gym Membership",
    description: "Special offer: first month at the gym! Good for health and stress relief.",
    cost: 25,
    emotionLevel: "low",
    type: "temptation",
    happinessChange: 8,
    futureConsequence: "Staying healthy prevents medical costs!",
  },
  {
    title: "Water Bill Increase",
    description: "The water bill is higher this month due to a leak that was fixed.",
    cost: 35,
    type: "expense",
  },
  {
    title: "Sell Old Electronics",
    description: "You have old electronics you don't use. Someone wants to buy them!",
    benefit: 65,
    type: "opportunity",
  },
  {
    title: "Impulse Snack Run",
    description: "You're at the store and see your favorite snacks on display.",
    cost: 8,
    emotionLevel: "low",
    type: "temptation",
  },
  {
    title: "Lost Your Keys",
    description: "You lost your keys and need to get new ones made.",
    cost: 20,
    type: "expense",
  },
  {
    title: "Friend Owes You Money",
    description: "A friend finally paid back that money they borrowed!",
    benefit: 40,
    type: "opportunity",
  },
  {
    title: "Subscription You Forgot About",
    description: "You're still paying for a subscription you barely use. Cancel it?",
    cost: 10,
    type: "expense",
  },
  {
    title: "Hair Cut/Styling",
    description: "Your hair is getting long. Time for a fresh cut?",
    cost: 35,
    emotionLevel: "low",
    type: "temptation",
  },
  {
    title: "Books for Class",
    description: "Required textbooks for next semester just went on sale.",
    cost: 95,
    type: "expense",
  },
  {
    title: "Photography Gig",
    description: "Someone needs photos taken for an event. Great pay and portfolio building!",
    benefit: 120,
    type: "opportunity",
    skillChange: 2,
    happinessChange: 5,
  },
  {
    title: "Energy Drink Habit",
    description: "You're tired and the energy drink cooler is calling your name.",
    cost: 5,
    emotionLevel: "low",
    type: "temptation",
  },
  {
    title: "Overdue Library Fees",
    description: "You forgot to return library books. The fees are adding up.",
    cost: 15,
    type: "expense",
  },
  {
    title: "House/Yard Work for Relative",
    description: "A relative will pay you to help clean out their garage. Strengthens family bonds!",
    benefit: 55,
    type: "opportunity",
    happinessChange: 2,
  },
  {
    title: "Premium App Features",
    description: "That app you use daily is offering premium features for a monthly fee.",
    cost: 12,
    emotionLevel: "medium",
    type: "temptation",
  },
  {
    title: "Winter Coat Needed",
    description: "It's getting cold and your old coat is worn out.",
    cost: 80,
    type: "expense",
  },
  {
    title: "Flat Tire",
    description: "You got a flat tire. It needs to be patched or replaced.",
    cost: 65,
    type: "expense",
  },
  {
    title: "Birthday Money!",
    description: "It's your birthday and relatives sent you some cash!",
    benefit: 85,
    type: "opportunity",
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [balance, setBalance] = useState(100);
  const [savings, setSavings] = useState(0);
  const [week, setWeek] = useState(1);
  const [totalEarned, setTotalEarned] = useState(100);
  const [totalSpent, setTotalSpent] = useState(0);
  const [goodDecisions, setGoodDecisions] = useState(0);
  const [poorDecisions, setPoorDecisions] = useState(0);
  const [emotion, setEmotion] = useState<Emotion>("neutral");
  const [emotionMessage, setEmotionMessage] = useState("Let's start your financial journey!");
  const [currentDecision, setCurrentDecision] = useState<Decision | null>(null);
  const [balanceChange, setBalanceChange] = useState<number | undefined>(undefined);
  const [showInvestment, setShowInvestment] = useState(false);
  const [happiness, setHappiness] = useState(50);
  const [skillLevel, setSkillLevel] = useState(0);
  const [weeklyIncomeBonus, setWeeklyIncomeBonus] = useState(0);

  const TOTAL_WEEKS = 999;
  const BASE_WEEKLY_INCOME = 600;

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const startGame = () => {
    setPhase("goal-selection");
  };

  const selectGoal = (goal: Goal) => {
    setSelectedGoal(goal);
  };

  const confirmGoalAndPlay = () => {
    if (selectedGoal) {
      setPhase("playing");
      nextWeek();
    }
  };

  const nextWeek = () => {
    if (selectedGoal && balance + savings >= selectedGoal.targetAmount) {
      endGame();
      return;
    }

    const totalRecurringExpenses = RECURRING_EXPENSES.reduce((sum, exp) => sum + exp.cost, 0);
    const currentWeeklyIncome = BASE_WEEKLY_INCOME + weeklyIncomeBonus;
    const netIncome = currentWeeklyIncome - totalRecurringExpenses;
    
    setBalance((prev) => prev + netIncome);
    setTotalEarned((prev) => prev + currentWeeklyIncome);
    setTotalSpent((prev) => prev + totalRecurringExpenses);
    setBalanceChange(netIncome);
    
    const happinessPenalty = Math.floor((50 - happiness) / 20);
    if (happinessPenalty > 0 && Math.random() < 0.3) {
      setEmotion("stressed");
      setEmotionMessage(`Low wellbeing is affecting you. Net income: $${netIncome}`);
    } else {
      setEmotion("neutral");
      setEmotionMessage(`Earned $${currentWeeklyIncome}, paid $${totalRecurringExpenses} in bills. Net: $${netIncome}`);
    }

    setTimeout(() => {
      setBalanceChange(undefined);
      const decisionChance = happiness < 30 ? 0.6 : 0.85;
      
      if (Math.random() < decisionChance) {
        presentDecision();
      } else if (week % 4 === 0 && balance > 150) {
        setShowInvestment(true);
        setPhase("investment");
      } else {
        setPhase("playing");
      }
    }, 2000);

    setWeek((prev) => prev + 1);
  };

  const presentDecision = () => {
    const randomDecision = DECISIONS[Math.floor(Math.random() * DECISIONS.length)];
    setCurrentDecision(randomDecision);
    setPhase("decision");
  };

  const handleDecisionAccept = () => {
    if (!currentDecision) return;

    if (currentDecision.cost) {
      if (balance >= currentDecision.cost) {
        setBalance((prev) => prev - currentDecision.cost!);
        setTotalSpent((prev) => prev + currentDecision.cost!);
        setBalanceChange(-currentDecision.cost);

        if (currentDecision.happinessChange) {
          setHappiness((prev) => Math.min(100, Math.max(0, prev + currentDecision.happinessChange!)));
        }

        if (currentDecision.type === "temptation") {
          setPoorDecisions((prev) => prev + 1);
          const msg = currentDecision.futureConsequence 
            ? `Spent money, but gained happiness. ${currentDecision.futureConsequence}`
            : "That felt good now, but was it worth it?";
          setEmotion(currentDecision.happinessChange && currentDecision.happinessChange > 5 ? "happy" : "stressed");
          setEmotionMessage(msg);
        } else {
          setGoodDecisions((prev) => prev + 1);
          setEmotion("neutral");
          setEmotionMessage("Sometimes you have to spend money");
        }
      } else {
        setEmotion("stressed");
        setEmotionMessage("You don't have enough money for that!");
        setTimeout(() => handleDecisionDecline(), 1500);
        return;
      }
    }

    if (currentDecision.benefit) {
      setBalance((prev) => prev + currentDecision.benefit!);
      setTotalEarned((prev) => prev + currentDecision.benefit!);
      setBalanceChange(currentDecision.benefit);
      
      if (currentDecision.skillChange) {
        setSkillLevel((prev) => prev + currentDecision.skillChange!);
        const newBonus = Math.floor((skillLevel + currentDecision.skillChange!) / 5) * 50;
        setWeeklyIncomeBonus(newBonus);
      }
      
      if (currentDecision.happinessChange) {
        setHappiness((prev) => Math.min(100, Math.max(0, prev + currentDecision.happinessChange!)));
      }
      
      setGoodDecisions((prev) => prev + 1);
      setEmotion("happy");
      const msg = currentDecision.skillChange 
        ? "Great opportunity! You earned money and improved your skills!"
        : "Great job taking that opportunity!";
      setEmotionMessage(msg);
    }

    setTimeout(() => {
      setBalanceChange(undefined);
      setPhase("playing");
      setCurrentDecision(null);
    }, 1500);
  };

  const handleDecisionDecline = () => {
    if (!currentDecision) return;

    if (currentDecision.type === "temptation") {
      setGoodDecisions((prev) => prev + 1);
      if (currentDecision.happinessChange && currentDecision.happinessChange > 5) {
        setHappiness((prev) => Math.max(0, prev - Math.floor(currentDecision.happinessChange! / 2)));
        setEmotion("neutral");
        setEmotionMessage("You saved money, but you might be missing out on wellbeing");
      } else {
        setEmotion("happy");
        setEmotionMessage("Smart choice! Your future self will thank you");
      }
    } else if (currentDecision.type === "opportunity") {
      if (currentDecision.skillChange) {
        setEmotion("stressed");
        setEmotionMessage("You passed on a chance to earn AND build skills...");
      } else {
        setEmotion("neutral");
        setEmotionMessage("That's okay, other opportunities will come");
      }
    } else {
      setPoorDecisions((prev) => prev + 1);
      setEmotion("stressed");
      setEmotionMessage("Ignoring problems can make them worse...");
      setHappiness((prev) => Math.max(0, prev - 3));
    }

    setTimeout(() => {
      setPhase("playing");
      setCurrentDecision(null);
    }, 1500);
  };

  const handleInvestment = (amount: number, type: "low" | "high") => {
    if (balance >= amount) {
      setBalance((prev) => prev - amount);
      setSavings((prev) => prev + amount);
      setBalanceChange(-amount);
      setGoodDecisions((prev) => prev + 1);
      setEmotion("excited");
      setEmotionMessage("Investing in your future is smart!");

      setTimeout(() => {
        setBalanceChange(undefined);
        setPhase("playing");
        setShowInvestment(false);
      }, 1500);
    }
  };

  const skipInvestment = () => {
    setPhase("playing");
    setShowInvestment(false);
  };

  const endGame = () => {
    const finalSavings = balance + savings;
    setPhase("summary");
  };

  const playAgain = () => {
    setPhase("intro");
    setSelectedGoal(null);
    setBalance(100);
    setSavings(0);
    setWeek(1);
    setTotalEarned(100);
    setTotalSpent(0);
    setGoodDecisions(0);
    setPoorDecisions(0);
    setEmotion("neutral");
    setEmotionMessage("Let's start your financial journey!");
    setCurrentDecision(null);
    setBalanceChange(undefined);
    setShowInvestment(false);
    setHappiness(50);
    setSkillLevel(0);
    setWeeklyIncomeBonus(0);
  };

  const getLessons = () => {
    const lessons = [];
    const savingsRate = totalEarned > 0 ? (balance + savings) / totalEarned : 0;

    if (savingsRate > 0.5) {
      lessons.push("Great job saving over 50% of your income!");
    } else {
      lessons.push("Try to save at least 50% of what you earn for faster progress");
    }

    if (goodDecisions > poorDecisions * 2) {
      lessons.push("You made mostly smart financial decisions - keep it up!");
    } else {
      lessons.push("Every decision matters - even small purchases add up over time");
    }

    lessons.push("Building an emergency fund helps you handle unexpected expenses");
    lessons.push("Setting clear goals makes it easier to say no to temptations");

    return lessons;
  };

  return (
    <div className={`min-h-screen ${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-background text-foreground">
        <div className="container mx-auto max-w-5xl p-4">
          <header className="flex items-center justify-between mb-8 pt-4">
            <h1 className="font-pixel text-sm md:text-base leading-relaxed">
              DreamSaver
            </h1>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </header>

          {phase === "intro" && (
            <div className="max-w-2xl mx-auto space-y-6">
              <Card className="p-8 text-center">
                <h2 className="font-pixel text-base md:text-lg leading-relaxed mb-4">
                  Welcome to DreamSaver!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Learn to budget, save, and invest while working toward your
                  dreams. You'll earn $600/week, but after paying for rent, food,
                  phone, and transportation, you only have $40 left. Balance money,
                  happiness, and skill-building - each choice has tradeoffs!
                </p>
                <div className="space-y-3 text-left max-w-md mx-auto mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-semibold text-sm">
                      1
                    </div>
                    <p className="text-sm">Choose your dream goal</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-semibold text-sm">
                      2
                    </div>
                    <p className="text-sm">
                      Earn money, face decisions, and invest wisely
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-semibold text-sm">
                      3
                    </div>
                    <p className="text-sm">
                      Reach your goal by balancing finances and wellbeing!
                    </p>
                  </div>
                </div>
                <Button
                  onClick={startGame}
                  size="lg"
                  className="gap-2"
                  data-testid="button-start-game"
                >
                  <Play className="w-5 h-5" />
                  Start Game
                </Button>
              </Card>
            </div>
          )}

          {phase === "goal-selection" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="font-pixel text-base md:text-lg leading-relaxed mb-2">
                  Choose Your Dream
                </h2>
                <p className="text-muted-foreground">
                  What are you saving for? Pick a goal that motivates you!
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {GOALS.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    {...goal}
                    isSelected={selectedGoal?.id === goal.id}
                    onClick={() => selectGoal(goal)}
                  />
                ))}
              </div>
              {selectedGoal && (
                <div className="flex justify-center">
                  <Button
                    onClick={confirmGoalAndPlay}
                    size="lg"
                    className="gap-2"
                    data-testid="button-confirm-goal"
                  >
                    Start Journey
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              )}
            </div>
          )}

          {phase === "playing" && selectedGoal && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <BalanceDisplay
                  balance={balance}
                  change={balanceChange}
                  label="Available Money"
                />
                <WellbeingMeters
                  happiness={happiness}
                  skillLevel={skillLevel}
                  incomeBonus={weeklyIncomeBonus}
                />
              </div>

              <ProgressBar
                current={balance + savings}
                target={selectedGoal.targetAmount}
                goalName={selectedGoal.title}
              />

              <GameStats
                week={week}
                totalWeeks={TOTAL_WEEKS}
                totalEarned={totalEarned}
                totalSpent={totalSpent}
                decisionsGood={goodDecisions}
                decisionsRegret={poorDecisions}
              />

              <EmotionIndicator emotion={emotion} message={emotionMessage} />

              <div className="flex justify-center">
                <Button
                  onClick={nextWeek}
                  size="lg"
                  className="gap-2"
                  data-testid="button-next-week"
                >
                  Next Week
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          )}

          {phase === "decision" && currentDecision && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-4">
                <h2 className="font-pixel text-base leading-relaxed mb-2">
                  Decision Time!
                </h2>
                <p className="text-muted-foreground">
                  Week {week} - What will you do?
                </p>
              </div>
              <DecisionCard
                {...currentDecision}
                onAccept={handleDecisionAccept}
                onDecline={handleDecisionDecline}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <BalanceDisplay balance={balance} change={balanceChange} />
                <EmotionIndicator emotion={emotion} message={emotionMessage} />
              </div>
            </div>
          )}

          {phase === "investment" && showInvestment && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-4">
                <h2 className="font-pixel text-base leading-relaxed mb-2">
                  Investment Opportunity
                </h2>
                <p className="text-muted-foreground">
                  Want to grow your money faster?
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InvestmentOption
                  name="Savings Account"
                  description="Safe and steady. Your money earns a small amount each week."
                  riskLevel="low"
                  potentialReturn="2-3%"
                  minInvestment={100}
                  onInvest={() => handleInvestment(100, "low")}
                />
                <InvestmentOption
                  name="Stock Market"
                  description="Higher potential returns, but values can fluctuate."
                  riskLevel="high"
                  potentialReturn="5-15%"
                  minInvestment={250}
                  onInvest={() => handleInvestment(250, "high")}
                />
              </div>
              <div className="flex justify-center gap-4">
                <BalanceDisplay balance={balance} change={balanceChange} />
              </div>
              <div className="flex justify-center">
                <Button
                  onClick={skipInvestment}
                  variant="outline"
                  data-testid="button-skip-investment"
                >
                  Maybe Later
                </Button>
              </div>
            </div>
          )}

          {phase === "summary" && selectedGoal && (
            <div className="max-w-2xl mx-auto">
              <GameSummary
                goalReached={balance + savings >= selectedGoal.targetAmount}
                goalName={selectedGoal.title}
                finalBalance={balance + savings}
                goalAmount={selectedGoal.targetAmount}
                totalEarned={totalEarned}
                totalSpent={totalSpent}
                goodDecisions={goodDecisions}
                poorDecisions={poorDecisions}
                weeksPlayed={week - 1}
                lessons={getLessons()}
                onPlayAgain={playAgain}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
