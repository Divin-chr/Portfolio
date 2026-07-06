/**
 * Edit your links and projects here — everything on the site reads from this file.
 *
 *  SOCIALS  → replace the placeholder handles/URLs with your real ones.
 *  PROJECTS → set `repo` to each GitHub URL, and drop a matching image in
 *             /public/projects/  (see `image` path). See PICTURES.md for details.
 */

export type Social = { label: string; url: string }
export type Project = {
  no: string
  title: string
  tag: string
  year: string
  repo: string
  /** file placed in /public/projects/ — referenced from the site root as /projects/... */
  image: string
}

// TODO: replace placeholder handles with your real profiles
export const SOCIALS: Social[] = [
  { label: 'GitHub', url: 'https://github.com/Divin-chr' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/telimbere-divin-389302323' },
  { label: 'X / Twitter', url: 'https://x.com/TelimbereD45874' },
  { label: 'Instagram', url: 'https://instagram.com/divin_chrift35' },
]

export const EMAIL = 'telimberedivin@gmail.com'

// technologies you work with — shown in the animated Stack marquee.
// `icon` points at a bundled brand SVG in /public/stack/
export type Tech = { name: string; icon: string }
export const STACK: Tech[] = [
  { name: 'Python', icon: '/stack/python.svg' },
  { name: 'Next.js', icon: '/stack/nextjs.svg' },
  { name: 'React', icon: '/stack/react.svg' },
  { name: 'Vercel', icon: '/stack/vercel.svg' },
  { name: 'Render', icon: '/stack/render.svg' },
  { name: 'Git', icon: '/stack/git.svg' },
  { name: 'Docker', icon: '/stack/docker.svg' },
  { name: 'C++', icon: '/stack/cpp.svg' },
  { name: 'Java', icon: '/stack/java.svg' },
  { name: 'Neon', icon: '/stack/neon.svg' },
  { name: 'Oracle', icon: '/stack/oracle.svg' },
]

// TODO: point `repo` at your real repositories and add images to /public/projects/
export const PROJECTS: Project[] = [
  { no: '01', title: 'Rock Paper Scissors',    tag: 'First git project exploration', year: '2025', repo: 'https://github.com/Divin-chr/rock-paper-scisors',    image: '/projects/helix.jpg' },
  { no: '02', title: 'Citadel', tag: 'First docker CI/CD in practice',     year: '2026', repo: 'https://github.com/Divin-chr/citadel_bot--5.0', image: '/projects/nocturne.jpg' },
  { no: '03', title: 'Writeflow', tag: 'AI project trial',       year: '2026', repo: 'https://github.com/Divin-chr/writeflow', image: '/projects/field-kit.jpg' },
  { no: '04', title: 'Signal',   tag: 'Quant project trial',      year: '2026', repo: 'https://github.com/Divin-chr/citadel_bot--xauusd',   image: '/projects/signal.jpg' },
]
