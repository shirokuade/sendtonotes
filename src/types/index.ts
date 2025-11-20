export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  source?: string; // LLM platform source
}

export interface Settings {
  defaultNote: string | null; // null means create new note each time
  autoSave: boolean;
  includeSource: boolean;
  appleNotesEnabled: boolean;
}

export interface CapturedContent {
  text: string;
  html: string;
  source: string;
  url: string;
  timestamp: number;
}

export type StorageData = {
  notes: Note[];
  settings: Settings;
};
