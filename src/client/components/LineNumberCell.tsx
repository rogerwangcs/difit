import React from 'react';

import { type DiffLine, type ExpandedLine } from '../../types/diff';
import { getLineNumberCellClass, getLineNumberValueClass } from '../utils/diffLineStyles';

interface LineNumberCellProps {
  value?: number | null;
  lineType: DiffLine['type'];
  side: 'old' | 'new';
  isExpanded?: boolean;
  showGutterDivider?: boolean;
  id?: string;
  cellClassName?: string;
  children?: React.ReactNode;
}

export const LineNumberCell: React.FC<LineNumberCellProps> = React.memo(
  ({
    value,
    lineType,
    side,
    isExpanded = false,
    showGutterDivider = false,
    id,
    cellClassName = '',
    children,
  }) => {
    const displayValue = value ?? '';

    return (
      <td
        id={id}
        className={`${getLineNumberCellClass(lineType, side, isExpanded, showGutterDivider)} ${cellClassName}`.trim()}
      >
        <span className={getLineNumberValueClass()}>{displayValue}</span>
        {children}
      </td>
    );
  },
);

LineNumberCell.displayName = 'LineNumberCell';

export function isExpandedDiffLine(line: DiffLine | ExpandedLine | undefined): boolean {
  return line !== undefined && 'isExpanded' in line && line.isExpanded === true;
}
