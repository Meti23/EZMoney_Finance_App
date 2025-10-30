import { Mail, Fingerprint, Chrome } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col p-6 max-w-md mx-auto">
      {/* Header */}
      <div className="flex-1 flex flex-col justify-center space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] mb-4">
            <span className="text-4xl">💰</span>
          </div>
          <h1 className="text-3xl">Welcome to EZMoney</h1>
          <p className="text-muted-foreground">Money made easy.</p>
        </div>

        {/* Social Login */}
        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="lg"
            className="w-full rounded-2xl h-14 border-2"
            onClick={onLogin}
          >
            <Chrome className="mr-2" size={20} />
            Continue with Google
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            className="w-full rounded-2xl h-14 border-2"
            onClick={onLogin}
          >
            <Fingerprint className="mr-2" size={20} />
            Use Face ID / Fingerprint
          </Button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">OR</span>
          <Separator className="flex-1" />
        </div>

        {/* Email Login */}
        <div className="space-y-3">
          <Input 
            type="email" 
            placeholder="Email address"
            className="h-14 rounded-2xl bg-input-background border-0"
          />
          <Button 
            size="lg"
            className="w-full rounded-2xl h-14"
            onClick={onLogin}
          >
            <Mail className="mr-2" size={20} />
            Continue with Email
          </Button>
        </div>

        {/* Guest Mode */}
        <Button 
          variant="ghost" 
          onClick={onLogin}
          className="text-muted-foreground"
        >
          Continue as Guest
        </Button>
      </div>

      {/* Footer */}
      <div className="text-center pt-6">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
