/**
 * Central project links. Replace `href: null` with the real URL once it exists.
 * A null href renders as a clearly marked, non-clickable placeholder.
 */
export type ProjectLink = {
  label: string
  href: string | null
  placeholder: string
}

export const projectLinks = {
  liveDemo: {
     label: 'Live Demo', 
     href: 'https://finzurio-dashboard.vercel.app/', 
     placeholder: 'URL TBD' },
  github: {
    label: 'GitHub Repository',
    href: 'https://github.com/Shahzaibdev355/finzurio-dashboard',
    placeholder: 'URL TBD',
  },
  contact: {
    label: 'Contact',
    href: 'mailto:contact@shahzaib.codes',
    placeholder: 'Address TBD',
  },
} satisfies Record<string, ProjectLink>