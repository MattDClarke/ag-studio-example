import { useEffect, useRef } from 'react'

interface CreatePageDialogProps {
  open: boolean
  onClose: () => void
  onCreate: (name: string) => void
}

export function CreatePageDialog({
  open,
  onClose,
  onCreate,
}: CreatePageDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const name = inputRef.current?.value.trim()
    if (name) {
      onCreate(name)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <dialog ref={dialogRef} className="create-dialog" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <h2>Create New Page</h2>
        <input
          ref={inputRef}
          type="text"
          className="create-dialog-input"
          placeholder="Page name"
          required
        />
        <div className="create-dialog-actions">
          <button
            type="button"
            className="create-dialog-btn cancel"
            onClick={onClose}
          >
            Cancel
          </button>
          <button type="submit" className="create-dialog-btn submit">
            Create
          </button>
        </div>
      </form>
    </dialog>
  )
}