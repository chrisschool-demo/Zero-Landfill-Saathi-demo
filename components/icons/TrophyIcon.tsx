
import React from 'react';

export const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
      d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" 
    />
     <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" transform="scale(0.8) translate(3,3)"
      />
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="M19 11a7 7 0 11-14 0 7 7 0 0114 0z"
       />
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-2m0 0V5m0 14H8m4 0h4M5 11h14"/>
  </svg>
);