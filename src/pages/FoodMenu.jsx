import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import SearchBar from '../components/SearchBar/SearchBar';
import FoodCard from '../components/FoodCard/FoodCard';
import Modal from '../components/Modal/Modal';
import Button from '../components/Button/Button';
import EmptyState from '../components/EmptyState/EmptyState';
import { PageLoader } from '../components/Loader/Loader';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { useCart } from '../hooks/useCart';
import { useToast } from '../hooks/useToast';
import { getRestaurantById } from '../services/restaurantService';
import { getFoodsByRestaurant } from '../services/foodService';

/** Searchable, categorized menu for a single restaurant. */
export default function FoodMenu() {
  const { id } = useParams();
  const { items, addItem, updateQuantity, conflictsWithCart, clearCart } = useCart();
  const { showToast } = useToast();

  const { data: restaurant, loading: loadingRestaurant } = useFetch(() => getRestaurantById(id), [id]);
  const { data: foods, loading: loadingFoods, error } = useFetch(() => getFoodsByRestaurant(id), [id]);

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [pendingFood, setPendingFood] = useState(null); // food waiting on cart-conflict confirmation
  const debouncedQuery = useDebounce(query, 200);

  const categories = useMemo(() => {
    if (!foods) return ['All'];
    return ['All', ...Array.from(new Set(foods.map((f) => f.category)))];
  }, [foods]);

  const filteredFoods = useMemo(() => {
    let list = foods || [];
    if (activeCategory !== 'All') list = list.filter((f) => f.category === activeCategory);
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      list = list.filter((f) => f.name.toLowerCase().includes(q));
    }
    return list;
  }, [foods, activeCategory, debouncedQuery]);

  const quantityFor = (foodId) => items.find((i) => i.foodId === foodId)?.qty || 0;

  const handleAdd = (food) => {
    if (conflictsWithCart(restaurant.id)) {
      setPendingFood(food);
      return;
    }
    addItem(food, restaurant);
    showToast(`${food.name} added to cart`);
  };

  const confirmReplaceCart = () => {
    clearCart();
    addItem(pendingFood, restaurant);
    showToast(`${pendingFood.name} added to cart`);
    setPendingFood(null);
  };

  if (loadingRestaurant || loadingFoods) return <PageLoader />;
  if (!restaurant) {
    return (
      <div className="container-app py-16">
        <EmptyState icon="🏪" title="Restaurant not found" action={<Link to="/restaurants"><Button>Browse restaurants</Button></Link>} />
      </div>
    );
  }

  return (
    <div className="container-app py-8">
      <SEO title={`${restaurant.name} — Menu`} description={`Browse the full menu at ${restaurant.name}.`} />

      <Link to={`/restaurants/${id}`} className="text-sm text-[var(--color-teal)]">← Back to {restaurant.name}</Link>
      <h1 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)]">{restaurant.name} — Menu</h1>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={query} onChange={setQuery} placeholder="Search this menu…" className="flex-1" />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            aria-pressed={activeCategory === cat}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium ${
              activeCategory === cat ? 'bg-[var(--color-teal)] text-white' : 'bg-[var(--color-paper)] text-[var(--color-ink-soft)] border border-[var(--color-line)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && <EmptyState icon="⚠️" title="Couldn't load the menu" description={error} />}

      {!error && filteredFoods.length === 0 && (
        <EmptyState icon="🍽️" title="No dishes found" description="Try a different category or search term." />
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredFoods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            quantity={quantityFor(food.id)}
            onAdd={() => handleAdd(food)}
            onQuantityChange={(qty) => updateQuantity(food.id, qty)}
          />
        ))}
      </div>

      <Modal
        isOpen={!!pendingFood}
        onClose={() => setPendingFood(null)}
        title="Start a new cart?"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPendingFood(null)}>Cancel</Button>
            <Button variant="danger" onClick={confirmReplaceCart}>Clear cart & add</Button>
          </>
        }
      >
        <p className="text-sm text-[var(--color-ink-soft)]">
          Your cart has items from another restaurant. Adding this dish will clear your current cart.
        </p>
      </Modal>
    </div>
  );
}
