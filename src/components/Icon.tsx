/** Simple hand-drawn line icons (no external assets, no stock imagery). */

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };
  switch (name) {
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-2.2 5.8L7 17l2.2-5.8L15 9Z" />
        </svg>
      );
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v14H6.5A2.5 2.5 0 0 0 4 19.5v-14Z" />
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20v4H6.5A2.5 2.5 0 0 1 4 19.5Z" />
        </svg>
      );
    case 'ear':
      return (
        <svg {...common}>
          <path d="M7 9a5 5 0 0 1 10 0c0 2.5-2 3.5-3 5-.8 1.2-.5 2.5-1.5 3.5a2.5 2.5 0 0 1-3.7-3" />
          <path d="M10.5 9a1.5 1.5 0 0 1 3 0" />
        </svg>
      );
    case 'sound':
      return (
        <svg {...common}>
          <path d="M4 10v4h3l4 3V7L7 10H4Z" />
          <path d="M15 9.5a4 4 0 0 1 0 5" />
          <path d="M17.5 7a7 7 0 0 1 0 10" />
        </svg>
      );
    case 'face':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 10h.01M15 10h.01" />
          <path d="M8.5 15.5c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2" />
          <path d="M12 3.5v17" strokeDasharray="2 3" />
        </svg>
      );
    case 'balance':
      return (
        <svg {...common}>
          <path d="M12 4v16" />
          <path d="M5 8h14" />
          <path d="M5 8 2.5 14h5L5 8Z" />
          <path d="M19 8l-2.5 6h5L19 8Z" />
          <path d="M8 20h8" />
        </svg>
      );
    case 'brain':
      return (
        <svg {...common}>
          <path d="M9 4a2.5 2.5 0 0 0-2.5 2.5v.3A2.5 2.5 0 0 0 4.5 9c0 .8.4 1.6 1 2a2.5 2.5 0 0 0 1.5 4.3V17A2.5 2.5 0 0 0 9.5 19.5 2.5 2.5 0 0 0 12 17V6.5A2.5 2.5 0 0 0 9.5 4H9Z" />
          <path d="M15 4a2.5 2.5 0 0 1 2.5 2.5v.3A2.5 2.5 0 0 1 19.5 9c0 .8-.4 1.6-1 2a2.5 2.5 0 0 1-1.5 4.3V17a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 17 17V6.5A2.5 2.5 0 0 1 14.5 4H15Z" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5V4a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 4v.5" />
          <path d="M8.5 10h7M8.5 14h5" />
        </svg>
      );
    case 'document':
      return (
        <svg {...common}>
          <path d="M6 3.5h8L19 8v12.5H6V3.5Z" />
          <path d="M14 3.5V8h5" />
          <path d="M9 12h6M9 15.5h6" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7 3.5C19 15.6 12 20 12 20Z" />
        </svg>
      );
    case 'search':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      );
    case 'warning':
      return (
        <svg {...common}>
          <path d="M12 4 2.8 19.5h18.4L12 4Z" />
          <path d="M12 10v4.5M12 17h.01" />
        </svg>
      );
    case 'tracker':
      return (
        <svg {...common}>
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="m7 15 3.5-4 3 2.5L18 8" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
