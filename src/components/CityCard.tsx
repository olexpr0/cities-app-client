import Link from "next/link";
import CityFacts from "@/components/CityFacts";
import type { City } from "@/types/city";

type CityCardProps = {
  city: City;
  isFavorite: boolean;
  onToggleFavorite: (cityId: number) => void;
};

export default function CityCard({
  city,
  isFavorite,
  onToggleFavorite,
}: CityCardProps) {
  return (
    <article className={isFavorite ? "city-card is-favorite" : "city-card"}>
      <h2>
        <Link href={`/cities/${city.slug}`}>{city.name}</Link>
      </h2>
      <CityFacts city={city} />
      <button
        type="button"
        className="favorite-button"
        onClick={() => onToggleFavorite(city.id)}
      >
        {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      </button>
    </article>
  );
}
