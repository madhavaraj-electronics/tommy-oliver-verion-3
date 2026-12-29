import type {
  Goal,
  Habit,
  Reminder,
  Responsibility,
  Routine,
  StudyActivity,
  Task,
  TaskRecurrence,
  TimeBlock,
} from '@/types';

const LOCAL_OWNER_KEY = 'workspace_local_user_id';

export function getWorkspaceOwnerId(): string {
  const existing = localStorage.getItem(LOCAL_OWNER_KEY);
  if (existing) return existing;
  const id = `local-${crypto.randomUUID()}`;
  localStorage.setItem(LOCAL_OWNER_KEY, id);
  return id;
}

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, (d || 1) + days);
  return toISODate(date);
}

export function addMonths(isoDate: string, months: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1 + months, d || 1);
  return toISODate(date);
}

export function nextDateForRecurrence(isoDate: string, recurrence: TaskRecurrence): string {
  const base = isoDate && /^\d{4}-\d{2}-\d{2}$/.test(isoDate) ? isoDate : toISODate(new Date());
  if (recurrence === 'daily') return addDays(base, 1);
  if (recurrence === 'weekly') return addDays(base, 7);
  if (recurrence === 'monthly') return addMonths(base, 1);
  return base;
}

export function getWeekStart(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, (m || 1) - 1, d || 1);
  const day = date.getDay(); // 0 = Sun, 1 = Mon
  const offset = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + offset);
  return toISODate(date);
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return 'No due date';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const today = toISODate(new Date());
  if (isoDate === today) return 'Today';
  if (isoDate === addDays(today, 1)) return 'Tomorrow';
  if (isoDate === addDays(today, -1)) return 'Yesterday';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function minutesToTime(totalMinutes: number): string {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMinutes)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatTime12h(hhmm: string): string {
  if (!hhmm || !hhmm.includes(':')) return hhmm;
  const [rawH, rawM] = hhmm.split(':').map(Number);
  if (Number.isNaN(rawH) || Number.isNaN(rawM)) return hhmm;
  const period = rawH >= 12 ? 'PM' : 'AM';
  const hour12 = rawH % 12 === 0 ? 12 : rawH % 12;
  return `${hour12}:${String(rawM).padStart(2, '0')} ${period}`;
}

export function blockDurationMinutes(block: Pick<TimeBlock, 'startTime' | 'endTime'>): number {
  return Math.max(0, timeToMinutes(block.endTime) - timeToMinutes(block.startTime));
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`;
}

export function findOverlaps(blocks: TimeBlock[]): Set<string> {
  const overlapping = new Set<string>();
  const byDate = new Map<string, TimeBlock[]>();
  for (const block of blocks) {
    const list = byDate.get(block.date) ?? [];
    list.push(block);
    byDate.set(block.date, list);
  }
  byDate.forEach((dayBlocks) => {
    const sorted = [...dayBlocks].sort(
      (a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
    );
    for (let i = 0; i < sorted.length; i++) {
      for (let j = i + 1; j < sorted.length; j++) {
        if (timeToMinutes(sorted[j].startTime) < timeToMinutes(sorted[i].endTime)) {
          overlapping.add(sorted[i].id);
          overlapping.add(sorted[j].id);
        } else {
          break;
        }
      }
    }
  });
  return overlapping;
}

export function findNextOpenSlot(
  blocks: TimeBlock[],
  date: string,
  durationMinutes: number
): { startTime: string; endTime: string } {
  const dayBlocks = blocks
    .filter((b) => b.date === date)
    .sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  let cursor = 9 * 60; // 09:00 default
  const dayEnd = 21 * 60;

  for (const block of dayBlocks) {
    const bStart = timeToMinutes(block.startTime);
    const bEnd = timeToMinutes(block.endTime);
    if (cursor + durationMinutes <= bStart) {
      return {
        startTime: minutesToTime(cursor),
        endTime: minutesToTime(cursor + durationMinutes),
      };
    }
    if (bEnd > cursor) {
      cursor = bEnd + 15; // 15m breathing buffer
    }
  }

  const start = Math.min(cursor, dayEnd - Math.min(durationMinutes, 60));
  return {
    startTime: minutesToTime(start),
    endTime: minutesToTime(Math.min(22 * 60, start + durationMinutes)),
  };
}

export function readStoredList<T>(key: string, seedFactory: () => T[]): T[] {
  const raw = localStorage.getItem(key);
  if (!raw) {
    const seeded = seedFactory();
    localStorage.setItem(key, JSON.stringify(seeded));
    return seeded;
  }
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

export function writeStoredList<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

export function seedTasks(_ownerId: string): Task[] {
  void _ownerId;
  return [];
}

export function seedTimeBlocks(_ownerId: string): TimeBlock[] {
  void _ownerId;
  return [];
}

export function seedGoals(_ownerId: string): Goal[] {
  void _ownerId;
  return [];
}

export function formatGoalTarget(targetDate?: string, fallbackTarget?: string): string {
  if (targetDate && /^\d{4}-\d{2}-\d{2}$/.test(targetDate)) {
    const [y, m, d] = targetDate.split('-').map(Number);
    const date = new Date(y, (m || 1) - 1, d || 1);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  return fallbackTarget?.trim() || 'No target';
}

export function seedRoutines(ownerId: string): Routine[] {
  return [
    {
      id: 'rt1',
      userId: ownerId,
      name: 'Morning launch',
      timeOfDay: 'morning',
      startTime: '07:00',
      completedDays: 14,
      steps: [
        { id: 'rs1', label: 'Hydrate & sunlight (10 min)', done: true },
        { id: 'rs2', label: 'Review top 3 priorities', done: true },
        { id: 'rs3', label: 'No social media before deep work', done: false },
      ],
    },
    {
      id: 'rt2',
      userId: ownerId,
      name: 'Afternoon reset',
      timeOfDay: 'afternoon',
      startTime: '13:30',
      completedDays: 6,
      steps: [
        { id: 'rs4', label: '15-minute walk outside', done: false },
        { id: 'rs5', label: 'Inbox & quick replies batch', done: false },
      ],
    },
    {
      id: 'rt3',
      userId: ownerId,
      name: 'Evening wind-down',
      timeOfDay: 'evening',
      startTime: '21:30',
      completedDays: 9,
      steps: [
        { id: 'rs6', label: 'Plan tomorrow time blocks', done: false },
        { id: 'rs7', label: 'Read 20 pages', done: false },
        { id: 'rs8', label: 'Screens off by 22:30', done: false },
      ],
    },
  ];
}

export function seedStudyActivities(ownerId: string): StudyActivity[] {
  const today = toISODate(new Date());
  return [
    {
      id: 'sa1',
      userId: ownerId,
      subject: 'System Design',
      topic: 'Caching & rate limiting strategies',
      minutesTarget: 180,
      minutesDone: 90,
      status: 'in_progress',
      dueDate: addDays(today, 3),
      notes: 'Focus on token bucket vs sliding window trade-offs.',
    },
    {
      id: 'sa2',
      userId: ownerId,
      subject: 'UI Engineering',
      topic: 'Accessible dialogs & focus traps',
      minutesTarget: 120,
      minutesDone: 120,
      status: 'completed',
      dueDate: addDays(today, -1),
      notes: 'Finished notes and tested keyboard navigation.',
    },
    {
      id: 'sa3',
      userId: ownerId,
      subject: 'Spanish',
      topic: 'Past tense conversation drills',
      minutesTarget: 90,
      minutesDone: 30,
      status: 'planned',
      dueDate: addDays(today, 5),
      notes: 'Practice 15 minutes daily before dinner.',
    },
  ];
}

export function seedResponsibilities(ownerId: string): Responsibility[] {
  const today = toISODate(new Date());
  return [
    {
      id: 'resp1',
      userId: ownerId,
      title: 'Pay electricity & internet bills',
      area: 'finance',
      frequency: 'monthly',
      nextDue: addDays(today, 2),
      done: false,
      priority: 'high',
    },
    {
      id: 'resp2',
      userId: ownerId,
      title: 'Weekly grocery & meal prep',
      area: 'home',
      frequency: 'weekly',
      nextDue: addDays(today, 4),
      done: false,
      priority: 'medium',
    },
    {
      id: 'resp3',
      userId: ownerId,
      title: 'Call parents to catch up',
      area: 'family',
      frequency: 'weekly',
      nextDue: today,
      done: false,
      priority: 'high',
    },
    {
      id: 'resp4',
      userId: ownerId,
      title: 'Book annual dental check-up',
      area: 'health',
      frequency: 'once',
      nextDue: addDays(today, 6),
      done: false,
      priority: 'low',
    },
  ];
}

export function seedReminders(ownerId: string): Reminder[] {
  const today = toISODate(new Date());
  return [
    {
      id: 'rm1',
      userId: ownerId,
      title: 'Renew domain before auto-charge',
      date: today,
      time: '16:00',
      category: 'bill',
      completed: false,
    },
    {
      id: 'rm2',
      userId: ownerId,
      title: 'Review weekly goals & schedule',
      date: addDays(today, 2),
      time: '19:00',
      category: 'personal',
      completed: false,
    },
    {
      id: 'rm3',
      userId: ownerId,
      title: 'Submit study quiz notes',
      date: addDays(today, 1),
      time: '14:00',
      category: 'study',
      completed: false,
    },
  ];
}

export function seedHabits(ownerId: string): Habit[] {
  return [
    {
      id: 'h1',
      userId: ownerId,
      name: 'Morning run',
      description: 'At least 20 minutes outdoors',
      streak: 12,
      week: [true, true, false, true, true, true, false],
      category: 'Health',
    },
    {
      id: 'h2',
      userId: ownerId,
      name: 'Read 20 pages',
      description: 'Non-fiction or technical book',
      streak: 31,
      week: [true, true, true, true, true, true, true],
      category: 'Learning',
    },
    {
      id: 'h3',
      userId: ownerId,
      name: 'No phone before 9am',
      description: 'Protect morning focus',
      streak: 5,
      week: [true, false, true, true, true, false, false],
      category: 'Focus',
    },
    {
      id: 'h4',
      userId: ownerId,
      name: 'Evening journal',
      description: '3 wins + tomorrow priority',
      streak: 8,
      week: [true, true, true, false, true, true, false],
      category: 'Mindfulness',
    },
  ];
}
