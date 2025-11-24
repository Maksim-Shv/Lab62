export type PostType = "Games" | "Sports" | "Study";

export interface Author {
  id: string;
  name: string;
  avatar: string;
}

export interface Post {
  id: string;
  authorId: string;
  title: string;
  content: string;
  type: PostType;
  createdAt: Date;
}
