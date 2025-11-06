import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  // Using an SVG representation of the provided logo to avoid storing images.
  return (
    <svg width="204" height="60" viewBox="0 0 204 60" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g>
        <rect x="0" y="0" width="204" height="34" fill="#4B0082" />
        <text
          x="8"
          y="24"
          fontFamily="Arial, sans-serif"
          fontSize="24"
          fontWeight="bold"
          fill="#32CD32"
          style={{ letterSpacing: '0.05em' }}
        >
          ENTER
        </text>
        <path d="M170 26 L170 12 L125 12" stroke="#FF8C00" strokeWidth="3" fill="none" />
        <path d="M125 12 L130 17 M125 12 L130 7" stroke="#FF8C00" strokeWidth="3" fill="none" />
        <text
          x="0"
          y="54"
          fontFamily="Arial, sans-serif"
          fontSize="20"
          fontWeight="bold"
          fill="#4B0082"
        >
          Technologies Ltd.
        </text>
      </g>
    </svg>
  );
}