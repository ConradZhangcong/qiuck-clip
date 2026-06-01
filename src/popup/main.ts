import {
  createNewNote,
  deleteNote,
  getNotesState,
  setActiveNote,
  sortNotes,
  togglePin,
  updateNoteContent,
} from '../storage/notes';
import type { Note } from '../types';

const noteListEl = document.getElementById('note-list')!;
const editorEl = document.getElementById('editor') as HTMLTextAreaElement;
const saveStatusEl = document.getElementById('save-status')!;
const btnNew = document.getElementById('btn-new')!;
const btnPin = document.getElementById('btn-pin')!;
const btnDelete = document.getElementById('btn-delete')!;

let activeNoteId: string | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function formatRelativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  return new Date(ts).toLocaleDateString('zh-CN');
}

function renderNoteList(notes: Note[], activeId: string | null): void {
  noteListEl.innerHTML = '';
  for (const note of sortNotes(notes)) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `note-item${note.id === activeId ? ' active' : ''}`;
    btn.dataset.id = note.id;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(note.id === activeId));

    const pin = note.pinned ? '<span class="pin-badge">📌</span>' : '';
    btn.innerHTML = `${pin}${note.title}<br><small style="color:var(--text-muted)">${formatRelativeTime(note.updatedAt)}</small>`;
    btn.addEventListener('click', () => selectNote(note.id));
    li.appendChild(btn);
    noteListEl.appendChild(li);
  }
}

function setSaveStatus(status: 'saved' | 'saving' | 'error'): void {
  saveStatusEl.classList.toggle('saving', status === 'saving');
  const labels = { saved: '已保存', saving: '保存中…', error: '保存失败' };
  saveStatusEl.textContent = labels[status];
}

async function selectNote(id: string): Promise<void> {
  const note = await setActiveNote(id);
  if (!note) return;
  activeNoteId = note.id;
  editorEl.value = note.content;
  btnPin.textContent = note.pinned ? '📌 已置顶' : '📌';
  const state = await getNotesState();
  renderNoteList(state.notes, activeNoteId);
}

async function loadInitialState(): Promise<void> {
  const state = await getNotesState();
  activeNoteId = state.activeNoteId ?? state.notes[0]?.id ?? null;
  const active = state.notes.find((n) => n.id === activeNoteId);
  editorEl.value = active?.content ?? '';
  btnPin.textContent = active?.pinned ? '📌 已置顶' : '📌';
  renderNoteList(state.notes, activeNoteId);
}

function scheduleSave(): void {
  if (!activeNoteId) return;
  setSaveStatus('saving');
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const note = await updateNoteContent(activeNoteId!, editorEl.value);
      if (note) {
        const state = await getNotesState();
        renderNoteList(state.notes, activeNoteId);
      }
      setSaveStatus('saved');
    } catch {
      setSaveStatus('error');
    }
  }, 400);
}

btnNew.addEventListener('click', async () => {
  const note = await createNewNote();
  activeNoteId = note.id;
  editorEl.value = '';
  editorEl.focus();
  const state = await getNotesState();
  renderNoteList(state.notes, activeNoteId);
  btnPin.textContent = '📌';
});

btnPin.addEventListener('click', async () => {
  if (!activeNoteId) return;
  const note = await togglePin(activeNoteId);
  if (note) {
    btnPin.textContent = note.pinned ? '📌 已置顶' : '📌';
    const state = await getNotesState();
    renderNoteList(state.notes, activeNoteId);
  }
});

btnDelete.addEventListener('click', async () => {
  if (!activeNoteId) return;
  const state = await deleteNote(activeNoteId);
  activeNoteId = state.activeNoteId;
  const active = state.notes.find((n) => n.id === activeNoteId);
  editorEl.value = active?.content ?? '';
  btnPin.textContent = active?.pinned ? '📌 已置顶' : '📌';
  renderNoteList(state.notes, activeNoteId);
});

editorEl.addEventListener('input', scheduleSave);

loadInitialState();
