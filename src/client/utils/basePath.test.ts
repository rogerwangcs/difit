import { describe, expect, it } from 'vitest';

import { getBasePath, withBasePath } from './basePath';

describe('getBasePath', () => {
  it('is empty at the origin root', () => {
    expect(getBasePath('http://127.0.0.1:15666/')).toBe('');
  });

  it('is the mount prefix without a trailing slash', () => {
    expect(getBasePath('https://work.tailf55ccc.ts.net/review/15666/')).toBe('/review/15666');
  });

  it('ignores the query and hash', () => {
    expect(getBasePath('https://h/review/15666/?a=1#x')).toBe('/review/15666');
  });
});

describe('withBasePath', () => {
  it('prefixes root-absolute paths', () => {
    expect(withBasePath('/api/diff?x=1', '/review/15666')).toBe('/review/15666/api/diff?x=1');
  });

  it('leaves full URLs and protocol-relative URLs alone', () => {
    expect(withBasePath('http://localhost:4966/api/diff', '/review/1')).toBe(
      'http://localhost:4966/api/diff',
    );
    expect(withBasePath('//host/api', '/review/1')).toBe('//host/api');
  });

  it('leaves relative paths alone', () => {
    expect(withBasePath('api/diff', '/review/1')).toBe('api/diff');
  });

  it('returns the path unchanged at the root', () => {
    expect(withBasePath('/api/diff', '')).toBe('/api/diff');
  });
});
