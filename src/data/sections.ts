export const sections = [
  { id: 'work', label: 'Work' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact' },
] as const

export const sectionIds = sections.map((section) => section.id)
