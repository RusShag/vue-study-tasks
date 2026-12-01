<template>
  <div class="app-shell">
    <AppHeader />
    <main class="page-wrap">
      <RouterView />
    </main>
    <div v-if="notice" class="toast" :class="`toast--${notice.type}`" role="status">
      {{ notice.message }}
    </div>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'

const notice = ref(null)
let noticeTimer
function notify(message, type = 'success') {
  notice.value = { message, type }
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => { notice.value = null }, 2800)
}
provide('notify', notify)
</script>