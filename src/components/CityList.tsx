"use client";

import { useState } from "react";
import CityCard from "@/components/CityCard";
import { filterCitiesByName } from "@/lib/cities";
import type { City } from "@/types/city";

type CityListProps = {
  cities: City[];
};

export default function CityList({ cities }: CityListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const visibleCities = filterCitiesByName(cities, searchQuery);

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
