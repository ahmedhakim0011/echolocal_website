/** A real app screenshot that follows the visitor's light or dark setting. */
export function Screen({
  name,
  alt,
  priority,
  className,
  ...rest
}: {
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
  'data-screen'?: string;
}) {
  return (
    <picture className={className} {...rest}>
      <source media="(prefers-color-scheme: dark)" srcSet={`/assets/screens/${name}-dark.jpg`} />
      <img
        src={`/assets/screens/${name}-light.jpg`}
        width={644}
        height={1400}
        alt={alt}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}
