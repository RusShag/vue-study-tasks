<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-mark">УЗ</span>
        <span>Учебный план</span>
      </RouterLink>
      <nav aria-label="Основная навигация">
        <RouterLink to="/">Обзор</RouterLink>
        <RouterLink to="/tasks">Задания</RouterLink>
      </nav>
    </div>
  </header>
</template>
<script setup>
import { RouterLink } from 'vue-router'
</script>