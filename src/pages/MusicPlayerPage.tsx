import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useMusicPlayer } from '@/contexts/MusicPlayerContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getPlaylistWithSongs, addFavorite, removeFavorite, isSongFavorite } from '@/db/api';
import type { PlaylistWithSongs, Song } from '@/types/types';
import { Play, Pause, SkipForward, SkipBack, Heart, ArrowLeft, Music } from 'lucide-react';
import YouTube from 'react-youtube';

export default function MusicPlayerPage() {
  const { playlistId } = useParams<{ playlistId: string }>();
  const { user } = useAuth();
  const { playSong, pauseSong, resumeSong, nextSong, previousSong, currentSong, isPlaying, playlist } = useMusicPlayer();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [playlistData, setPlaylistData] = useState<PlaylistWithSongs | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [player, setPlayer] = useState<any>(null);

  useEffect(() => {
    if (!playlistId || !user) return;

    const loadPlaylist = async () => {
      try {
        const data = await getPlaylistWithSongs(playlistId);
        setPlaylistData(data);

        if (data?.songs && data.songs.length > 0) {
          // Load favorites
          const favPromises = data.songs.map(song => isSongFavorite(user.id, song.id));
          const favResults = await Promise.all(favPromises);
          const favSet = new Set<string>();
          data.songs.forEach((song, index) => {
            if (favResults[index]) {
              favSet.add(song.id);
            }
          });
          setFavorites(favSet);

          // Auto-play first song
          playSong(data.songs[0], data.songs);
        }
      } catch (error) {
        console.error('Error loading playlist:', error);
        toast({
          title: 'Error',
          description: 'Failed to load playlist',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };

    loadPlaylist();
  }, [playlistId, user]);

  const handleToggleFavorite = async (song: Song) => {
    if (!user) return;

    try {
      if (favorites.has(song.id)) {
        await removeFavorite(user.id, song.id);
        setFavorites(prev => {
          const newSet = new Set(prev);
          newSet.delete(song.id);
          return newSet;
        });
        toast({
          title: 'Removed from favorites',
          description: `${song.title} has been removed from your favorites`,
        });
      } else {
        await addFavorite(user.id, song.id);
        setFavorites(prev => new Set(prev).add(song.id));
        toast({
          title: 'Added to favorites',
          description: `${song.title} has been added to your favorites`,
        });
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast({
        title: 'Error',
        description: 'Failed to update favorites',
        variant: 'destructive',
      });
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pauseSong();
      if (player) {
        player.pauseVideo();
      }
    } else {
      resumeSong();
      if (player) {
        player.playVideo();
      }
    }
  };

  const handleNext = () => {
    nextSong();
  };

  const handlePrevious = () => {
    previousSong();
  };

  const handleSongClick = (song: Song) => {
    playSong(song, playlistData?.songs || []);
  };

  const onPlayerReady = (event: any) => {
    setPlayer(event.target);
  };

  const onPlayerStateChange = (event: any) => {
    // YouTube Player States: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (cued)
    if (event.data === 0) {
      // Video ended, play next
      nextSong();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-48 mb-8 bg-muted" />
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <Skeleton className="h-96 w-full bg-muted" />
            </div>
            <div>
              <Skeleton className="h-96 w-full bg-muted" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!playlistData || !playlistData.songs || playlistData.songs.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>No Songs Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">This playlist is empty or could not be loaded.</p>
            <Button onClick={() => navigate('/mood')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Select Another Mood
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background pb-32">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl xl:text-3xl font-bold max-sm:text-xl">{playlistData.name}</h1>
            <p className="text-muted-foreground">
              {playlistData.songs.length} songs • {playlistData.mood} mood
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Player Section */}
          <div className="xl:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Now Playing</span>
                  {currentSong && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleFavorite(currentSong)}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          favorites.has(currentSong.id)
                            ? 'fill-destructive text-destructive'
                            : ''
                        }`}
                      />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentSong && currentSong.youtube_id ? (
                  <div className="space-y-4">
                    <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                      <YouTube
                        videoId={currentSong.youtube_id}
                        opts={{
                          width: '100%',
                          height: '100%',
                          playerVars: {
                            autoplay: 1,
                          },
                        }}
                        onReady={onPlayerReady}
                        onStateChange={onPlayerStateChange}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="text-center">
                      <h2 className="text-xl font-bold mb-1">{currentSong.title}</h2>
                      <p className="text-muted-foreground">{currentSong.artist}</p>
                      {currentSong.album && (
                        <p className="text-sm text-muted-foreground">{currentSong.album}</p>
                      )}
                    </div>
                    {/* Player Controls */}
                    <div className="flex items-center justify-center gap-4">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handlePrevious}
                        disabled={playlist.findIndex(s => s.id === currentSong.id) === 0}
                      >
                        <SkipBack className="h-5 w-5" />
                      </Button>
                      <Button
                        size="icon"
                        className="h-12 w-12"
                        onClick={handlePlayPause}
                      >
                        {isPlaying ? (
                          <Pause className="h-6 w-6" />
                        ) : (
                          <Play className="h-6 w-6" />
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleNext}
                        disabled={
                          playlist.findIndex(s => s.id === currentSong.id) ===
                          playlist.length - 1
                        }
                      >
                        <SkipForward className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Music className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No video available</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Playlist Section */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Playlist</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-[600px] overflow-y-auto">
                  {playlistData.songs.map((song, index) => (
                    <div
                      key={song.id}
                      className={`flex items-center gap-3 p-4 hover:bg-accent cursor-pointer transition-colors ${
                        currentSong?.id === song.id ? 'bg-accent' : ''
                      }`}
                      onClick={() => handleSongClick(song)}
                    >
                      <div className="flex-shrink-0 w-8 text-center text-sm text-muted-foreground">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{song.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFavorite(song);
                        }}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            favorites.has(song.id)
                              ? 'fill-destructive text-destructive'
                              : ''
                          }`}
                        />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
