import Image from "next/image";
import { getAttractionById } from "@/lib/data";
import { notFound } from "next/navigation";
import { AttractionClientContent } from "@/components/attraction-client-content";
import { Badge } from "@/components/ui/badge";
import { capitalize } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { MapPin } from "lucide-react";
import { NearbyAttractions } from "@/components/nearby-attractions";

export default async function AttractionDetailPage({ params }: { params: { id: string } }) {
  const attraction = await getAttractionById(params.id);
  
  if (!attraction) {
    notFound();
  }

  const image1 = attraction.images[0] || "https://picsum.photos/seed/placeholder1/800/600";
  const image2 = attraction.images[1] || "https://picsum.photos/seed/placeholder2/800/600";


  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-4">
        <div>
            <Badge variant="secondary">{capitalize(attraction.type)}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold font-headline mt-2">
                {attraction.name}
            </h1>
             <div className="flex items-center text-md text-muted-foreground mt-2">
              <MapPin className="h-4 w-4 mr-1.5" />
              <span>{attraction.location.district}</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-96">
            <div className="relative rounded-lg overflow-hidden shadow-lg group">
                 <Image src={image1} alt={attraction.name} fill style={{ objectFit: 'cover' }} className="bg-muted group-hover:scale-105 transition-transform duration-300" priority data-ai-hint={attraction.type} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-lg group">
                 <Image src={image2} alt={attraction.name} fill style={{ objectFit: 'cover' }} className="bg-muted group-hover:scale-105 transition-transform duration-300" data-ai-hint={attraction.type} />
                 <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors"></div>
            </div>
        </div>
      </div>

       <p className="text-lg text-foreground max-w-prose leading-relaxed">
            {attraction.short_desc}
        </p>

      <AttractionClientContent attraction={attraction} />

      <div className="space-y-4">
          <Separator />
          <h2 className="text-2xl font-bold font-headline">Nearby Attractions</h2>
          <NearbyAttractions currentAttractionId={attraction.id} />
      </div>
    </div>
  );
}
