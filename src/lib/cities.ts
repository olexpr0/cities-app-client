import type { City } from "@/types/city";

export type SortOption = "default" | "name-asc" | "cost-asc" | "cost-desc";

export function filterCitiesByName(cities: City[], searchQuery: string) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cities.filter((city) =>
    city.name.toLowerCase().includes(normalizedQuery),
  );
}

export function sortCities(cities: City[], sortOption: SortOption) {
  switch (sortOption) {
    case "name-asc":
      return cities.toSorted((a, b) => a.name.localeCompare(b.name, "pl"));
    case "cost-asc":
      return cities.toSorted((a, b) => a.dailyCost - b.dailyCost);
    case "cost-desc":
      return cities.toSorted((a, b) => b.dailyCost - a.dailyCost);
    default:
      return cities;
  }
}
