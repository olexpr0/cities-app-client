import type { City } from "@/types/city";

type CityCardProps = {
  city: City;
};

export default function CityCard({ city }: CityCardProps) {
  return (
    <article className="city-card">
      <h2>{city.name}</h2>
      <dl>
        <div>
          <dt>Państwo</dt>
          <dd>{city.country}</dd>
        </div>
        <div>
          <dt>Kontynent</dt>
          <dd>{city.continent}</dd>
        </div>
        <div>
          <dt>Dzienny koszt</dt>
          <dd>{city.dailyCost} zł</dd>
        </div>
      </dl>
    </article>
  );
}
