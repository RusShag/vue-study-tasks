import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { useTasksStore } from '../src/stores/tasks'
import TaskStatistics from '../src/components/TaskStatistics.vue'
import TaskForm from '../src/components/TaskForm.vue'
import { loadTasks, saveTasks } from '../src/services/taskService'

function createStorageMock() {
  let store = {}
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null
    },
    setItem(key, value) {
      store[key] = String(value)
    },
    removeItem(key) {
      delete store[key]
    },
    clear() {
      store = {}
    }
  }
}

describe('Система управления учебными заданиями', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    vi.stubGlobal('localStorage', createStorageMock())
    setActivePinia(createPinia())
  })

  it('создаёт задание с корректными данными', () => {
    const store = useTasksStore()

    store.addTask({
      title: 'Лабораторная работа',
      description: 'Vue',
      subject: 'Информатика',
      priority: 'Высокий',
      dueDate: '2026-12-10'
    })

    expect(store.total).toBe(1)
    expect(store.tasks[0].title).toBe('Лабораторная работа')
  })

  it('не отправляет форму без названия', async () => {
    const wrapper = mount(TaskForm)

    await wrapper.find('form').trigger('submit')

    expect(wrapper.emitted('save')).toBeUndefined()
    expect(wrapper.text()).toContain('Введите название задания.')
  })

  it('редактирует существующее задание', () => {
    const store = useTasksStore()

    store.addTask({
      title: 'Черновик',
      description: '',
      subject: 'Физика',
      priority: 'Низкий',
      dueDate: ''
    })

    const id = store.tasks[0].id

    expect(store.updateTask(id, {
      title: 'Готовая работа',
      description: '',
      subject: 'Физика',
      priority: 'Средний',
      dueDate: ''
    })).toBe(true)

    expect(store.tasks[0].title).toBe('Готовая работа')
  })

  it('удаляет задание и обновляет количество', () => {
    const store = useTasksStore()

    store.addTask({
      title: 'Удалить',
      description: '',
      subject: 'История',
      priority: 'Низкий',
      dueDate: ''
    })

    const id = store.tasks[0].id

    store.removeTask(id)

    expect(store.total).toBe(0)
  })

  it('рассчитывает статистику после смены статуса', () => {
    const store = useTasksStore()

    store.addTask({
      title: 'Задание',
      description: '',
      subject: 'Математика',
      priority: 'Средний',
      dueDate: ''
    })

    store.setStatus(store.tasks[0].id, 'Выполнено')

    expect(store.completed).toBe(1)
    expect(store.remaining).toBe(0)
  })

  it('сохраняет и загружает данные из localStorage', () => {
    const data = [
      { id: '1', title: 'Сохранённое', status: 'Новое' }
    ]

    const storage = {
      value: null,

      getItem() {
        return this.value
      },

      setItem(key, value) {
        this.value = value
      }
    }

    vi.stubGlobal('localStorage', storage)

    saveTasks(data)

    expect(JSON.parse(storage.value)).toEqual(data)
    expect(loadTasks()).toEqual(data)
  })

  it('показывает значения статистики в компоненте', () => {
    const wrapper = mount(
        TaskStatistics,
        /** @type {any} */ ({
          props: {
            total: 4,
            completed: 1,
            remaining: 3
          }
        })
    )

    expect(wrapper.text()).toContain('4')
    expect(wrapper.text()).toContain('1')
    expect(wrapper.text()).toContain('3')
  })
})