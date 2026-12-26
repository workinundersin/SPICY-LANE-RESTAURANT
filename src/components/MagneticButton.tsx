import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { ReactNode, MouseEventHandler } from 'react';
import { useRef } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

/**
 * Tactile dark-luxury button with gentle magnetic cursor attraction
 * and a liquid fiery-ember fill sweep on hover.
 */
export function MagneticButton({
  children,
  variant = 'primary',
  type = 'button',
  href,
  onClick,
  className = '',
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.16);
    y.set(relY * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap shrink-0 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A93C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090707] disabled:cursor-not-allowed disabled:opacity-50';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#D92B11] via-[#E14010] to-[#EA580C] text-[#FAF6F1] shadow-[0_10px_30px_-10px_rgba(217,43,17,0.65)]',
    secondary:
      'border border-[#E5A93C]/45 bg-[#130F0E]/70 text-[#FAF6F1] backdrop-blur-md hover:border-[#E5A93C]',
    ghost:
      'border border-white/15 bg-transparent text-[#FAF6F1] hover:border-[#EA580C]/70',
  }[variant];

  const liquidOverlay = (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-0 translate-y-[102%] rounded-[48%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-125 ${
        variant === 'primary'
          ? 'bg-gradient-to-r from-[#EA580C] via-[#E5A93C] to-[#D92B11] opacity-90'
          : 'bg-gradient-to-r from-[#991B1B]/85 via-[#D92B11]/85 to-[#EA580C]/85'
      }`}
    />
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {liquidOverlay}
          <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-200 group-hover:text-[#090707]">
            {variant === 'primary' ? (
              <span className="text-[#FAF6F1] transition-colors group-hover:text-[#090707]">
                {children}
              </span>
            ) : (
              <span className="text-[#FAF6F1]">{children}</span>
            )}
          </span>
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {liquidOverlay}
          <span className="relative z-10 inline-flex items-center gap-2">
            <span
              className={
                variant === 'primary'
                  ? 'text-[#FAF6F1] transition-colors duration-200 group-hover:text-[#090707]'
                  : 'text-[#FAF6F1]'
              }
            >
              {children}
            </span>
          </span>
        </button>
      )}
    </motion.div>
  );
}
