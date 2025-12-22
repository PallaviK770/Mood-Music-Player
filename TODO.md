# Task: Build Mood Music Player Application

## Plan
- [x] Step 1: Initialize Supabase and create database schema
  - [x] Initialize Supabase project
  - [x] Create database tables (profiles, moods, songs, playlists, user_favorites, mood_history, playlist_history)
  - [x] Set up RLS policies
  - [x] Insert seed data for moods and songs
- [x] Step 2: Update design system with mood-based color themes
  - [x] Define color schemes for different moods (happy, calm, sad, energetic, romantic)
  - [x] Update index.css with CSS variables for dynamic theming
  - [x] Update tailwind.config.js
- [x] Step 3: Implement authentication system
  - [x] Update AuthContext with Supabase Auth
  - [x] Update RouteGuard for protected routes
  - [x] Create Login/Register page
  - [x] Update App.tsx with AuthProvider and RouteGuard
- [x] Step 4: Create core application pages and components
  - [x] Create Home/Dashboard page
  - [x] Create Mood Selection page
  - [x] Create Music Player page with playback controls
  - [x] Create Favorites page
  - [x] Create History page
  - [x] Create Admin page for user management
- [x] Step 5: Implement music recommendation logic
  - [x] Create mood-to-music mapping service
  - [x] Implement playlist generation based on mood
  - [x] Create API functions for database operations
- [x] Step 6: Implement dynamic theme system
  - [x] Create ThemeContext for mood-based theming
  - [x] Implement theme switching logic
  - [x] Add smooth transitions between themes
- [x] Step 7: Create layout components
  - [x] Create Header/Navbar with auth status
  - [x] Create Sidebar navigation
  - [x] Create MusicPlayerBar (fixed bottom player)
- [x] Step 8: Testing and validation
  - [x] Run lint and fix issues
  - [x] Test all features
  - [x] Verify authentication flow
  - [x] Test theme switching

## Notes
- Using Supabase for backend (authentication and database)
- Spotify/YouTube APIs mentioned in requirements but will use simulated data with embedded YouTube player
- Dynamic theming based on mood selection is a key feature
- First registered user becomes admin automatically
- Admin can manage user roles
- Username format: letters, numbers, and underscores only
- Password minimum length: 6 characters
- Email simulation: username@miaoda.com

## Database Schema Summary

### Tables: 7 tables created
1. profiles - User information and roles
2. songs - Music library (40 songs across 8 moods)
3. playlists - User-generated playlists
4. playlist_songs - Playlist-song relationships
5. user_favorites - Favorite songs
6. mood_history - Mood selection tracking
7. playlist_history - Playlist generation tracking

### Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Songs table is publicly readable
- Admin users have full access
- Auth trigger creates profile on signup

## Application Pages

1. **HomePage** - Landing page with feature overview
2. **LoginPage** - Sign in/Sign up with tabs
3. **MoodSelectionPage** - Choose mood and generate playlist
4. **MusicPlayerPage** - YouTube player with controls
5. **PlaylistsPage** - View and manage playlists
6. **FavoritesPage** - Saved favorite songs
7. **HistoryPage** - Mood and playlist history
8. **AdminPage** - User management (admin only)

## Key Features Implemented

✅ User authentication with role-based access
✅ 8 mood options with unique color themes
✅ Playlist generation (5 songs per mood)
✅ YouTube embedded player
✅ Favorites management
✅ History tracking
✅ Dynamic theming
✅ Dark/light mode toggle
✅ Admin panel
✅ Responsive design
✅ Protected routes
