import Link from "next/link";

export default function CityNotFound() {
  return (
    <section className="city-details">
      <h1>Nie znaleziono miasta</h1>
      <p>Na naszej liście nie ma miasta o takim adresie.</p>
      <Link href="/cities" className="button">
        Wróć do listy miast
      </Link>
    </section>
  );
}
