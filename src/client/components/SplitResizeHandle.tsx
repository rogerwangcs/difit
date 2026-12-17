import React from 'react';

import { applySplitOldWidth, saveSplitOldWidth } from '../utils/splitWidth';

// Sits on the divider between the old and new sides of a split diff row.
export const SplitResizeHandle: React.FC = () => {
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const cell = e.currentTarget.closest('td');
    const table = cell?.closest('table');
    if (!cell || !table) return;

    const tableRect = table.getBoundingClientRect();
    // Everything left of the old code cell is the line number gutter.
    const codeLeft = cell.getBoundingClientRect().left;
    const startX = e.clientX;
    let percent: number | null = null;

    const handleMouseMove = (event: MouseEvent) => {
      // A click without movement leaves the width alone.
      if (percent === null && event.clientX === startX) return;
      percent = ((event.clientX - codeLeft) / tableRect.width) * 100;
      applySplitOldWidth(percent);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.removeProperty('cursor');
      document.body.style.removeProperty('user-select');
      if (percent !== null) saveSplitOldWidth(percent);
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      className="absolute top-0 bottom-0 -right-[3px] w-[5px] z-10 cursor-col-resize hover:bg-github-text-muted"
      onMouseDown={handleMouseDown}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={() => saveSplitOldWidth(null)}
      title="Drag to resize, double-click to reset"
      data-testid="split-resize-handle"
    />
  );
};
