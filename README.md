# Knect Frontend

A modern mobile application built with React Native and Expo, featuring social networking, real-time chat, and administrative capabilities.

## Features

- **Authentication** - Secure user login and onboarding with referral system
- **Social Feed** - Browse and interact with posts
- **Real-time Chat** - Direct messaging with other users
- **User Profiles** - View and manage user profiles
- **Admin Panel** - User management, post approvals, and moderation tools
- **Referral System** - Invite and track referrals

## Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development framework and tooling
- **Expo Router** - File-based navigation
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **NativeWind** - Tailwind CSS for React Native
- **Redux Persist** - State persistence

## Project Structure

```
knect-frontend/
├── api/                          # API service layer
│   ├── admin.api.ts              # Admin panel endpoints
│   ├── auth.api.ts               # Authentication endpoints
│   ├── chat.api.ts               # Chat messaging endpoints
│   ├── posts.api.ts              # Post management endpoints
│   └── referrals.api.ts          # Referral system endpoints
│
├── app/                          # Screens (file-based routing)
│   ├── _layout.tsx               # Root layout
│   ├── index.tsx                 # Entry point
│   ├── splashscreen.tsx          # Splash screen
│   ├── admin/                    # Admin panel screens
│   │   ├── _layout.tsx
│   │   ├── approvals.tsx         # Content approval management
│   │   ├── index.tsx
│   │   ├── posts.tsx             # Post moderation
│   │   └── users.tsx             # User management
│   ├── auth/                     # Authentication flow
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── login.tsx
│   │   ├── onboarding.tsx
│   │   └── referral.tsx
│   ├── chat/
│   │   └── [chatId].tsx          # Dynamic chat screen
│   └── tabs/                     # Main app tabs
│       ├── _layout.tsx
│       ├── chat.tsx              # Chat list
│       ├── explore.tsx           # Explore feed
│       ├── home.tsx              # Home feed
│       ├── profile.tsx           # User profile
│       └── settings.tsx          # App settings
│
├── components/                   # Reusable UI components
│   ├── common/                   # Common components
│   │   ├── Avatar.tsx
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Modal.tsx
│   ├── feedback/                 # User feedback components
│   │   ├── EmptyState.tsx
│   │   ├── ErrorView.tsx
│   │   └── Loader.tsx
│   └── layout/                   # Layout components
│       ├── BottomTabs.tsx
│       ├── Header.tsx
│       └── Screen.tsx
│
├── config/
│   └── env.ts                    # Environment configuration
│
├── constants/                    # App constants
│   ├── colors.ts                 # Color palette
│   ├── routes.ts                 # Route definitions
│   └── spacing.ts                # Spacing system
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts
│   ├── useChat.ts
│   ├── usePosts.ts
│   └── useReferrals.ts
│
├── store/                        # Redux state management
│   ├── auth.store.ts             # Auth state
│   ├── index.ts                  # Store configuration
│   ├── ui.store.ts               # UI state
│   └── user.store.ts             # User state
│
├── types/                        # TypeScript definitions
│   ├── auth.types.ts
│   ├── chat.types.ts
│   └── post.types.ts
│
├── utils/                        # Utility functions
│   ├── format.ts                 # Formatting helpers
│   └── validate.ts               # Validation helpers
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── tailwind.config.js            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm 
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd knect-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
- Update `config/env.ts` with your API endpoints and configuration

### Running the App

Start the development server:
```bash
npm start
```

Run on specific platforms:
```bash
npm run ios       # Run on iOS simulator
npm run android   # Run on Android emulator
npm run web       # Run in web browser
```

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run ios` - Run on iOS
- `npm run android` - Run on Android
- `npm run web` - Run on web
- `npm run deploy` - Build and deploy to web

## Deployment

Deploy to Expo Application Services (EAS):

```bash
npx eas-cli build    # Build for iOS/Android
npm run deploy       # Deploy web version
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.
