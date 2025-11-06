import { getAttractions, getBadges, getMockUser } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User, Attraction, Badge } from '@/lib/types';
import { PassportClientContent } from "@/components/passport-client-content";

export default async function PassportPage() {
  const [user, allBadges, allAttractions] = await Promise.all([
    getMockUser(),
    getBadges(),
    getAttractions(),
  ]);

  if (!user) {
    // Or handle this case more gracefully
    return <p>Could not load user data.</p>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={user.photoURL} alt={user.name} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
          <p className="text-muted-foreground">Your Odisha Explorer Passport</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Badges</CardTitle>
        </CardHeader>
        <CardContent>
            <PassportClientContent allBadges={allBadges} allAttractions={allAttractions} contentType="badges" />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Visited Attractions</CardTitle>
        </CardHeader>
        <CardContent>
           <PassportClientContent allBadges={allBadges} allAttractions={allAttractions} contentType="attractions" />
        </CardContent>
      </Card>
    </div>
  );
}
