import SearchResults from "@/components/SearchResults";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }) {
  const { q = "" } = await searchParams;
  const query = Array.isArray(q) ? q[0] ?? "" : q;
  // key: remount when the URL query changes, so a new header search resets the results.
  return <SearchResults key={query} initialQuery={query} />;
}
