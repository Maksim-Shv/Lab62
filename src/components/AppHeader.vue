<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import { useRouter } from 'vue-router'

const themeStore = useThemeStore()
const router = useRouter()

const goToHome = () => router.push('/')
const goToCreateAuthor = () => router.push('/create-author')
const goToCreatePost = () => router.push('/create-post')
</script>

<template>
  <header class="navbar bg-base-100 shadow-lg sticky top-0 z-50">
    <div class="flex-1">
      <button @click="goToHome" class="btn btn-ghost text-xl">
        📝 Мікроблог
      </button>
    </div>
    <div class="flex-none gap-2">
      <button @click="goToCreateAuthor" class="btn btn-ghost btn-sm gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span class="hidden sm:inline">Автор</span>
      </button>
      <button @click="goToCreatePost" class="btn btn-ghost btn-sm gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span class="hidden sm:inline">Пост</span>
      </button>
      <button @click="themeStore.toggleTheme" class="btn btn-circle btn-ghost">
        <svg v-if="themeStore.currentTheme === 'light'" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </button>
    </div>
  </header>
</template>