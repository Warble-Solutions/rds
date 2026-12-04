import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

const strokeBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function HomeHeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

export function ScaleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M12 3v18M7 21h10" />
      <path d="M5 7l7-3 7 3" />
      <path d="M3 7h4l-2 5a2.5 2.5 0 01-2 0z" />
      <path d="M17 7h4l-2 5a2.5 2.5 0 01-2 0z" />
    </svg>
  );
}

export function HeartShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M12 20s-7-4.4-9.5-9C.7 7.4 2.5 4 6 4c2 0 3.4 1 4.5 2.5C11.6 5 13 4 15 4c3.5 0 5.3 3.4 3.5 7-2.5 4.6-9.5 9-9.5 9z" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M4 21V9l8-6 8 6v12" />
      <path d="M9 21v-7h6v7" />
      <path d="M4 21h16" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17.5" cy="8.5" r="2.6" />
      <path d="M15.5 14.2c2.7.4 4.8 2.7 5 5.8" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2" />
      <path d="M3 13h18" />
    </svg>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-2 6-4 2 2-6z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M5 4h4l1.5 4.5-2 1.5a12 12 0 006 6l1.5-2L20 15v4a2 2 0 01-2 2C10.8 21 3 13.2 3 6a2 2 0 012-2z" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

export function FlagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M5 21V4" />
      <path d="M5 5c2-1.5 4-1.5 6 0s4 1.5 6 0v9c-2 1.5-4 1.5-6 0s-4-1.5-6 0z" />
    </svg>
  );
}

export function PlantIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M12 22v-9" />
      <path d="M12 13c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6z" />
      <path d="M12 10c0-3 2-5.5 5-5.5 0 3-2 5.5-5 5.5z" />
    </svg>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function HeartHandIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M3 13h4l3 2h5a1.5 1.5 0 000-3h-3l-3-1H4" />
      <path d="M3 12v6" />
      <path d="M14 8s-2-1.5-2-3.2C12 3.3 13.1 2 14.5 2c.8 0 1.5.4 1.9 1 .4-.6 1.1-1 1.9-1C19.9 2 21 3.3 21 4.8 21 6.5 19 8 17 9.2z" />
    </svg>
  );
}

export function BookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" />
      <path d="M4 20.5V5.5" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 19l-7-7 7-7" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

export function ExternalLinkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...strokeBase} {...props}>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14L21 3" />
    </svg>
  );
}

export function DynamicIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case 'building':
      return <BuildingIcon className={className} />;
    case 'users':
      return <UsersIcon className={className} />;
    case 'heartShield':
      return <HeartShieldIcon className={className} />;
    case 'briefcase':
      return <BriefcaseIcon className={className} />;
    case 'scale':
      return <ScaleIcon className={className} />;
    case 'compass':
      return <CompassIcon className={className} />;
    case 'flag':
      return <FlagIcon className={className} />;
    case 'plant':
      return <PlantIcon className={className} />;
    case 'heartHand':
      return <HeartHandIcon className={className} />;
    case 'homeHeart':
      return <HomeHeartIcon className={className} />;
    case 'book':
      return <BookIcon className={className} />;
    default:
      return <HeartHandIcon className={className} />;
  }
}
