<template>
  <article class="task-card">
    <div class="task-card-top"><span class="subject-tag">{{ task.subject }}</span><span class="priority" :class="`priority--${priorityClass}`">{{ task.priority }}</span></div>
    <h3 :class="{ 'task-done': task.status === 'Выполнено' }">{{ task.title }}</h3>
    <p v-if="task.description" class="task-description">{{ task.description }}</p>
    <div class="task-meta"><span>Срок: {{ task.dueDate || 'не указан' }}</span><span class="status-dot" :class="`status--${statusClass}`">{{ task.status }}</span></div>
    <div class="task-actions">
      <label class="status-control"><span class="sr-only">Статус задания</span><select :value="task.status" @change="$emit('status', task.id, $event.target.value)"><option>Новое</option><option>В работе</option><option>Выполнено</option></select></label>
      <button class="text-button" @click="$emit('edit', task)">Изменить</button>
      <button class="text-button danger" @click="$emit('delete', task.id)">Удалить</button>
    </div>
  </article>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ task: { type: Object, required: true } })
defineEmits(['edit', 'delete', 'status'])
const priorityClass = computed(() => ({ 'Низкий': 'low', 'Средний': 'medium', 'Высокий': 'high' }[props.task.priority]))
const statusClass = computed(() => ({ 'Новое': 'new', 'В работе': 'progress', 'Выполнено': 'done' }[props.task.status]))
</script>