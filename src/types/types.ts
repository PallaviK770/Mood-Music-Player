// Database types matching Supabase schema

export type UserRole = 'user' | 'admin';

export type MoodType = 'happy' | 'calm' | 'sad' | 'energetic' | 'romantic' | 'focused' | 'melancholic' | 'excited';

export interface Profile {
  id: string;
  username: string;
  email: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string | null;
  duration: number; // in seconds
  youtube_id: string | null;
  cover_url: string | null;
  genre: string | null;
  mood: MoodType;
  created_at: string;
}

export interface Playlist {
  id: string;
  user_id: string;
  name: string;
  mood: MoodType;
  created_at: string;
}

export interface PlaylistSong {
  id: string;
  playlist_id: string;
  song_id: string;
  position: number;
  created_at: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  song_id: string;
  created_at: string;
}

export interface MoodHistory {
  id: string;
  user_id: string;
  mood: MoodType;
  created_at: string;
}

export interface PlaylistHistory {
  id: string;
  user_id: string;
  playlist_id: string;
  created_at: string;
}

// Extended types with relations
export interface PlaylistWithSongs extends Playlist {
  songs?: Song[];
}

export interface SongWithFavorite extends Song {
  is_favorite?: boolean;
}

// Mood configuration
export interface MoodConfig {
  type: MoodType;
  label: string;
  description: string;
  icon: string;
  color: string;
}

export const MOOD_CONFIGS: Record<MoodType, MoodConfig> = {
  happy: {
    type: 'happy',
    label: 'Happy',
    description: 'Upbeat and joyful tunes',
    icon: '😊',
    color: 'hsl(45 100% 51%)'
  },
  calm: {
    type: 'calm',
    label: 'Calm',
    description: 'Peaceful and relaxing melodies',
    icon: '😌',
    color: 'hsl(199 89% 48%)'
  },
  sad: {
    type: 'sad',
    label: 'Sad',
    description: 'Melancholic and emotional songs',
    icon: '😢',
    color: 'hsl(215 25% 27%)'
  },
  energetic: {
    type: 'energetic',
    label: 'Energetic',
    description: 'High-energy workout music',
    icon: '⚡',
    color: 'hsl(0 84% 60%)'
  },
  romantic: {
    type: 'romantic',
    label: 'Romantic',
    description: 'Love songs and ballads',
    icon: '💕',
    color: 'hsl(330 81% 60%)'
  },
  focused: {
    type: 'focused',
    label: 'Focused',
    description: 'Concentration and study music',
    icon: '🎯',
    color: 'hsl(262 52% 47%)'
  },
  melancholic: {
    type: 'melancholic',
    label: 'Melancholic',
    description: 'Deep and introspective tracks',
    icon: '🌧️',
    color: 'hsl(240 21% 15%)'
  },
  excited: {
    type: 'excited',
    label: 'Excited',
    description: 'Party and celebration music',
    icon: '🎉',
    color: 'hsl(280 100% 50%)'
  }
};
