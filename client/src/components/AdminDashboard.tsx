import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Pencil, Trash2 } from "lucide-react";

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  balance: number;
  holdingsValue: number;
  joinDate: string;
}

interface AdminDashboardProps {
  users: AdminUser[];
  onUpdateUser?: (userId: string, updates: Partial<AdminUser>) => void;
  onDeleteUser?: (userId: string) => void;
}

export default function AdminDashboard({ users, onUpdateUser, onDeleteUser }: AdminDashboardProps) {
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [editForm, setEditForm] = useState({ username: '', balance: '' });
  
  const handleEdit = (user: AdminUser) => {
    setEditingUser(user);
    setEditForm({ username: user.username, balance: user.balance.toString() });
  };
  
  const handleSave = () => {
    if (editingUser) {
      onUpdateUser?.(editingUser.id, {
        username: editForm.username,
        balance: parseFloat(editForm.balance)
      });
      setEditingUser(null);
    }
  };
  
  return (
    <div className="space-y-6" data-testid="admin-dashboard">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Total Users</h3>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-mono font-bold">{users.length}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Total Capital</h3>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-mono font-bold">
              ${users.reduce((sum, u) => sum + u.balance + u.holdingsValue, 0).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Active Traders</h3>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-mono font-bold">
              {users.filter(u => u.holdingsValue > 0).length}
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">User Management</h2>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="text-right">Holdings</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
                    <TableCell className="font-semibold" data-testid={`text-username-${user.id}`}>
                      {user.username}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell className="text-right font-mono" data-testid={`text-balance-${user.id}`}>
                      ${user.balance.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${user.holdingsValue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-sm">{user.joinDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(user)}
                          data-testid={`button-edit-${user.id}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => onDeleteUser?.(user.id)}
                          data-testid={`button-delete-${user.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent data-testid="modal-edit-user">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                data-testid="input-edit-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="balance">Balance</Label>
              <Input
                id="balance"
                type="number"
                value={editForm.balance}
                onChange={(e) => setEditForm({ ...editForm, balance: e.target.value })}
                data-testid="input-edit-balance"
              />
            </div>
            <Button className="w-full" onClick={handleSave} data-testid="button-save-user">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
