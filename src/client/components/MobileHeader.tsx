import { PanelLeft, PanelLeftClose, Settings } from 'lucide-react';
import type { ReactNode } from 'react';

interface MobileHeaderProps {
  title: string;
  isFileTreeOpen: boolean;
  onToggleFileTree: () => void;
  onOpenSettings: () => void;
  // Shown between the title and the menu buttons, such as the reload and submit buttons.
  actions?: ReactNode;
}

const ICON_BUTTON_CLASS =
  'p-2 text-github-text-secondary hover:text-github-text-primary hover:bg-github-bg-tertiary rounded transition-colors shrink-0';

/** A single-row header for narrow screens: file tree toggle, one truncated title line, actions and settings. */
export function MobileHeader({
  title,
  isFileTreeOpen,
  onToggleFileTree,
  onOpenSettings,
  actions,
}: MobileHeaderProps) {
  return (
    <header className="bg-github-bg-secondary border-b border-github-border flex items-center gap-1 px-1 py-1">
      <button
        type="button"
        onClick={onToggleFileTree}
        className={ICON_BUTTON_CLASS}
        aria-expanded={isFileTreeOpen}
        aria-controls="file-tree-panel"
        aria-label="Toggle file tree panel"
      >
        {isFileTreeOpen ? <PanelLeftClose size={18} /> : <PanelLeft size={18} />}
      </button>
      <h1
        className="flex-1 min-w-0 truncate text-sm font-semibold text-github-text-primary"
        title={title}
      >
        {title}
      </h1>
      {actions}
      <button
        type="button"
        onClick={onOpenSettings}
        className={ICON_BUTTON_CLASS}
        title="Settings"
        aria-label="Settings"
      >
        <Settings size={18} />
      </button>
    </header>
  );
}
