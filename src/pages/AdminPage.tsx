import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { getAllProfiles, updateUserRole } from '@/db/api';
import type { Profile } from '@/types/types';
import { Shield, User } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AdminPage() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is admin
    if (profile && profile.role !== 'admin') {
      navigate('/');
      return;
    }

    const loadProfiles = async () => {
      try {
        const data = await getAllProfiles();
        setProfiles(data);
      } catch (error) {
        console.error('Error loading profiles:', error);
        toast({
          title: 'Error',
          description: 'Failed to load user profiles',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    if (profile?.role === 'admin') {
      loadProfiles();
    }
  }, [profile, navigate]);

  const handleRoleChange = async (userId: string, newRole: 'user' | 'admin') => {
    try {
      await updateUserRole(userId, newRole);
      setProfiles(prev =>
        prev.map(p => (p.id === userId ? { ...p, role: newRole } : p))
      );
      toast({
        title: 'Role Updated',
        description: `User role has been changed to ${newRole}`,
      });
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        title: 'Error',
        description: 'Failed to update user role',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-64 mb-8 bg-muted" />
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Skeleton key={i} className="h-24 bg-muted" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (profile?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl xl:text-4xl font-bold mb-2 max-sm:text-2xl">Admin Panel</h1>
            <p className="text-muted-foreground">
              Manage user roles and permissions
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                {profiles.length} registered {profiles.length === 1 ? 'user' : 'users'}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {profiles.map((userProfile) => (
                  <div
                    key={userProfile.id}
                    className="flex flex-col xl:flex-row xl:items-center gap-4 p-4 hover:bg-accent transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{userProfile.username}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {userProfile.email || 'No email'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={userProfile.role === 'admin' ? 'default' : 'secondary'}
                        className="flex-shrink-0"
                      >
                        {userProfile.role === 'admin' && (
                          <Shield className="mr-1 h-3 w-3" />
                        )}
                        {userProfile.role}
                      </Badge>
                      <Select
                        value={userProfile.role}
                        onValueChange={(value: 'user' | 'admin') =>
                          handleRoleChange(userProfile.id, value)
                        }
                        disabled={userProfile.id === profile.id}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="user">User</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Admin Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• The first registered user automatically becomes an admin</p>
              <p>• Admins can view and manage all user roles</p>
              <p>• You cannot change your own role</p>
              <p>• At least one admin must exist in the system</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
