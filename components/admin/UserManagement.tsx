"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Edit,
  Trash2,
  Loader2,
  Phone,
  Mail,
  User,
  Shield,
  ShieldAlert,
  CheckCircle,
  XCircle,
  Search,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';

interface UserData {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'user';
  isActive: boolean;
  createdAt: string;
}

const UserManagement = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [editFormData, setEditFormData] = useState({
    name: '',
    role: 'user' as 'admin' | 'user',
    isActive: true,
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/users');
      const data = await response.json();
      if (data.success) {
        setUsers(data.data);
      } else {
        toast.error(data.error || 'Failed to fetch users');
      }
    } catch (error) {
      toast.error('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (user: UserData) => {
    setSelectedUser(user);
    setEditFormData({
      name: user.name,
      role: user.role,
      isActive: user.isActive,
    });
    setEditDialogOpen(true);
  };

  const handleDeleteClick = (user: UserData) => {
    setSelectedUser(user);
    setDeleteDialogOpen(true);
  };

  const handleSaveUser = async () => {
    if (!selectedUser) return;
    setSaving(true);
    try {
      const response = await fetch(`/api/admin/users/${selectedUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editFormData),
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Account permissions updated');
        setEditDialogOpen(false);
        fetchUsers();
      } else {
        toast.error(data.error || 'Update failed');
      }
    } catch (error) {
      toast.error('Sync failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/users/${selectedUser._id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        toast.success('Account terminated successfully');
        setDeleteDialogOpen(false);
        fetchUsers();
      } else {
        toast.error(data.error || 'Termination failed');
      }
    } catch (error) {
      toast.error('Error removing account');
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phone.includes(searchQuery);
    
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  if (loading && users.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-card p-6 rounded-[2rem] border shadow-sm space-y-6">
        <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                Passenger Directory
                <Users className="w-5 h-5 text-blue-500" />
              </h2>
              <p className="text-sm text-muted-foreground font-medium">Manage and monitor passenger accounts and permissions.</p>
            </div>
            <Badge variant="outline" className="h-8 px-4 rounded-full font-bold bg-muted/30">
                {users.length} Total Accounts
            </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 rounded-2xl h-11 bg-muted/50 border-none focus-visible:ring-primary"
            />
          </div>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="h-11 rounded-2xl bg-muted/50 border-none font-bold text-xs uppercase tracking-widest">
              <SelectValue placeholder="Filter by Role" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-none shadow-xl">
              <SelectItem value="all">Every Account</SelectItem>
              <SelectItem value="user">Standard Passengers</SelectItem>
              <SelectItem value="admin">Administrators</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user._id} className={`group relative overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500 hover:shadow-xl hover:border-primary/20 ${!user.isActive ? "opacity-60 grayscale-[0.3]" : ""}`}>
            <CardContent className="p-0">
              <div className="flex flex-col sm:flex-row h-full">
                <div className="w-full sm:w-32 bg-muted/30 flex items-center justify-center p-6 border-b sm:border-b-0 sm:border-r border-border/40">
                   <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-primary font-black text-2xl group-hover:scale-110 transition-transform">
                      {user.name.charAt(0)}
                   </div>
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="font-black text-lg tracking-tight">{user.name}</h3>
                      <div className="flex gap-2">
                        <Badge variant="outline" className={`h-5 text-[0.5rem] font-black uppercase tracking-widest ${user.role === 'admin' ? 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'}`}>
                          {user.role}
                        </Badge>
                        {!user.isActive && (
                          <Badge variant="destructive" className="h-5 text-[0.5rem] font-black uppercase tracking-widest bg-red-500 text-white border-none py-0">
                            Suspended
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl bg-muted/50 hover:bg-muted" onClick={() => handleEditClick(user)}>
                        <Edit className="w-4 h-4 text-indigo-600" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl bg-muted/50 hover:bg-red-50 hover:text-red-600" onClick={() => handleDeleteClick(user)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.6875rem] font-medium text-muted-foreground">
                    <div className="flex items-center gap-2 bg-muted/20 p-2 rounded-xl border border-border/40 overflow-hidden">
                      <Mail className="w-3 h-3 shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-muted/20 p-2 rounded-xl border border-border/40">
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{user.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-20 bg-muted/20 rounded-[3rem] border-2 border-dashed flex flex-col items-center">
            <User className="w-12 h-12 text-muted-foreground/20 mb-4" />
            <p className="text-muted-foreground font-black uppercase tracking-widest text-sm">No matches found</p>
        </div>
      )}

      {/* Edit User Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="rounded-[2.5rem] p-8 max-w-md border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black">Account Permissions</DialogTitle>
            <DialogDescription className="font-medium opacity-60">
              Update roles and access levels for <strong>{selectedUser?.name}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <div className="space-y-1.5">
              <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Account Display Name</Label>
              <Input
                value={editFormData.name}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                className="rounded-2xl h-12 bg-muted/50 border-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground ml-1">Security Role</Label>
              <Select
                value={editFormData.role}
                onValueChange={(value: any) => setEditFormData({ ...editFormData, role: value })}
              >
                <SelectTrigger className="rounded-2xl h-12 bg-muted/50 border-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="user">Passenger (Standard)</SelectItem>
                  <SelectItem value="admin">Administrator (Universal)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border">
              <div className="space-y-0.5">
                <Label className="text-sm font-bold">Access Status</Label>
                <p className="text-[0.625rem] text-muted-foreground font-medium">Suspended users cannot book rides.</p>
              </div>
              <Button
                variant={editFormData.isActive ? "secondary" : "destructive"}
                size="sm"
                onClick={() => setEditFormData({ ...editFormData, isActive: !editFormData.isActive })}
                className="rounded-xl h-9 px-4 font-black uppercase tracking-widest text-[0.5625rem]"
              >
                {editFormData.isActive ? (
                  <><CheckCircle className="w-3.5 h-3.5 mr-2" /> Active</>
                ) : (
                  <><ShieldAlert className="w-3.5 h-3.5 mr-2" /> Suspended</>
                )}
              </Button>
            </div>
          </div>
          <DialogFooter className="pt-6 gap-3">
            <Button variant="outline" onClick={() => setEditDialogOpen(false)} className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] flex-1">Abandon</Button>
            <Button onClick={handleSaveUser} disabled={saving} className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] flex-1">
              {saving ? <Loader2 className="animate-spin h-3.5 w-3.5 mr-2" /> : null}
              Apply Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="rounded-[2.5rem] p-8 border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl font-black">Terminate Account?</AlertDialogTitle>
            <AlertDialogDescription className="text-base font-medium opacity-70">
              Are you absolutely sure? This will permanently delete <strong>{selectedUser?.name}</strong> and purge all trip history. This action <strong>cannot be reversed</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-4 gap-3">
            <AlertDialogCancel disabled={deleting} className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem]">Mercy</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteUser} 
              disabled={deleting}
              className="rounded-2xl h-12 font-black uppercase tracking-widest text-[0.625rem] bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/20"
            >
              {deleting ? <Loader2 className="animate-spin h-3.5 w-3.5 mr-2" /> : null}
              Confirm Termination
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserManagement;
