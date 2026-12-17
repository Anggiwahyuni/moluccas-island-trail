import { DestinationCard } from "@/components/destinations/DestinationCard";
import type { Destination } from "@/types";

export function DestinationGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination) => (
        <li key={destination.id}>
          <DestinationCard destination={destination} />
        </li>
      ))}
    </ul>
  );
}
