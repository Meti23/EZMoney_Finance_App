import { Plus, Search, SlidersHorizontal, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { CategoryIcon, type CategoryType } from "./CategoryIcon";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import * as React from "react";

export function TransactionsScreen() {
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [addOpen, setAddOpen] = React.useState(false);

  const transactions = [
    { id: 1, name: "Starbucks Coffee", category: "Food" as CategoryType, amount: -5.49, date: "Today, 10:30 AM", day: "Today" },
    { id: 2, name: "Monthly Salary", category: "Income" as CategoryType, amount: 4500.0, date: "Today, 9:00 AM", day: "Today" },
    { id: 3, name: "Uber Ride", category: "Transport" as CategoryType, amount: -12.5, date: "Yesterday, 8:15 PM", day: "Yesterday" },
    { id: 4, name: "Netflix Subscription", category: "Subscriptions" as CategoryType, amount: -15.99, date: "Yesterday, 12:00 PM", day: "Yesterday" },
    { id: 5, name: "Grocery Shopping", category: "Food" as CategoryType, amount: -87.34, date: "Oct 21, 6:45 PM", day: "Oct 21" },
    { id: 6, name: "Rent Payment", category: "Rent" as CategoryType, amount: -1200.0, date: "Oct 20, 10:00 AM", day: "Oct 20" },
    { id: 7, name: "Electricity Bill", category: "Bills" as CategoryType, amount: -95.5, date: "Oct 19, 2:30 PM", day: "Oct 19" },
    { id: 8, name: "Amazon Purchase", category: "Shopping" as CategoryType, amount: -45.99, date: "Oct 18, 4:20 PM", day: "Oct 18" },
  ];

  // Group transactions by day
  const groupedTransactions = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.day]) {
      acc[transaction.day] = [];
    }
    acc[transaction.day].push(transaction);
    return acc;
  }, {} as Record<string, typeof transactions>);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Transactions</h2>
            <Dialog open={filterOpen} onOpenChange={setFilterOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full">
                  <SlidersHorizontal size={20} />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm mx-auto rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Filter Transactions</DialogTitle>
                  <DialogDescription>
                    Filter your transactions by category and date range
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm">Category</label>
                    <Select>
                      <SelectTrigger className="rounded-2xl h-12">
                        <SelectValue placeholder="All Categories" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="food">Food</SelectItem>
                        <SelectItem value="rent">Rent</SelectItem>
                        <SelectItem value="bills">Bills</SelectItem>
                        <SelectItem value="shopping">Shopping</SelectItem>
                        <SelectItem value="transport">Transport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Date Range</label>
                    <Select>
                      <SelectTrigger className="rounded-2xl h-12">
                        <SelectValue placeholder="Last 30 days" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">Last 7 days</SelectItem>
                        <SelectItem value="30">Last 30 days</SelectItem>
                        <SelectItem value="90">Last 3 months</SelectItem>
                        <SelectItem value="365">Last year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full rounded-2xl h-12" onClick={() => setFilterOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input 
              placeholder="Search transactions..."
              className="pl-12 h-12 rounded-2xl bg-input-background border-0"
            />
          </div>

          {/* Summary Card */}
          <Card className="p-4 border-0 bg-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Total Spent This Month</p>
                <p className="text-2xl mt-1">$2,847.23</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Average Per Day</p>
                <p className="text-2xl mt-1">$92.49</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Transactions List */}
        <div className="px-6 space-y-6">
          {Object.entries(groupedTransactions).map(([day, dayTransactions]) => (
            <div key={day} className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar size={16} />
                <span>{day}</span>
              </div>
              <div className="space-y-2">
                {dayTransactions.map((transaction) => (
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
          ))}
        </div>

        {/* Floating Add Button */}
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button 
              size="lg"
              className="fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-lg"
            >
              <Plus size={24} />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-sm mx-auto rounded-3xl">
            <DialogHeader>
              <DialogTitle>Add Transaction</DialogTitle>
              <DialogDescription>
                Add a new transaction manually
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm">Amount</label>
                <Input 
                  type="number" 
                  placeholder="0.00"
                  className="rounded-2xl h-12"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm">Description</label>
                <Input 
                  placeholder="What was this for?"
                  className="rounded-2xl h-12"
                />
              </div>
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
              <Button className="w-full rounded-2xl h-12" onClick={() => setAddOpen(false)}>
                Add Transaction
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
