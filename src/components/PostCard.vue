<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Post, Author } from '@/types'
import { POST_TYPE_COLORS } from '@/constants'

interface Props {
  post: Post
  author: Author
}

const props = defineProps<Props>()
const router = useRouter()

const badgeColor = computed(() => POST_TYPE_COLORS[props.post.type])

const goToProfile = () => {
  router.push(`/profile/${props.author.id}`)
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <div class="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300">
    <div class="card-body">
      <div class="flex items-center gap-4 mb-4">
        <div @click="goToProfile" class="avatar cursor-pointer hover:scale-110 transition-transform">
          <div class="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img :src="author.avatar" :alt="author.name" />
          </div>
        </div>
        <div class="flex-1">
          <h3 @click="goToProfile" class="font-bold cursor-pointer hover:text-primary transition-colors">
            {{ author.name }}
          </h3>
          <p class="text-sm opacity-70">{{ formatDate(post.createdAt) }}</p>
        </div>
        <div :class="`badge badge-${badgeColor} badge-lg`">
          {{ post.type }}
        </div>
      </div>
      <h2 class="card-title">{{ post.title }}</h2>
      <p class="opacity-80">{{ post.content }}</p>
    </div>
  </div>
</template>