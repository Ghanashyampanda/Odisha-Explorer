'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ItineraryInput, ItineraryOutput, generateItinerary } from '@/ai/flows/itinerary-flow';
import {z} from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AttractionCard } from '@/components/attraction-card';
import { getAttractionById } from '@/lib/data';
import type { Attraction } from '@/lib/types';
import { Wand2, Calendar, Wallet, Sparkles, Terminal, PartyPopper, Bot, Sunrise, Sun, Sunset, Hotel, UtensilsCrossed } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const interests = [
  { id: 'temples', label: 'Temples & Spirituality' },
  { id: 'beaches', label: 'Beaches & Relaxation' },
  { id: 'wildlife', label: 'Wildlife & Safaris' },
  { id: 'heritage', label: 'History & Heritage' },
  { id: 'food', label: 'Culinary Experiences' },
  { id: 'waterfalls', label: 'Nature & Waterfalls' },
] as const;

const timeIcons: { [key: string]: React.ElementType } = {
  Morning: Sunrise,
  Afternoon: Sun,
  Evening: Sunset,
};

const ItineraryInputSchema = z.object({
  duration: z.number().min(1).max(10).describe('Number of days for the trip.'),
  interests: z.array(z.string()).min(1, { message: "Please select at least one interest." }).describe('List of user interests (e.g., temples, beaches, wildlife).'),
  budget: z.enum(['budget', 'mid-range', 'luxury']).describe('The user\'s travel budget.'),
});

export function ItineraryForm() {
  const [itinerary, setItinerary] = useState<ItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attractionDetails, setAttractionDetails] = useState<Record<string, Attraction>>({});


  const form = useForm<ItineraryInput>({
    resolver: zodResolver(ItineraryInputSchema),
    defaultValues: {
      duration: 3,
      interests: ['temples', 'heritage'],
      budget: 'mid-range',
    },
  });

  const onSubmit = async (values: ItineraryInput) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    setAttractionDetails({});

    try {
      const result = await generateItinerary(values);
       if (!result || !result.itinerary) {
        throw new Error("The AI failed to generate a valid itinerary structure.");
      }
      setItinerary(result);

      // Pre-fetch attraction details for the generated itinerary
      const attractionIds = result.itinerary
        .flatMap(day => day.activities)
        .map(activity => activity.attractionId)
        .filter((id): id is string => !!id);
      
      const uniqueIds = [...new Set(attractionIds)];
      const details: Record<string, Attraction> = {};
      
      const attractionPromises = uniqueIds.map(async (id) => {
        const attraction = await getAttractionById(id);
        if (attraction) {
          details[id] = attraction;
        }
      });
      
      await Promise.all(attractionPromises);
      setAttractionDetails(details);

    } catch (e) {
      console.error(e);
      setError('Sorry, I had trouble creating your itinerary. Please try adjusting your preferences and submit again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 lg:sticky top-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Wand2 className="h-6 w-6 text-primary"/>
              <span>Trip Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Calendar className="h-4 w-4"/> Trip Duration (Days)</FormLabel>
                      <FormControl>
                        <div>
                          <Slider
                            min={1}
                            max={10}
                            step={1}
                            value={[field.value]}
                            onValueChange={(value) => field.onChange(value[0])}
                            disabled={isLoading}
                          />
                           <div className="text-center font-bold text-primary text-lg mt-2">{field.value} {field.value > 1 ? 'Days' : 'Day'}</div>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="interests"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="flex items-center gap-2"><Sparkles className="h-4 w-4"/> Interests</FormLabel>
                        <FormDescription>Select at least one interest.</FormDescription>
                      </div>
                      <div className="space-y-2">
                        {interests.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="interests"
                            render={({ field }) => {
                              return (
                                <FormItem key={item.id} className="flex flex-row items-center space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value, item.id])
                                          : field.onChange(field.value?.filter((value) => value !== item.id));
                                      }}
                                       disabled={isLoading}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal">{item.label}</FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </div>
                       <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Wallet className="h-4 w-4"/> Budget</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                          disabled={isLoading}
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="budget" />
                            </FormControl>
                            <FormLabel className="font-normal">Budget-Friendly</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="mid-range" />
                            </FormControl>
                            <FormLabel className="font-normal">Mid-Range</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="luxury" />
                            </FormControl>
                            <FormLabel className="font-normal">Luxury</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Crafting Your Adventure...' : 'Generate Itinerary'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-2 space-y-6">
        {!isLoading && !itinerary && !error && (
            <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed">
                <Wand2 className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-headline font-semibold">Your Adventure Awaits</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">Fill out your preferences on the left, and our AI will craft a personalized itinerary just for you.</p>
            </Card>
        )}
        {isLoading && (
          <Card className="flex flex-col items-center justify-center p-12 text-center">
            <Bot className="h-12 w-12 text-primary mb-4 animate-pulse"/>
            <h3 className="text-xl font-headline font-semibold">Our AI is planning your trip...</h3>
            <p className="text-muted-foreground">This can take up to 30 seconds. Please wait.</p>
          </Card>
        )}
        {error && (
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Oops! Something went wrong.</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {itinerary && (
          <div className="space-y-6">
            <Alert variant="default" className="bg-green-600/10 border-green-600/20 text-green-700 dark:text-green-300">
                <PartyPopper className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-700 dark:text-green-300 font-bold">Your Odisha Adventure Awaits!</AlertTitle>
                <AlertDescription className="text-green-700/80 dark:text-green-300/80">
                    Here is your personalized itinerary. Feel free to adjust your preferences and generate a new plan anytime.
                </AlertDescription>
            </Alert>
             <Accordion type="single" collapsible defaultValue="day-1" className="w-full space-y-4">
               {itinerary.itinerary.map((day, index) => {
                 return (
                  <AccordionItem key={index} value={`day-${day.day}`} className="border-none">
                     <Card className="overflow-hidden">
                        <AccordionTrigger className="text-xl font-headline hover:no-underline p-4 bg-muted/50">
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0 bg-primary text-primary-foreground rounded-lg h-12 w-12 flex flex-col items-center justify-center">
                                    <span className="text-xs -mb-1">Day</span>
                                    <span className="font-bold text-2xl">{day.day}</span>
                                    </div>
                                <div className="text-left">
                                    <h3 className="text-lg font-semibold font-headline">{day.theme}</h3>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-6 pt-2">
                            <div className="space-y-6">
                                {day.activities.map((activity, actIndex) => {
                                const Icon = timeIcons[activity.time] || Sun;
                                return (
                                <div key={actIndex} className="relative flex gap-4">
                                    {/* Timeline Graphic */}
                                    <div className="absolute left-4 top-4 h-full w-px bg-border -translate-x-1/2"></div>
                                    <div className="relative z-10 flex-shrink-0 h-8 w-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                                        <Icon className="h-4 w-4 text-primary" />
                                    </div>

                                    {/* Activity Content */}
                                    <div className="flex-grow space-y-2 pb-6 border-b last:border-none last:pb-0">
                                    <p className="font-semibold text-md -mt-1">{activity.time}</p>
                                    <p className="text-muted-foreground text-sm">{activity.description}</p>
                                    {activity.attractionId && attractionDetails[activity.attractionId] && (
                                        <div className="pt-2">
                                            <AttractionCard attraction={attractionDetails[activity.attractionId]} className="shadow-sm border" />
                                        </div>
                                    )}
                                    </div>
                                </div>
                                )})}
                            </div>
                            
                            {(day.hotelSuggestion || day.restaurantSuggestion) && (
                                <div className="mt-6 space-y-4">
                                <Separator />
                                <h4 className="font-headline font-semibold text-lg pt-4">Suggestions for your day</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {day.hotelSuggestion && (
                                    <div className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Hotel className="h-4 w-4 text-primary" />
                                        </div>
                                        <div>
                                        <p className="font-semibold">{day.hotelSuggestion.name}</p>
                                        <p className="text-sm text-muted-foreground">{day.hotelSuggestion.reason}</p>
                                        </div>
                                    </div>
                                    )}
                                    {day.restaurantSuggestion && (
                                    <div className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                        <UtensilsCrossed className="h-4 w-4 text-primary" />
                                        </div>
                                        <div>
                                        <p className="font-semibold">{day.restaurantSuggestion.name}</p>
                                        <p className="text-sm text-muted-foreground">{day.restaurantSuggestion.reason}</p>
                                        </div>
                                    </div>
                                    )}
                                </div>
                                </div>
                            )}
                        </AccordionContent>
                     </Card>
                  </AccordionItem>
               )})}
            </Accordion>
          </div>
        )}
      </div>
    </div>
  );
}
