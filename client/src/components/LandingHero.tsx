import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingUp } from "lucide-react";
import { useState } from "react";

export default function LandingHero() {
  const [inviteCode, setInviteCode] = useState("");
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-10 h-10 text-primary" />
              <h1 className="text-4xl font-bold">TradeSim</h1>
            </div>
            
            <p className="text-center text-muted-foreground">
              Practice trading with $50K virtual cash and real market data
            </p>
            
            <div className="w-full space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invite-code">Invite Code</Label>
                <Input
                  id="invite-code"
                  placeholder="Enter your invite code"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  data-testid="input-invite-code"
                />
              </div>
              
              <div className="space-y-2">
                <Button 
                  className="w-full"
                  disabled={!inviteCode}
                  data-testid="button-signin-google"
                >
                  Sign in with Google
                </Button>
                <Button 
                  className="w-full"
                  variant="outline"
                  disabled={!inviteCode}
                  data-testid="button-signin-apple"
                >
                  Sign in with Apple
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
