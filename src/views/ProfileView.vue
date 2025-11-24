<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthorsStore } from '@/stores/authors'
import { usePostsStore } from '@/stores/posts'
import PostCard from '@/components/PostCard.vue'
import { POST_TYPES, POST_TYPE_COLORS } from '@/constants'
import type { PostType } from '@/types'

const route = useRoute()
const authorsStore = useAuthorsStore()
const postsStore = usePostsStore()

const authorId = computed(() => route.params.id as string)
const author = computed(() => authorsStore.getAuthorById(authorId.value))
const filterType = ref<PostType | 'all'>('all')
const countValue = ref(0)

const totalPosts = computed(() => postsStore.getTotalPostsByAuthor(authorId.value))
const filteredPosts = computed(() => {
  return postsStore.getPostsByAuthorAndType(authorId.value, filterType.value).value
})

// аним countdown 
const animateCount = () => {
  countValue.value = 0
  setTimeout(() => {
    countValue.value = totalPosts.value
  }, 500)
}

// подсчёт Пс-в.по теме.
const getTypeCount = (type: PostType) => {
  return postsStore.getPostCountByType(authorId.value, type)
}

onMounted(() => {
  animateCount()
})

watch(totalPosts, () => {
  animateCount()
})
</script>

<template>
  <div v-if="author" class="space-y-6">
    <!-- Инф.Автор -->
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <div class="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <div class="avatar">
            <div class="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
              <img :src="author.avatar" :alt="author.name" />
            </div>
          </div>

          <div class="flex-1 text-center md:text-left space-y-4">
            <h1 class="text-3xl font-bold">{{ author.name }}</h1>

            <!-- Стат. -->
            <div class="stats shadow">
              <div class="stat">
                <div class="stat-title">Всього постів</div>
                <div class="stat-value text-primary">
                  <span class="countdown">
                    <span :style="{ '--value': countValue }"></span>
                  </span>
                </div>
              </div>
            </div>


            <div class="flex flex-wrap gap-2 justify-center md:justify-start">
              <div v-for="type in POST_TYPES" :key="type" v-show="getTypeCount(type) > 0"
                :class="`badge badge-${POST_TYPE_COLORS[type]} badge-lg gap-2`">
                {{ type }}: {{ getTypeCount(type) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- список п -->
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <h2 class="card-title">Пости автора</h2>
          <select v-model="filterType" class="select select-bordered select-sm">
            <option value="all">Всі типи</option>
            <option v-for="type in POST_TYPES" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>

        <div v-if="filteredPosts.length === 0" class="alert alert-info">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            class="stroke-current shrink-0 w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span>У цього автора поки немає постів {{ filterType !== 'all' ? `типу ${filterType}` : '' }}</span>
        </div>

        <div v-else class="space-y-4">
          <PostCard v-for="post in filteredPosts" :key="post.id" :post="post" :author="author" />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="alert alert-error">
    <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span>Автора не знайдено</span>
  </div>
</template>