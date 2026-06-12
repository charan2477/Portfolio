import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { commandPaletteItems } from '../../data/portfolio.js';
import { useTheme } from '../../context/ThemeContext.jsx';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const { toggleTheme } = useTheme();

  const filtered = commandPaletteItems.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => { setSelected(0); }, [query]);

  const handleSelect = (item) => {
    if (item.action === 'scroll') {
      const el = document.getElementById(item.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action === 'link') {
      window.open(item.url, '_blank');
    } else if (item.action === 'theme') {
      toggleTheme();
    }
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
    if (e.key === 'Enter' && filtered[selected]) handleSelect(filtered[selected]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="command-palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-xl mx-4"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Search box */}
            <div className="glass-strong rounded-2xl overflow-hidden shadow-card border border-white/10">
              <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10">
                <span className="text-white/40 text-lg">⌘</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 outline-none text-sm font-mono"
                />
                <kbd className="text-xs text-white/30 bg-white/5 px-2 py-1 rounded border border-white/10">ESC</kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="text-center text-white/30 py-8 text-sm">No results found</div>
                ) : (
                  filtered.map((item, i) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left
                        ${i === selected ? 'bg-neon-blue/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                    >
                      <span className="text-base w-6 text-center">{item.icon}</span>
                      <span>{item.label}</span>
                      {i === selected && (
                        <kbd className="ml-auto text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded border border-white/10">↵</kbd>
                      )}
                    </button>
                  ))
                )}
              </div>

              <div className="border-t border-white/10 px-4 py-2 flex gap-4 text-xs text-white/30">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>ESC close</span>
                <span className="ml-auto">Ctrl+K to toggle</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
