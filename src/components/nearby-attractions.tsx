
'use client';

import { useEffect, useState } from 'react';
import type { Attraction } from '@/lib/types';
import { useLocationStore } from '@/hooks/use-location-store';
import { getNearbyAttractionsAction } from '@/app/actions';
import { AttractionCard } from './attraction-card';
import { Skeleton } from './ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function NearbyAttractions({ currentAttractionId }: { currentAttractionId: string }) {
  const [nearbyAttractions, setNearbyAttractions] = useState<Attraction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { userLocation, error: locationError } = useLocationStore();

  useEffect(() => {
    async function fetchNearby() {
      if (!userLocation) {
        // If location is not available yet, we don't need to fetch.
        // It will be triggered again when userLocation changes.
        return;
      }
      setIsLoading(true);
      try {
        const attractions = await getNearbyAttractionsAction(currentAttractionId, userLocation);
        setNearbyAttractions(attractions.slice(0, 3)); // Take top 3
      } catch (error) {
        console.error("Failed to fetch nearby attractions:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchNearby();
  }, [currentAttractionId, userLocation]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  if (locationError) {
    return (
       <Alert variant="default">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Could not determine your location.</AlertTitle>
        <AlertDescription>
            Enable location services to see attractions nearby.
        </AlertDescription>
      </Alert>
    )
  }

  if (nearbyAttractions.length === 0) {
    return <p className="text-muted-foreground text-center">No other attractions found in this district.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {nearbyAttractions.map(nearby => (
        <AttractionCard key={nearby.id} attraction={nearby} />
      ))}
    </div>
  );
}
