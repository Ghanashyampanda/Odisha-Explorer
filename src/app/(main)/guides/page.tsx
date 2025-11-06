import { getGuides } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default async function GuidesPage() {
  const guides = await getGuides();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Local Guides</h1>
        <p className="text-muted-foreground">Connect with experienced local guides to enrich your journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides.map((guide) => (
          <Card key={guide.id} className="overflow-hidden flex flex-col h-full transform transition-all hover:scale-[1.02] hover:shadow-xl">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
              <div className="relative h-24 w-24 rounded-full overflow-hidden border-2 border-primary/20">
                <Image
                  src={guide.photoURL}
                  alt={guide.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="bg-muted"
                  data-ai-hint="person portrait"
                />
              </div>
              <div className="flex-1">
                 <div className="flex justify-between items-start">
                    <CardTitle className="font-headline text-xl mb-1">{guide.name}</CardTitle>
                    <div className="flex items-center text-sm bg-primary/10 text-primary rounded-full px-2 py-0.5">
                      <Star className="h-3 w-3 mr-1 text-primary" fill="currentColor" />
                      <span className="font-bold">{guide.rating}</span>
                    </div>
                  </div>
                 <CardDescription>{guide.specialties.join(', ')}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-grow">
              <p className="text-muted-foreground text-sm flex-grow">{guide.bio}</p>
            </CardContent>
             <CardFooter className="p-4 pt-0">
                <Button className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Contact {guide.name.split(' ')[0]}
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
