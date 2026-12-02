"use client";

import { useState } from "react";
import CityCard from "@/components/CityCard";
import {
  ALL_CONTINENTS,
  filterCities,
  getContinents,
  sortCities,
  type SortOption,
} from "@/lib/cities";
import type { City } from "@/types/city";

type CityListProps = {
  cities: City[];
};

export default function CityList({ cities }: CityListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [continent, setContinent] = useState(ALL_CONTINENTS);
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [favoriteCityIds, setFavoriteCityIds] = useState<number[]>([]);

  const continents = getContinents(cities);
  const visibleCities = sortCities(
    filterCities(cities, searchQuery, continent),
    sortOption,
  );

  function toggleFavorite(cityId: number) {
    setFavoriteCityIds((currentIds) =>
      currentIds.includes(cityId)
        ? currentIds.filter((id) => id !== cityId)
        : [...currentIds, cityId],
    );
  }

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
          Kontynent
          <select
            value={continent}
            onChange={(event) => setContinent(event.target.value)}
          >
            <option value={ALL_CONTINENTS}>Wszystkie</option>
            {continents.map((continentName) => (
              <option key={continentName} value={continentName}>
                {continentName}
              </option>
            ))}
          </select>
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

      <p className="favorites-count" aria-live="polite">
        Ulubione miasta: <strong>{favoriteCityIds.length}</strong>
      </p>

      {visibleCities.length > 0 ? (
        <ul className="city-list">
          {visibleCities.map((city) => (
            <li key={city.id}>
              <CityCard
                city={city}
                isFavorite={favoriteCityIds.includes(city.id)}
                onToggleFavorite={toggleFavorite}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">
          Żadne miasto nie pasuje do wybranych kryteriów. Zmień nazwę albo
          kontynent.
        </p>
      )}
    </>
  );
}
