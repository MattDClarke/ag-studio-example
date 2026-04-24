interface AppHeaderProps {
  mode: 'view' | 'edit'
  onModeChange: (mode: 'view' | 'edit') => void
  isDark: boolean
  onToggleDark: () => void
}

export function AppHeader({
  mode,
  onModeChange,
  isDark,
  onToggleDark,
}: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="mode-toggle">
        <button
          type="button"
          className={`mode-toggle-btn${mode === 'view' ? ' active' : ''}`}
          onClick={() => onModeChange('view')}
        >
          View
        </button>
        <button
          type="button"
          className={`mode-toggle-btn${mode === 'edit' ? ' active' : ''}`}
          onClick={() => onModeChange('edit')}
        >
          Edit
        </button>
      </div>
      <button
        type="button"
        className="dark-toggle"
        onClick={onToggleDark}
        title="Toggle dark mode"
      >
        {isDark ? '☀' : '☾'}
      </button>
    </header>
  )
}