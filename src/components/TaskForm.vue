<template>
  <form class="task-form" @submit.prevent="submit">
    <div class="form-heading"><div><p class="eyebrow">{{ task ? 'ИЗМЕНЕНИЕ' : 'НОВОЕ ЗАДАНИЕ' }}</p><h2>{{ task ? 'Редактировать задание' : 'Создать задание' }}</h2></div>
      <button v-if="task" type="button" class="icon-button" aria-label="Закрыть форму" @click="$emit('cancel')">×</button>
    </div>
    <label>Название <span class="required">*</span>
      <input v-model="form.title" maxlength="100" placeholder="Например, лабораторная работа № 2" required />
    </label>
    <label>Описание
      <textarea v-model="form.description" rows="3" placeholder="Краткое описание задания"></textarea>
    </label>
    <div class="form-row">
      <label>Дисциплина
        <select v-model="form.subject"><option v-for="item in subjects" :key="item">{{ item }}</option></select>
      </label>
      <label>Приоритет
        <select v-model="form.priority"><option>Низкий</option><option>Средний</option><option>Высокий</option></select>
      </label>
    </div>
    <div class="form-row">
      <label>Срок выполнения
        <input v-model="form.dueDate" type="date" />
      </label>
      <label>Статус
        <select v-model="form.status"><option>Новое</option><option>В работе</option><option>Выполнено</option></select>
      </label>
    </div>
    <p v-if="error" class="field-error" role="alert">{{ error }}</p>
    <div class="form-actions"><button type="button" class="button button--ghost" @click="$emit('cancel')">Отмена</button><button class="button button--primary" type="submit">{{ task ? 'Сохранить изменения' : 'Добавить задание' }}</button></div>
  </form>
</template>
<script setup>
import { reactive, ref, watch } from 'vue'
const props = defineProps({ task: { type: Object, default: null } })
const emit = defineEmits(['save', 'cancel'])
const subjects = ['Математика', 'Информатика', 'История', 'Физика', 'Веб-разработка', 'Другое']
const emptyForm = () => ({ title: '', description: '', subject: 'Веб-разработка', priority: 'Средний', dueDate: '', status: 'Новое' })
const form = reactive(emptyForm())
const error = ref('')
watch(() => props.task, value => { Object.assign(form, value ? { ...value } : emptyForm()); error.value = '' }, { immediate: true })
function submit() {
  if (!form.title.trim()) { error.value = 'Введите название задания.'; return }
  emit('save', { ...form, title: form.title.trim() })
  if (!props.task) Object.assign(form, emptyForm())
}
</script>