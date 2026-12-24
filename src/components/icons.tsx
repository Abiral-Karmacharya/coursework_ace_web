import type { ProductId } from "@/data/site";
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      width={24}
      height={24}
      {...props}
    >
      {children}
    </svg>
  );
}

/** ACE: dashboard with panels. */
export function AceIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11M12.5 13h5M12.5 16.5h3" />
    </Svg>
  );
}

/** Marshal: stacked processes with a play/stop indicator. */
export function MarshalIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4" width="18" height="5" rx="1.5" />
      <rect x="3" y="15" width="18" height="5" rx="1.5" />
      <path d="M7 6.5h.01M7 17.5h.01M12 9v6M10 13l2 2 2-2" />
    </Svg>
  );
}

/** Harbinger: radar sweep. */
export function HarbingerIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12l6-6" />
      <circle cx="15.5" cy="15" r="0.9" fill="currentColor" stroke="none" />
    </Svg>
  );
}

/** Jester: checklist against a document. */
export function JesterIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M15 3v4h4M9 12l1.5 1.5L13 11M9 17h6" />
    </Svg>
  );
}

/** Styx: a connection held in a slow loop. */
export function StyxIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 12h4" />
      <path d="M7 12c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5c-1.7 0-3-1.3-3-3s1.3-3 3-3 1.5.7 1.5 1.5" />
      <path d="M17 12h4" strokeDasharray="1.5 2" />
    </Svg>
  );
}

const productIcons: Record<ProductId, (props: IconProps) => React.JSX.Element> = {
  ace: AceIcon,
  marshal: MarshalIcon,
  harbinger: HarbingerIcon,
  jester: JesterIcon,
  styx: StyxIcon,
};

export function ProductIcon({ id, ...props }: IconProps & { id: ProductId }) {
  const Icon = productIcons[id];
  return <Icon {...props} />;
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M7 12h10" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </Svg>
  );
}

export function ServerIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4" width="17" height="7" rx="1.5" />
      <rect x="3.5" y="13" width="17" height="7" rx="1.5" />
      <path d="M7.5 7.5h.01M7.5 16.5h.01M11 7.5h5M11 16.5h5" />
    </Svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}
