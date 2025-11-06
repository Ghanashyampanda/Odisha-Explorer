import { create } from 'zustand';

type LocationState = {
  userLocation: { lat: number; lng: number } | null;
  isLocating: boolean;
  error: boolean;
  fetchLocation: () => void;
};

export const useLocationStore = create<LocationState>((set, get) => ({
  userLocation: null,
  isLocating: false,
  error: false,
  fetchLocation: () => {
    // Prevent fetching if it's already in progress.
    if (get().isLocating) {
      return;
    }
    
    set({ isLocating: true, error: false });

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            set({ userLocation: { lat: latitude, lng: longitude }, isLocating: false });
          },
          (err) => {
            set({ isLocating: false, error: true });
          },
          {
            enableHighAccuracy: true,
            timeout: 10000, // 10 seconds
            maximumAge: 0 // Force fresh location
          }
        );
    } else {
        set({ isLocating: false, error: true });
    }
  },
}));
