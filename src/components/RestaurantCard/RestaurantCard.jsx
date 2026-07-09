import { memo } from 'react';
import { Link } from 'react-router-dom';
import { RatingStamp } from '../StarRating/StarRating';

/** Restaurant summary card — used on Home (featured) and the Restaurants list page. */
function RestaurantCard({ restaurant }) {
  const { id, name, cuisine, rating, deliveryTimeMins, deliveryFee, image, isOpen, priceForTwo } = restaurant;

  return (
    <Link to={`/restaurants/${id}`} className="group block">
      <article className="ticket overflow-hidden transition-transform group-hover:-translate-y-1">
        <div className="relative h-40 w-full overflow-hidden img-lazy">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {!isOpen && (
            <span className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono text-sm font-semibold text-white">
              Closed right now
            </span>
          )}
          <RatingStamp rating={rating} className="absolute left-3 top-3 bg-[var(--color-paper)]" />
        </div>
        <div className="p-4">
          <h3 className="truncate font-display text-lg font-semibold text-[var(--color-ink)]">{name}</h3>
          <p className="mt-1 truncate text-sm text-[var(--color-ink-soft)]">{cuisine.join(', ')}</p>
          <div className="mt-3 flex items-center justify-between font-mono text-xs text-[var(--color-ink-soft)]">
            <span>{deliveryTimeMins} mins</span>
            <span>₹{priceForTwo} for two</span>
            <span>{deliveryFee === 0 ? 'Free delivery' : `₹${deliveryFee} delivery`}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default memo(RestaurantCard);
