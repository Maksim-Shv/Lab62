<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthorsStore } from '@/stores/authors'
import { AVATARS } from '@/constants'

const router = useRouter()
const authorsStore = useAuthorsStore()

const name = ref('')
const selectedAvatar = ref(AVATARS[0])

const handleSubmit = () => {
  if (name.value.trim()) {
    const newAuthor = authorsStore.addAuthor(name.value, selectedAvatar.value)
    router.push(`/profile/${newAuthor.id}`)
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <h1 class="text-3xl font-bold">Створити автора</h1>

    <div class="card bg-base-100 shadow-xl">
      <div class="card-body space-y-4">
        <div class="form-control">
          <label class="label">
            <span class="label-text">Ім'я автора</span>
          </label>
          <input v-model="name" type="text" placeholder="Введіть ім'я" class="input input-bordered"
            @keyup.enter="handleSubmit" />
        </div>

        <div class="form-control">
          <label class="label">
            <span class="label-text">Виберіть аватар</span>
          </label>
          <div class="grid grid-cols-3 gap-4 sm:grid-cols-6">
            <div v-for="(avatar, idx) in AVATARS" :key="idx" @click="selectedAvatar = avatar" :class="[
              'avatar cursor-pointer hover:scale-110 transition-transform',
              selectedAvatar === avatar ? 'ring ring-primary ring-offset-2' : ''
            ]">
              <div class="w-16 rounded-full">
                <img :src="avatar" :alt="`Avatar ${idx + 1}`" />
              </div>
            </div>
          </div>
        </div>

        <button @click="handleSubmit" class="btn btn-primary" :disabled="!name.trim()">
          Створити автора
        </button>
      </div>
    </div>
  </div>
</template>