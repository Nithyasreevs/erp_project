export default function AnimatedPhoto({
  src,
  alt,
  className = '',
  imgClassName = '',
  kenBurns = true,
  duotone = true,
  sheen = true,
  loading = 'lazy',
  width,
  height,
  children,
}) {
  return (
    <div className={`photo-atelier-wrap ${kenBurns ? 'is-kenburns' : ''} ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        className={`photo-atelier-img ${imgClassName}`}
      />
      {duotone && <div aria-hidden="true" className="photo-atelier-tint" />}
      {sheen && <div aria-hidden="true" className="photo-atelier-sheen" />}
      {children}
    </div>
  );
}
