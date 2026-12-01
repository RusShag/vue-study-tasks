<template>
  <section class="stats-grid" aria-label="Статистика заданий">
    <article class="stat-card"><span>Всего заданий</span><strong>{{ total }}</strong></article>
    <article class="stat-card"><span>Выполнено</span><strong class="green">{{ completed }}</strong></article>
    <article class="stat-card"><span>Осталось</span><strong class="orange">{{ remaining }}</strong></article>
  </section>
</template>
<script setup>
defineProps({ total: { type: Number, required: true }, completed: { type: Number, required: true }, remaining: { type: Number, required: true } })
</script>