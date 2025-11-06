
import { ItineraryForm } from "./_components/itinerary-form";

export default function ItineraryPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold font-headline">
          Create Your Perfect Odisha Trip
        </h1>
        <p className="text-lg text-muted-foreground">
          Let our AI craft a personalized itinerary just for you. Tell us your preferences, and we&apos;ll handle the planning.
        </p>
      </div>
      <ItineraryForm />
    </div>
  );
}
