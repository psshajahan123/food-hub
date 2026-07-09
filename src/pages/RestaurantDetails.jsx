import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/SEO/SEO';
import { RatingStamp, StarInput } from '../components/StarRating/StarRating';
import Button from '../components/Button/Button';
import EmptyState from '../components/EmptyState/EmptyState';
import { PageLoader } from '../components/Loader/Loader';
import { useFetch } from '../hooks/useFetch';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { getRestaurantById, addReview } from '../services/restaurantService';
import { formatDate } from '../utils/formatters';

/** Restaurant profile: hero banner, stats, reviews, and a CTA into the full menu. */
export default function RestaurantDetails() {
  const { id } = useParams();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const { data: restaurant, loading, error, refetch } = useFetch(() => getRestaurantById(id), [id]);

  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <PageLoader />;
  if (error || !restaurant) {
    return (
      <div className="container-app py-16">
        <EmptyState icon="🏪" title="Restaurant not found" description={error || 'This restaurant may have closed permanently.'} action={<Link to="/restaurants"><Button>Browse restaurants</Button></Link>} />
      </div>
    );
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    setSubmitting(true);
    try {
      await addReview(id, {
        id: `rv-${Date.now()}`,
        user: user.name,
        rating: reviewRating,
        comment: reviewText.trim(),
        date: new Date().toISOString().slice(0, 10),
      });
      setReviewText('');
      setReviewRating(5);
      showToast('Thanks for your review!');
      refetch();
    } catch (err) {
      showToast(err.message || 'Could not submit review.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <SEO title={restaurant.name} description={`Order from ${restaurant.name} — ${restaurant.cuisine.join(', ')}.`} image={restaurant.banner} />

      <div className="relative h-56 w-full overflow-hidden sm:h-72">
        <img src={restaurant.banner} alt={restaurant.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="container-app absolute bottom-4 left-0 right-0 text-white">
          <h1 className="font-display text-3xl font-bold">{restaurant.name}</h1>
          <p className="mt-1 text-sm opacity-90">{restaurant.cuisine.join(', ')} · {restaurant.address}</p>
        </div>
      </div>

      <div className="container-app py-8">
        <div className="ticket flex flex-wrap items-center gap-6 p-5 font-mono text-sm">
          <RatingStamp rating={restaurant.rating} />
          <span>{restaurant.ratingCount} ratings</span>
          <span>{restaurant.deliveryTimeMins} mins delivery</span>
          <span>{restaurant.deliveryFee === 0 ? 'Free delivery' : `₹${restaurant.deliveryFee} delivery fee`}</span>
          <span>₹{restaurant.priceForTwo} for two</span>
          <span className={restaurant.isOpen ? 'text-[var(--color-teal)]' : 'text-[var(--color-chili)]'}>
            {restaurant.isOpen ? 'Open now' : 'Closed'}
          </span>
        </div>

        <div className="mt-6">
          <Link to={`/restaurants/${id}/menu`}>
            <Button size="lg">View full menu →</Button>
          </Link>
        </div>

        {/* Reviews */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">Reviews</h2>

          {isAuthenticated ? (
            <form onSubmit={handleSubmitReview} className="ticket mt-4 space-y-3 p-4">
              <StarInput value={reviewRating} onChange={setReviewRating} />
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Share how your order went…"
                rows={2}
                className="w-full rounded-lg border border-[var(--color-line)] p-3 text-sm focus:border-[var(--color-teal)]"
              />
              <Button type="submit" size="sm" loading={submitting}>Post review</Button>
            </form>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
              <Link to="/login" className="text-[var(--color-teal)] underline">Log in</Link> to leave a review.
            </p>
          )}

          <div className="mt-5 space-y-4">
            {(restaurant.reviews || []).length === 0 && (
              <p className="text-sm text-[var(--color-ink-soft)]">No reviews yet — be the first to order and share your take.</p>
            )}
            {(restaurant.reviews || []).map((r) => (
              <div key={r.id} className="ticket p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[var(--color-ink)]">{r.user}</span>
                  <RatingStamp rating={r.rating} />
                </div>
                <p className="mt-2 text-sm text-[var(--color-ink-soft)]">{r.comment}</p>
                <p className="mt-1 font-mono text-xs text-[var(--color-ink-soft)]">{formatDate(r.date)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
