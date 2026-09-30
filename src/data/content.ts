export type Project = {
  id: string; year: string; title: string; description: string; stack: string[]; status: string
  problem: string; idea: string; hardPart: string; build: string; result: string
}

// Replace these illustrative records with verified project details before publishing.
export const projects: Project[] = [
  { id: '001', year: '2026', title: 'FIELDNOTES', description: 'A quieter way to collect fragments of research and turn them into a useful body of work.', stack: ['React', 'TypeScript', 'SQLite'], status: 'CONCEPT BUILD', problem: 'Useful research arrives as scattered fragments: links, quotes, loose observations and half formed connections.', idea: 'Treat a research archive as a working surface. Capture quickly, then give relationships room to emerge.', hardPart: 'Keeping capture lightweight while making the growing collection feel structured and navigable.', build: 'A local first interface with typed records, flexible collections and a deliberately small set of actions.', result: 'A concept build exploring the space between a bookmark and a personal knowledge base.' },
  { id: '002', year: '2025', title: 'COMMON GROUND', description: 'An interface study for making neighbourhood energy data legible at street scale.', stack: ['TypeScript', 'D3', 'Open data'], status: 'RESEARCH STUDY', problem: 'Energy data is usually presented at a scale that makes its local context hard to read.', idea: 'Bring the view closer to the block, using familiar geography as the frame for comparison.', hardPart: 'Communicating uncertainty without flattening the story into a single score.', build: 'A map led prototype that layers building context with plain language annotations.', result: 'A research study into how civic data can become more useful in everyday decisions.' },
  { id: '003', year: '2024', title: 'LOOP / 03', description: 'A small scheduling system that treats recurring work as a sequence, not a checklist.', stack: ['React', 'CSS', 'Interaction'], status: 'INTERACTION STUDY', problem: 'Recurring tasks are often represented as static checklists, detached from the rhythm they create.', idea: 'Make the next occurrence the primary object, with history visible but out of the way.', hardPart: 'Designing a progression model that feels clear without adding a calendar’s weight.', build: 'A focused interaction prototype with recurrence rules and a compact history view.', result: 'A small interface study in time, repetition and the shape of a useful routine.' },
]

export const experiments = [
  { id: 'EXP-014', type: 'INTERACTION EXPERIMENT', title: 'A more tactile filter', status: 'EXPLORING', detail: 'Testing filters as a sequence of explicit choices instead of a drawer of hidden controls.' },
  { id: 'EXP-015', type: 'MOTION STUDY', title: 'Transitions with a reason', status: 'PROTOTYPE', detail: 'A study of transitions that preserve context as a view changes, without slowing the task down.' },
  { id: 'EXP-016', type: 'AI INTERFACE', title: 'Making uncertainty visible', status: 'RESEARCH', detail: 'Sketching ways to show the source and confidence of generated suggestions in the interface itself.' },
]

export const entries = [
  { date: '30.09.26', title: 'REVISITED THE PROJECT INDEX', why: 'The first pass put too much emphasis on taxonomy.', changed: 'Adjusted the record hierarchy and gave project narratives more room.' },
  { date: '28.09.26', title: 'TESTED A NARROWER READING WIDTH', why: 'Long descriptions became difficult to scan on large displays.', changed: 'Moved supporting copy into a dedicated measure and clarified the page rhythm.' },
  { date: '25.09.26', title: 'STARTED A MOTION STUDY', why: 'The interface needed feedback without constant movement.', changed: 'Prototyped a small set of state changes around navigation and disclosure.' },
  { date: '21.09.26', title: 'MAPPED THE CONTENT MODEL', why: 'Work, experiments and notes were overlapping.', changed: 'Separated shipped work records from open ended lab notes.' },
]

export const systems = [
  { name: 'React', group: 'INTERFACE', note: 'Component architecture, interaction state and data driven views.' },
  { name: 'Angular', group: 'INTERFACE', note: 'Structured applications with explicit boundaries and maintainable patterns.' },
  { name: 'TypeScript', group: 'INTERFACE', note: 'Typed interfaces and predictable data shapes across an application.' },
  { name: 'CSS / SCSS', group: 'INTERFACE', note: 'Responsive layout systems, design tokens and intentional motion.' },
  { name: 'Node.js', group: 'APPLICATION', note: 'Service logic, integrations and practical application infrastructure.' },
  { name: 'APIs', group: 'APPLICATION', note: 'Clear contracts between products, services and data.' },
  { name: 'MongoDB', group: 'DATA', note: 'Document shaped data models for evolving product needs.' },
  { name: 'SQL', group: 'DATA', note: 'Relational models and queries that keep information accountable.' },
  { name: 'LLM workflows', group: 'RESEARCH', note: 'Prototyping useful model interactions with explicit human review.' },
]
