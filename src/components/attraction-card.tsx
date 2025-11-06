import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Attraction } from '@/lib/types';
import { capitalize, cn } from '@/lib/utils';
import { MapPin, Route, Clock } from 'lucide-react';

function formatTravelTime(minutes: number): string {
  if (minutes < 60) {
    return `${Math.round(minutes)} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);
  if (remainingMinutes === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${remainingMinutes} min`;
}

export function AttractionCard({ attraction, className }: { attraction: Attraction, className?: string }) {
  return (
    <Link href={`/attractions/${attraction.id}`} className="group block h-full">
      <Card className={cn("overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 h-full flex flex-col", className)}>
        <CardContent className="p-0 flex flex-col flex-grow">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={attraction.images[0]}
              alt={attraction.name}
              fill
              style={{ objectFit: 'cover' }}
              className="transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={attraction.type}
            />
             <Badge variant="secondary" className="absolute top-2 right-2 text-xs">
              {capitalize(attraction.type)}
            </Badge>
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-headline font-semibold text-lg leading-tight truncate">{attraction.name}</h3>
            <p className="text-muted-foreground text-sm flex-grow mt-1 line-clamp-2">{attraction.short_desc}</p>
             <div className="flex items-center justify-between text-xs text-muted-foreground mt-2 pt-2 border-t">
              <div className='flex items-center'>
                <MapPin className="h-3 w-3 mr-1.5" />
                <span>{attraction.location.district}</span>
              </div>
              {attraction.distance !== undefined && (
                <div className="flex items-center text-primary font-semibold">
                   <Route className="h-3 w-3 mr-1" />
                   <span>{attraction.distance.toFixed(1)} km</span>
                   {attraction.travelTime !== undefined && (
                    <>
                        <Clock className="h-3 w-3 ml-2 mr-1" />
                        <span>{formatTravelTime(attraction.travelTime)}</span>
                    </>
                   )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
