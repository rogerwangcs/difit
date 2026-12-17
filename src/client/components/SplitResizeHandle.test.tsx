import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { resetClientSettingsForTests } from '../services/userSettings';

import { SplitResizeHandle } from './SplitResizeHandle';

const getWidth = () => document.documentElement.style.getPropertyValue('--split-old-width');

const renderHandle = () => {
  render(
    <table>
      <tbody>
        <tr>
          <td>
            <SplitResizeHandle />
          </td>
        </tr>
      </tbody>
    </table>,
  );
  vi.spyOn(screen.getByRole('table'), 'getBoundingClientRect').mockReturnValue({
    left: 0,
    width: 1000,
  } as DOMRect);
  vi.spyOn(screen.getByRole('cell'), 'getBoundingClientRect').mockReturnValue({
    left: 50,
    width: 450,
  } as DOMRect);
  return screen.getByTestId('split-resize-handle');
};

describe('SplitResizeHandle', () => {
  beforeEach(() => {
    resetClientSettingsForTests();
    document.documentElement.style.removeProperty('--split-old-width');
  });

  it('resizes the old side while dragging', () => {
    fireEvent.mouseDown(renderHandle(), { button: 0, clientX: 500 });
    fireEvent.mouseMove(document, { clientX: 350 });
    fireEvent.mouseUp(document);

    expect(getWidth()).toBe('30%');
  });

  it('clamps the width and resets on double click', () => {
    const handle = renderHandle();
    fireEvent.mouseDown(handle, { button: 0, clientX: 500 });
    fireEvent.mouseMove(document, { clientX: 0 });
    fireEvent.mouseUp(document);
    expect(getWidth()).toBe('15%');

    fireEvent.doubleClick(handle);
    expect(getWidth()).toBe('');
  });
});
