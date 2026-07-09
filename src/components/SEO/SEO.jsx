import { Helmet } from 'react-helmet-async';

/** Drop this near the top of any page to override the default document meta tags. */
export default function SEO({ title, description, image }) {
  const fullTitle = title ? `${title} | FoodHub` : 'FoodHub — Order food you\u2019ll actually crave';
  const desc = description || 'Browse restaurants, build your order, and track delivery in real time.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
