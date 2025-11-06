
'use client';

import type { Food } from '@/lib/types';
import { FoodCard } from './food-card';

export function FoodClient({ foods }: { foods: Food[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {foods.map((food) => <FoodCard key={food.id} food={food} />)}
    </div>
  );
}
