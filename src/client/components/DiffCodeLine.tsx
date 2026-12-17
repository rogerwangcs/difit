import { type DiffLine, type ExpandedLine } from '../../types/diff';
import { useFileLevelTokensLookup } from '../contexts/FileLevelTokensContext';
import { type DiffSegment } from '../utils/wordLevelDiff';

import { EnhancedShikiSyntaxHighlighter } from './EnhancedShikiSyntaxHighlighter';
import { WordLevelDiffHighlighter } from './WordLevelDiffHighlighter';

interface DiffCodeLineProps {
  line: Pick<DiffLine | ExpandedLine, 'type' | 'content' | 'oldLineNumber' | 'newLineNumber'>;
  syntaxTheme?: string;
  filename?: string;
  diffSegments?: DiffSegment[];
}

export function DiffCodeLine({ line, syntaxTheme, filename, diffSegments }: DiffCodeLineProps) {
  const { getOldTokens, getNewTokens } = useFileLevelTokensLookup();
  const getPrecomputedTokens = () => {
    const oldSideTokens =
      line.oldLineNumber != null ? (getOldTokens?.(line.oldLineNumber) ?? null) : null;
    // Deleted lines exist only on the old side.
    if (line.type === 'delete') {
      return oldSideTokens ? [oldSideTokens] : null;
    }
    // Other lines use the new side, falling back to the old side when there is
    // no new line number.
    const lineTokens =
      line.newLineNumber != null ? (getNewTokens?.(line.newLineNumber) ?? null) : oldSideTokens;
    return lineTokens ? [lineTokens] : null;
  };

  return (
    <div className="diff-code-line-host flex items-center relative">
      {diffSegments ? (
        <WordLevelDiffHighlighter
          segments={diffSegments}
          className="flex-1 px-1 text-code-primary whitespace-pre-wrap break-all overflow-wrap-break-word select-text"
        />
      ) : (
        <EnhancedShikiSyntaxHighlighter
          code={line.content}
          className="flex-1 px-1 text-code-primary whitespace-pre-wrap break-all overflow-wrap-break-word select-text [&_pre]:m-0 [&_pre]:p-0 [&_pre]:!bg-transparent [&_pre]:font-inherit [&_pre]:text-inherit [&_pre]:leading-inherit [&_code]:!bg-transparent [&_code]:font-inherit [&_code]:text-inherit [&_code]:leading-inherit"
          syntaxTheme={syntaxTheme}
          filename={filename}
          precomputedTokens={getPrecomputedTokens()}
        />
      )}
    </div>
  );
}
