
import React from 'react';

export const TreeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
      d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H19a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" 
    />
     <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 11v6m3-3h-6"
     />
  </svg>
);