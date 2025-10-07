// src/helpers/taskUtils.js
export function isDuplicate(tasks, title, editingId) {
  return tasks.some(t =>
    t.title.toLowerCase() === title.toLowerCase() &&
    (!editingId || t.id !== editingId)
  )
}
