import type { City } from "@/types/city";

export type SortOption = "default" | "name-asc" | "cost-asc" | "cost-desc";

export const ALL_CONTINENTS = "all";

export function getCityBySlug(cities: City[], slug: string) {
  return cities.find((city) => city.slug === slug);
}

export function getContinents(cities: City[]) {
  return [...new Set(cities.map((city) => city.continent))];
}

export function filterCities(
  cities: City[],
  searchQuery: string,
  continent: string,
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return cities.filter((city) => {
    const matchesName = city.name.toLowerCase().includes(normalizedQuery);
    const matchesContinent =
      continent === ALL_CONTINENTS || city.continent === continent;

    return matchesName && matchesContinent;
  });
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
