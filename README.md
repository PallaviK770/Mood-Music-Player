# Mood Music Player

A full-stack web application that provides personalized music recommendations based on user's emotional state. The system integrates with YouTube for music playback and delivers an adaptive music experience with dynamic UI themes that respond to mood selections.

## Project Info

Mood Music Player is a modern web application that helps users discover and enjoy music tailored to their current emotional state. With 8 different mood options and a curated library of songs, users can generate personalized playlists, save favorites, and track their listening history.

### Key Features

- **User Authentication**: Secure registration and login system with role-based access control
- **Mood Selection**: Choose from 8 predefined moods (Happy, Calm, Sad, Energetic, Romantic, Focused, Melancholic, Excited)
- **Music Recommendations**: AI-powered playlist generation based on selected mood
- **YouTube Integration**: Seamless music playback using YouTube embedded player
- **Favorites Management**: Save and organize your favorite songs
- **Listening History**: Track mood selections and playlist history
- **Dynamic Theming**: UI automatically adapts colors and styling based on selected mood
- **Admin Panel**: User management and role assignment for administrators
- **Responsive Design**: Optimized for both desktop and mobile devices

### Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: shadcn/ui components with Tailwind CSS
- **Backend**: Supabase (PostgreSQL database, Authentication, Row Level Security)
- **Music Playback**: YouTube Embedded Player (react-youtube)
- **State Management**: React Context API
- **Routing**: React Router v6

## Project Directory

```
├── README.md # Documentation
├── components.json # Component library configuration
├── index.html # Entry file
├── package.json # Package management
├── postcss.config.js # PostCSS configuration
├── public # Static resources directory
│   ├── favicon.png # Icon
│   └── images # Image resources
├── src # Source code directory
│   ├── App.tsx # Entry file
│   ├── components # Components directory
│   ├── context # Context directory
│   ├── db # Database configuration directory
│   ├── hooks # Common hooks directory
│   ├── index.css # Global styles
│   ├── layout # Layout directory
│   ├── lib # Utility library directory
│   ├── main.tsx # Entry file
│   ├── routes.tsx # Routing configuration
│   ├── pages # Pages directory
│   ├── services # Database interaction directory
│   ├── types # Type definitions directory
├── tsconfig.app.json # TypeScript frontend configuration file
├── tsconfig.json # TypeScript configuration file
├── tsconfig.node.json # TypeScript Node.js configuration file
└── vite.config.ts # Vite configuration file
```

## Tech Stack

Vite, TypeScript, React, Supabase, shadcn/ui, Tailwind CSS, YouTube API

## Getting Started

### First Time Setup

1. **Register an Account**: 
   - Navigate to the login page
   - Click on "Sign Up" tab
   - Enter a username (letters, numbers, and underscores only) and password (minimum 6 characters)
   - The first registered user automatically becomes an admin

2. **Select Your Mood**:
   - After logging in, click "Select Your Mood" on the home page
   - Choose one of the 8 mood options that matches your current emotional state
   - Click "Generate Playlist" to create a personalized playlist

3. **Enjoy Music**:
   - Your playlist will automatically start playing
   - Use the player controls to play, pause, skip songs
   - Click the heart icon to add songs to your favorites

### User Features

- **Home**: Overview of the application with quick access to all features
- **Mood Selection**: Choose your current mood and generate playlists
- **Playlists**: View and manage all your generated playlists
- **Favorites**: Access your collection of favorite songs
- **History**: Review your mood selections and listening history
- **Theme Toggle**: Switch between light and dark mode using the moon/sun icon in the header

### Admin Features

- **Admin Panel**: Access via the user menu (Shield icon)
- **User Management**: View all registered users
- **Role Assignment**: Change user roles between 'user' and 'admin'

### Important Notes

- **First User**: The first person to register automatically becomes an admin
- **Admin Access**: Only admins can access the Admin Panel
- **Mood Themes**: The UI colors automatically change based on your selected mood
- **YouTube Playback**: Songs are played using YouTube embedded player

## Development Guidelines

### How to edit code locally?

You can choose [VSCode](https://code.visualstudio.com/Download) or any IDE you prefer. The only requirement is to have Node.js and npm installed.

### Environment Requirements

```
# Node.js ≥ 20
# npm ≥ 10
Example:
# node -v   # v20.18.3
# npm -v    # 10.8.2
```

### Installing Node.js on Windows

```
# Step 1: Visit the Node.js official website: https://nodejs.org/, click download. The website will automatically suggest a suitable version (32-bit or 64-bit) for your system.
# Step 2: Run the installer: Double-click the downloaded installer to run it.
# Step 3: Complete the installation: Follow the installation wizard to complete the process.
# Step 4: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### Installing Node.js on macOS

```
# Step 1: Using Homebrew (Recommended method): Open Terminal. Type the command `brew install node` and press Enter. If Homebrew is not installed, you need to install it first by running the following command in Terminal:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
Alternatively, use the official installer: Visit the Node.js official website. Download the macOS .pkg installer. Open the downloaded .pkg file and follow the prompts to complete the installation.
# Step 2: Verify installation: Open Command Prompt (cmd) or your IDE terminal, and type `node -v` and `npm -v` to check if Node.js and npm are installed correctly.
```

### After installation, follow these steps:

```
# Step 1: Download the code package
# Step 2: Extract the code package
# Step 3: Open the code package with your IDE and navigate into the code directory
# Step 4: In the IDE terminal, run the command to install dependencies: npm i
# Step 5: In the IDE terminal, run the command to start the development server: npm run dev -- --host 127.0.0.1
# Step 6: if step 5 failed, try this command to start the development server: npx vite --host 127.0.0.1
```

### How to develop backend services?

Configure environment variables and install relevant dependencies.If you need to use a database, please use the official version of Supabase.

## Learn More

You can also check the help documentation: Download and Building the app（ [https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en](https://intl.cloud.baidu.com/en/doc/MIAODA/s/download-and-building-the-app-en)）to learn more detailed content.
