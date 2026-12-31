import { useEffect, useRef, useState } from 'react'

export interface PaletteCommand {
  id: string
  title: string
  detail: string
  run: () => void
  disabled?: boolean
}

export default function CommandPalette({
  open,
  commands,
  onClose,
}: {
  open: boolean
  commands: PaletteCommand[]
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const filtered = commands.filter((command) =>
    `${command.title} ${command.detail}`.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal()
    if (!open && dialog.current?.open) dialog.current.close()
    if (open) {
      setQuery('')
      setActive(0)
    }
  }, [open])

  useEffect(() => {
    if (open && filtered[active]) {
      document.getElementById(`command-${filtered[active].id}`)?.scrollIntoView({ block: 'nearest' })
    }
  }, [active, filtered, open])

  const select = (command: PaletteCommand) => {
    if (command.disabled) return
    onClose()
    command.run()
  }

  return (
    <dialog
      ref={dialog}
      className="command-dialog"
      aria-labelledby="command-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onMouseDown={(event) => {
        if (event.target === dialog.current) onClose()
      }}
    >
      <div className="command-panel">
        <div className="command-title-row">
          <span className="eyebrow">COMMAND / 00</span>
          <button className="quiet-button" onClick={onClose} aria-label="Close command palette">ESC</button>
        </div>
        <h2 id="command-title" className="sr-only">Command palette</h2>
        <label className="sr-only" htmlFor="command-search">Search commands</label>
        <input
          autoFocus
          id="command-search"
          className="command-search"
          type="search"
          role="combobox"
          placeholder="Search sections, tools, actions…"
          value={query}
          aria-controls="command-options"
          aria-expanded="true"
          aria-activedescendant={filtered[active] ? `command-${filtered[active].id}` : undefined}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setActive((index) => (index + 1) % Math.max(filtered.length, 1))
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault()
              setActive((index) => (index - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1))
            }
            if (event.key === 'Enter' && filtered[active]) {
              event.preventDefault()
              select(filtered[active])
            }
          }}
        />
        <div id="command-options" className="command-list" role="listbox" aria-label="Available commands">
          {filtered.map((command, index) => (
            <button
              className={`command-option${index === active ? ' is-active' : ''}`}
              id={`command-${command.id}`}
              key={command.id}
              role="option"
              aria-selected={index === active}
              disabled={command.disabled}
              onMouseEnter={() => setActive(index)}
              onClick={() => select(command)}
            >
              <span>
                <strong>{command.title}</strong>
                <small>{command.detail}</small>
              </span>
              <span className="command-enter">{command.disabled ? 'UNAVAILABLE' : '↵'}</span>
            </button>
          ))}
          {filtered.length === 0 && <p className="empty-search">No matching command.</p>}
        </div>
        <div className="command-hint"><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></div>
      </div>
    </dialog>
  )
}
