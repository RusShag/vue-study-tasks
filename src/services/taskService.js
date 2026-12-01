
const STORAGE_KEY = 'study-task-manager.tasks'

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error('Не удалось прочитать задания из localStorage:', error)
    return []
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    return true
  } catch (error) {
    console.error('Не удалось сохранить задания:', error)
    return false
  }
}

export { STORAGE_KEY }
