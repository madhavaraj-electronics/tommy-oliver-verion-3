import type {
  ActivityItem,
  CalendarEvent,
  ChatMessage,
  Goal,
  Habit,
  Note,
  Project,
  Task,
} from '@/types';

export const sampleProjects: Project[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    description: 'Full redesign of the marketing site with a new brand system.',
    status: 'active',
    priority: 'high',
    category: 'Design',
    color: '#4FD1C5',
    progress: 68,
    dueDate: '2027-02-14',
    taskCount: { done: 17, total: 25 },
    createdAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-12-28T14:30:00.000Z',
  },
  {
    id: 'p2',
    name: 'Mobile App MVP',
    description: 'First version of the iOS app covering the core flow only.',
    status: 'active',
    priority: 'urgent',
    category: 'Engineering',
    color: '#63B3ED',
    progress: 35,
    dueDate: '2027-03-03',
    taskCount: { done: 7, total: 20 },
    createdAt: '2026-11-18T10:15:00.000Z',
    updatedAt: '2026-12-27T16:45:00.000Z',
  },
  {
    id: 'p3',
    name: 'Q1 Content Plan',
    description: 'Editorial calendar, article drafts and newsletter setup.',
    status: 'planning',
    priority: 'medium',
    category: 'Marketing',
    color: '#F6AD55',
    progress: 10,
    dueDate: '2027-01-31',
    taskCount: { done: 2, total: 12 },
    createdAt: '2026-12-02T08:00:00.000Z',
    updatedAt: '2026-12-22T11:20:00.000Z',
  },
  {
    id: 'p4',
    name: 'Home Office Setup',
    description: 'New desk, lighting and acoustic panels for the studio room.',
    status: 'paused',
    priority: 'low',
    category: 'Personal',
    color: '#F687B3',
    progress: 50,
    dueDate: '2027-03-20',
    taskCount: { done: 3, total: 6 },
    createdAt: '2026-10-20T12:00:00.000Z',
    updatedAt: '2026-12-12T18:00:00.000Z',
  },
  {
    id: 'p5',
    name: 'Personal Finance Audit',
    description: 'Review subscriptions, savings rate and investment mix.',
    status: 'done',
    priority: 'medium',
    category: 'Finance',
    color: '#68D391',
    progress: 100,
    dueDate: '2026-12-18',
    taskCount: { done: 9, total: 9 },
    createdAt: '2026-11-01T09:30:00.000Z',
    updatedAt: '2026-12-18T17:10:00.000Z',
  },
];

export const sampleTasks: Task[] = [
  { id: 't1', title: 'Review hero section copy', description: '', projectId: 'p1', status: 'todo', done: false, priority: 'high', dueDate: '2026-12-29', estimatedMinutes: 60, recurrence: 'none', tags: ['design'], subtasks: [] },
  { id: 't2', title: 'Send invoice to client', description: '', projectId: 'p1', status: 'todo', done: false, priority: 'high', dueDate: '2026-12-29', estimatedMinutes: 30, recurrence: 'monthly', tags: ['admin'], subtasks: [] },
  { id: 't3', title: 'Fix mobile navigation overlap', description: '', projectId: 'p2', status: 'todo', done: false, priority: 'medium', dueDate: '2026-12-30', estimatedMinutes: 60, recurrence: 'none', tags: ['dev'], subtasks: [] },
  { id: 't4', title: 'Draft Q1 article outline', description: '', projectId: 'p3', status: 'todo', done: false, priority: 'medium', dueDate: '2026-12-31', estimatedMinutes: 60, recurrence: 'weekly', tags: ['writing'], subtasks: [] },
  { id: 't5', title: 'Compare desk standing converters', description: '', projectId: 'p4', status: 'todo', done: false, priority: 'low', dueDate: '2027-01-01', estimatedMinutes: 30, recurrence: 'none', tags: ['shopping'], subtasks: [] },
  { id: 't6', title: 'Update design tokens in Figma', description: '', projectId: 'p1', status: 'todo', done: false, priority: 'medium', dueDate: '2027-01-02', estimatedMinutes: 45, recurrence: 'none', tags: ['design'], subtasks: [] },
  { id: 't7', title: 'Book dentist appointment', description: '', projectId: 'p2', status: 'todo', done: false, priority: 'low', dueDate: '2027-01-02', estimatedMinutes: 15, recurrence: 'none', tags: ['health'], subtasks: [] },
  { id: 't8', title: 'Set up analytics events', description: '', projectId: 'p2', status: 'done', done: true, priority: 'medium', dueDate: '2026-12-28', estimatedMinutes: 60, recurrence: 'none', tags: ['dev'], subtasks: [] },
  { id: 't9', title: 'Archive old project files', description: '', projectId: 'p5', status: 'done', done: true, priority: 'low', dueDate: '2026-12-27', estimatedMinutes: 30, recurrence: 'none', tags: ['admin'], subtasks: [] },
];

export const sampleNotes: Note[] = [
  {
    id: 'n1',
    title: 'Monday planning',
    body: 'Big three for the week: ship the hero section, close the invoice thread, and outline the first Q1 article. Keep mornings for deep work, afternoons for calls.',
    category: 'Planning',
    tag: 'Planning',
    projectId: '',
    tags: ['planning'],
    pinned: false,
    updatedAt: 'Today, 8:12 AM',
  },
  {
    id: 'n2',
    title: 'Client call — redesign scope',
    body: 'They want to keep the current logo but refresh everything else. Timeline is firm for mid-February. Next step: send the revised milestone plan by Wednesday.',
    category: 'Work',
    tag: 'Work',
    projectId: 'p1',
    tags: ['meeting'],
    pinned: false,
    updatedAt: 'Yesterday, 4:40 PM',
  },
  {
    id: 'n3',
    title: 'Reading notes — Deep Work',
    body: 'Chapter 3 resonates: schedule focus blocks the night before. Try two 90-minute blocks daily and protect them like meetings.',
    category: 'Ideas',
    tag: 'Ideas',
    projectId: '',
    tags: ['reading'],
    pinned: false,
    updatedAt: 'Dec 27',
  },
];

export const sampleGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Run a half marathon',
    description: 'Race in April. Build up the long run by 1 km per week.',
    progress: 42,
    target: 'Apr 2026',
    status: 'active',
    milestones: [
      { id: 'gm1', label: 'Run 10 km without stopping', done: true },
      { id: 'gm2', label: 'Run 15 km without stopping', done: false },
      { id: 'gm3', label: 'Complete a test half', done: false },
    ],
  },
  {
    id: 'g2',
    title: 'Launch mobile app MVP',
    description: 'Ship to TestFlight with the core flow stable and crash-free.',
    progress: 35,
    target: 'Mar 2026',
    status: 'active',
    milestones: [
      { id: 'gm4', label: 'Core flow prototype', done: true },
      { id: 'gm5', label: 'Beta build on TestFlight', done: false },
    ],
  },
  {
    id: 'g3',
    title: 'Save 3-month emergency fund',
    description: 'Move a fixed amount on payday, automatically.',
    progress: 72,
    target: 'Jun 2026',
    status: 'active',
    milestones: [
      { id: 'gm6', label: '1 month saved', done: true },
      { id: 'gm7', label: '2 months saved', done: true },
      { id: 'gm8', label: '3 months saved', done: false },
    ],
  },
];

export const sampleHabits: Habit[] = [
  { id: 'h1', name: 'Morning run', streak: 12, week: [true, true, false, true, true, true, false] },
  { id: 'h2', name: 'Read 20 pages', streak: 31, week: [true, true, true, true, true, true, true] },
  { id: 'h3', name: 'No phone before 9am', streak: 5, week: [true, false, true, true, true, false, false] },
  { id: 'h4', name: 'Evening journal', streak: 8, week: [true, true, true, false, true, true, false] },
];

export const sampleEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Client sync — redesign', day: 1, month: 'JAN', time: '10:00', kind: 'work' },
  { id: 'e2', title: 'Gym — upper body', day: 1, month: 'JAN', time: '18:30', kind: 'health' },
  { id: 'e3', title: 'Draft article outline', day: 2, month: 'JAN', time: '09:00', kind: 'work' },
  { id: 'e4', title: 'Dinner with Sam', day: 2, month: 'JAN', time: '19:00', kind: 'personal' },
  { id: 'e5', title: 'Design review call', day: 4, month: 'JAN', time: '14:00', kind: 'work' },
  { id: 'e6', title: 'Long run — 12 km', day: 5, month: 'JAN', time: '08:00', kind: 'health' },
  { id: 'e7', title: 'Budget check-in', day: 7, month: 'JAN', time: '20:00', kind: 'personal' },
];

export const sampleChat: ChatMessage[] = [
  { id: 'c1', role: 'user', text: 'What should I focus on today?' },
  {
    id: 'c2',
    role: 'assistant',
    text: 'You have 3 tasks due today. The two high-priority ones are “Review hero section copy” and “Send invoice to client” — both on Website Redesign. I would start with the invoice since it takes 10 minutes and unblocks billing, then move to deep work on the hero copy.',
  },
];

export const sampleActivity: ActivityItem[] = [
  { id: 'a1', text: 'Completed “Set up analytics events” on Mobile App MVP', time: '2h ago', icon: 'check' },
  { id: 'a2', text: 'Added note “Monday planning”', time: '5h ago', icon: 'note' },
  { id: 'a3', text: 'Milestone reached: 2 months saved', time: 'Yesterday', icon: 'target' },
  { id: 'a4', text: 'Asked the assistant to plan the week', time: 'Yesterday', icon: 'message' },
];

export const weeklyFocus = [
  { day: 'Mon', hours: 4.5 },
  { day: 'Tue', hours: 6 },
  { day: 'Wed', hours: 5.5 },
  { day: 'Thu', hours: 3.5 },
  { day: 'Fri', hours: 6.5 },
  { day: 'Sat', hours: 2 },
  { day: 'Sun', hours: 1.5 },
];
