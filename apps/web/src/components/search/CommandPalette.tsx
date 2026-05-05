import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../features/favorites/favorites.store';
import { searchArchive } from '../../features/search/search.utils';

export function CommandPalette() {
  const navigate = useNavigate();
  const { toggleFavorite } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => searchArchive(query), [query]);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const open = () => setIsOpen(true);
    const trigger = document.querySelector('[data-command-trigger]');
    trigger?.addEventListener('click', open);

    return () => trigger?.removeEventListener('click', open);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isCommandShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

      if (isCommandShortcut) {
        event.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          setIsOpen(true);
        }
      }

      if (event.key === 'Escape') {
        closePalette();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closePalette, isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const openResult = (index: number) => {
    const result = results[index];

    if (!result) {
      return;
    }

    navigate(result.path);
    closePalette();
  };

  return (
    <div className="command-backdrop" role="presentation" onMouseDown={closePalette}>
      <section
        className="command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search archive"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="command-input-wrap">
          <span aria-hidden="true">/</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActiveIndex((index) => Math.min(index + 1, results.length - 1));
              }

              if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActiveIndex((index) => Math.max(index - 1, 0));
              }

              if (event.key === 'Enter') {
                event.preventDefault();
                openResult(activeIndex);
              }
            }}
            placeholder="Search characters, lore, regions"
          />
          <kbd>Esc</kbd>
        </div>

        <div className="command-results">
          {results.length === 0 ? (
            <div className="command-empty">No archive entries found.</div>
          ) : (
            results.map((result, index) => (
              <div
                key={`${result.group}-${result.id}`}
                className={index === activeIndex ? 'command-result is-active' : 'command-result'}
              >
                <button type="button" onClick={() => openResult(index)}>
                  <span>
                    <strong>{result.title}</strong>
                    <small>{result.subtitle}</small>
                  </span>
                  <em>{result.group}</em>
                </button>
                <button
                  type="button"
                  className="command-favorite"
                  onClick={() => toggleFavorite(result.favoriteType, result.id)}
                  aria-label={`Toggle favorite for ${result.title}`}
                >
                  +
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
