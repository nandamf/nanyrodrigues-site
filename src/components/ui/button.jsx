import * as React from 'react';
import { cn } from '@/lib/utils';

const Button = React.forwardRef(({ className, variant = 'default', size = 'default', ...props }, ref) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    default: 'bg-[#2D2422] text-white hover:bg-[#4d3a33]',
    outline: 'border border-[#d8cfc4] bg-white text-[#2D2422] hover:bg-[#f5f0e8]',
    ghost: 'bg-transparent hover:bg-[#f5f0e8] text-[#2D2422]'
  };
  const sizes = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 px-3',
    lg: 'h-11 px-8'
  };

  return (
    <button
      ref={ref}
      className={cn(baseClasses, variants[variant] || variants.default, sizes[size] || sizes.default, className)}
      {...props}
    />
  );
});

Button.displayName = 'Button';

export { Button };
export default Button;
