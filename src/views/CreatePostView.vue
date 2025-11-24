<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePostsStore } from '@/stores/posts'
import { useAuthorsStore } from '@/stores/authors'
import { POST_TYPES } from '@/constants'
import type { PostType } from '@/types'

const router = useRouter()
const postsStore = usePostsStore()
const authorsStore = useAuthorsStore()

const authorId = ref('')
const title = ref('')
const content = ref('')
const type = ref<PostType>('Games')

const authors = computed(() => authorsStore.allAuthors)

const handleSubmit = () => {
  if (authorId.value && title.value.trim() && content.value.trim()) {
    postsStore.addPost(authorId.value, title.value, content.value, type.value)
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-3xl font-bold">Створити пост</h1>

    <div v-if="authors.length === 0" class="alert alert-warning">
      <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      <span>Спочатку створіть автора!</span>
    </div>

    <div v-else class="card bg-base-100 shadow-xl">
      <div class="card-body space-y-4">
        <div class="form-control">
          <label class="label">
            <span class="label-text">Автор</span>
          </label>
          <select v-model="authorId" class="select select-bordered">
            <option value="">Оберіть автора</option>
            <option v-for="author in authors" :key="author.id" :value="author.id">
              {{ author.name }}
            </option>
          </select>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text">Назва поста</span>
          </label>
          <input v-model="title" type="text" placeholder="Введіть назву" class="input input-bordered" />
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text">Опис</span>
          </label>
          <textarea v-model="content" class="textarea textarea-bordered h-32" placeholder="Введіть опис"></textarea>
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text">Тип поста</span>
          </label>
          <select v-model="type" class="select select-bordered">
            <option v-for="postType in POST_TYPES" :key="postType" :value="postType">
              {{ postType }}
            </option>
          </select>
        </div>

        <button @click="handleSubmit" class="btn btn-primary" :disabled="!authorId || !title.trim() || !content.trim()">
          Створити пост
        </button>
      </div>
    </div>
  </div>
</template>