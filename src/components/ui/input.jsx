import * as React from 'react';
import { cn } from '@/lib/utils';

const Input = React.forwardRef(({ className, type = 'text', ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn('flex h-10 w-full rounded-md border border-[#d8cfc4] bg-white px-3 py-2 text-sm shadow-sm placeholder:text-[#8f857d] focus:outline-none focus:ring-2 focus:ring-[#2D2422] disabled:cursor-not-allowed disabled:opacity-50', className)}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };
export default Input;
