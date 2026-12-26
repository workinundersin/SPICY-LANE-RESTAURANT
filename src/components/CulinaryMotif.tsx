import type { MenuItem } from '../data/restaurantData';

interface CulinaryMotifProps {
  motif: MenuItem['motif'];
  className?: string;
}

/**
 * Bespoke minimalist line-art motifs for carte du jour menu cards without raster photography.
 */
export function CulinaryMotif({ motif, className = 'h-10 w-10' }: CulinaryMotifProps) {
  const common = {
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (motif) {
    case 'flame':
      return (
        <svg {...common}>
          <path d="M24 6C24 6 36 16 36 28C36 35 30.6 41 24 41C17.4 41 12 35 12 28C12 22 15.6 16.5 18.8 13.5C18.8 18 21 20 22.5 21C22.5 16 24 6 24 6Z" />
          <path d="M24 41C21.5 41 19 38.6 19 35.4C19 32.2 21.5 29.8 24 26.5C26.5 29.8 29 32.2 29 35.4C29 38.6 26.5 41 24 41Z" />
        </svg>
      );
    case 'bowl':
      return (
        <svg {...common}>
          <path d="M9 22H39C39 31.5 32.5 38 24 38C15.5 38 9 31.5 9 22Z" />
          <path d="M16 38H32" />
          <path d="M18 16C18 13.5 20 12 20 10" />
          <path d="M24 16C24 13 26.5 11.5 26.5 8.5" />
          <path d="M30 16C30 13.5 32 12 32 10" />
        </svg>
      );
    case 'pizza':
      return (
        <svg {...common}>
          <path d="M24 9L40 36C35 39.2 29.6 40.5 24 40.5C18.4 40.5 13 39.2 8 36L24 9Z" />
          <path d="M12.5 31C16.5 33 20.2 33.8 24 33.8C27.8 33.8 31.5 33 35.5 31" />
          <circle cx="24" cy="21" r="2" />
          <circle cx="19" cy="28" r="2" />
          <circle cx="29.5" cy="27.5" r="2" />
        </svg>
      );
    case 'noodles':
      return (
        <svg {...common}>
          <path d="M10 24H38C38 32.5 31.8 38.5 24 38.5C16.2 38.5 10 32.5 10 24Z" />
          <path d="M18 11L36 16" />
          <path d="M19 16L37 19" />
          <path d="M16 24C16 21 19 19 19 14" />
          <path d="M22 24C22 21.5 24 19.5 24 15" />
          <path d="M28 24C28 21.5 30 20 30 16.5" />
        </svg>
      );
    case 'pasta':
      return (
        <svg {...common}>
          <ellipse cx="24" cy="28" rx="14" ry="8" />
          <path d="M16 26C19 22 29 22 32 26" />
          <path d="M18 29.5C21 27 27 27 30 29.5" />
          <path d="M24 10V22" />
          <path d="M20 12V19C20 20.6 21.8 22 24 22C26.2 22 28 20.6 28 19V12" />
        </svg>
      );
    case 'bread':
      return (
        <svg {...common}>
          <path d="M11 31C11 19.5 19.5 12 31 12C35.2 12 38 15 38 19C38 30.5 29.5 37 18 37C14 37 11 34.4 11 31Z" />
          <path d="M18 24C21 21 25 20 29 20" />
          <path d="M20 30C23 28 27 27 31 27" />
        </svg>
      );
    case 'salad':
      return (
        <svg {...common}>
          <path d="M9 24H39C38.5 32.5 32 38 24 38C16 38 9.5 32.5 9 24Z" />
          <path d="M15 24C14 17 19 13 24 17C29 13 34 17 33 24" />
          <path d="M24 17V24" />
        </svg>
      );
    case 'dessert':
    default:
      return (
        <svg {...common}>
          <path d="M12 36H36" />
          <path d="M15 36L17.5 20H30.5L33 36" />
          <path d="M17.5 24C20.5 27 22 22 24.5 25.5C26.5 28.5 28.5 23.5 30.8 24.5" />
          <circle cx="24" cy="14" r="3" />
        </svg>
      );
  }
}
