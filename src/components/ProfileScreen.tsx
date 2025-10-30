import { 
  User, 
  Bell, 
  Lock, 
  Moon, 
  Download, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  CreditCard,
  Globe,
  Shield
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { useDarkMode } from "./DarkModeContext";
import * as React from "react";

export function ProfileScreen() {
  const { darkMode, setDarkMode } = useDarkMode();
  const [notifications, setNotifications] = React.useState(true);
  const [biometrics, setBiometrics] = React.useState(true);
  const [hideBalance, setHideBalance] = React.useState(false);

  const settingsSections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Personal Information", action: () => {} },
        { icon: CreditCard, label: "Linked Accounts", badge: "3", action: () => {} },
        { icon: Globe, label: "Currency", value: "USD", action: () => {} },
      ],
    },
    {
      title: "Preferences",
      items: [
        { 
          icon: Moon, 
          label: "Dark Mode", 
          toggle: true,
          value: darkMode,
          onChange: setDarkMode,
        },
        { 
          icon: Bell, 
          label: "Notifications", 
          toggle: true,
          value: notifications,
          onChange: setNotifications,
        },
        { 
          icon: Shield, 
          label: "Hide Balance on Launch", 
          toggle: true,
          value: hideBalance,
          onChange: setHideBalance,
        },
      ],
    },
    {
      title: "Security",
      items: [
        { 
          icon: Lock, 
          label: "Biometric Login", 
          toggle: true,
          value: biometrics,
          onChange: setBiometrics,
        },
        { icon: Lock, label: "Change Password", action: () => {} },
        { icon: Shield, label: "Privacy Settings", action: () => {} },
      ],
    },
    {
      title: "Data",
      items: [
        { icon: Download, label: "Export Data", action: () => {} },
        { icon: Download, label: "Download Reports", action: () => {} },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="p-6 space-y-6">
          <h2 className="text-2xl">Profile</h2>

          {/* User Info Card */}
          <Card className="p-6 border-0 bg-card">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="" />
                <AvatarFallback className="bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] text-white text-xl">
                  AJ
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3>Alex Johnson</h3>
                <p className="text-sm text-muted-foreground">alex.j@email.com</p>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl">
                Edit
              </Button>
            </div>
          </Card>

          {/* Stats Card */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-4 border-0 bg-card text-center">
              <p className="text-2xl">127</p>
              <p className="text-xs text-muted-foreground mt-1">Days Active</p>
            </Card>
            <Card className="p-4 border-0 bg-card text-center">
              <p className="text-2xl">$5.2k</p>
              <p className="text-xs text-muted-foreground mt-1">Saved</p>
            </Card>
            <Card className="p-4 border-0 bg-card text-center">
              <p className="text-2xl">4</p>
              <p className="text-xs text-muted-foreground mt-1">Goals</p>
            </Card>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="px-6 space-y-6">
          {settingsSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="space-y-3">
              <h3 className="text-sm text-muted-foreground">{section.title}</h3>
              <Card className="border-0 bg-card overflow-hidden">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <div key={itemIndex}>
                      <div className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                          <Icon size={20} className="text-muted-foreground" />
                        </div>
                        
                        <div className="flex-1">
                          <p className="text-sm">{item.label}</p>
                          {item.value && !item.toggle && (
                            <p className="text-xs text-muted-foreground">{item.value}</p>
                          )}
                        </div>

                        {item.badge && (
                          <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs">
                            {item.badge}
                          </div>
                        )}

                        {item.toggle ? (
                          <Switch 
                            checked={item.value as boolean}
                            onCheckedChange={item.onChange}
                          />
                        ) : (
                          <ChevronRight size={20} className="text-muted-foreground" />
                        )}
                      </div>
                      
                      {itemIndex < section.items.length - 1 && (
                        <Separator />
                      )}
                    </div>
                  );
                })}
              </Card>
            </div>
          ))}

          {/* Help & Support */}
          <div className="space-y-3">
            <h3 className="text-sm text-muted-foreground">Support</h3>
            <Card className="border-0 bg-card overflow-hidden">
              <div className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                  <HelpCircle size={20} className="text-muted-foreground" />
                </div>
                <p className="flex-1 text-sm">Help & Support</p>
                <ChevronRight size={20} className="text-muted-foreground" />
              </div>
            </Card>
          </div>

          {/* Logout */}
          <Button 
            variant="outline" 
            className="w-full h-14 rounded-2xl text-destructive border-destructive/20 hover:bg-destructive/10"
          >
            <LogOut size={20} className="mr-2" />
            Log Out
          </Button>

          {/* Version Info */}
          <div className="text-center py-4">
            <p className="text-xs text-muted-foreground">
              EZMoney v1.0.0
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Made with 💜 for people in their 20s
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
