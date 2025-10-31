
import React from 'react';

export const SeedlingIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-6 w-6" 
    fill="none" 
    viewBox="0 0 24 24" 
    stroke="currentColor" 
    strokeWidth={2}
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 4v1m0 0v1m0-1a2.5 2.5 0 00-5 0v1m5-1a2.5 2.5 0 015 0v1m-7.5-3a7.5 7.5 0 00-5 13.5h15a7.5 7.5 0 00-5-13.5z" 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 14v6m-3-3h6" 
    />
  </svg>
);