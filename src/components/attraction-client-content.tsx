
"use client";

import { Attraction, AttractionType, Badge as BadgeType, Food } from "@/lib/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Share2, CheckCircle, Clock, Wallet, Route, Utensils } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { useHydrateUserJourney, useUserJourneyStore } from "@/hooks/use-user-journey";
import { getBadges, getRelatedFoods } from "@/lib/data";
import { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";

const badgeMap: { [key in AttractionType]?: string } = {
    temple: 'temple-seeker',
    waterfall: 'waterfall-wanderer',
    safari: 'safari-ranger',
    cave: 'cave-explorer',
    food: 'food-fan',
    beach: 'beach-comber',
    wildlife: 'eco-tourist',
    heritage: 'history-buff',
};

export function AttractionClientContent({ attraction }: { attraction: Attraction }) {
  const { toast } = useToast();
  useHydrateUserJourney();
  const { visitedAttractionIds, unlockedBadgeIds, visitAttraction, unlockBadge, isHydrated } = useUserJourneyStore();
  const [allBadges, setAllBadges] = useState<BadgeType[]>([]);
  const [relatedFoods, setRelatedFoods] = useState<Food[]>([]);

  useEffect(() => {
    async function loadData() {
        const badges = await getBadges();
        setAllBadges(badges);
        if (attraction.related_foods) {
            const foods = await getRelatedFoods(attraction.related_foods);
            setRelatedFoods(foods);
        }
    }
    loadData();
  }, [attraction.related_foods]);

  const isVisited = isHydrated && visitedAttractionIds.has(attraction.id);

  const handleMarkAsVisited = () => {
    visitAttraction(attraction.id);
    
    const badgeId = badgeMap[attraction.type as AttractionType];
    if (badgeId && !unlockedBadgeIds.has(badgeId)) {
        const badgeToUnlock = allBadges.find(b => b.id === badgeId);
        if (badgeToUnlock) {
            unlockBadge(badgeId);
            toast({
                title: `🎉 ${badgeToUnlock.name} Badge Unlocked!`,
                description: "Check your Passport to see your new badge.",
            });
        }
    } else {
         toast({
            title: `✅ ${attraction.name} Visited!`,
            description: "You can see your progress in your Passport.",
        });
    }
  };

  if (!isHydrated) {
    return (
        <div className="space-y-6">
            <div className="flex items-center space-x-2">
                <Skeleton className="h-10 w-36" />
                <Skeleton className="h-10 w-24" />
            </div>
             <div className="w-full">
                <div className="flex space-x-1 p-1 bg-muted rounded-md mb-2">
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-8 w-1/3" />
                </div>
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-2/3" />
                        <Skeleton className="h-8 w-3/4" />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Button onClick={handleMarkAsVisited} disabled={isVisited} className="bg-primary hover:bg-primary/90">
          <CheckCircle className="mr-2 h-4 w-4" />
          {isVisited ? "Visited" : "Mark as Visited"}
        </Button>
        <Button variant="outline" onClick={() => navigator.clipboard.writeText(window.location.href).then(() => toast({title: "Link copied to clipboard!"}))}>
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
      
      <Tabs defaultValue="facts" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="facts">Quick Facts</TabsTrigger>
          <TabsTrigger value="story">Local Story</TabsTrigger>
          <TabsTrigger value="foods">Local Foods</TabsTrigger>
        </TabsList>
        <TabsContent value="facts">
          <Card>
            <CardContent className="p-6 space-y-4 text-sm">
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-3 text-primary" />
                <div>
                  <p className="font-semibold">Best time to visit</p>
                  <p className="text-muted-foreground">{attraction.best_time}</p>
                </div>
              </div>
              <div className="flex items-center">
                <Wallet className="h-5 w-5 mr-3 text-primary" />
                <div>
                  <p className="font-semibold">Average Stay</p>
                  <p className="text-muted-foreground">{attraction.avg_stay_mins} minutes</p>
                </div>
              </div>
              <div className="flex items-center">
                <Route className="h-5 w-5 mr-3 text-primary" />
                <div>
                  <p className="font-semibold">Difficulty</p>
                  <p className="text-muted-foreground">{attraction.difficulty}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="story">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground leading-relaxed">{attraction.local_story}</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="foods">
          <Card>
             <CardHeader>
              <CardTitle className="font-headline flex items-center"><Utensils className="mr-2 h-5 w-5 text-primary"/> Nearby Culinary Delights</CardTitle>
            </CardHeader>
            <CardContent>
              {relatedFoods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedFoods.map(food => (
                    <div key={food.id} className="flex items-center space-x-4 p-2 rounded-lg hover:bg-muted/50 transition-colors duration-200">
                       <Image src={food.images[0]} alt={food.name} width={80} height={80} className="rounded-md object-cover h-20 w-20 bg-muted" data-ai-hint="indian food" />
                       <div className='flex-1'>
                         <h4 className="font-semibold font-headline">{food.name}</h4>
                         <p className="text-sm text-muted-foreground line-clamp-2">{food.description}</p>
                       </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-4">No specific food recommendations nearby, but local markets are always a great place to explore!</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
