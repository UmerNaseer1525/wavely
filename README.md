# Wavely starter

## 1. Install
- VS Code (you have it)
- Node.js LTS from nodejs.org
- Git from git-scm.com
- An Android phone (easiest first device)
- Free accounts: supabase.com and expo.dev

## 2. Create the project (VS Code terminal)
    npx create-expo-app@latest wavely --template blank
    cd wavely
    npx expo install expo-audio expo-dev-client @supabase/supabase-js @react-native-async-storage/async-storage react-native-safe-area-context

Copy `App.js`, `src/` and `supabase/` from this zip into `wavely/`, replacing App.js.
In app.json, inside "expo", add (merge with any existing "plugins"):

    "plugins": [["expo-audio", { "enableBackgroundPlayback": true, "microphonePermission": false, "recordAudioAndroid": false }]]

## 3. First run (guest mode)
    npx expo start
Press `s` if needed to switch to Expo Go, then scan the QR code with the Expo Go app.
Background playback needs your own build (step 4).

## 4. Install on Android
Log in to Expo, then create an installable APK:

    npx eas-cli login
    npm run build:apk

Open the build link on your Android phone and install the downloaded APK. Android may ask you to allow installs from that browser. EAS Build requires a free Expo account.

## 5. Accounts
In Supabase: new project, open SQL Editor, run `supabase/schema.sql`.
Create a file `.env` in `wavely/`:

    EXPO_PUBLIC_SUPABASE_URL=your project URL
    EXPO_PUBLIC_SUPABASE_KEY=your publishable (anon) key

Never put the secret / service_role key in the app. Restart `npx expo start`.

## 6. Store build and publishing
    npm install -g eas-cli
    eas login
    eas build --profile production --platform android
Stores: Google Play is a one-time $25, Apple is $99 per year. New personal Play accounts
must run a closed test (12 testers, 14 days) before going public.
