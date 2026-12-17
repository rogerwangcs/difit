import { matchesAutoViewedPatterns } from './autoViewedPatterns';

// Test files start collapsed. Patterns without a slash match the file name only.
const TEST_FILE_PATTERNS = [
  // JavaScript / TypeScript
  '*.test.*',
  '*.spec.*',
  '**/__tests__/**',
  '**/__mocks__/**',
  '**/__snapshots__/**',
  // Python
  'test_*.py',
  '*_test.py',
  'conftest.py',
  // Go, Ruby
  '*_test.go',
  '*_spec.rb',
  '*_test.rb',
  // Java, Kotlin, Swift
  '*Test.java',
  '*Tests.java',
  '*Test.kt',
  '*Tests.kt',
  '*Tests.swift',
  // Dedicated test folders
  '**/test/**',
  '**/tests/**',
];

export function isTestFile(filePath: string): boolean {
  return matchesAutoViewedPatterns(filePath, TEST_FILE_PATTERNS);
}
