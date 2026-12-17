import { describe, expect, it } from 'vitest';

import { isTestFile } from './testFiles';

describe('isTestFile', () => {
  it.each([
    'src/a.test.ts',
    'a.spec.tsx',
    'functions/__tests__/rules/room.ts',
    'pkg/test_views.py',
    'pkg/server_test.go',
    'app/src/FooTest.java',
    'tests/helpers.py',
  ])('matches %s', (path) => {
    expect(isTestFile(path)).toBe(true);
  });

  it.each(['src/a.ts', 'src/testUtils.ts', 'src/latest.py', 'src/contest/a.ts', 'Contest.java.md'])(
    'ignores %s',
    (path) => {
      expect(isTestFile(path)).toBe(false);
    },
  );
});
