import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './CommandPalette.css';

const CommandPalette = ({ open, onClose, theme, toggleTheme }) => {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo(
    () => [
      { id: 'work', group: 'Navigate', label: 'Selected open-source work', hint: '#work', action: () => { window.location.hash = '#work'; } },
      { id: 'projects', group: 'Navigate', label: 'Project index & GitHub archive', hint: '#projects', action: () => { window.location.hash = '#projects'; } },
      { id: 'experience', group: 'Navigate', label: 'Experience & impact', hint: '#experience', action: () => { window.location.hash = '#experience'; } },
      { id: 'stack', group: 'Navigate', label: 'Technical stack', hint: '#stack', action: () => { window.location.hash = '#stack'; } },
      { id: 'writing', group: 'Navigate', label: 'Writing & technical notes', hint: '#writing', action: () => { window.location.hash = '#writing'; } },
      { id: 'about', group: 'Navigate', label: 'About Chinmay', hint: '#about', action: () => { window.location.hash = '#about'; } },
      {
        id: 'theme',
        group: 'Preferences',
        label: theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme',
        hint: 'Theme',
        action: toggleTheme,
      },
      {
        id: 'github',
        group: 'Links',
        label: 'Open GitHub profile',
        hint: 'github.com',
        action: () => window.open('https://github.com/chinmay-sawant', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'Open LinkedIn profile',
        hint: 'linkedin.com',
        action: () => window.open('https://www.linkedin.com/in/chinmaysawant06', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'devto',
        group: 'Links',
        label: 'Read articles on Dev.to',
        hint: 'dev.to',
        action: () => window.open('https://dev.to/chinmay-sawant', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'x',
        group: 'Links',
        label: 'Open X (Twitter) profile',
        hint: 'x.com',
        action: () => window.open('https://x.com/chinmay_sawant_', '_blank', 'noopener,noreferrer'),
      },
    ],
    [theme, toggleTheme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (open) {
      setQuery('');
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }

    return undefined;
  }, [open]);

  const runItem = (item) => {
    if (!item) return;
    onClose();
    item.action();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === 'Enter' && filtered[selectedIndex]) {
      event.preventDefault();
      runItem(filtered[selectedIndex]);
    }
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      className="cmd-dialog"
      aria-label="Quick navigation"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="cmd-panel" onKeyDown={handleKeyDown}>
        <div className="cmd-input-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to section, switch theme, or open a link..."
            aria-label="Filter commands"
          />
          <button type="button" className="cmd-esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <ul className="cmd-list" role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className="cmd-empty">No matching commands.</li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id} role="option" aria-selected={idx === selectedIndex}>
                <button
                  type="button"
                  className={`cmd-item${idx === selectedIndex ? ' is-selected' : ''}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => runItem(item)}
                >
                  <span className="cmd-item-main">
                    <span className="cmd-item-group">{item.group}</span>
                    <span className="cmd-item-label">{item.label}</span>
                  </span>
                  <span className="cmd-item-hint">{item.hint}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </dialog>,
    document.body,
  );
};

export default CommandPalette;
