'use client';

import { useHydrateUserJourney, useUserJourneyStore } from '@/hooks/use-user-journey';
import type { Attraction, Badge } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { List, ListItem } from "@/components/ui/list";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BadgeCard } from './badge-card';

interface PassportClientContentProps {
    allBadges: Badge[];
    allAttractions: Attraction[];
    contentType: 'badges' | 'attractions';
}

export function PassportClientContent({ allBadges, allAttractions, contentType }: PassportClientContentProps) {
  useHydrateUserJourney();
  const { visitedAttractionIds, unlockedBadgeIds, isHydrated } = useUserJourneyStore();

  if (!isHydrated) {
    if (contentType === 'badges') {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {allBadges.map((badge) => <Skeleton key={badge.id} className="h-32 w-full" />)}
            </div>
        );
    }
     if (contentType === 'attractions') {
        return (
            <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
        );
    }
    return null;
  }

  if (contentType === 'badges') {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {allBadges.map((badge) => (
                <BadgeCard key={badge.id} badge={badge} unlocked={unlockedBadgeIds.has(badge.id)} />
            ))}
        </div>
    );
  }

  if (contentType === 'attractions') {
    const visitedAttractions = allAttractions.filter(attraction => visitedAttractionIds.has(attraction.id));
    return (
      <>
        {visitedAttractions.length > 0 ? (
           <List>
            {visitedAttractions.map((attraction) => (
              <ListItem key={attraction.id}>
                 <Link href={`/attractions/${attraction.id}`} className="flex justify-between items-center w-full hover:bg-muted/50 p-2 rounded-md transition-colors">
                  <div>
                      <span className='font-medium'>{attraction.name}</span>
                      <span className='text-sm text-muted-foreground ml-2'>({attraction.location.district})</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </ListItem>
            ))}
          </List>
        ) : (
          <p className="text-muted-foreground text-center py-4">You haven't marked any attractions as visited yet. Start exploring!</p>
        )}
      </>
    );
  }

  return null;
}
