import icons from '../data/icons';

/**
 * Usage: <Icon name="check" size={16} />
 */
export default function Icon({ name, size = 20, style, className }) {
  const path = icons[name];
  if (!path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      width={size}
      height={size}
      style={style}
      className={className}
      dangerouslySetInnerHTML={{ __html: path }}
    />
  );
}
