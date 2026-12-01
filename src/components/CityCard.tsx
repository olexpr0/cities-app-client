import Link from "next/link";
import CityFacts from "@/components/CityFacts";
import type { City } from "@/types/city";

type CityCardProps = {
  city: City;
};

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className="city-card">
      <h2>
        <Link href={`/cities/${city.slug}`}>{city.name}</Link>
      </h2>
      <CityFacts city={city} />
    </article>
  );
}
