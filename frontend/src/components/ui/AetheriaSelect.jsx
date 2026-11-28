import React, { useState, useRef, useEffect, useMemo, useCallback, useId } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check, Search, X } from 'lucide-react';
import { useAudioContext } from '../../context/AudioContext.jsx';

/**
 * Advanced theme-aware dropdown selector styled for both Aetheria Dark (Obsidian/Gold)
 * and Light (Alabaster/Crimson) modes. Supports keyboard navigation, live filtering
 * for large rosters, rich option badges/sub-labels, color swatches, and viewport-safe portal placement.
 */
export function AetheriaSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  icon: TriggerIcon = null,
  ariaLabel,
  searchable,
  searchPlaceholder = 'Filter options...',
  variant = 'default', // 'default' | 'compact' | 'emerald'
  className = '',
  disabled = false,
  minPanelWidth = 220,
}) {
  const { playClick } = useAudioContext();
  const listboxId = useId();
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const searchInputRef = useRef(null);
  const listRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [panelStyle, setPanelStyle] = useState(null);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt) =>
        typeof opt === 'string'
          ? { value: opt, label: opt }
          : {
              value: opt.value,
              label: opt.label,
              badge: opt.badge ?? null,
              meta: opt.meta ?? null,
              color: opt.color ?? null,
              glyph: opt.glyph ?? null,
            }
      ),
    [options]
  );

  const selectedOption = useMemo(
    () => normalizedOptions.find((o) => String(o.value) === String(value)) || null,
    [normalizedOptions, value]
  );

  const isSearchable =
    typeof searchable === 'boolean' ? searchable : normalizedOptions.length >= 10;

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalizedOptions;
    return normalizedOptions.filter(
      (opt) =>
        String(opt.label).toLowerCase().includes(q) ||
        (opt.meta && String(opt.meta).toLowerCase().includes(q)) ||
        (opt.badge && String(opt.badge).toLowerCase().includes(q))
    );
  }, [normalizedOptions, query]);

  const computePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 8;

    const desiredWidth = Math.min(
      Math.max(rect.width, Math.min(minPanelWidth, vw - margin * 2)),
      vw - margin * 2
    );
    const left = Math.max(margin, Math.min(rect.left, vw - desiredWidth - margin));

    const spaceBelow = vh - rect.bottom - margin;
    const spaceAbove = rect.top - margin;
    const estimatedHeight = Math.min(
      380,
      normalizedOptions.length * 44 + (isSearchable ? 56 : 16)
    );
    const openUpward = spaceBelow < Math.min(estimatedHeight, 260) && spaceAbove > spaceBelow;

    const maxListHeight = openUpward
      ? Math.max(160, Math.min(340, spaceAbove - (isSearchable ? 64 : 24)))
      : Math.max(160, Math.min(340, spaceBelow - (isSearchable ? 64 : 24)));

    setPanelStyle({
      position: 'fixed',
      left: `${Math.round(left)}px`,
      width: `${Math.round(desiredWidth)}px`,
      top: openUpward ? undefined : `${Math.round(rect.bottom + 6)}px`,
      bottom: openUpward ? `${Math.round(vh - rect.top + 6)}px` : undefined,
      maxListHeight: `${Math.round(maxListHeight)}px`,
      openUpward,
    });
  }, [isSearchable, minPanelWidth, normalizedOptions.length]);

  const closeMenu = useCallback((returnFocus = false) => {
    setIsOpen(false);
    setQuery('');
    if (returnFocus && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, []);

  const openMenu = useCallback(() => {
    if (disabled) return;
    computePosition();
    const idx = Math.max(
      0,
      normalizedOptions.findIndex((o) => String(o.value) === String(value))
    );
    setHighlightedIndex(idx);
    setIsOpen(true);
  }, [computePosition, disabled, normalizedOptions, value]);

  const handleToggle = () => {
    if (disabled) return;
    playClick();
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const selectOption = useCallback(
    (opt) => {
      playClick();
      if (onChange) {
        onChange(opt.value);
      }
      closeMenu(true);
    },
    [closeMenu, onChange, playClick]
  );

  // Sync highlighted option index when filter changes
  useEffect(() => {
    if (!isOpen) return;
    const selectedIdx = filteredOptions.findIndex((o) => String(o.value) === String(value));
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
  }, [filteredOptions, isOpen, value]);

  // Reposition on scroll/resize and dismiss on outside click
  useEffect(() => {
    if (!isOpen) return;

    computePosition();
    const onResize = () => computePosition();
    const onWindowScroll = (e) => {
      if (panelRef.current && panelRef.current.contains(e.target)) return;
      computePosition();
    };
    const onPointerDown = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        panelRef.current?.contains(e.target)
      ) {
        return;
      }
      closeMenu(false);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onWindowScroll, true);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });

    // Focus search input smoothly on wider viewports so mobile doesn't force virtual keyboard jump
    if (isSearchable && window.innerWidth >= 768) {
      const t = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => {
        clearTimeout(t);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onWindowScroll, true);
        document.removeEventListener('mousedown', onPointerDown);
        document.removeEventListener('touchstart', onPointerDown);
      };
    }

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onWindowScroll, true);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [closeMenu, computePosition, isOpen, isSearchable]);

  // Keep highlighted option scrolled into view
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const itemEl = listRef.current.querySelector(`[data-option-index="${highlightedIndex}"]`);
    if (itemEl) {
      itemEl.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex, isOpen]);

  const handleKeyDown = (e) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
      return;
    }

    if (e.key === 'Tab') {
      closeMenu(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0 ? 0 : (prev + 1) % filteredOptions.length
      );
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        filteredOptions.length === 0
          ? 0
          : (prev - 1 + filteredOptions.length) % filteredOptions.length
      );
      return;
    }

    if (e.key === 'Home') {
      e.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (e.key === 'End') {
      e.preventDefault();
      setHighlightedIndex(Math.max(0, filteredOptions.length - 1));
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredOptions[highlightedIndex];
      if (target) {
        selectOption(target);
      }
    }
  };

  const sizeClass =
    variant === 'compact'
      ? 'px-3 py-2 text-xs min-h-[38px]'
      : 'px-3.5 py-2.5 text-xs min-h-[40px]';

  const variantClass =
    variant === 'emerald' ? 'aetheria-select-trigger-emerald' : '';

  const menuPortal =
    isOpen && panelStyle
      ? createPortal(
          <div
            ref={panelRef}
            onKeyDown={handleKeyDown}
            style={{
              position: panelStyle.position,
              left: panelStyle.left,
              width: panelStyle.width,
              top: panelStyle.top,
              bottom: panelStyle.bottom,
              zIndex: 9999,
            }}
            className="aetheria-select-panel rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Ornamental Top Rim */}
            <div className="aetheria-select-rim h-[2px] w-full" />

            {/* Optional Search Bar */}
            {isSearchable && (
              <div className="aetheria-select-search-wrap p-2 border-b">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 aetheria-select-search-icon absolute left-2.5 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="aetheria-select-search-input w-full pl-8 pr-14 py-1.5 rounded-lg text-xs font-sans focus:outline-none"
                  />
                  <div className="absolute right-2 flex items-center gap-1">
                    {query && (
                      <button
                        type="button"
                        aria-label="Clear filter"
                        onClick={() => {
                          setQuery('');
                          searchInputRef.current?.focus();
                        }}
                        className="p-0.5 rounded aetheria-select-clear-btn cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    <span className="text-[10px] font-mono aetheria-select-count-chip px-1.5 py-0.5 rounded">
                      {filteredOptions.length}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Options Listbox */}
            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={ariaLabel || placeholder}
              style={{ maxHeight: panelStyle.maxListHeight }}
              className="aetheria-select-list overflow-y-auto p-1.5 space-y-0.5"
            >
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-5 text-center space-y-2">
                  <p className="text-xs font-mono aetheria-select-empty-text">
                    No matching options found
                  </p>
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="text-[11px] font-mono underline aetheria-select-accent-text cursor-pointer"
                    >
                      Clear filter
                    </button>
                  )}
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = String(opt.value) === String(value);
                  const isHighlighted = idx === highlightedIndex;

                  return (
                    <button
                      key={`${String(opt.value)}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      data-option-index={idx}
                      data-selected={isSelected ? 'true' : 'false'}
                      data-highlighted={isHighlighted ? 'true' : 'false'}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={() => selectOption(opt)}
                      className="aetheria-select-option w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        {opt.glyph ? (
                          <span
                            className="w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-serif font-bold shrink-0 aetheria-select-glyph"
                            style={
                              opt.color
                                ? { color: opt.color, borderColor: `${opt.color}50` }
                                : undefined
                            }
                          >
                            {opt.glyph}
                          </span>
                        ) : opt.color ? (
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/20"
                            style={{ backgroundColor: opt.color }}
                          />
                        ) : null}

                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium leading-snug truncate aetheria-select-option-label">
                            {opt.label}
                          </div>
                          {opt.meta && (
                            <div className="text-[10px] font-mono truncate aetheria-select-option-meta mt-0.5">
                              {opt.meta}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {opt.badge && (
                          <span className="aetheria-select-option-badge text-[10px] font-mono px-2 py-0.5 rounded-full">
                            {opt.badge}
                          </span>
                        )}
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 aetheria-select-check shrink-0" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className={`relative w-full ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listboxId : undefined}
        aria-label={ariaLabel || selectedOption?.label || placeholder}
        data-open={isOpen ? 'true' : 'false'}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={`aetheria-select-trigger ${variantClass} w-full rounded-xl flex items-center justify-between gap-2 text-left transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass}`}
      >
        <span className="flex items-center gap-2 min-w-0 flex-1">
          {selectedOption?.glyph ? (
            <span
              className="text-xs font-serif font-bold shrink-0"
              style={selectedOption.color ? { color: selectedOption.color } : undefined}
            >
              {selectedOption.glyph}
            </span>
          ) : selectedOption?.color ? (
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: selectedOption.color }}
            />
          ) : TriggerIcon ? (
            <TriggerIcon className="w-3.5 h-3.5 aetheria-select-trigger-icon shrink-0" />
          ) : null}

          <span className="truncate font-medium">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <span className="flex items-center gap-1.5 shrink-0">
          {selectedOption?.badge && (
            <span className="hidden sm:inline-flex aetheria-select-trigger-badge text-[10px] font-mono px-1.5 py-0.5 rounded-md">
              {selectedOption.badge}
            </span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 aetheria-select-chevron shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </span>
      </button>

      {menuPortal}
    </div>
  );
}
