import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="200" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <style>
        {`
          .logo-text-enter {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 24px;
            font-weight: 700;
          }
          .logo-text-tech {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 24px;
            font-weight: 500;
          }
        `}
      </style>
      <text x="0" y="28" className="logo-text-enter" fill="hsl(var(--primary))">
        Enter
      </text>
      <text x="75" y="28" className="logo-text-tech" fill="hsl(var(--foreground))">
        Tech
      </text>
      <rect x="70" y="32" width="60" height="2" fill="hsl(var(--accent))" />
    </svg>
  );
}
