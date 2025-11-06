
import { getAttractions, getDistricts, getFoods } from '@/lib/data';
import { ExploreClient } from '@/components/explore-client';

export default async function ExplorePage() {
  const attractions = await getAttractions();
  const districts = await getDistricts();
  const foods = await getFoods();

  return (
    <div className="space-y-6">
      <ExploreClient attractions={attractions} districts={districts} foods={foods} />
    </div>
  );
}
