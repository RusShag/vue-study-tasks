<template>
  <section class="filters panel">
    <label class="search-field">Поиск
      <input :value="search" type="search" placeholder="Название задания..." @input="$emit('update:search', $event.target.value)" />
    </label>
    <label>Дисциплина
      <select :value="subject" @change="$emit('update:subject', $event.target.value)">
        <option value="">Все дисциплины</option><option v-for="item in subjects" :key="item">{{ item }}</option>
      </select>
    </label>
    <label>Приоритет
      <select :value="priority" @change="$emit('update:priority', $event.target.value)">
        <option value="">Любой</option><option>Низкий</option><option>Средний</option><option>Высокий</option>
      </select>
    </label>
    <label>Статус
      <select :value="status" @change="$emit('update:status', $event.target.value)">
        <option value="">Все статусы</option><option>Новое</option><option>В работе</option><option>Выполнено</option>
      </select>
    </label>
  </section>
</template>
<script setup>
defineProps({ search: String, subject: String, priority: String, status: String, subjects: { type: Array, default: () => [] } })
defineEmits(['update:search', 'update:subject', 'update:priority', 'update:status'])
</script>