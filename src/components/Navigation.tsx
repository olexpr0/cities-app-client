import Link from "next/link";

export default function Navigation() {
  return (
    <nav aria-label="Główna nawigacja">
      <ul>
        <li>
          <Link href="/">Strona główna</Link>
        </li>
        <li>
          <Link href="/cities">Miasta</Link>
        </li>
      </ul>
    </nav>
  );
}
