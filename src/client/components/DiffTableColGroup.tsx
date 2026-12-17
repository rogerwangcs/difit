import React from 'react';

export const UnifiedDiffColGroup: React.FC = () => (
  <colgroup>
    <col style={{ width: 'var(--line-number-width)' }} />
    <col style={{ width: 'var(--line-number-width)' }} />
    <col />
  </colgroup>
);

export const SideBySideDiffColGroup: React.FC = () => (
  <colgroup>
    <col style={{ width: 'var(--line-number-width)' }} />
    <col style={{ width: 'var(--split-old-width, auto)' }} />
    <col style={{ width: 'var(--line-number-width)' }} />
    <col />
  </colgroup>
);
