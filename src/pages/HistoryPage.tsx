import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { getUserMoodHistory, getUserPlaylistHistory, getPlaylistWithSongs } from '@/db/api';
import type { MoodHistory, PlaylistHistory, Playlist } from '@/types/types';
import { MOOD_CONFIGS } from '@/types/types';
import { Clock, Music } from 'lucide-react';

export default function HistoryPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [moodHistory, setMoodHistory] = useState<MoodHistory[]>([]);
  const [playlistHistory, setPlaylistHistory] = useState<(PlaylistHistory & { playlist?: Playlist })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadHistory = async () => {
      try {
        const [moods, playlists] = await Promise.all([
          getUserMoodHistory(user.id),
          getUserPlaylistHistory(user.id),
        ]);

        setMoodHistory(moods);

        // Load playlist details
        const playlistsWithDetails = await Promise.all(
          playlists.map(async (ph) => {
            try {
              const playlist = await getPlaylistWithSongs(ph.playlist_id);
              return { ...ph, playlist: playlist || undefined };
            } catch {
              return ph;
            }
          })
        );

        setPlaylistHistory(playlistsWithDetails);
      } catch (error) {
        console.error('Error loading history:', error);
        toast({
          title: 'Error',
          description: 'Failed to load history',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [user]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-64 mb-8 bg-muted" />
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <Skeleton key={i} className="h-24 bg-muted" />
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
            <h1 className="text-3xl xl:text-4xl font-bold mb-2 max-sm:text-2xl">History</h1>
            <p className="text-muted-foreground">
              Your mood selections and listening history
            </p>
          </div>

          <Tabs defaultValue="moods" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="moods">Mood History</TabsTrigger>
              <TabsTrigger value="playlists">Playlist History</TabsTrigger>
            </TabsList>

            <TabsContent value="moods" className="mt-6">
              {moodHistory.length === 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle>No Mood History</CardTitle>
                    <CardDescription>
                      Your mood selections will appear here
                    </CardDescription>
                  </CardHeader>
                </Card>
              ) : (
                <div className="space-y-4">
                  {moodHistory.map((entry) => {
                    const moodConfig = MOOD_CONFIGS[entry.mood];
                    return (
                      <Card key={entry.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="flex items-center gap-4 p-4">
                          <div className="text-4xl">{moodConfig.icon}</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg">{moodConfig.label}</h3>
                            <p className="text-sm text-muted-foreground">
                              {moodConfig.description}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {formatDate(entry.created_at)}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            <TabsContent value="playlists" className="mt-6">
              {playlistHistory.length === 0 ? (
                <Card>
                  <CardHeader>
                    <CardTitle>No Playlist History</CardTitle>
                    <CardDescription>
                      Your generated playlists will appear here
                    </CardDescription>
                  </CardHeader>
                </Card>
              ) : (
                <div className="space-y-4">
                  {playlistHistory.map((entry) => (
                    <Card key={entry.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="flex items-center gap-4 p-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Music className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">
                            {entry.playlist?.name || 'Playlist'}
                          </h3>
                          <p className="text-sm text-muted-foreground capitalize">
                            {entry.playlist?.mood} mood
                          </p>
                        </div>
                        <div className="flex-shrink-0 flex items-center gap-4">
                          <div className="text-right hidden xl:block">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              {formatDate(entry.created_at)}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => navigate(`/player/${entry.playlist_id}`)}
                          >
                            Play
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
