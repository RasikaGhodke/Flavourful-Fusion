export function BrandLogoMark({
  className = 'w-9 h-9',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Chef hat silhouette inspired by the illuminated exterior signage */}
      <path
        d="M21 37C16.5 36.2 13 32.4 13 27.6C13 22.9 16.4 19.1 21 18.3C22.4 13.5 26.8 10 32 10C37.2 10 41.6 13.5 43 18.3C47.6 19.1 51 22.9 51 27.6C51 32.4 47.5 36.2 43 37V44.5C43 46.2 41.6 47.5 40 47.5H24C22.4 47.5 21 46.2 21 44.5V37Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Fork */}
      <path
        d="M27.5 24V31M25.5 24V28.5C25.5 29.8 26.4 30.8 27.5 30.8C28.6 30.8 29.5 29.8 29.5 28.5V24M27.5 31V41.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Knife */}
      <path
        d="M36.5 41.5V24C38.6 25.4 39.5 27.8 39.5 31.5H36.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle leaf accent echoing the exterior logo */}
      <path
        d="M46.5 14C50.5 11.2 54.8 11.2 56.5 11.8C56.2 15.2 54.1 18.8 50.1 20.1C48.2 20.7 46.8 19.9 46.2 18.4C45.6 17 45.7 14.9 46.5 14Z"
        fill="#4E855B"
      />
    </svg>
  );
}

export function PureVegIcon({
  size = 'sm',
  variant = 'light',
}: {
  size?: 'sm' | 'md';
  variant?: 'light' | 'dark';
}) {
  const outer = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dot = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';
  const borderClass =
    variant === 'dark' ? 'border-[#5CA46D]' : 'border-[#2E5A3C]';
  const dotClass = variant === 'dark' ? 'bg-[#5CA46D]' : 'bg-[#2E5A3C]';

  return (
    <span
      className={`inline-flex items-center justify-center border ${borderClass} rounded-[2px] shrink-0 ${outer}`}
      title="100% Pure Vegetarian"
      aria-label="Pure Vegetarian"
    >
      <span className={`rounded-full ${dotClass} ${dot}`} />
    </span>
  );
}
