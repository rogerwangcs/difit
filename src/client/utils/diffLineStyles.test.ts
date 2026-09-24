import { describe, expect, it } from 'vitest';

import { getLineNumberCellClass, getLineNumberValueClass } from './diffLineStyles';

describe('diffLineStyles', () => {
  it('uses a single value wrapper class', () => {
    expect(getLineNumberValueClass()).toBe('diff-line-number-value');
  });

  it('keeps neutral gutters transparent so row backgrounds align', () => {
    expect(getLineNumberCellClass('normal', 'old')).toContain('diff-line-number-cell--neutral');
    expect(getLineNumberCellClass('add', 'old')).toContain('diff-line-number-cell--neutral');
    expect(getLineNumberCellClass('delete', 'new')).toContain('diff-line-number-cell--neutral');
  });

  it('highlights unified old line numbers for deletions on the cell', () => {
    expect(getLineNumberCellClass('delete', 'old')).toContain('diff-line-number-cell--deletion');
    expect(getLineNumberCellClass('add', 'old')).toContain('diff-line-number-cell--neutral');
    expect(getLineNumberCellClass('normal', 'old')).toContain('diff-line-number-cell--neutral');
  });

  it('highlights unified new line numbers for additions on the cell', () => {
    expect(getLineNumberCellClass('add', 'new')).toContain('diff-line-number-cell--addition');
    expect(getLineNumberCellClass('delete', 'new')).toContain('diff-line-number-cell--neutral');
    expect(getLineNumberCellClass('normal', 'new')).toContain('diff-line-number-cell--neutral');
  });

  it('marks gutter dividers only when requested', () => {
    expect(getLineNumberCellClass('normal', 'new', false, true)).toContain(
      'diff-line-number-cell--divider',
    );
    expect(getLineNumberCellClass('normal', 'old', false, false)).not.toContain(
      'diff-line-number-cell--divider',
    );
  });

  it('uses expanded styling without overriding row background', () => {
    expect(getLineNumberCellClass('normal', 'new', true)).toContain(
      'diff-line-number-cell--expanded',
    );
  });
});
