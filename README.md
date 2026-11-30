# Epoque

“Help people capture and relive their experiences such as concerts, movies, festivals and trips.” While standard mobile galleries promote a drop down with a date on the top left, this cross platform mobile app will allow users to record images and locations through a calendar display for dynamic recaps. Additionally, notes can be written in case users want to have a reminder of details that occurred on that day. Images taken with the in app camera will also display on a map, making it easy to recall where users went on their trip.

Only authentication is stored on cloud. Data is stored locally to the app and device so your data is safe and private.

# Directory Structure

```
Epoque/
├── assets
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── src
│   ├── screens
│   │   ├── CalendarScreen.js         # Main weekly calendar navigation
│   │   ├── EditEventScreen.js        # Edit and view screen for an individual day
│   │   ├── LoginScreen.js            # Login Screen for existing users to sign in
│   │   └── RegisterScreen.js         # Register screen for new users to sign up
│   ├── firebaseConfig.js             # Firebase login configuration
│   └── styles.js                     # Stylesheet for app's UI
├── .gitignore
├── AGENTS.md
├── App.js                            # Screen navigation logic
├── app.json
├── index.js
├── LICENSE
├── package-lock.json
├── package.json                      # List of existing dependencies this app uses
└── README.md
```

# Installation

Install dependencies:

```bash
npm install
npx expo install --check
```

# Usage

To run the app, simply run the command

```bash
npx expo start
```

To test the app, download **Expo SDK 58.0.0** onto a mobile device through the App Store/Play Store

or the Expo Go Release Repository:

[https://github.com/expo/expo-go-releases/releases](https://github.com/expo/expo-go-releases/releases).

Scan the QR code with the Expo Go app and the app is good to go.
