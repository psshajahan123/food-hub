import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import SearchBar from '../components/SearchBar/SearchBar';
import RestaurantCard from '../components/RestaurantCard/RestaurantCard';
import CategoryCard from '../components/CategoryCard/CategoryCard';
import Pagination from '../components/Pagination/Pagination';
import EmptyState from '../components/EmptyState/EmptyState';
import { CardSkeleton } from '../components/Loader/Loader';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { usePagination } from '../hooks/usePagination';
import { getRestaurants } from '../services/restaurantService';
import { CUISINES } from '../utils/constants';

const SORTS = [
  { value: 'rating', label: 'Rating: High to low' },
  { value: 'deliveryTime', label: 'Delivery time' },
  { value: 'priceLow', label: 'Price: Low to high' },
];

/** Browse & filter every restaurant on the platform. */
export default function Restaurants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [cuisine, setCuisine] = useState(searchParams.get('cuisine') || '');
  const [sort, setSort] = useState('rating');
  const debouncedQuery = useDebounce(query, 250);

  const { data: restaurants, loading, error } = useFetch(() => getRestaurants(), []);

  const filtered = useMemo(() => {
    let list = restaurants || [];
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(q) || r.cuisine.some((c) => c.toLowerCase().includes(q)));
    }
    if (cuisine) list = list.filter((r) => r.cuisine.includes(cuisine));

    const sorted = [...list];
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sort === 'deliveryTime') sorted.sort((a, b) => a.deliveryTimeMins - b.deliveryTimeMins);
    if (sort === 'priceLow') sorted.sort((a, b) => a.priceForTwo - b.priceForTwo);
    return sorted;
  }, [restaurants, debouncedQuery, cuisine, sort]);

  const { page, totalPages, pageItems, setPage } = usePagination(filtered, 9);

  const toggleCuisine = (c) => {
    const next = cuisine === c ? '' : c;
    setCuisine(next);
    setPage(1);
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (next) params.set('cuisine', next); else params.delete('cuisine');
      return params;
    });
  };

  return (
    <div className="container-app py-8">
      <SEO title="Restaurants" description="Search, filter by cuisine, and sort restaurants by rating or delivery time." />

      <h1 className="font-display text-2xl font-bold text-[var(--color-ink)]">Restaurants near you</h1>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder="Search restaurants or cuisines…" className="flex-1" />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort restaurants"
          className="rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 text-sm"
        >
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
        {CUISINES.map((c) => (
          <CategoryCard key={c} label={c} active={cuisine === c} onClick={() => toggleCuisine(c)} />
        ))}
      </div>

      <p className="mt-4 text-sm text-[var(--color-ink-soft)]">
        {loading ? 'Loading…' : `${filtered.length} restaurant${filtered.length === 1 ? '' : 's'} found`}
      </p>

      {error && <EmptyState icon="⚠️" title="Couldn't load restaurants" description={error} />}

      {loading && (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      )}

      {!loading && !error && pageItems.length === 0 && (
        <EmptyState icon="🔍" title="No restaurants matched your filters" description="Try clearing the cuisine filter or searching a different term." />
      )}

      {!loading && !error && pageItems.length > 0 && (
        <>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
