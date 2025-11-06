import { getEvents } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Events & Festivals</h1>
        <p className="text-muted-foreground">Immerse yourself in the vibrant culture of Odisha.</p>
      </div>

      <div className="space-y-6">
        {events.map((event) => (
          <Card key={event.id} className="flex flex-col md:flex-row">
            <div className="bg-primary/10 p-6 flex flex-col items-center justify-center rounded-t-lg md:rounded-l-lg md:rounded-tr-none">
              <span className="text-sm font-semibold text-primary/80">
                {new Date(event.dateStart).toLocaleString('en-US', { month: 'short' }).toUpperCase()}
              </span>
              <span className="text-3xl font-bold text-primary">
                {new Date(event.dateStart).getDate()}
              </span>
            </div>
            <div className="flex-1">
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="text-sm text-muted-foreground flex items-center pt-1">
                  <Calendar className="w-4 h-4 mr-2"/>
                  <span>
                    {new Date(event.dateStart).toLocaleDateString()} - {new Date(event.dateEnd).toLocaleDateString()}
                  </span>
                  <span className="mx-2">|</span>
                  <span>{event.location}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
