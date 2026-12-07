import React from 'react';

interface DuodotLogoProps {
  collapsed?: boolean;
}

export const DuodotLogo: React.FC<DuodotLogoProps> = ({ collapsed = false }) => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="9" fill="#5538EE" />
        <circle cx="11.5" cy="17.5" r="4.25" fill="#FFFFFF" />
        <circle cx="20.5" cy="14.5" r="4.25" fill="#C4B5FD" />
        <path
          d="M14.7 16.4L17.3 15.6"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      {!collapsed && (
        <span className="text-[18px] font-bold tracking-tight text-white whitespace-nowrap">
          Duodot
        </span>
      )}
    </div>
  );
};
