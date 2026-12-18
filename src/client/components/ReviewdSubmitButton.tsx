interface ReviewdSubmitButtonProps {
  threadCount: number;
  feedbackReady: boolean;
  submitting: boolean;
  onSubmit: () => void;
  // Shortens the label for narrow screens.
  compact?: boolean;
}

export function ReviewdSubmitButton({
  threadCount,
  feedbackReady,
  submitting,
  onSubmit,
  compact = false,
}: ReviewdSubmitButtonProps) {
  const disabled = !feedbackReady || threadCount < 1 || submitting;
  const label = submitting
    ? 'Submitting…'
    : `${compact ? 'Submit' : 'Submit feedback'} (${threadCount})`;

  return (
    <button
      type="button"
      onClick={onSubmit}
      disabled={disabled}
      className="text-xs px-3 py-1.5 rounded transition-all flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        backgroundColor: 'var(--color-yellow-btn-bg)',
        color: 'var(--color-yellow-btn-text)',
        border: '1px solid var(--color-yellow-btn-border)',
        fontWeight: 600,
      }}
      onMouseEnter={(e) => {
        if (disabled) {
          return;
        }
        e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-hover-bg)';
        e.currentTarget.style.borderColor = 'var(--color-yellow-btn-hover-border)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--color-yellow-btn-bg)';
        e.currentTarget.style.borderColor = 'var(--color-yellow-btn-border)';
      }}
      title={
        feedbackReady
          ? 'Send comments to the agent (review-loop watch or listen)'
          : 'Review session not ready for submit'
      }
    >
      {label}
    </button>
  );
}
