# Odisha Explorer

Welcome to Odisha Explorer, a Next.js application designed to showcase the rich cultural and ecological heritage of Odisha, India. This app is a photo-first, modern web experience for tourists and explorers.

This project is scaffolded using Next.js, Tailwind CSS, and ShadCN UI components. It includes a pre-configured AI flow for generating smart travel itineraries.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, create a `.env.local` file in the root of your project. You can copy the example file:

```bash
cp env.local.example .env.local
```

You will need to populate this file with your own API keys for the following services:

- **Google Maps:** For the interactive map feature. You can get an API key from the [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/overview).
- **Google AI:** For the GenAI features. You can get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Features

- **Interactive Map:** Explore attractions across Odisha on a map.
- **Attraction Details:** View rich details about temples, waterfalls, safaris, and more.
- **Smart Itinerary Builder:** A GenAI-powered tool to create personalized travel plans.
- **Cultural Passport:** A gamified profile that rewards exploration with badges.
- **User Profiles:** Manage preferences, saved itineraries, and track your journey.

## Authentication

This scaffold uses a **mock authentication system** for demonstration purposes. This allows you to explore the app's UI and features without setting up a full Firebase project.

### Integrating Real Firebase Authentication

To switch to a real Firebase authentication system with Google Sign-In, you will need to:

1.  **Create a Firebase Project:** Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2.  **Enable Google Sign-In:** In your Firebase project, go to `Authentication` > `Sign-in method` and enable the `Google` provider.
3.  **Get Firebase Config:** In your project settings, find your web app's Firebase configuration object.
4.  **Update Environment Variables:** Add your Firebase configuration to the `.env.local` file.
5.  **Implement Firebase Logic:**
    -   Modify `src/lib/auth.ts` and `src/components/auth/UserButton.tsx` to use the Firebase SDK for sign-in, sign-out, and user state management.
    -   You will likely want to use a context provider to make the user state available throughout the app.

## Data Fetching

The application currently uses **mock data** located in `src/lib/data.ts`. This allows the UI to be fully functional for demonstration.

To connect to a real Firestore database:

1.  **Set up Firestore:** In your Firebase project, create a Firestore database.
2.  **Define Security Rules:** Set up appropriate security rules for your collections.
3.  **Implement Firestore Functions:** Replace the mock data functions in `src/lib/data.ts` with calls to the Firebase Firestore SDK to fetch and write data from your collections (`attractions`, `users`, `guides`, etc.).
