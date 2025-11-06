import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="250" height="50" viewBox="0 0 250 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <style>
        {`
          .logo-text-technologies {
            font-family: 'PT Sans', sans-serif;
            font-size: 16px;
            font-weight: 400;
          }
        `}
      </style>
      <rect width="250" height="30" fill="#4B0082" />
      <text x="10" y="20" fontFamily="'Space Grotesk', sans-serif" fontSize="18" fontWeight="bold" fill="white">
        ENTER
        <tspan fill="#32CD32">.
          <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" />
        </tspan>
      </text>
      <path d="M100 12 L110 12 L110 22 L100 22 Z" stroke="#FF8C00" strokeWidth="2" fill="none">
        <animateTransform attributeName="transform" type="rotate" from="0 105 17" to="360 105 17" dur="5s" repeatCount="indefinite" />
      </path>
      <text x="10" y="45" className="logo-text-technologies" fill="hsl(var(--foreground))">
        Technologies Ltd.
      </text>
    </svg>
  );
}
