import { Copy, Eraser, ChevronDown, Check, List, MessageSquare } from 'lucide-react';
import { useState, useRef } from 'react';

import { useClickOutside } from '../hooks/useClickOutside';

interface CommentsDropdownProps {
  commentsCount: number;
  isCopiedAll: boolean;
  onCopyAll: () => void;
  onDeleteAll: () => void;
  onViewAll?: () => void;
  direction?: 'down' | 'up';
  compact?: boolean;
  // A single icon button with the comment count, for tight headers. Its menu holds every action.
  iconOnly?: boolean;
}

export function CommentsDropdown({
  commentsCount,
  isCopiedAll,
  onCopyAll,
  onDeleteAll,
  onViewAll,
  direction = 'down',
  compact = false,
  iconOnly = false,
}: CommentsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isCompact = compact;
  const isUp = direction === 'up';

  useClickOutside(dropdownRef, () => setIsOpen(false));

  const handleCopyAll = () => {
    onCopyAll();
    setIsOpen(false);
  };

  const handleDeleteAll = () => {
    onDeleteAll();
    setIsOpen(false);
  };

  const handleViewAll = () => {
    onViewAll?.();
    setIsOpen(false);
  };

  const copyLabel = isCompact
    ? isCopiedAll
      ? 'Copied'
      : `Copy All (${commentsCount})`
    : isCopiedAll
      ? 'Copied All!'
      : `Copy All Prompt (${commentsCount})`;

  if (iconOnly) {
    const itemClass =
      'w-full text-left px-3 py-2 text-xs flex items-center gap-2 whitespace-nowrap text-github-text-primary hover:bg-github-bg-tertiary transition-colors';
    return (
      <div className="relative shrink-0" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative p-2 text-github-text-secondary hover:text-github-text-primary hover:bg-github-bg-tertiary rounded transition-colors"
          aria-expanded={isOpen}
          aria-label={`Comments (${commentsCount})`}
          title={`Comments (${commentsCount})`}
        >
          {isCopiedAll ? <Check size={18} /> : <MessageSquare size={18} />}
          <span
            className="absolute top-0.5 right-0 min-w-4 h-4 px-1 rounded-full text-[10px] leading-4 text-center font-semibold"
            style={{
              backgroundColor: 'var(--color-yellow-btn-bg)',
              color: 'var(--color-yellow-btn-text)',
            }}
          >
            {commentsCount}
          </span>
        </button>
        {isOpen && (
          <div className="absolute right-0 top-full mt-1 z-50 rounded border border-github-border bg-github-bg-primary shadow-lg py-1">
            <button type="button" onClick={handleCopyAll} className={itemClass}>
              <Copy size={12} />
              Copy All Prompt ({commentsCount})
            </button>
            {onViewAll && (
              <button type="button" onClick={handleViewAll} className={itemClass}>
                <List size={12} />
                View All Comments
              </button>
            )}
            <button type="button" onClick={handleDeleteAll} className={itemClass}>
              <Eraser size={12} />
              Cleanup All Prompt
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex">
        <button
          onClick={handleCopyAll}
          className={`text-xs px-3 py-1.5 pr-2 rounded-l transition-all flex items-center gap-1.5 ${
            isCompact ? 'whitespace-normal' : 'whitespace-nowrap'
          }`}
          style={{
            backgroundColor: 'var(--color-yellow-btn-bg)',
            color: 'var(--color-yellow-btn-text)',
            border: '1px solid var(--color-yellow-btn-border)',
            borderRight: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-hover-bg)';
            e.currentTarget.style.borderColor = 'var(--color-yellow-btn-hover-border)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-bg)';
            e.currentTarget.style.borderColor = 'var(--color-yellow-btn-border)';
          }}
          title={`Copy all ${commentsCount} comments to AI coding agent`}
        >
          {isCopiedAll ? <Check size={12} /> : <Copy size={12} />}
          {copyLabel}
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs px-2 py-1.5 rounded-r transition-all flex items-center border-l"
          style={{
            backgroundColor: 'var(--color-yellow-btn-bg)',
            color: 'var(--color-yellow-btn-text)',
            borderTop: '1px solid var(--color-yellow-btn-border)',
            borderRight: '1px solid var(--color-yellow-btn-border)',
            borderBottom: '1px solid var(--color-yellow-btn-border)',
            borderLeft: '1px solid var(--color-yellow-btn-border)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-hover-bg)';
            e.currentTarget.style.borderColor = 'var(--color-yellow-btn-hover-border)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-bg)';
            e.currentTarget.style.borderColor = 'var(--color-yellow-btn-border)';
          }}
          title="More options"
        >
          <ChevronDown
            size={12}
            className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isOpen && (
        <div
          className={`absolute left-0 right-0 bg-github-bg-primary border border-github-border z-50 pb-px ${
            isUp ? 'bottom-full rounded-t' : 'top-full rounded-b'
          }`}
          style={{
            borderTop: isUp ? undefined : 'none',
            borderBottom: isUp ? 'none' : undefined,
          }}
        >
          {onViewAll && (
            <button
              onClick={handleViewAll}
              className="w-full text-left px-3 py-2 text-xs flex items-center gap-2 text-github-text-primary hover:bg-github-bg-tertiary transition-colors"
              disabled={commentsCount === 0}
            >
              <List size={12} />
              View All Comments
            </button>
          )}
          <button
            onClick={handleDeleteAll}
            className="w-full text-left px-3 py-2 text-xs flex items-center gap-2 text-github-text-primary hover:bg-github-bg-tertiary transition-colors"
          >
            <Eraser size={12} />
            Cleanup All Prompt
          </button>
        </div>
      )}
    </div>
  );
}
