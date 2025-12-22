import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateMoodPlaylist } from '@/db/api';
import { MOOD_CONFIGS, type MoodType } from '@/types/types';
import { Loader2 } from 'lucide-react';

export default function MoodSelectionPage() {
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { setMood } = useTheme();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleMoodSelect = (moodType: MoodType) => {
    setSelectedMood(moodType);
  };

  const handleGeneratePlaylist = async () => {
    if (!selectedMood || !user) return;

    setLoading(true);
    try {
      // Set the theme mood
      setMood(selectedMood);

      // Generate playlist
      const playlist = await generateMoodPlaylist(user.id, selectedMood);

      toast({
        title: 'Playlist Generated!',
        description: `Your ${selectedMood} playlist is ready to play`,
      });

      // Navigate to player with the playlist
      navigate(`/player/${playlist?.id}`);
    } catch (error) {
      console.error('Error generating playlist:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate playlist. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const moods = Object.values(MOOD_CONFIGS);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-4 py-8 xl:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl xl:text-4xl font-bold mb-4 max-sm:text-2xl">
              How Are You Feeling?
            </h1>
            <p className="text-lg text-muted-foreground max-sm:text-base">
              Select your current mood to get personalized music recommendations
            </p>
          </div>

          {/* Mood Grid */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-6 mb-8">
            {moods.map((mood) => (
              <Card
                key={mood.type}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedMood === mood.type
                    ? 'ring-2 ring-primary shadow-lg'
                    : 'hover:shadow-md'
                }`}
                onClick={() => handleMoodSelect(mood.type)}
              >
                <CardHeader className="text-center pb-3">
                  <div className="text-4xl xl:text-5xl mb-2">{mood.icon}</div>
                  <CardTitle className="text-lg xl:text-xl">{mood.label}</CardTitle>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <CardDescription className="text-xs xl:text-sm">
                    {mood.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Generate Button */}
          {selectedMood && (
            <div className="flex flex-col items-center gap-4 animate-fade-in">
              <div className="text-center">
                <p className="text-lg font-medium mb-2">
                  You selected: <span className="text-primary">{MOOD_CONFIGS[selectedMood].label}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {MOOD_CONFIGS[selectedMood].description}
                </p>
              </div>
              <Button
                size="lg"
                onClick={handleGeneratePlaylist}
                disabled={loading}
                className="px-8 max-sm:w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating Playlist...
                  </>
                ) : (
                  'Generate Playlist'
                )}
              </Button>
            </div>
          )}

          {/* Info Card */}
          <Card className="mt-12 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-center">About Mood-Based Music</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-sm text-muted-foreground">
              <p>
                Our mood-based recommendation system analyzes your emotional state and curates
                a personalized playlist that matches your feelings. Each mood is carefully mapped
                to specific musical characteristics including tempo, key, and genre to enhance
                your listening experience.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
