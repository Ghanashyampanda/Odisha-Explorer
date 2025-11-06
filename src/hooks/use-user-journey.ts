

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AttractionType, Badge } from '@/lib/types';
import { getBadges } from '@/lib/data';
import {useEffect, useState} from 'react';

// This is a client-side store for the user's journey.
// It uses Zustand for simple global state management and `persist` middleware
// to save the user's progress in localStorage.

type UserJourneyState = {
  visitedAttractionIds: Set<string>;
  unlockedBadgeIds: Set<string>;
  isHydrated: boolean; // Flag to indicate if state has been loaded from storage
  visitAttraction: (attractionId: string) => void;
  unlockBadge: (badgeId: string) => void;
  _setHydrated: (state: boolean) => void;
};

export const useUserJourneyStore = create<UserJourneyState>()(
  persist(
    (set, get) => ({
      visitedAttractionIds: new Set(),
      unlockedBadgeIds: new Set(),
      isHydrated: false,
      _setHydrated: (state) => set({ isHydrated: state }),
      
      visitAttraction: (attractionId) => {
        const { visitedAttractionIds } = get();
        const newVisitedIds = new Set(visitedAttractionIds).add(attractionId);
        set({ visitedAttractionIds: newVisitedIds });
      },

      unlockBadge: (badgeId) => {
          const { unlockedBadgeIds } = get();
          const newUnlockedBadgeIds = new Set(unlockedBadgeIds).add(badgeId);
          set({ unlockedBadgeIds: newUnlockedBadgeIds });
      },
    }),
    {
      name: 'user-journey-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage),
       // Custom serialization to handle Set
      serialize: (state) => JSON.stringify({
        ...state,
        state: {
          ...state.state,
          visitedAttractionIds: Array.from(state.state.visitedAttractionIds || []),
          unlockedBadgeIds: Array.from(state.state.unlockedBadgeIds || []),
        }
      }),
      // Custom deserialization to handle Set
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        parsed.state.visitedAttractionIds = new Set(parsed.state.visitedAttractionIds);
        parsed.state.unlockedBadgeIds = new Set(parsed.state.unlockedBadgeIds);
        return parsed;
      },
      onRehydrateStorage: () => (state) => {
        state?._setHydrated(true);
      },
      skipHydration: true,
    }
  )
);

// We must manually trigger hydration on the client
export function useHydrateUserJourney() {
    useEffect(() => {
        useUserJourneyStore.persist.rehydrate();
    }, []);
}
