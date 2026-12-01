import CityList from "@/components/CityList";
import cities from "@/data/cities.json";

export default function CitiesPage() {
  return (
    <>
      <h1>Miasta warte odwiedzenia</h1>
      <p className="page-intro">
        Koszt to orientacyjna kwota na jeden dzień pobytu jednej osoby.
      </p>
      <CityList cities={cities} />
    </>
  );
}
