"use client";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function SearchResults({ initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => {
    // Match every word separately, so "nova smartphone" or "sneakers stride" also find results.
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return products;
    return products.filter((p) => {
      const text = `${p.name} ${p.brand} ${p.category} ${p.subcategory}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  }, [query]);

  return (
    <div className="container">
      <div className="page-hero">
        <span className="eyebrow">FIND SOMETHING GOOD</span>
        <h1>Search</h1>
        <div style={{ maxWidth: 560 }}>
          <input className="form-control" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands or categories..." aria-label="Search products" />
        </div>
        <p>{results.length} results {query.trim() && `for “${query.trim()}”`}</p>
      </div>
      {results.length ? (
        <div className="product-grid">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div className="empty-state"><h3>No results found</h3><p>Try a different product name, brand or category.</p></div>
      )}
    </div>
  );
}
