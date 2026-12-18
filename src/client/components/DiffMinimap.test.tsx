import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { CommentThread } from '../../types/diff';

import { DiffMinimap } from './DiffMinimap';

const message = {
  id: 'm',
  body: 'b',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function thread(id: string, kind?: CommentThread['kind']): CommentThread {
  return {
    id,
    kind,
    file: 'a.ts',
    line: 1,
    createdAt: message.createdAt,
    updatedAt: message.updatedAt,
    messages: [message],
  };
}

function makeContainer(scrollHeight: number, clientHeight: number, scrollTop = 0) {
  const el = document.createElement('main');
  Object.defineProperty(el, 'scrollHeight', { value: scrollHeight, configurable: true });
  Object.defineProperty(el, 'clientHeight', { value: clientHeight, configurable: true });
  el.scrollTop = scrollTop;
  document.body.appendChild(el);
  return el;
}

describe('DiffMinimap', () => {
  it('renders nothing when the diff does not overflow', async () => {
    const el = makeContainer(500, 500);
    render(<DiffMinimap containerRef={{ current: el }} threads={[thread('t1')]} />);
    await new Promise((resolve) => setTimeout(resolve, 30));
    expect(screen.queryByTestId('diff-minimap')).not.toBeInTheDocument();
  });

  it('shows the viewport box and one marker per thread', async () => {
    const el = makeContainer(2000, 500, 500);
    render(
      <DiffMinimap
        containerRef={{ current: el }}
        threads={[thread('t1'), thread('t2', 'question')]}
      />,
    );
    await waitFor(() => expect(screen.getByTestId('diff-minimap')).toBeInTheDocument());
    expect(screen.getAllByTestId('diff-minimap-marker')).toHaveLength(2);
    const viewport = screen.getByTestId('diff-minimap-viewport');
    expect(viewport.style.top).toBe('25%');
    expect(viewport.style.height).toBe('25%');
  });
});
