<template>
  <section>
    <div class="hero">
      <div><p class="eyebrow">ЛИЧНЫЙ УЧЕБНЫЙ ПРОСТРАНСТВО</p><h1>Учёба под<br /><span>контролем.</span></h1><p class="hero-copy">Планируйте задания, следите за сроками и отмечайте свой прогресс в одном месте.</p><RouterLink class="button button--primary" to="/tasks">Перейти к заданиям <span>→</span></RouterLink></div>
      <div class="hero-art" aria-hidden="true"><div class="art-ring"></div><div class="art-note"><span>✓</span><strong>План на сегодня</strong><small>Маленькие шаги — большой результат</small></div><div class="art-number">01</div></div>
    </div>
    <TaskStatistics :total="store.total" :completed="store.completed" :remaining="store.remaining" />
    <div class="section-heading"><div><p class="eyebrow">ПОСЛЕДНИЕ ДОБАВЛЕНИЯ</p><h2>Ваши задания</h2></div><RouterLink class="inline-link" to="/tasks">Все задания →</RouterLink></div>
    <div v-if="recentTasks.length" class="task-grid"><TaskCard v-for="task in recentTasks" :key="task.id" :task="task" @status="changeStatus" /></div>
    <div v-else class="empty-state"><div class="empty-icon">✳</div><h3>Пока здесь спокойно</h3><p>Добавьте первое учебное задание, чтобы начать планирование.</p><RouterLink class="inline-link" to="/tasks">Создать первое задание →</RouterLink></div>
  </section>
</template>
<script setup>
import { computed, inject } from 'vue'
import { RouterLink } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
import TaskStatistics from '../components/TaskStatistics.vue'
import TaskCard from '../components/TaskCard.vue'
const store = useTasksStore()
const notify = inject('notify')
const recentTasks = computed(() => store.tasks.slice(0, 3))
function changeStatus(id, status) { store.setStatus(id, status); notify?.('Статус задания обновлён.') }
</script>