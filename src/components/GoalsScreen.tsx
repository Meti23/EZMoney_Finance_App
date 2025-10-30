import { Plus, Target, TrendingUp } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import * as React from "react";

export function GoalsScreen() {
  const [addOpen, setAddOpen] = React.useState(false);

  const goals = [
    {
      id: 1,
      name: "Vacation to Japan",
      icon: "✈️",
      target: 3000,
      current: 1850,
      deadline: "Jun 2026",
      color: "#00D4AA",
      bgColor: "#E9F9F5",
    },
    {
      id: 2,
      name: "Emergency Fund",
      icon: "🛡️",
      target: 5000,
      current: 3200,
      deadline: "Dec 2026",
      color: "#6C5CE7",
      bgColor: "#F0EDFF",
    },
    {
      id: 3,
      name: "New Laptop",
      icon: "💻",
      target: 1500,
      current: 890,
      deadline: "Mar 2026",
      color: "#FFB84D",
      bgColor: "#FFF5E6",
    },
    {
      id: 4,
      name: "Concert Tickets",
      icon: "🎵",
      target: 300,
      current: 120,
      deadline: "Jan 2026",
      color: "#FF6B9D",
      bgColor: "#FFE9F1",
    },
  ];

  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);
  const overallPercentage = (totalSaved / totalTarget) * 100;

  const motivationalQuotes = [
    "You're 62% closer to your vacation goal! 🎉",
    "Nice! You're saving consistently 💪",
    "You saved $320 towards goals this month!",
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Savings Goals</h2>
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild>
                <Button size="icon" className="rounded-full">
                  <Plus size={20} />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm mx-auto rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Create Savings Goal</DialogTitle>
                  <DialogDescription>
                    Set a target amount and deadline for your savings goal
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm">Goal Name</label>
                    <Input 
                      placeholder="e.g., Dream Vacation"
                      className="rounded-2xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Target Amount</label>
                    <Input 
                      type="number" 
                      placeholder="0.00"
                      className="rounded-2xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Deadline</label>
                    <Input 
                      type="date"
                      className="rounded-2xl h-12"
                    />
                  </div>
                  <Button className="w-full rounded-2xl h-12" onClick={() => setAddOpen(false)}>
                    Create Goal
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Overall Progress Card */}
          <Card className="p-6 border-0 bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] text-white">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Target size={24} />
                <p className="text-white/80">Total Savings Progress</p>
              </div>
              
              <div>
                <div className="flex items-baseline gap-2">
                  <h1 className="text-3xl">${totalSaved.toLocaleString()}</h1>
                  <span className="text-white/80">of ${totalTarget.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{overallPercentage.toFixed(0)}% achieved</span>
                  <span>${(totalTarget - totalSaved).toLocaleString()} to go</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${Math.min(overallPercentage, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Motivation Cards */}
          <div className="space-y-2">
            {motivationalQuotes.map((quote, index) => (
              <Card key={index} className="p-4 border-0 bg-card">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[var(--color-green)]/10 flex items-center justify-center">
                    <TrendingUp size={20} style={{ color: "var(--color-green)" }} strokeWidth={2.5} />
                  </div>
                  <p className="flex-1 text-sm">{quote}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Goals List */}
        <div className="px-6 space-y-4">
          <h3 className="text-sm text-muted-foreground">Your Goals</h3>
          
          {goals.map((goal) => {
            const percentage = (goal.current / goal.target) * 100;
            const remaining = goal.target - goal.current;
            
            return (
              <Card key={goal.id} className="p-5 border-0 bg-card overflow-hidden">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                      style={{ backgroundColor: goal.bgColor }}
                    >
                      {goal.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="truncate">{goal.name}</h4>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            By {goal.deadline}
                          </p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm">{percentage.toFixed(0)}%</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Progress 
                          value={Math.min(percentage, 100)} 
                          className="h-2"
                          style={{ 
                            backgroundColor: `${goal.color}20`,
                          }}
                        />
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            ${goal.current.toLocaleString()} saved
                          </span>
                          <span style={{ color: goal.color }}>
                            ${remaining.toLocaleString()} to go
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex-1 rounded-xl"
                    >
                      Add Money
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="flex-1 rounded-xl"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Tips Section */}
        <div className="p-6 mt-6">
          <Card className="p-5 border-0 bg-card">
            <div className="space-y-3">
              <h3>Savings Tips 💰</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Automate your savings — set up recurring transfers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Start small and increase gradually</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Celebrate milestones to stay motivated!</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
