<script setup lang="ts">
import { computed } from 'vue'
import { usePostsStore } from '@/stores/posts'
import { useAuthorsStore } from '@/stores/authors'
import PostCard from '@/components/PostCard.vue'

const postsStore = usePostsStore()
const authorsStore = useAuthorsStore()

const posts = computed(() => postsStore.allPosts)

const getAuthor = (authorId: string) => {
  return authorsStore.getAuthorById(authorId)
}
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-3xl font-bold">Стрічка постів</h1>

    <div v-if="posts.length === 0" class="alert alert-info">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="stroke-current shrink-0 w-6 h-6">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>Поки що немає жодного поста. Створіть автора і додайте перший пост!</span>
    </div>

    <div v-else class="grid gap-4">
      <PostCard v-for="post in posts" :key="post.id" :post="post" :author="getAuthor(post.authorId)!" />
    </div>
  </div>
</template>