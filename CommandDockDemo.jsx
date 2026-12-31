import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Command,
  Pin,
  Archive,
  RotateCcw,
  WifiOff,
  Search,
  Check,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const INITIAL_ITEMS = [
  {
    id: '1',
    key: '1',
    title: 'Design System — Token Architecture & Contrast Audit',
    tag: 'SYSTEMS',
    pinned: true,
    archived: false,
  },
  {
    id: '2',
    key: '2',
    title: 'Billing Flow — Optimistic Seat Mutation & Rollback',
    tag: 'PRODUCT',
    pinned: false,
    archived: false,
  },
  {
    id: '3',
    key: '3',
    title: 'Command Palette — Zero-Latency Keyboard Navigation',
    tag: 'A11Y',
    pinned: false,
    archived: false,
  },
  {
    id: '4',
    key: '4',
    title: 'Motion Spec — 300ms Hold Threshold & Reduced Motion',
    tag: 'MOTION',
    pinned: false,
    archived: false,
  },
  {
    id: '5',
    key: '5',
    title: 'API Rate Limiter — Streaming Skeleton to Interactive Canvas',
    tag: 'AI UI',
    pinned: false,
    archived: false,
  },
  {
    id: '6',
    key: '6',
    title: 'Extremely Long Unbroken Workspace Item Title Testing Truncation',
    tag: 'EDGE',
    pinned: false,
    archived: false,
  },
];

export default function CommandDockDemo() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [activeId, setActiveId] = useState('1');
  const [holdOverlay, setHoldOverlay] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState(null);
  const holdTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  const visibleItems = items.filter(
    (item) =>
      !item.archived &&
      (item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.tag.toLowerCase().includes(query.toLowerCase()))
  );

  // 300ms Hold ⌘ / Alt threshold so quick ⌘C / ⌘V never flickers
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.key === 'Meta' || e.key === 'Alt') && !e.repeat) {
        holdTimerRef.current = setTimeout(() => {
          setHoldOverlay(true);
        }, 300);
      }

      // 0ms instant execution on 1-6 (with or without Meta/Alt)
      if (['1', '2', '3', '4', '5', '6'].includes(e.key) && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        setActiveId(e.key);
      }

      // Quick focus search with / or Cmd+K
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }

      // Esc resets search
      if (e.key === 'Escape') {
        setQuery('');
        searchInputRef.current?.blur();
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'Meta' || e.key === 'Alt') {
        clearTimeout(holdTimerRef.current);
        setHoldOverlay(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      clearTimeout(holdTimerRef.current);
    };
  }, []);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 2600);
  };

  const togglePin = (id) => {
    const prev = items;
    setItems((curr) =>
      curr.map((it) => (it.id === id ? { ...it, pinned: !it.pinned } : it))
    );

    if (simulateFailure) {
      setTimeout(() => {
        setItems(prev);
        showToast('error', 'Network error — rolled back pin state');
      }, 450);
    } else {
      showToast('ok', 'Updated optimistically');
    }
  };

  const archiveItem = (id) => {
    const prev = items;
    setItems((curr) =>
      curr.map((it) => (it.id === id ? { ...it, archived: true } : it))
    );

    if (simulateFailure) {
      setTimeout(() => {
        setItems(prev);
        showToast('error', '500 Error — restored archived item');
      }, 450);
    } else {
      showToast('ok', 'Archived with 0ms latency');
    }
  };

  const activeItem = items.find((i) => i.id === activeId) || visibleItems[0];

  return (
    <div className="min-h-[85vh] px-4 py-8 sm:px-8">
      {/* Top Nav */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300 hover:bg-white hover:text-black transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Portfolio
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF3B30]">
            02 / Keyboard-First Command Dock
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onMouseDown={() => setHoldOverlay(true)}
            onMouseUp={() => setHoldOverlay(false)}
            onMouseLeave={() => setHoldOverlay(false)}
            onTouchStart={() => setHoldOverlay(true)}
            onTouchEnd={() => setHoldOverlay(false)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              holdOverlay
                ? 'border-white bg-white text-black font-semibold'
                : 'border-white/25 text-zinc-300 hover:border-white'
            }`}
          >
            <Command className="h-3.5 w-3.5" /> Hold ⌘ (or Alt)
          </button>

          <button
            onClick={() => setSimulateFailure((v) => !v)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              simulateFailure
                ? 'border-[#FF3B30] bg-[#FF3B30] text-white'
                : 'border-white/25 text-zinc-300 hover:border-white'
            }`}
          >
            <WifiOff className="h-3.5 w-3.5" />
            {simulateFailure ? 'Failure Mode: ON' : 'Simulate Failure'}
          </button>

          <button
            onClick={() => {
              setItems(INITIAL_ITEMS);
              setQuery('');
              setActiveId('1');
            }}
            className="inline-flex items-center gap-1.5 border border-white/20 px-2.5 py-1.5 font-mono text-[11px] uppercase text-zinc-400 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Instructions Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
        <span>
          Press <kbd className="border border-white/20 px-1.5 py-0.5 text-white">1</kbd>–
          <kbd className="border border-white/20 px-1.5 py-0.5 text-white">6</kbd> for 0ms instant switch ·{' '}
          <kbd className="border border-white/20 px-1.5 py-0.5 text-white">/</kbd> to filter ·{' '}
          <kbd className="border border-white/20 px-1.5 py-0.5 text-white">Esc</kbd> to clear
        </span>
        <span>300ms hold threshold prevents ⌘C/⌘V flicker</span>
      </div>

      {/* Workspace Shell */}
      <div className="grid border border-white/15 bg-black lg:grid-cols-12">
        {/* Left: Command Dock List */}
        <div className="border-b border-white/15 lg:col-span-7 lg:border-b-0 lg:border-r">
          {/* Search Bar */}
          <div className="flex items-center gap-2 border-b border-white/15 px-4 py-3">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              ref={searchInputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter commands or press / ..."
              className="w-full bg-transparent font-mono text-xs text-white placeholder:text-zinc-600 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="font-mono text-[10px] uppercase text-zinc-400 hover:text-white"
              >
                Esc
              </button>
            )}
          </div>

          {/* Items */}
          {visibleItems.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-mono text-xs text-zinc-400">No commands match "{query}"</p>
              <button
                onClick={() => setQuery('')}
                className="mt-3 border border-white/25 px-3 py-1 font-mono text-[11px] uppercase text-white hover:bg-white hover:text-black"
              >
                Clear Filter (Esc)
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {visibleItems.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveId(item.id)}
                    className={`group flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5 transition-colors ${
                      isSelected ? 'bg-white/10' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-[11px] transition-all ${
                          holdOverlay
                            ? 'border-[#FF3B30] bg-[#FF3B30] text-white scale-105'
                            : isSelected
                              ? 'border-white bg-white text-black'
                              : 'border-white/20 text-zinc-400'
                        }`}
                      >
                        {holdOverlay ? `⌘${item.key}` : item.key}
                      </span>
                      <span
                        className={`truncate text-sm transition-opacity duration-150 ${
                          holdOverlay ? 'opacity-45' : 'opacity-100'
                        } ${isSelected ? 'font-medium text-white' : 'text-zinc-300'}`}
                        title={item.title}
                      >
                        {item.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {item.tag}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePin(item.id);
                        }}
                        aria-label="Pin item"
                        className={`p-1 transition-colors ${
                          item.pinned ? 'text-[#FF3B30]' : 'text-zinc-600 hover:text-white'
                        }`}
                      >
                        <Pin className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          archiveItem(item.id);
                        }}
                        aria-label="Archive item"
                        className="p-1 text-zinc-600 hover:text-white transition-colors"
                      >
                        <Archive className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Instant Inspector */}
        <div className="p-6 lg:col-span-5 flex flex-col justify-between bg-zinc-950/60">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#FF3B30]">
              Active Selection · 0ms Switch
            </div>
            {activeItem ? (
              <>
                <h2 className="mt-2 text-lg font-semibold text-white">
                  {activeItem.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                    Shortcut: ⌘{activeItem.key}
                  </span>
                  <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                    Tag: {activeItem.tag}
                  </span>
                  <span className="border border-white/15 px-2 py-0.5 text-zinc-300">
                    Pinned: {activeItem.pinned ? 'Yes' : 'No'}
                  </span>
                </div>
              </>
            ) : (
              <p className="mt-2 text-xs text-zinc-500">Select an item from the dock.</p>
            )}
          </div>

          {/* Optimistic Rollback Toast */}
          <div className="mt-8 min-h-[44px]">
            <AnimatePresence>
              {toast && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className={`flex items-center gap-2 border px-3 py-2 font-mono text-xs ${
                    toast.type === 'error'
                      ? 'border-[#FF3B30] bg-[#FF3B30]/10 text-[#FF3B30]'
                      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                  }`}
                >
                  {toast.type === 'error' ? (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  ) : (
                    <Check className="h-4 w-4 shrink-0" />
                  )}
                  <span>{toast.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
