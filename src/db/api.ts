import { supabase } from './supabase';
import type { 
  Profile, 
  Song, 
  Playlist, 
  PlaylistSong, 
  UserFavorite, 
  MoodHistory, 
  PlaylistHistory,
  MoodType,
  PlaylistWithSongs,
  SongWithFavorite
} from '@/types/types';

// Profile operations
export const getProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const updateProfile = async (userId: string, updates: Partial<Profile>): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getAllProfiles = async (): Promise<Profile[]> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const updateUserRole = async (userId: string, role: 'user' | 'admin'): Promise<void> => {
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', userId);
  
  if (error) throw error;
};

// Song operations
export const getSongsByMood = async (mood: MoodType, limit = 20): Promise<Song[]> => {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('mood', mood)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getSongById = async (songId: string): Promise<Song | null> => {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('id', songId)
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getAllSongs = async (): Promise<Song[]> => {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Playlist operations
export const createPlaylist = async (userId: string, name: string, mood: MoodType): Promise<Playlist | null> => {
  const { data, error } = await supabase
    .from('playlists')
    .insert({ user_id: userId, name, mood })
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return data;
};

export const getUserPlaylists = async (userId: string): Promise<Playlist[]> => {
  const { data, error } = await supabase
    .from('playlists')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

export const getPlaylistWithSongs = async (playlistId: string): Promise<PlaylistWithSongs | null> => {
  const { data: playlist, error: playlistError } = await supabase
    .from('playlists')
    .select('*')
    .eq('id', playlistId)
    .maybeSingle();
  
  if (playlistError) throw playlistError;
  if (!playlist) return null;

  const { data: playlistSongs, error: songsError } = await supabase
    .from('playlist_songs')
    .select('song_id, position')
    .eq('playlist_id', playlistId)
    .order('position', { ascending: true });
  
  if (songsError) throw songsError;

  if (!playlistSongs || playlistSongs.length === 0) {
    return { ...playlist, songs: [] };
  }

  const songIds = playlistSongs.map(ps => ps.song_id);
  const { data: songs, error: songDetailsError } = await supabase
    .from('songs')
    .select('*')
    .in('id', songIds);
  
  if (songDetailsError) throw songDetailsError;

  // Sort songs by position
  const sortedSongs = playlistSongs
    .map(ps => songs?.find(s => s.id === ps.song_id))
    .filter((s): s is Song => s !== undefined);

  return { ...playlist, songs: sortedSongs };
};

export const addSongToPlaylist = async (playlistId: string, songId: string, position: number): Promise<void> => {
  const { error } = await supabase
    .from('playlist_songs')
    .insert({ playlist_id: playlistId, song_id: songId, position });
  
  if (error) throw error;
};

export const deletePlaylist = async (playlistId: string): Promise<void> => {
  const { error } = await supabase
    .from('playlists')
    .delete()
    .eq('id', playlistId);
  
  if (error) throw error;
};

// Favorites operations
export const getUserFavorites = async (userId: string): Promise<SongWithFavorite[]> => {
  const { data, error } = await supabase
    .from('user_favorites')
    .select('song_id, songs(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  
  if (!data) return [];
  
  const songs: SongWithFavorite[] = [];
  for (const item of data) {
    if (item.songs && typeof item.songs === 'object' && !Array.isArray(item.songs)) {
      songs.push({ ...(item.songs as Song), is_favorite: true });
    }
  }
  
  return songs;
};

export const addFavorite = async (userId: string, songId: string): Promise<void> => {
  const { error } = await supabase
    .from('user_favorites')
    .insert({ user_id: userId, song_id: songId });
  
  if (error) throw error;
};

export const removeFavorite = async (userId: string, songId: string): Promise<void> => {
  const { error } = await supabase
    .from('user_favorites')
    .delete()
    .eq('user_id', userId)
    .eq('song_id', songId);
  
  if (error) throw error;
};

export const isSongFavorite = async (userId: string, songId: string): Promise<boolean> => {
  const { data, error } = await supabase
    .from('user_favorites')
    .select('id')
    .eq('user_id', userId)
    .eq('song_id', songId)
    .maybeSingle();
  
  if (error) throw error;
  return data !== null;
};

// Mood history operations
export const addMoodHistory = async (userId: string, mood: MoodType): Promise<void> => {
  const { error } = await supabase
    .from('mood_history')
    .insert({ user_id: userId, mood });
  
  if (error) throw error;
};

export const getUserMoodHistory = async (userId: string, limit = 50): Promise<MoodHistory[]> => {
  const { data, error } = await supabase
    .from('mood_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Playlist history operations
export const addPlaylistHistory = async (userId: string, playlistId: string): Promise<void> => {
  const { error } = await supabase
    .from('playlist_history')
    .insert({ user_id: userId, playlist_id: playlistId });
  
  if (error) throw error;
};

export const getUserPlaylistHistory = async (userId: string, limit = 20): Promise<PlaylistHistory[]> => {
  const { data, error } = await supabase
    .from('playlist_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return Array.isArray(data) ? data : [];
};

// Generate playlist based on mood
export const generateMoodPlaylist = async (userId: string, mood: MoodType): Promise<Playlist | null> => {
  // Get songs for the mood
  const songs = await getSongsByMood(mood, 15);
  
  if (songs.length === 0) {
    throw new Error('No songs found for this mood');
  }

  // Create playlist
  const playlistName = `${mood.charAt(0).toUpperCase() + mood.slice(1)} Mix - ${new Date().toLocaleDateString()}`;
  const playlist = await createPlaylist(userId, playlistName, mood);
  
  if (!playlist) {
    throw new Error('Failed to create playlist');
  }

  // Add songs to playlist
  for (let i = 0; i < songs.length; i++) {
    await addSongToPlaylist(playlist.id, songs[i].id, i);
  }

  // Add to mood history
  await addMoodHistory(userId, mood);
  
  // Add to playlist history
  await addPlaylistHistory(userId, playlist.id);

  return playlist;
};
