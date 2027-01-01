import type { SVGProps } from "react";
type Name =
  | "arrow"
  | "diagonal"
  | "down"
  | "up"
  | "play"
  | "pause"
  | "close"
  | "idea"
  | "commerce"
  | "platform"
  | "marketing"
  | "shield"
  | "tech"
  | "network"
  | "file"
  | "mail"
  | "globe"
  | "menu";
const paths: Record<Name, React.ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6" />
      <path d="M7 6h11v11" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  up: (
    <>
      <path d="M12 20V5" />
      <path d="m6 11 6-6 6 6" />
    </>
  ),
  play: <path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  idea: (
    <>
      <path d="M9 18h6m-5 3h4M8 15c0-3-3-3-3-7a7 7 0 1 1 14 0c0 4-3 4-3 7z" />
      <path d="M12 15v-5l-2-2m2 2 2-2" />
    </>
  ),
  commerce: (
    <>
      <path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5" />
    </>
  ),
  platform: (
    <>
      <path d="m3 6 9-4 9 4-9 4zM3 12l9 4 9-4M3 18l9 4 9-4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2 3.5 5v6c0 5 3.3 8.6 8.5 11 5.2-2.4 8.5-6 8.5-11V5L12 2Z" />
      <path d="m8 11.5 2.7 2.7 5.4-5.4" />
    </>
  ),
  marketing: (
    <>
      <path d="M3 20h18M6 16v-4m6 4V8m6 8V4M4 9l6-4 5 1 5-4" />
    </>
  ),
  tech: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 2v4m6-4v4m-6 12v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4" cy="4" r="2" />
      <circle cx="20" cy="4" r="2" />
      <circle cx="4" cy="20" r="2" />
      <circle cx="20" cy="20" r="2" />
      <path d="m6 6 4 4m4 0 4-4M6 18l4-4m4 0 4 4" />
    </>
  ),
  file: (
    <>
      <path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c-6 7-6 11 0 18m0-18c6 7 6 11 0 18" />
    </>
  ),
  menu: (
    <>
      <path d="M4 8h16M4 16h16" />
    </>
  ),
};
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: Name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
