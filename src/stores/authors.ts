import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Author } from "@/types";

export const useAuthorsStore = defineStore("authors", () => {
  const authors = ref<Author[]>([]);

  const addAuthor = (name: string, avatar: string): Author => {
    const newAuthor: Author = {
      id: Date.now().toString(),
      name,
      avatar,
    };
    authors.value.push(newAuthor);
    return newAuthor;
  };

  const getAuthorById = (id: string): Author | undefined => {
    return authors.value.find((author) => author.id === id);
  };

  const allAuthors = computed(() => authors.value);

  return {
    authors,
    allAuthors,
    addAuthor,
    getAuthorById,
  };
});
