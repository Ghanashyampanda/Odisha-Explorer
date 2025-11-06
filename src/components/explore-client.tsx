
'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { Attraction, AttractionType, Food } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { capitalize } from '@/lib/utils';
import { Search, MapPin, Filter, Loader, MoreHorizontal } from 'lucide-react';
import { SearchResultCard, SearchResult } from './search-result-card';
import { useLocationStore } from '@/hooks/use-location-store';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { getDistance } from '@/lib/data';
import { Skeleton } from './ui/skeleton';


const allAttractionTypes: AttractionType[] = ['temple', 'beach', 'waterfall', 'safari', 'cave', 'heritage', 'wildlife', 'food', 'shopping', 'market', 'local-spot'];
const ITEMS_PER_PAGE = 12;

export function ExploreClient({ attractions, districts, foods }: { attractions: Attraction[], districts: string[], foods: Food[]}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedType, setSelectedType] = useState<AttractionType | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [isClient, setIsClient] = useState(false);
  
  const { userLocation, isLocating, error: locationError, fetchLocation } = useLocationStore();
  const { toast, dismiss, toasts } = useToast();
  const locatingToastId = useRef<string | undefined>();

  // On mount, set client flag and fetch location if not present
  useEffect(() => {
    setIsClient(true);
    if (!userLocation) {
      fetchLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  // Show toast while locating
  useEffect(() => {
    if (isLocating) {
      if (locatingToastId.current && toasts.some(t => t.id === locatingToastId.current)) return;
        
      const { id } = toast({
        description: (
          <div className="flex items-center">
            <Loader className="mr-2 h-4 w-4 animate-spin" />
            Finding your location...
          </div>
        ),
        duration: 10000,
      });
      locatingToastId.current = id;
      
    } else {
      if (locatingToastId.current) {
        dismiss(locatingToastId.current);
        locatingToastId.current = undefined;
      }
    }
    
    return () => {
      if (locatingToastId.current) {
        dismiss(locatingToastId.current);
      }
    };
  }, [isLocating, toast, dismiss, toasts]);

  // Show error toast if location fails
  useEffect(() => {
    if (locationError) {
      toast({
        title: "Location Access Denied",
        description: "To see nearby places, enable location access in your browser settings.",
        variant: "destructive",
      });
    }
  }, [locationError, toast]);

  // Process and filter content
  const filteredContent = useMemo(() => {
    const allContent: SearchResult[] = [
      ...attractions.map((a): SearchResult => ({ ...a, resultType: 'attraction' })),
      ...foods.map((f): SearchResult => ({ ...f, resultType: 'food' })),
    ];

    const AVG_SPEED_KMPH = 40;
    
    let processed = allContent.map(item => {
      let distance: number | null = null;
      let travelTime: number | null = null;
      
      if (userLocation && item.resultType === 'attraction') {
        distance = getDistance(userLocation.lat, userLocation.lng, item.location.lat, item.location.lng);
        travelTime = (distance / AVG_SPEED_KMPH) * 60; // Travel time in minutes
      }
      return {...item, distance, travelTime };
    });

    if (userLocation) {
      processed.sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));
    } else {
      processed.sort((a, b) => a.name.localeCompare(b.name));
    }

    return processed.filter(item => {
      const lowerSearchTerm = searchTerm.toLowerCase();
      const name = item.name;
      const description = 'short_desc' in item ? item.short_desc : item.description;
      const district = 'location' in item ? item.location.district : 'origin' in item ? item.origin : '';
      const type = 'type' in item ? item.type : 'food';

      const matchesSearch = lowerSearchTerm === '' ||
        name.toLowerCase().includes(lowerSearchTerm) ||
        (description && description.toLowerCase().includes(lowerSearchTerm)) ||
        (district && district.toLowerCase().includes(lowerSearchTerm));

      const matchesDistrict = selectedDistrict === 'all' || (district && district.toLowerCase() === selectedDistrict.toLowerCase());
      const matchesType = selectedType === 'all' || type === selectedType;

      return matchesSearch && matchesDistrict && matchesType;
    });
  }, [attractions, foods, userLocation, searchTerm, selectedDistrict, selectedType]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchTerm, selectedDistrict, selectedType]);

  // The content to be displayed on the page
  const displayedContent = useMemo(() => {
    return filteredContent.slice(0, visibleCount);
  }, [filteredContent, visibleCount]);

  if (!isClient) {
    return (
        <div className="space-y-6 md:space-y-8">
            <div className="space-y-1">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-6 w-full max-w-2xl" />
            </div>
             <div className="space-y-4">
                <div className="p-4 rounded-lg bg-card border shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton key={i} className="h-80 w-full" />
                ))}
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
       <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">Explore Odisha</h1>
        <p className="text-muted-foreground mt-1 max-w-2xl text-md md:text-lg">Discover the soul of India in its ancient temples, pristine beaches, and vibrant culture.</p>
      </div>
      
        <>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-card border shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative flex-grow md:col-span-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                      placeholder="Search by name, district, or keyword..."
                      className="pl-9"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      />
                  </div>
                  <div className="relative flex-grow">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                      <SelectTrigger className="w-full pl-9">
                          <SelectValue placeholder="Filter by district" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">All Districts</SelectItem>
                          {districts.map(district => (
                          <SelectItem key={district} value={district}>{district}</SelectItem>
                          ))}
                      </SelectContent>
                      </Select>
                  </div>
                  <div className="relative flex-grow">
                      <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Select value={selectedType} onValueChange={(value) => setSelectedType(value as AttractionType | 'all')}>
                      <SelectTrigger className="w-full pl-9">
                          <SelectValue placeholder="Filter by type" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          {allAttractionTypes.map(type => (
                          <SelectItem key={type} value={type}>{capitalize(type.replace('-', ' '))}</SelectItem>
                          ))}
                      </SelectContent>
                      </Select>
                  </div>
                </div>
            </div>
          </div>
          
          {isLocating && displayedContent.length === 0 && (
              <div className="flex items-center justify-center text-muted-foreground p-8">
                <Loader className="h-4 w-4 mr-2 animate-spin" />
                <span>Finding nearby places...</span>
              </div>
          )}

          {filteredContent.length === 0 && !isLocating && (
             <Card className="text-center">
                <CardContent className="p-8">
                    <h3 className="text-xl font-semibold">No Results Found</h3>
                    <p className="text-muted-foreground mt-2">Try adjusting your search or filter criteria.</p>
                </CardContent>
             </Card>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {displayedContent.map((item) => (
              <SearchResultCard key={`${item.resultType}-${item.id}`} item={item} />
            ))}
          </div>

           {filteredContent.length > visibleCount && (
            <div className="text-center mt-8">
                <Button variant="outline" onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}>
                    <MoreHorizontal className="mr-2 h-4 w-4" />
                    Load More
                </Button>
            </div>
          )}
        </>
    </div>
  );
}
