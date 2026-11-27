import React from 'react';

/**
 * Architectural button component with 2-6px corner radius.
 * Primary uses electric lime (#C8F169) with deep charcoal ink (#101315).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-200 rounded-[4px] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#C8F169] focus-visible:outline-offset-2';

  const variants = {
    primary:
      'bg-[#C8F169] text-[#101315] hover:bg-[#d5f688] active:translate-y-[1px] font-semibold shadow-sm',
    secondary:
      'bg-[#191D20] text-[#E9E6DF] border border-[#E9E6DF]/18 hover:border-[#C8F169]/60 hover:bg-[#22272b]',
    ghost:
      'bg-transparent text-[#A5B0B5] border border-transparent hover:text-[#E9E6DF] hover:bg-[#191D20]/70 hover:border-[#E9E6DF]/14',
    outline:
      'bg-transparent text-[#E9E6DF] border border-[#E9E6DF]/24 hover:border-[#C8F169] hover:text-[#C8F169]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm md:text-base',
  };

  return (
    <button type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
}
