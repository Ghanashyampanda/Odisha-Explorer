
import { getFoods } from '@/lib/data';
import { FoodClient } from './_components/food-client';

export default async function FoodsPage() {
  const foods = await getFoods();

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">Taste of Odisha</h1>
        <p className="text-muted-foreground">Explore the rich and diverse culinary heritage of the region.</p>
      </div>

      <FoodClient foods={foods} />
    </div>
  );
}
