import type { City } from "@/types/city";

export function filterCitiesByName(cities: City[], searchQuery: string) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cities.filter((city) =>
    city.name.toLowerCase().includes(normalizedQuery),
  );
}
