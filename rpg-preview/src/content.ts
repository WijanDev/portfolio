export const profile = {
  name: 'Wijan Ruiz Mok',
  role: 'Senior Software Engineer',
  status: 'Open to work',
  statusEs: 'Disponible para trabajar',
  site: 'wijan.dev',
  intro:
    'Construyo aplicaciones web full stack con foco en rendimiento, escalabilidad y mantenibilidad.',
  welcome:
    'Esta vista previa presenta el mismo contenido del portfolio como un menú de título: presentación, proyectos, blog, CV y contacto.',
} as const

export const contact = {
  github: {
    label: 'GitHub',
    text: 'https://github.com/WijanDev',
    url: 'https://github.com/WijanDev',
  },
  linkedin: {
    label: 'LinkedIn',
    text: 'https://linkedin.com/in/wijan-ruiz-mok',
    url: 'https://www.linkedin.com/in/wijan-ruiz-mok/',
  },
} as const

export const projects = [
  {
    id: 'toolbox',
    title: 'Toolbox',
    kind: 'Misión',
    description: 'A collection of tools for finances and developers.',
    descriptionEs: 'Una colección de herramientas para finanzas y desarrolladores.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Start'],
    live: 'https://toolbox.wijan.dev',
    github: 'https://github.com/WijanDev/toolbox',
  },
] as const

export const portfolioStack = [
  'React 19',
  'TanStack Start',
  'TanStack Router',
  'TypeScript',
  'Vite',
  'Tailwind CSS 4',
  'Nitro',
] as const

export type SectionId =
  | 'presentacion'
  | 'proyectos'
  | 'blog'
  | 'cv'
  | 'contacto'

export const menuItems: { id: SectionId; label: string; hint: string }[] = [
  { id: 'presentacion', label: 'Presentación', hint: 'Quién soy' },
  { id: 'proyectos', label: 'Proyectos', hint: 'Misiones e inventario' },
  { id: 'blog', label: 'Blog', hint: 'Diario de viaje' },
  { id: 'cv', label: 'CV', hint: 'Ficha de personaje' },
  { id: 'contacto', label: 'Contacto', hint: 'Enviar un mensaje' },
]
