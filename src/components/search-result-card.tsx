
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Attraction, Food } from '@/lib/types';
import { capitalize, cn } from '@/lib/utils';
import { MapPin, Utensils, Route } from 'lucide-react';

export type SearchResult = 
    (Attraction & { resultType: 'attraction', distance: number | null }) | 
    (Food & { resultType: 'food', distance: number | null });


const getLink = (item: SearchResult) => {
    if (item.resultType === 'attraction') {
        return `/attractions/${item.id}`;
    }
    // In a real app, you might have a food details page, e.g., `/foods/${item.id}`
    // For now, we'll link to the main foods page.
    return `/foods`;
}

export function SearchResultCard({ item, className }: { item: SearchResult, className?: string }) {
  const isAttraction = item.resultType === 'attraction';
  const name = item.name;
  const image = item.images[0];
  const type = isAttraction ? item.type : 'food';
  const description = isAttraction ? item.short_desc : item.description;
  const location = isAttraction ? item.location.district : item.origin;

  return (
    <Link href={getLink(item)} className="group block h-full">
      <Card className={cn("overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 h-full flex flex-col", className)}>
        <CardContent className="p-0 flex flex-col flex-grow">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={image}
              alt={name}
              fill
              style={{ objectFit: 'cover' }}
              className="transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={isAttraction ? item.type : 'indian food'}
            />
             <Badge variant="secondary" className="absolute top-2 right-2 text-xs">
              {capitalize(type.replace('-', ' '))}
            </Badge>
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-headline font-semibold text-lg leading-tight truncate">{name}</h3>
            <p className="text-muted-foreground text-sm flex-grow mt-1 line-clamp-2">{description}</p>
             <div className="flex items-center justify-between text-xs text-muted-foreground mt-2 pt-2 border-t">
                <div className="flex items-center">
                    {isAttraction ? <MapPin className="h-3 w-3 mr-1.5" /> : <Utensils className="h-3 w-3 mr-1.5" />}
                    <span>{location}</span>
                </div>
                {item.distance !== null && (
                    <div className="flex items-center text-primary font-semibold">
                        <Route className="h-3 w-3 mr-1" />
                        <span>{item.distance.toFixed(1)} km away</span>
                    </div>
                )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
