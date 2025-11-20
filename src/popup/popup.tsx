import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Note, Settings } from '../types';
import { StorageManager } from '../utils/storage';
import './popup.css';

type Tab = 'notes' | 'settings';

const Popup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('notes');
  const [notes, setNotes] = useState<Note[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [isFirstTime, setIsFirstTime] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const loadedNotes = await StorageManager.getNotes();
    const loadedSettings = await StorageManager.getSettings();

    setNotes(loadedNotes);
    setSettings(loadedSettings);

    // Check if first time user
    if (loadedNotes.length === 0 && !loadedSettings.defaultNote) {
      setIsFirstTime(true);
      setActiveTab('settings');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      await StorageManager.deleteNote(noteId);
      await loadData();
    }
  };

  const handleSettingChange = async (key: keyof Settings, value: any) => {
    if (!settings) return;

    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    await StorageManager.updateSettings({ [key]: value });
  };

  const exportNote = (note: Note) => {
    const blob = new Blob([note.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendToAppleNotes = async (note: Note) => {
    chrome.runtime.sendMessage({
      type: 'SAVE_TO_APPLE_NOTES',
      data: {
        text: note.content,
        html: note.content,
        source: note.source || 'unknown',
        url: '',
        timestamp: note.createdAt
      }
    });
  };

  if (!settings) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="popup-container">
      {isFirstTime && (
        <div className="welcome-banner">
          <h3>👋 Welcome to Send to Notes!</h3>
          <p>Configure your settings below to get started.</p>
        </div>
      )}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'notes' ? 'active' : ''}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
        <button
          className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'notes' && (
          <NotesTab
            notes={notes}
            onDelete={handleDeleteNote}
            onExport={exportNote}
            onSendToAppleNotes={sendToAppleNotes}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsTab
            settings={settings}
            notes={notes}
            onChange={handleSettingChange}
          />
        )}
      </div>
    </div>
  );
};

const NotesTab: React.FC<{
  notes: Note[];
  onDelete: (id: string) => void;
  onExport: (note: Note) => void;
  onSendToAppleNotes: (note: Note) => void;
}> = ({ notes, onDelete, onExport, onSendToAppleNotes }) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>No notes yet</h3>
        <p>Start capturing LLM responses to see them here!</p>
        <div className="hint">
          Visit ChatGPT, Claude, or any supported LLM platform and select text or click the capture button.
        </div>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <div className="note-header">
            <h4>{note.title}</h4>
            {note.source && <span className="note-source">{note.source}</span>}
          </div>
          <div className="note-content">
            {note.content.substring(0, 150)}
            {note.content.length > 150 && '...'}
          </div>
          <div className="note-meta">
            <span>{new Date(note.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="note-actions">
            <button onClick={() => onExport(note)} title="Export as text file">
              📥 Export
            </button>
            <button onClick={() => onSendToAppleNotes(note)} title="Send to Apple Notes">
              🍎 Apple Notes
            </button>
            <button onClick={() => onDelete(note.id)} className="delete" title="Delete note">
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const SettingsTab: React.FC<{
  settings: Settings;
  notes: Note[];
  onChange: (key: keyof Settings, value: any) => void;
}> = ({ settings, notes, onChange }) => {
  return (
    <div className="settings-container">
      <div className="setting-section">
        <h3>Save Behavior</h3>

        <div className="setting-item">
          <label>
            <input
              type="radio"
              name="saveMode"
              checked={settings.defaultNote === null}
              onChange={() => onChange('defaultNote', null)}
            />
            <div>
              <strong>Create new note each time</strong>
              <p>Each captured content will be saved as a separate note</p>
            </div>
          </label>
        </div>

        <div className="setting-item">
          <label>
            <input
              type="radio"
              name="saveMode"
              checked={settings.defaultNote !== null}
              onChange={() => {
                if (notes.length > 0) {
                  onChange('defaultNote', notes[0].id);
                }
              }}
            />
            <div>
              <strong>Append to existing note</strong>
              <p>Add captured content to a selected note</p>
            </div>
          </label>

          {settings.defaultNote !== null && (
            <select
              value={settings.defaultNote || ''}
              onChange={(e) => onChange('defaultNote', e.target.value)}
              className="note-selector"
            >
              <option value="">Select a note...</option>
              {notes.map((note) => (
                <option key={note.id} value={note.id}>
                  {note.title}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="setting-section">
        <h3>Content Options</h3>

        <div className="setting-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={settings.includeSource}
              onChange={(e) => onChange('includeSource', e.target.checked)}
            />
            <div>
              <strong>Include source information</strong>
              <p>Add platform name, URL, and timestamp to saved content</p>
            </div>
          </label>
        </div>
      </div>

      <div className="setting-section">
        <h3>Apple Notes Integration</h3>

        <div className="setting-item checkbox">
          <label>
            <input
              type="checkbox"
              checked={settings.appleNotesEnabled}
              onChange={(e) => onChange('appleNotesEnabled', e.target.checked)}
            />
            <div>
              <strong>Auto-sync to Apple Notes</strong>
              <p>Automatically send captured content to Apple Notes (macOS/iOS only)</p>
            </div>
          </label>
        </div>
      </div>

      <div className="info-box">
        <strong>💡 How to use:</strong>
        <ul>
          <li>Select any text on supported LLM platforms and click "Save to Notes"</li>
          <li>Hover over LLM responses to see the capture button</li>
          <li>Manage your notes from this popup</li>
        </ul>
      </div>
    </div>
  );
};

// Initialize React app
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<Popup />);
}
