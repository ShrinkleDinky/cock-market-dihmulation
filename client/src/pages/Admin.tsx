import { useState } from "react";
import AdminDashboard, { type AdminUser } from "@/components/AdminDashboard";
import InviteCodeManager, { type InviteCode } from "@/components/InviteCodeManager";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, TrendingUp } from "lucide-react";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  
  const mockUsers: AdminUser[] = [
    { id: '1', username: 'trader_john', email: 'john@example.com', balance: 45230, holdingsValue: 12450, joinDate: '2025-10-15' },
    { id: '2', username: 'investor_sarah', email: 'sarah@example.com', balance: 38900, holdingsValue: 18750, joinDate: '2025-10-20' },
    { id: '3', username: 'day_trader_mike', email: 'mike@example.com', balance: 52100, holdingsValue: 5600, joinDate: '2025-10-28' },
    { id: '4', username: 'portfolio_emma', email: 'emma@example.com', balance: 41500, holdingsValue: 22300, joinDate: '2025-11-01' },
  ];
  
  const mockInviteCodes: InviteCode[] = [
    { id: '1', code: 'TRADE2025A', createdAt: '2025-11-01 10:30 AM', usedBy: 'trader_john', isActive: false },
    { id: '2', code: 'FRIEND42X', createdAt: '2025-11-02 2:15 PM', usedBy: null, isActive: true },
    { id: '3', code: 'INVEST99Z', createdAt: '2025-11-03 9:00 AM', usedBy: 'investor_sarah', isActive: false },
    { id: '4', code: 'MARKET8K', createdAt: '2025-11-04 4:45 PM', usedBy: null, isActive: true },
  ];
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      setIsAuthenticated(true);
    } else {
      alert("Invalid password");
    }
  };
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-center">Admin Login</h1>
            <p className="text-center text-muted-foreground">Enter password to access admin dashboard</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-admin-password"
              />
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                Login
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">TradeSim Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button 
              variant="outline" 
              onClick={() => setIsAuthenticated(false)}
              data-testid="button-admin-logout"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
            <TabsTrigger value="invites" data-testid="tab-invites">Invite Codes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="users">
            <AdminDashboard 
              users={mockUsers}
              onUpdateUser={(id, updates) => console.log('Update user', id, updates)}
              onDeleteUser={(id) => console.log('Delete user', id)}
            />
          </TabsContent>
          
          <TabsContent value="invites">
            <InviteCodeManager
              codes={mockInviteCodes}
              onGenerate={() => console.log('Generate new code')}
              onDelete={(id) => console.log('Delete code', id)}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
