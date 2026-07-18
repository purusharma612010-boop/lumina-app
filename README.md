# Lumina App 🌟

A beautiful React Native mobile app built with Expo. This app features a minimalist design with a bottom tab navigation system.

## Features

- 📱 Bottom Tab Navigation (Home, Explore, Profile)
- 🎨 Modern, clean UI design
- 📸 Post feed with images and interactions
- 🔄 Auto-build APK with GitHub Actions

## Setup Instructions

### 1. Get an Expo Token
- Go to [expo.dev](https://expo.dev/) and create a free account
- Navigate to Account Settings → Access Tokens
- Create a new token and copy it

### 2. Add the Token to GitHub
- Go to this repository settings
- Click **Settings** → **Secrets and variables** → **Actions**
- Click **New repository secret**
- Name it: `EXPO_TOKEN`
- Paste your Expo token as the value

### 3. Create an Expo Project ID
- Go to your Expo dashboard and create a new project
- Copy the **Project ID**
- Open `app.json` in this repo
- Replace `YOUR_EAS_PROJECT_ID_HERE` with your actual Project ID
- Commit the change

### 4. Build Your App
- Push code to the `main` branch
- Go to the **Actions** tab
- Watch the "Build Lumina App" workflow run
- After 10-15 minutes, your APK will be ready in your Expo Dashboard

## Local Development

```bash
npm install
npm start          # Start Expo
npm run android    # Build for Android
npm run ios        # Build for iOS
npm run web        # Run on web
```

## Project Structure

```
lumina-app/
├── App.js                 # Main app file
├── app.json               # App configuration
├── package.json           # Dependencies
├── .github/workflows/     # GitHub Actions
└── src/
    ├── screens/           # Screen components
    ├── components/        # Reusable components
    ├── theme/             # Theme configuration
    └── data/              # Mock data
```

## Technologies Used

- React Native
- Expo
- React Navigation
- Expo Image
- Expo Vector Icons

Happy coding! 🚀