export type TechGroup = {
  icon: 'code' | 'monitor' | 'server' | 'wrench'
  category: string
  items: string[]
}

export const techStack: TechGroup[] = [
  { icon: 'code', category: 'Language', items: ['JavaScript', 'TypeScript', 'Python'] },
  { icon: 'monitor', category: 'Frontend', items: ['HTML', 'CSS', 'Tailwind CSS', 'React', 'Electron'] },
  { icon: 'server', category: 'Backend', items: ['Django', 'Flask'] },
  { icon: 'wrench', category: 'Tools', items: ['Git', 'GitHub', 'Vite', 'VS Code'] },
]
