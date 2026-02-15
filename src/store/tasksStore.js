// Simple tasks persistence helpers using localStorage.
// Keeps persistence logic separate so the component stays focused on UI.

export function loadTasks() {
  const saved = localStorage.getItem('tasks')
  return saved ? JSON.parse(saved) : []
}

export function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

export function loadNextId() {
  const v = localStorage.getItem('nextId')
  return v ? parseInt(v, 10) : 1
}

export function saveNextId(nextId) {
  localStorage.setItem('nextId', String(nextId))
}
