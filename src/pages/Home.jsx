import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import SearchBar from '../components/SearchBar/SearchBar';
import CategoryCard from '../components/CategoryCard/CategoryCard';
import RestaurantCard from '../components/RestaurantCard/RestaurantCard';
import { CardSkeleton } from '../components/Loader/Loader';
import EmptyState from '../components/EmptyState/EmptyState';
import Button from '../components/Button/Button';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { getRestaurants } from '../services/restaurantService';
import { CUISINES } from '../utils/constants';

/** Landing page — the hero states FoodHub's thesis, then funnels into search or a cuisine. */
export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 250);
  const { data: restaurants, loading, error } = useFetch(() => getRestaurants(), []);

  const featured = useMemo(() => {
    const list = restaurants || [];
    if (!debouncedQuery) return [...list].sort((a, b) => b.rating - a.rating).slice(0, 6);
    const q = debouncedQuery.toLowerCase();
    return list.filter((r) => r.name.toLowerCase().includes(q) || r.cuisine.some((c) => c.toLowerCase().includes(q)));
  }, [restaurants, debouncedQuery]);

  const handleSearchSubmit = () => {
    if (query.trim()) navigate(`/restaurants?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      <SEO title="Home" description="Order from Kochi's best-loved kitchens. Search restaurants, browse menus, and check out in minutes." />

      {/* Hero: the thesis statement, tuned to the ticket/receipt visual language */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-teal-soft)]">
        <div className="container-app grid gap-8 py-14 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <span className="stamp text-[var(--color-teal-dark)]">Now serving Kochi</span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-[var(--color-ink)] sm:text-5xl">
              Order food you&rsquo;ll actually crave.
            </h1>
            <p className="mt-4 max-w-md text-[var(--color-ink-soft)]">
              Real kitchens, real menus, no filler. Search a restaurant or a dish, build your
              order like a receipt, and track it door to door.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Search restaurants or dishes…"
                className="flex-1"
              />
              <Button onClick={handleSearchSubmit}>Search</Button>
            </div>
          </div>
          <div className="ticket hidden overflow-hidden p-0 md:block">
            <img
              src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200"
              alt="A spread of freshly prepared dishes ready for delivery"
              className="h-72 w-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Cuisine rail */}
      <section className="container-app py-10">
        <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">Browse by cuisine</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {CUISINES.slice(0, 10).map((c) => (
            <CategoryCard key={c} label={c} onClick={() => navigate(`/restaurants?cuisine=${encodeURIComponent(c)}`)} />
          ))}
        </div>
      </section>

      {/* Featured / search-matched restaurants */}
      <section className="container-app pb-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            {debouncedQuery ? `Results for "${debouncedQuery}"` : 'Top rated near you'}
          </h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/restaurants')}>
            View all →
          </Button>
        </div>

        {error && <EmptyState icon="⚠️" title="Couldn't load restaurants" description={error} />}

        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}

        {!loading && !error && featured.length === 0 && (
          <EmptyState icon="🔍" title="No restaurants matched" description="Try a different dish or cuisine." />
        )}

        {!loading && !error && featured.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((r) => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
        )}
      </section>
    </>
  );
}
