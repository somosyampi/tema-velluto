import type { ReactNode } from 'react'

const svg = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const

export const NETWORKS: Record<string, { label: string; icon: ReactNode }> = {
  instagram: {
    label: 'Instagram',
    icon: (
      <svg {...svg}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
      </svg>
    ),
  },
  facebook: {
    label: 'Facebook',
    icon: (
      <svg {...svg}>
        <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4a19 19 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.5V21" />
      </svg>
    ),
  },
  tiktok: {
    label: 'TikTok',
    icon: (
      <svg {...svg}>
        <path d="M14 3.5v11.2a3.3 3.3 0 1 1-3.3-3.3M14 3.5c.4 2.6 2.1 4.2 4.8 4.5" />
      </svg>
    ),
  },
  youtube: {
    label: 'YouTube',
    icon: (
      <svg {...svg}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10.5 9.3 4.3 2.7-4.3 2.7z" fill="currentColor" />
      </svg>
    ),
  },
  pinterest: {
    label: 'Pinterest',
    icon: (
      <svg {...svg}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M11.2 9.5c.7-1.6 3.7-1.5 3.9.6.2 2.2-1.4 3.9-3 3.4-.8-.3-1-1.1-.8-1.8M11.3 11.7 9.8 18.6" />
      </svg>
    ),
  },
  twitter: {
    label: 'X',
    icon: (
      <svg {...svg}>
        <path d="m4.5 4.5 15 15M19.5 4.5l-6.2 6.6M10.7 12.9l-6.2 6.6" />
      </svg>
    ),
  },
}
