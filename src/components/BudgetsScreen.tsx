import { Plus, TrendingDown, AlertCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { CategoryIcon, type CategoryType } from "./CategoryIcon";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import * as React from "react";

export function BudgetsScreen() {
  const [addOpen, setAddOpen] = React.useState(false);

  const budgets = [
    { 
      category: "Food" as CategoryType, 
      spent: 520, 
      limit: 600, 
      status: "good",
      message: "You've got $80 left in Food — treat yourself responsibly 😋"
    },
    { 
      category: "Shopping" as CategoryType, 
      spent: 287, 
      limit: 300, 
      status: "warning",
      message: "Almost at your limit! $13 remaining"
    },
    { 
      category: "Entertainment" as CategoryType, 
      spent: 315, 
      limit: 250, 
      status: "over",
      message: "You've exceeded your budget by $65"
    },
    { 
      category: "Transport" as CategoryType, 
      spent: 185, 
      limit: 200, 
      status: "good",
      message: "$15 left for this month"
    },
    { 
      category: "Bills" as CategoryType, 
      spent: 340, 
      limit: 400, 
      status: "good",
      message: "On track! $60 remaining"
    },
  ];

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const percentage = (totalSpent / totalBudget) * 100;

  const getProgressColor = (status: string) => {
    if (status === "over") return "bg-[var(--color-red)]";
    if (status === "warning") return "bg-[var(--color-peach)]";
    return "bg-[var(--color-green)]";
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Budgets</h2>
            <Dialog open={addOpen} onOpenChange={setAddOpen}>
              <DialogTrigger asChild>
                <Button size="icon" className="rounded-full">
                  <Plus size={20} />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm mx-auto rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Create Budget</DialogTitle>
                  <DialogDescription>
                    Set a monthly spending limit for a category
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm">Category</label>
                    <Select>
                      <SelectTrigger className="rounded-2xl h-12">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="food">Food</SelectItem>
                        <SelectItem value="rent">Rent</SelectItem>
                        <SelectItem value="bills">Bills</SelectItem>
                        <SelectItem value="shopping">Shopping</SelectItem>
                        <SelectItem value="transport">Transport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Monthly Limit</label>
                    <Input 
                      type="number" 
                      placeholder="0.00"
                      className="rounded-2xl h-12"
                    />
                  </div>
                  <Button className="w-full rounded-2xl h-12" onClick={() => setAddOpen(false)}>
                    Create Budget
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Overall Budget Card */}
          <Card className="p-6 border-0 bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] text-white">
            <div className="space-y-4">
              <div>
                <p className="text-white/80 text-sm">Total Budget This Month</p>
                <div className="flex items-baseline gap-2 mt-2">
                  <h1 className="text-3xl">${totalSpent.toLocaleString()}</h1>
                  <span className="text-white/80">of ${totalBudget.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{percentage.toFixed(0)}% used</span>
                  <span>${(totalBudget - totalSpent).toLocaleString()} left</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Smart Suggestion */}
          <Card className="p-4 border-0 bg-[var(--color-green-light)]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[var(--color-green)]/20 flex items-center justify-center flex-shrink-0">
                <TrendingDown size={20} style={{ color: "var(--color-green)" }} strokeWidth={2.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm">Smart Suggestion</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Based on your spending, try reducing Entertainment by $50 to stay on track!
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Budget List */}
        <div className="px-6 space-y-3">
          <h3 className="text-sm text-muted-foreground mb-4">Your Budgets</h3>
          
          {budgets.map((budget, index) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const remaining = budget.limit - budget.spent;
            
            return (
              <Card key={index} className="p-5 border-0 bg-card">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={budget.category} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p>{budget.category}</p>
                        <p className={budget.status === "over" ? "text-[#FF6B6B]" : ""}>
                          ${budget.spent} / ${budget.limit}
                        </p>
                      </div>
                      <Progress 
                        value={Math.min(percentage, 100)} 
                        className={`h-2 ${getProgressColor(budget.status)}`}
                      />
                    </div>
                  </div>

                  {budget.status !== "good" && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-muted/50">
                      <AlertCircle 
                        size={16} 
                        className={budget.status === "over" ? "text-[#FF6B6B]" : "text-[#FFB84D]"}
                      />
                      <p className="text-xs text-muted-foreground flex-1">
                        {budget.message}
                      </p>
                    </div>
                  )}

                  {budget.status === "good" && (
                    <p className="text-xs text-muted-foreground">
                      {budget.message}
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Tips Section */}
        <div className="p-6 mt-6">
          <Card className="p-5 border-0 bg-card">
            <div className="space-y-3">
              <h3>Budget Tips 💡</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Set realistic budgets based on your spending history</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Review and adjust your budgets monthly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>Use the 50/30/20 rule: 50% needs, 30% wants, 20% savings</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
