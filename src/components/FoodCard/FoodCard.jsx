import { memo } from 'react';
import { formatCurrency } from '../../utils/formatters';
import QuantityStepper from '../QuantityStepper/QuantityStepper';
import Button from '../Button/Button';

/**
 * Menu item card. Shows a simple "Add" button when qty is 0, and expands
 * into a quantity stepper once the item is in the cart.
 */
function FoodCard({ food, quantity = 0, onAdd, onQuantityChange }) {
  const { name, price, image, isVeg, description, popular } = food;

  return (
    <article className="ticket flex gap-4 p-4">
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg img-lazy sm:h-28 sm:w-28">
        <img src={image} alt={name} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <span
          className={`absolute left-1.5 top-1.5 h-3.5 w-3.5 rounded-sm border-2 ${isVeg ? 'border-[var(--color-teal)]' : 'border-[var(--color-chili)]'} bg-[var(--color-paper)]`}
          aria-label={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
          title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
        >
          <span className={`m-auto block h-1.5 w-1.5 rounded-full ${isVeg ? 'bg-[var(--color-teal)]' : 'bg-[var(--color-chili)]'}`} />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-display text-base font-semibold text-[var(--color-ink)]">{name}</h4>
            {popular && (
              <span className="shrink-0 rounded-full bg-[var(--color-mango)]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--color-mango-dark)]">
                Popular
              </span>
            )}
          </div>
          <p className="price mt-1 text-sm text-[var(--color-ink)]">{formatCurrency(price)}</p>
          <p className="mt-1 line-clamp-2 text-xs text-[var(--color-ink-soft)]">{description}</p>
        </div>

        <div className="mt-2">
          {quantity > 0 ? (
            <QuantityStepper quantity={quantity} onChange={onQuantityChange} />
          ) : (
            <Button size="sm" variant="outline" onClick={onAdd}>
              Add +
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(FoodCard);
