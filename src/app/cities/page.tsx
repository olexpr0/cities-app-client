import CityCard from "@/components/CityCard";
import cities from "@/data/cities.json";

export default function CitiesPage() {
  return (
    <>
      <h1>Miasta warte odwiedzenia</h1>
      <p className="page-intro">
        Koszt to orientacyjna kwota na jeden dzień pobytu jednej osoby.
      </p>
      <ul className="city-list">
        {cities.map((city) => (
          <li key={city.id}>
            <CityCard city={city} />
          </li>
        ))}
      </ul>
    </>
  );
}
