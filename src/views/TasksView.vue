<template>
  <section>
    <div class="page-heading"><div><p class="eyebrow">ВАШ УЧЕБНЫЙ ПРОЦЕСС</p><h1>Все задания</h1><p>Создавайте задачи и управляйте своим прогрессом.</p></div><button class="button button--primary" @click="openCreate">＋ Новое задание</button></div>
    <TaskStatistics :total="store.total" :completed="store.completed" :remaining="store.remaining" />
    <TaskFilters v-model:search="search" v-model:subject="subject" v-model:priority="priority" v-model:status="status" :subjects="subjects" />
    <div class="results-line"><span>Найдено: <strong>{{ filteredTasks.length }}</strong></span><label>Сортировка <select v-model="sortOrder"><option value="asc">Сначала ближайшие</option><option value="desc">Сначала поздние</option></select></label></div>
    <div v-if="filteredTasks.length" class="task-grid">
      <TaskCard v-for="task in filteredTasks" :key="task.id" :task="task" @edit="openEdit" @delete="removeTask" @status="changeStatus" />
    </div>
    <div v-else class="empty-state"><div class="empty-icon">⌕</div><h3>{{ store.tasks.length ? 'Ничего не найдено' : 'Список пока пуст' }}</h3><p>{{ store.tasks.length ? 'Измените параметры поиска или фильтры.' : 'Создайте первое задание — это займёт всего минуту.' }}</p><button v-if="!store.tasks.length" class="button button--primary" @click="openCreate">Создать задание</button><button v-else class="text-button" @click="clearFilters">Сбросить фильтры</button></div>
    <div v-if="showForm" class="modal-backdrop" @click.self="closeForm">
      <div class="modal-panel"><TaskForm :key="editingTask?.id || 'new'" :task="editingTask" @save="saveTask" @cancel="closeForm" /></div>
    </div>
  </section>
</template>
<script setup>
import { computed, inject, ref } from 'vue'
import { useTasksStore } from '../stores/tasks'
import TaskStatistics from '../components/TaskStatistics.vue'
import TaskFilters from '../components/TaskFilters.vue'
import TaskCard from '../components/TaskCard.vue'
import TaskForm from '../components/TaskForm.vue'
const store = useTasksStore()
const notify = inject('notify')
const subjects = ['Математика', 'Информатика', 'История', 'Физика', 'Веб-разработка', 'Другое']
const search = ref(''), subject = ref(''), priority = ref(''), status = ref(''), sortOrder = ref('asc')
const showForm = ref(false), editingTask = ref(null)
const filteredTasks = computed(() => {
  const normalizedSearch = search.value.trim().toLocaleLowerCase('ru')
  return store.tasks.filter(task =>
    task.title.toLocaleLowerCase('ru').includes(normalizedSearch) &&
    (!subject.value || task.subject === subject.value) &&
    (!priority.value || task.priority === priority.value) &&
    (!status.value || task.status === status.value)
  ).sort((a, b) => {
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1
    return sortOrder.value === 'asc' ? a.dueDate.localeCompare(b.dueDate) : b.dueDate.localeCompare(a.dueDate)
  })
})
function openCreate() { editingTask.value = null; showForm.value = true }
function openEdit(task) { editingTask.value = { ...task }; showForm.value = true }
function closeForm() { showForm.value = false; editingTask.value = null }
function saveTask(payload) {
  if (editingTask.value) { store.updateTask(editingTask.value.id, payload); notify?.('Изменения сохранены.') }
  else { store.addTask(payload); notify?.('Задание добавлено.') }
  closeForm()
}
function removeTask(id) { if (confirm('Удалить это задание?')) { store.removeTask(id); notify?.('Задание удалено.') } }
function changeStatus(id, value) { store.setStatus(id, value); notify?.('Статус задания обновлён.') }
function clearFilters() { search.value = ''; subject.value = ''; priority.value = ''; status.value = '' }
</script>