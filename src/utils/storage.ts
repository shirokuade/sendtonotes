import { Note, Settings, StorageData } from '../types';

const DEFAULT_SETTINGS: Settings = {
  defaultNote: null,
  autoSave: false,
  includeSource: true,
  appleNotesEnabled: false
};

export class StorageManager {
  static async getNotes(): Promise<Note[]> {
    const result = await chrome.storage.local.get('notes');
    return result.notes || [];
  }

  static async getSettings(): Promise<Settings> {
    const result = await chrome.storage.local.get('settings');
    return result.settings || DEFAULT_SETTINGS;
  }

  static async saveNote(note: Note): Promise<void> {
    const notes = await this.getNotes();
    const existingIndex = notes.findIndex(n => n.id === note.id);

    if (existingIndex >= 0) {
      notes[existingIndex] = note;
    } else {
      notes.push(note);
    }

    await chrome.storage.local.set({ notes });
  }

  static async deleteNote(noteId: string): Promise<void> {
    const notes = await this.getNotes();
    const filtered = notes.filter(n => n.id !== noteId);
    await chrome.storage.local.set({ notes: filtered });
  }

  static async updateSettings(settings: Partial<Settings>): Promise<void> {
    const currentSettings = await this.getSettings();
    const newSettings = { ...currentSettings, ...settings };
    await chrome.storage.local.set({ settings: newSettings });
  }

  static async appendToNote(noteId: string, content: string): Promise<void> {
    const notes = await this.getNotes();
    const note = notes.find(n => n.id === noteId);

    if (note) {
      note.content += '\n\n' + content;
      note.updatedAt = Date.now();
      await this.saveNote(note);
    }
  }

  static async createNote(title: string, content: string, source?: string): Promise<Note> {
    const note: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      source
    };

    await this.saveNote(note);
    return note;
  }
}
