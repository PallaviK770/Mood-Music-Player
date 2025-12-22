import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getUserFavorites, removeFavorite } from '@/db/api';
import type { SongWithFavorite } from '@/types/types';
import { Heart, Music } from 'lucide-react';

export default function FavoritesPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<SongWithFavorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadFavorites = async () => {
      try {
        const data = await getUserFavorites(user.id);
        setFavorites(data);
      } catch (error) {
        console.error('Error loading favorites:', error);
        toast({
          title: 'Error',
          description: 'Failed to load favorites',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, [user]);

  const handleRemoveFavorite = async (songId: string) => {
    if (!user) return;

    try {
      await removeFavorite(user.id, songId);
      setFavorites(prev => prev.filter(s => s.id !== songId));
      toast({
        title: 'Removed from favorites',
        description: 'The song has been removed from your favorites',
      });
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast({
        title: 'Error',
        description: 'Failed to remove favorite',
        variant: 'destructive',
      });
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-64 mb-8 bg-muted" />
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <Skeleton key={i} className="h-20 bg-muted" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl xl:text-4xl font-bold mb-2 max-sm:text-2xl">My Favorites</h1>
            <p className="text-muted-foreground">
              {favorites.length} {favorites.length === 1 ? 'song' : 'songs'}
            </p>
          </div>

          {favorites.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>No Favorites Yet</CardTitle>
                <CardDescription>
                  Start adding songs to your favorites while listening to playlists
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center py-8">
                  <Heart className="h-24 w-24 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {favorites.map((song, index) => (
                    <div
                      key={song.id}
                      className="flex items-center gap-4 p-4 hover:bg-accent transition-colors"
                    >
                      <div className="flex-shrink-0 w-12 text-center text-muted-foreground">
                        {index + 1}
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center">
                          <Music className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{song.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                        {song.album && (
                          <p className="text-xs text-muted-foreground truncate">{song.album}</p>
                        )}
                      </div>
                      <div className="flex-shrink-0 text-sm text-muted-foreground hidden xl:block">
                        {formatDuration(song.duration)}
                      </div>
                      <div className="flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveFavorite(song.id)}
                        >
                          <Heart className="h-5 w-5 fill-destructive text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
