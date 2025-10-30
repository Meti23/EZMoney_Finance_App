import { TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { CategoryIcon, type CategoryType } from "./CategoryIcon";

export function InsightsScreen() {
  const weeklyData = [
    { name: "Mon", income: 0, expenses: 45 },
    { name: "Tue", income: 0, expenses: 78 },
    { name: "Wed", income: 0, expenses: 125 },
    { name: "Thu", income: 4500, expenses: 32 },
    { name: "Fri", income: 0, expenses: 156 },
    { name: "Sat", income: 0, expenses: 234 },
    { name: "Sun", income: 0, expenses: 89 },
  ];

  const monthlyData = [
    { name: "Jul", income: 4200, expenses: 2800 },
    { name: "Aug", income: 4500, expenses: 3100 },
    { name: "Sep", income: 4300, expenses: 2700 },
    { name: "Oct", income: 4500, expenses: 2847 },
  ];

  const categoryData = [
    { name: "Food", value: 520, category: "Food" as CategoryType },
    { name: "Rent", value: 1200, category: "Rent" as CategoryType },
    { name: "Bills", value: 340, category: "Bills" as CategoryType },
    { name: "Shopping", value: 287, category: "Shopping" as CategoryType },
    { name: "Transport", value: 185, category: "Transport" as CategoryType },
    { name: "Entertainment", value: 315, category: "Entertainment" as CategoryType },
  ];

  const COLORS = ["#FFB84D", "#6C5CE7", "#FF6B6B", "#FF6B9D", "#5DADE2", "#00D4AA"];

  const insights = [
    {
      icon: TrendingUp,
      title: "You saved 12% more!",
      description: "Compared to last month, you're doing great!",
      color: "#00D4AA",
      bgColor: "#E9F9F5",
    },
    {
      icon: TrendingDown,
      title: "Food spending decreased",
      description: "Down by $87 from last month. Keep it up!",
      color: "#6C5CE7",
      bgColor: "#F0EDFF",
    },
    {
      icon: DollarSign,
      title: "Biggest expense: Rent",
      description: "$1,200 — this is normal and expected",
      color: "#FFB84D",
      bgColor: "#FFF5E6",
    },
    {
      icon: Calendar,
      title: "Recurring subscriptions",
      description: "$47.97/month across 3 subscriptions",
      color: "#FF6B9D",
      bgColor: "#FFE9F1",
    },
  ];

  const topCategories = categoryData.sort((a, b) => b.value - a.value);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6">
          <h2 className="text-2xl">Insights & Reports</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Your financial story at a glance
          </p>
        </div>

        {/* Key Insights */}
        <div className="px-6 space-y-3 mb-6">
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <Card key={index} className="p-4 border-0 bg-card">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: insight.bgColor }}
                  >
                    <Icon size={24} style={{ color: insight.color }} strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <p>{insight.title}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {insight.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="px-6 space-y-6">
          <Tabs defaultValue="weekly" className="w-full">
            <TabsList className="w-full rounded-2xl h-12">
              <TabsTrigger value="weekly" className="flex-1 rounded-xl">Weekly</TabsTrigger>
              <TabsTrigger value="monthly" className="flex-1 rounded-xl">Monthly</TabsTrigger>
            </TabsList>

            <TabsContent value="weekly" className="mt-4 space-y-6">
              {/* Income vs Expenses */}
              <Card className="p-5 border-0 bg-card">
                <h3 className="mb-4">Income vs Expenses</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E3" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                      stroke="#9EA1B3"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      stroke="#9EA1B3"
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#ffffff",
                        border: "1px solid #E0E0E3",
                        borderRadius: "12px",
                      }}
                    />
                    <Bar dataKey="income" fill="#00D4AA" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="expenses" fill="#FF6B6B" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </TabsContent>

            <TabsContent value="monthly" className="mt-4 space-y-6">
              {/* Monthly Trend */}
              <Card className="p-5 border-0 bg-card">
                <h3 className="mb-4">Monthly Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E3" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                      stroke="#9EA1B3"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      stroke="#9EA1B3"
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#ffffff",
                        border: "1px solid #E0E0E3",
                        borderRadius: "12px",
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="income" 
                      stroke="#00D4AA" 
                      strokeWidth={3}
                      dot={{ fill: "#00D4AA", r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="expenses" 
                      stroke="#FF6B6B" 
                      strokeWidth={3}
                      dot={{ fill: "#FF6B6B", r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Spending by Category */}
          <Card className="p-5 border-0 bg-card">
            <h3 className="mb-4">Spending by Category</h3>
            <div className="flex flex-col gap-4">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "#ffffff",
                      border: "1px solid #E0E0E3",
                      borderRadius: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="space-y-2">
                {topCategories.map((item, index) => {
                  const total = categoryData.reduce((sum, cat) => sum + cat.value, 0);
                  const percentage = ((item.value / total) * 100).toFixed(0);
                  
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <CategoryIcon category={item.category} size={16} />
                      <div className="flex-1 flex items-center justify-between">
                        <span className="text-sm">{item.name}</span>
                        <div className="text-right">
                          <span className="text-sm">${item.value}</span>
                          <span className="text-xs text-muted-foreground ml-2">({percentage}%)</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 border-0 bg-card">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Avg. Daily Spend</p>
                <p className="text-2xl">$92.49</p>
                <p className="text-xs text-[#00D4AA]">↓ 5% from last week</p>
              </div>
            </Card>
            
            <Card className="p-4 border-0 bg-card">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Top Category</p>
                <p className="text-2xl">Rent</p>
                <p className="text-xs text-muted-foreground">$1,200/month</p>
              </div>
            </Card>

            <Card className="p-4 border-0 bg-card">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Savings Rate</p>
                <p className="text-2xl">37%</p>
                <p className="text-xs text-[#00D4AA]">↑ Above average!</p>
              </div>
            </Card>

            <Card className="p-4 border-0 bg-card">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Subscriptions</p>
                <p className="text-2xl">$48</p>
                <p className="text-xs text-muted-foreground">3 active</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
