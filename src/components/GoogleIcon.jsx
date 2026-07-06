import React from 'react';

export default function GoogleIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M21.6 12.23c0-.78-.07-1.53-.2-2.25H12v4.26h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.53Z" fill="#4285F4" />
      <path d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H2.98v2.58A10 10 0 0 0 12 22Z" fill="#34A853" />
      <path d="M6.41 13.91A6.02 6.02 0 0 1 6.41 10.1V7.52H2.98a10 10 0 0 0 0 12.78l3.43-2.58Z" fill="#FBBC05" />
      <path d="M12 6.04c1.47 0 2.79.5 3.83 1.5l2.88-2.88A9.96 9.96 0 0 0 12 2 10 10 0 0 0 2.98 7.52l3.43 2.58C7.2 7.8 9.4 6.04 12 6.04Z" fill="#EA4335" />
    </svg>
  );
}
