import type { City } from "@/types/city";

type CityFactsProps = {
  city: City;
};

export default function CityFacts({ city }: CityFactsProps) {
  return (
    <dl className="city-facts">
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
  );
}
