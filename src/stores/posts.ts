import { defineStore } from "pinia";
import { ref, computed } from "vue";
import type { Post, PostType } from "@/types";

export const usePostsStore = defineStore("posts", () => {
  const posts = ref<Post[]>([]);

  const addPost = (
    authorId: string,
    title: string,
    content: string,
    type: PostType
  ): Post => {
    const newPost: Post = {
      id: Date.now().toString(),
      authorId,
      title,
      content,
      type,
      createdAt: new Date(),
    };
    posts.value.unshift(newPost);
    return newPost;
  };

  const allPosts = computed(() => posts.value);

  const getPostsByAuthor = (authorId: string) => {
    return computed(() =>
      posts.value.filter((post) => post.authorId === authorId)
    );
  };

  const getPostsByAuthorAndType = (
    authorId: string,
    type: PostType | "all"
  ) => {
    return computed(() => {
      const authorPosts = posts.value.filter(
        (post) => post.authorId === authorId
      );
      if (type === "all") return authorPosts;
      return authorPosts.filter((post) => post.type === type);
    });
  };

  const getPostCountByType = (authorId: string, type: PostType): number => {
    return posts.value.filter(
      (post) => post.authorId === authorId && post.type === type
    ).length;
  };

  const getTotalPostsByAuthor = (authorId: string): number => {
    return posts.value.filter((post) => post.authorId === authorId).length;
  };

  return {
    posts,
    allPosts,
    addPost,
    getPostsByAuthor,
    getPostsByAuthorAndType,
    getPostCountByType,
    getTotalPostsByAuthor,
  };
});
