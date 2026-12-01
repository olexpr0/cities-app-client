import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CityFacts from "@/components/CityFacts";
import cities from "@/data/cities.json";
import { getCityBySlug } from "@/lib/cities";

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/cities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(cities, slug);

  return {
    title: city ? `${city.name} | Cities App` : "Nie znaleziono miasta",
    description: city?.description,
  };
}

export default async function CityPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = getCityBySlug(cities, slug);

  if (!city) {
    notFound();
  }

  return (
    <article className="city-details">
      <Link href="/cities" className="back-link">
        Wróć do listy miast
      </Link>
      <h1>{city.name}</h1>
      <CityFacts city={city} />
      <p>{city.description}</p>
    </article>
  );
}
