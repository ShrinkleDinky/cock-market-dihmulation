import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Copy, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface InviteCode {
  id: string;
  code: string;
  createdAt: string;
  usedBy: string | null;
  isActive: boolean;
}

interface InviteCodeManagerProps {
  codes: InviteCode[];
  onGenerate?: () => void;
  onDelete?: (id: string) => void;
}

export default function InviteCodeManager({ codes, onGenerate, onDelete }: InviteCodeManagerProps) {
  const { toast } = useToast();
  
  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Copied!",
      description: "Invite code copied to clipboard",
    });
  };
  
  return (
    <Card data-testid="card-invite-codes">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <h2 className="text-xl font-semibold">Invite Codes</h2>
        <Button onClick={onGenerate} data-testid="button-generate-code">
          <Plus className="w-4 h-4 mr-2" />
          Generate Code
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Used By</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {codes.map((inviteCode) => (
                <TableRow key={inviteCode.id} data-testid={`row-code-${inviteCode.id}`}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <code className="font-mono font-semibold px-2 py-1 bg-muted rounded">
                        {inviteCode.code}
                      </code>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(inviteCode.code)}
                        data-testid={`button-copy-${inviteCode.id}`}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={inviteCode.isActive ? 'default' : 'secondary'}>
                      {inviteCode.isActive ? 'Active' : 'Used'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {inviteCode.usedBy || '-'}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {inviteCode.createdAt}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onDelete?.(inviteCode.id)}
                      data-testid={`button-delete-${inviteCode.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
