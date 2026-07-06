import React from 'react';

export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  return (
    <div className="min-h-screen bg-[#f7f1e8] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#e6dfd6] bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2D2422] text-white">
            {Icon ? <Icon className="h-5 w-5" /> : null}
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-[#2D2422]">{title}</h1>
          {subtitle ? <p className="mt-2 text-sm text-[#7a716b]">{subtitle}</p> : null}
        </div>
        <div className="mt-6">{children}</div>
        {footer ? <div className="mt-6 text-center text-sm text-[#7a716b]">{footer}</div> : null}
      </div>
    </div>
  );
}
