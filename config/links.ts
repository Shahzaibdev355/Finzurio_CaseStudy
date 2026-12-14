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
  liveDemo: { label: 'Live Demo', href: null, placeholder: 'URL TBD' },
  github: { label: 'GitHub Repository', href: null, placeholder: 'URL TBD' },
  contact: { label: 'Contact', href: null, placeholder: 'Address TBD' },
} satisfies Record<string, ProjectLink>
