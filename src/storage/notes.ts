import {
  STORAGE_KEY,
  createNote,
  deriveTitle,
  type Note,
  type NotesState,
} from '../types';

const DEFAULT_STATE: NotesState = {
  notes: [],
  activeNoteId: null,
};

async function readState(): Promise<NotesState> {
  const result = await chrome.storage.local.get(STORAGE_KEY);
  const stored = result[STORAGE_KEY] as NotesState | undefined;
  if (!stored?.notes?.length) {
    const initial = createNote({ title: '欢迎使用 Quick Clip', content: '在这里写下你的备忘…' });
    return { notes: [initial], activeNoteId: initial.id };
  }
  return stored;
}

async function writeState(state: NotesState): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEY]: state });
}

export async function getNotesState(): Promise<NotesState> {
  return readState();
}

export async function getActiveNote(): Promise<Note | null> {
  const state = await readState();
  if (!state.activeNoteId) return state.notes[0] ?? null;
  return state.notes.find((n) => n.id === state.activeNoteId) ?? state.notes[0] ?? null;
}

export async function setActiveNote(id: string): Promise<Note | null> {
  const state = await readState();
  const note = state.notes.find((n) => n.id === id);
  if (!note) return null;
  state.activeNoteId = id;
  await writeState(state);
  return note;
}

export async function createNewNote(): Promise<Note> {
  const state = await readState();
  const note = createNote();
  state.notes.unshift(note);
  state.activeNoteId = note.id;
  await writeState(state);
  return note;
}

export async function updateNoteContent(id: string, content: string): Promise<Note | null> {
  const state = await readState();
  const note = state.notes.find((n) => n.id === id);
  if (!note) return null;

  note.content = content;
  note.title = deriveTitle(content);
  note.updatedAt = Date.now();
  await writeState(state);
  return note;
}

export async function deleteNote(id: string): Promise<NotesState> {
  const state = await readState();
  state.notes = state.notes.filter((n) => n.id !== id);

  if (!state.notes.length) {
    const note = createNote();
    state.notes = [note];
    state.activeNoteId = note.id;
  } else if (state.activeNoteId === id) {
    state.activeNoteId = state.notes[0].id;
  }

  await writeState(state);
  return state;
}

export async function togglePin(id: string): Promise<Note | null> {
  const state = await readState();
  const note = state.notes.find((n) => n.id === id);
  if (!note) return null;

  note.pinned = !note.pinned;
  note.updatedAt = Date.now();
  state.notes.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.updatedAt - a.updatedAt;
  });
  await writeState(state);
  return note;
}

export function sortNotes(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.updatedAt - a.updatedAt;
  });
}
