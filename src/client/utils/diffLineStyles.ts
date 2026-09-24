import { type DiffLine } from '../../types/diff';

type DiffLineType = DiffLine['type'];

function isHighlightedLineNumber(lineType: DiffLineType, side: 'old' | 'new'): boolean {
  return (lineType === 'delete' && side === 'old') || (lineType === 'add' && side === 'new');
}

export function getLineNumberCellClass(
  lineType: DiffLineType,
  side: 'old' | 'new',
  isExpanded = false,
  showGutterDivider = false,
): string {
  const classes = ['diff-line-number-cell'];

  if (showGutterDivider) {
    classes.push('diff-line-number-cell--divider');
  }

  if (isExpanded) {
    classes.push('diff-line-number-cell--expanded');
    return classes.join(' ');
  }

  if (isHighlightedLineNumber(lineType, side)) {
    classes.push(
      lineType === 'delete' ? 'diff-line-number-cell--deletion' : 'diff-line-number-cell--addition',
    );
    return classes.join(' ');
  }

  classes.push('diff-line-number-cell--neutral');
  return classes.join(' ');
}

export function getLineNumberValueClass(): string {
  return 'diff-line-number-value';
}
