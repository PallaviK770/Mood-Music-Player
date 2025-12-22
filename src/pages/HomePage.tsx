import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Music, Heart, History, Sparkles } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { mood } = useTheme();

  const features = [
    {
      icon: Sparkles,
      title: 'Mood Selection',
      description: 'Choose your current mood and get personalized music recommendations',
      action: () => navigate('/mood'),
      color: 'text-primary'
    },
    {
      icon: Music,
      title: 'My Playlists',
      description: 'Browse and play your generated mood-based playlists',
      action: () => navigate('/playlists'),
      color: 'text-chart-2'
    },
    {
      icon: Heart,
      title: 'Favorites',
      description: 'Access your collection of favorite songs',
      action: () => navigate('/favorites'),
      color: 'text-destructive'
    },
    {
      icon: History,
      title: 'History',
      description: 'View your mood selections and listening history',
      action: () => navigate('/history'),
      color: 'text-chart-4'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="container mx-auto px-4 py-8 xl:py-12">
        {/* Hero Section */}
        <div className="text-center mb-12 xl:mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
            <Music className="h-12 w-12 xl:h-16 xl:w-16 text-primary" />
          </div>
          <h1 className="text-3xl xl:text-5xl font-bold mb-4 max-sm:text-2xl">
            Welcome to Mood Music Player
          </h1>
          <p className="text-lg xl:text-xl text-muted-foreground max-w-2xl mx-auto max-sm:text-base">
            {profile ? `Hello, ${profile.username}! ` : ''}
            Discover music that perfectly matches your emotional state
          </p>
          {mood && (
            <div className="mt-4 inline-block">
              <span className="px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium">
                Current Mood: {mood.charAt(0).toUpperCase() + mood.slice(1)}
              </span>
            </div>
          )}
        </div>

        {/* Quick Start Button */}
        <div className="flex justify-center mb-12">
          <Button
            size="lg"
            onClick={() => navigate('/mood')}
            className="text-lg px-8 py-6 max-sm:w-full max-sm:text-base"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Select Your Mood
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
              onClick={feature.action}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-accent ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-left">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Select Your Mood</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose from 8 different moods that reflect how you're feeling right now
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Get Personalized Recommendations</h3>
                  <p className="text-sm text-muted-foreground">
                    Our system generates a custom playlist based on your selected mood
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Enjoy & Save Favorites</h3>
                  <p className="text-sm text-muted-foreground">
                    Listen to your playlist and save your favorite songs for easy access
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
