"use server";

import { getNearbyAttractionsFromLocation } from "@/lib/data";
import type { Attraction } from "@/lib/types";

export async function getNearbyAttractionsAction(
    currentAttractionId: string, 
    userLocation: { lat: number; lng: number }
): Promise<Attraction[]> {
  const attractions = await getNearbyAttractionsFromLocation(currentAttractionId, userLocation);
  return attractions;
}
