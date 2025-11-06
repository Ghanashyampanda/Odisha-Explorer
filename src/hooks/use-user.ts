// This is a mock hook to simulate user authentication.
// In a real application, you would replace this with your Firebase Auth logic,
// likely using a React Context to provide the user state throughout the app.

import { User } from '@/lib/types';

const MOCK_USER: User = {
    uid: 'user-123',
    name: 'coderider user',
    email: 'coderider.user@example.com',
    photoURL: 'https://picsum.photos/seed/avatar/100/100',
    prefs: ['temple', 'food'],
    visited: ['attraction-lingaraj'],
    badges: ['temple-seeker'],
    savedItineraries: [],
};

export function useMockUser(): User {
    return MOCK_USER;
}
