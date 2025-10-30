import { 
  Utensils, 
  Home, 
  Zap, 
  ShoppingBag, 
  Car, 
  Heart, 
  Plane, 
  Coffee, 
  CreditCard,
  Wallet,
  TrendingUp,
  Gift,
  Smartphone,
  Music,
  Dumbbell,
  GraduationCap,
  type LucideIcon
} from "lucide-react";

export type CategoryType = 
  | "Food" 
  | "Rent" 
  | "Bills" 
  | "Shopping" 
  | "Transport" 
  | "Health" 
  | "Travel" 
  | "Entertainment" 
  | "Subscriptions"
  | "Income"
  | "Savings"
  | "Gifts"
  | "Education"
  | "Other";

interface CategoryIconProps {
  category: CategoryType;
  size?: number;
}

const categoryConfig: Record<CategoryType, { icon: LucideIcon; color: string; bgColor: string }> = {
  Food: { icon: Utensils, color: "#FFB84D", bgColor: "#FFF5E6" },
  Rent: { icon: Home, color: "#6C5CE7", bgColor: "#F0EDFF" },
  Bills: { icon: Zap, color: "#FF6B6B", bgColor: "#FFE9E9" },
  Shopping: { icon: ShoppingBag, color: "#FF6B9D", bgColor: "#FFE9F1" },
  Transport: { icon: Car, color: "#5DADE2", bgColor: "#E8F4FB" },
  Health: { icon: Heart, color: "#FF6B9D", bgColor: "#FFE9F1" },
  Travel: { icon: Plane, color: "#00D4AA", bgColor: "#E9F9F5" },
  Entertainment: { icon: Coffee, color: "#FFB84D", bgColor: "#FFF5E6" },
  Subscriptions: { icon: Smartphone, color: "#6C5CE7", bgColor: "#F0EDFF" },
  Income: { icon: TrendingUp, color: "#00D4AA", bgColor: "#E9F9F5" },
  Savings: { icon: Wallet, color: "#00D4AA", bgColor: "#E9F9F5" },
  Gifts: { icon: Gift, color: "#FF6B9D", bgColor: "#FFE9F1" },
  Education: { icon: GraduationCap, color: "#6C5CE7", bgColor: "#F0EDFF" },
  Other: { icon: CreditCard, color: "#9EA1B3", bgColor: "#F0F0F3" },
};

export function CategoryIcon({ category, size = 20 }: CategoryIconProps) {
  const config = categoryConfig[category] || categoryConfig.Other;
  const Icon = config.icon;

  return (
    <div 
      className="rounded-2xl p-2.5 flex items-center justify-center"
      style={{ backgroundColor: config.bgColor }}
    >
      <Icon size={size} style={{ color: config.color }} strokeWidth={2.5} />
    </div>
  );
}

export function getCategoryColor(category: CategoryType): string {
  return categoryConfig[category]?.color || categoryConfig.Other.color;
}
