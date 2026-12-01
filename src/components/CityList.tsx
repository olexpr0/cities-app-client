"use client";

import { useState } from "react";
import CityCard from "@/components/CityCard";
import { filterCitiesByName, sortCities, type SortOption } from "@/lib/cities";
import type { City } from "@/types/city";

type CityListProps = {
  cities: City[];
};

export default function CityList({ cities }: CityListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("default");

  const visibleCities = sortCities(
    filterCitiesByName(cities, searchQuery),
    sortOption,
  );

  return (
    <>
      <form
        className="filters"
        role="search"
        onSubmit={(event) => event.preventDefault()}
      >
        <label>
          Szukaj miasta
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="np. Barcelona"
          />
        </label>
        <label>
          Sortuj
          <select
            value={sortOption}
            onChange={(event) =>
              setSortOption(event.target.value as SortOption)
            }
          >
            <option value="default">Domyślnie</option>
            <option value="name-asc">Nazwa A-Z</option>
            <option value="cost-asc">Koszt: od najniższego</option>
            <option value="cost-desc">Koszt: od najwyższego</option>
          </select>
        </label>
      </form>

      {visibleCities.length > 0 ? (
        <ul className="city-list">
          {visibleCities.map((city) => (
            <li key={city.id}>
              <CityCard city={city} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">
          Żadne miasto nie pasuje do wyszukiwania. Spróbuj wpisać inną nazwę.
        </p>
      )}
    </>
  );
}
