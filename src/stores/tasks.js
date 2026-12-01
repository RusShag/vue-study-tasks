import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { loadTasks, saveTasks } from '../services/taskService'

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref(loadTasks())
  const total = computed(() => tasks.value.length)
  const completed = computed(() => tasks.value.filter(task => task.status === 'Выполнено').length)
  const remaining = computed(() => total.value - completed.value)

  watch(tasks, value => { saveTasks(value) }, { deep: true })

  function addTask(payload) {
    tasks.value.unshift({
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      title: payload.title.trim(),
      description: payload.description.trim(),
      subject: payload.subject,
      priority: payload.priority,
      dueDate: payload.dueDate,
      status: payload.status || 'Новое'
    })
  }

  function updateTask(id, payload) {
    const index = tasks.value.findIndex(task => task.id === id)
    if (index === -1) return false
    tasks.value[index] = { ...tasks.value[index], ...payload, title: payload.title.trim(), description: payload.description.trim() }
    return true
  }

  function removeTask(id) {
    const index = tasks.value.findIndex(task => task.id === id)
    if (index === -1) return false
    tasks.value.splice(index, 1)
    return true
  }

  function setStatus(id, status) {
    const task = tasks.value.find(item => item.id === id)
    if (!task) return false
    task.status = status
    return true
  }

  return { tasks, total, completed, remaining, addTask, updateTask, removeTask, setStatus }
})