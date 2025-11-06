'use client';

import type { Food } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Utensils, Wheat, ShoppingBasket } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function FoodCard({ food }: { food: Food }) {
  return (
    <Dialog>
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col h-full">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={food.images[0]}
              alt={food.name}
              fill
              style={{ objectFit: 'cover' }}
              className="bg-muted transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="indian food"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl mb-2">{food.name}</CardTitle>
          <p className="text-muted-foreground text-sm mb-2 line-clamp-2">{food.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col items-start gap-3">
          <p className="text-xs text-muted-foreground font-semibold">Origin: {food.origin}</p>
          <DialogTrigger asChild>
            <Button className="w-full">View Recipe</Button>
          </DialogTrigger>
        </CardFooter>
      </Card>

      <DialogContent className="max-h-[90dvh] w-[95vw] sm:max-w-4xl flex flex-col p-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-3xl font-headline">{food.name}</DialogTitle>
          <DialogDescription>{food.description}</DialogDescription>
        </DialogHeader>
        <Separator />
        <ScrollArea className="flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6">
              <div className="md:col-span-1 flex flex-col gap-4">
              <Card>
                  <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2 text-lg">
                      <Wheat className="h-5 w-5 text-primary" />
                      Ingredients
                  </CardTitle>
                  </CardHeader>
                  <CardContent>
                  <ScrollArea className="h-64">
                      <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm pr-4">
                      {food.ingredients.map((ingredient, index) => (
                          <li key={index}>{ingredient}</li>
                      ))}
                      </ul>
                  </ScrollArea>
                  </CardContent>
              </Card>
              <AlertDialog>
                  <AlertDialogTrigger asChild>
                      <Button variant="outline" className='mt-auto'>
                          <ShoppingBasket className="mr-2 h-4 w-4" />
                          Order Food
                      </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                      <AlertDialogHeader>
                      <AlertDialogTitle>Ordering Not Available</AlertDialogTitle>
                      <AlertDialogDescription>
                          This is a demo application and the food ordering feature is not implemented. This feature is for demonstration purposes only.
                      </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                      <AlertDialogAction>OK</AlertDialogAction>
                      </AlertDialogFooter>
                  </AlertDialogContent>
              </AlertDialog>
              </div>

              <div className="md:col-span-2">
              <Card className='h-full'>
                  <CardHeader>
                  <CardTitle className="font-headline flex items-center gap-2 text-lg">
                      <Utensils className="h-5 w-5 text-primary" />
                      How to Prepare
                  </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line pr-4">
                      {food.recipe}
                    </div>
                  </CardContent>
              </Card>
              </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
