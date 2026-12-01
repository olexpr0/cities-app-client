import Link from "next/link";
import cities from "@/data/cities.json";
import { sortCities } from "@/lib/cities";

export default function HomePage() {
  const cheapestCities = sortCities(cities, "cost-asc").slice(0, 5);

  return (
    <section className="home">
      <div className="hero">
        <h1>Dokąd jedziesz następnym razem?</h1>
        <p>
          Zebraliśmy miasta z różnych kontynentów razem z orientacyjnym
          kosztem jednego dnia pobytu. Wyszukaj miasto po nazwie, posortuj listę
          według ceny albo zostaw tylko jeden kontynent.
        </p>
        <Link href="/cities" className="button">
          Przeglądaj miasta
        </Link>
      </div>

      <aside className="board" aria-labelledby="cheapest-heading">
        <h2 id="cheapest-heading">Najtańsze miasta</h2>
        <p>Dzienny koszt pobytu jednej osoby</p>
        <ol>
          {cheapestCities.map((city) => (
            <li key={city.id}>
              <span>{city.name}</span>
              <span className="price">{city.dailyCost} zł</span>
            </li>
          ))}
        </ol>
      </aside>
    </section>
  );
}
