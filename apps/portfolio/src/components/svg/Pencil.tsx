import { type SVGProps } from "react";

/** Pencil icon (stroke-based); takes its colour from `currentColor`. */
export const Pencil = ({
  width = 24,
  height = 24,
  ...rest
}: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      <path d="M4 20l1.2-4.7L16.6 3.9a2.1 2.1 0 0 1 3 3L8.2 18.3 4 20z" />
      <path d="m14.5 6 3 3" />
    </svg>
  );
};
