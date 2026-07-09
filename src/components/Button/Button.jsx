import { memo } from 'react';

const VARIANTS = {
  primary: 'btn-primary',
  outline: 'bg-transparent border-2 border-[var(--color-teal)] text-[var(--color-teal)] hover:bg-[var(--color-teal-soft)]',
  ghost: 'bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-teal-soft)]',
  danger: 'bg-[var(--color-chili)] text-white hover:opacity-90',
  mango: 'bg-[var(--color-mango)] text-[var(--color-ink)] hover:bg-[var(--color-mango-dark)]',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

/**
 * A single Button component used everywhere so hover/focus/disabled states
 * stay consistent. `loading` shows an inline spinner and disables the button.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  className = '',
  onClick,
  ...rest
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

export default memo(Button);
