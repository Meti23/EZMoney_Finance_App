import { ArrowUpRight, ArrowDownRight, Eye, EyeOff, Sparkles, Trophy, TrendingUp } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { CategoryIcon, type CategoryType } from "./CategoryIcon";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import * as React from "react";

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  const totalBalance = 5247.89;
  const monthlyIncome = 4500.0;
  const monthlyExpenses = 2847.23;

  const pieData = [
    { name: "Food", value: 520, category: "Food" as CategoryType },
    { name: "Rent", value: 1200, category: "Rent" as CategoryType },
    { name: "Bills", value: 340, category: "Bills" as CategoryType },
    { name: "Shopping", value: 287, category: "Shopping" as CategoryType },
    { name: "Transport", value: 185, category: "Transport" as CategoryType },
    { name: "Entertainment", value: 315, category: "Entertainment" as CategoryType },
  ];

  const COLORS = ["#FFB84D", "#6C5CE7", "#FF6B6B", "#FF6B9D", "#5DADE2", "#00D4AA"];

  const recentTransactions = [
    { id: 1, name: "Starbucks Coffee", category: "Food" as CategoryType, amount: -5.49, date: "Today, 10:30 AM" },
    { id: 2, name: "Monthly Salary", category: "Income" as CategoryType, amount: 4500.0, date: "Today, 9:00 AM" },
    { id: 3, name: "Uber Ride", category: "Transport" as CategoryType, amount: -12.5, date: "Yesterday" },
    { id: 4, name: "Netflix", category: "Subscriptions" as CategoryType, amount: -15.99, date: "Yesterday" },
  ];

  const insights = [
    { icon: Trophy, text: "You saved 12% more than last month!", color: "#00D4AA" },
    { icon: Sparkles, text: "You're doing great this week 🎉", color: "#FFB84D" },
    { icon: TrendingUp, text: "Your spending is trending down", color: "#6C5CE7" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Good morning! 👋</p>
              <h2 className="text-xl mt-1">Alex</h2>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="rounded-full"
              onClick={() => setBalanceVisible(!balanceVisible)}
            >
              {balanceVisible ? <Eye size={20} /> : <EyeOff size={20} />}
            </Button>
          </div>

          {/* Balance Card */}
          <Card className="p-6 bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] border-0 text-white shadow-lg">
            <div className="space-y-4">
              <div>
                <p className="text-white/80 text-sm">Total Balance</p>
                <h1 className="text-4xl mt-1">
                  {balanceVisible ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : "••••••"}
                </h1>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowDownRight size={20} />
                  </div>
                  <div>
                    <p className="text-white/80 text-xs">Income</p>
                    <p className="text-sm">+${monthlyIncome.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowUpRight size={20} />
                  </div>
                  <div>
                    <p className="text-white/80 text-xs">Expenses</p>
                    <p className="text-sm">-${monthlyExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Smart Insights */}
          <div>
            <h3 className="mb-3">Smart Insights</h3>
            <div className="space-y-2">
              {insights.map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <Card key={index} className="p-4 border-0 bg-card">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: `${insight.color}20` }}
                      >
                        <Icon size={20} style={{ color: insight.color }} strokeWidth={2.5} />
                      </div>
                      <p className="flex-1 text-sm">{insight.text}</p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Spending Overview */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3>Spending Overview</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("insights")}
                className="text-primary"
              >
                View All
              </Button>
            </div>
            
            <Card className="p-6 border-0 bg-card">
              <div className="flex items-center gap-4">
                <div className="w-32 h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex-1 space-y-2">
                  {pieData.slice(0, 3).map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index] }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="text-muted-foreground">${item.value}</span>
                    </div>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="w-full text-primary text-xs mt-2"
                    onClick={() => onNavigate("insights")}
                  >
                    See all categories
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Transactions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3>Recent Transactions</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate("transactions")}
                className="text-primary"
              >
                View All
              </Button>
            </div>

            <div className="space-y-2">
              {recentTransactions.map((transaction) => (
                <Card key={transaction.id} className="p-4 border-0 bg-card">
                  <div className="flex items-center gap-3">
                    <CategoryIcon category={transaction.category} />
                    <div className="flex-1">
                      <p className="text-sm">{transaction.name}</p>
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    </div>
                    <p className={`${transaction.amount > 0 ? "text-[#00D4AA]" : "text-foreground"}`}>
                      {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
