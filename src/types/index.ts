export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  pinned: boolean;
}

export interface NotesState {
  notes: Note[];
  activeNoteId: string | null;
}

export const STORAGE_KEY = 'quick-clip-notes';

export function createNote(partial?: Partial<Pick<Note, 'title' | 'content'>>): Note {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    title: partial?.title ?? '无标题',
    content: partial?.content ?? '',
    createdAt: now,
    updatedAt: now,
    pinned: false,
  };
}

export function deriveTitle(content: string): string {
  const firstLine = content.trim().split('\n')[0]?.trim() ?? '';
  if (!firstLine) return '无标题';
  return firstLine.length > 40 ? `${firstLine.slice(0, 40)}…` : firstLine;
}
