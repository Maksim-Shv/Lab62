import express, { Request, Response } from "express";
import { posts, authors } from "../models/data.js";
import type { Post, PostType } from '../types';

const router = express.Router();

// GET all posts
router.get("/", (req: Request, res: Response) => {
  const { authorId, type } = req.query;

  let filteredPosts = posts;

  if (authorId) {
    filteredPosts = filteredPosts.filter((p) => p.authorId === authorId);
  }

  if (type && type !== "all") {
    filteredPosts = filteredPosts.filter((p) => p.type === type);
  }

  res.json(filteredPosts);
});

// GET post by ID
router.get("/:id", (req: Request, res: Response) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    res.status(404).json({ error: "Post not found" });
    return;
  }
  res.json(post);
});

// POST create new post
router.post("/", (req: Request, res: Response) => {
  const { authorId, title, content, type } = req.body;

  if (!authorId || !title || !content || !type) {
    res.status(400).json({
      error: "authorId, title, content, and type are required",
    });
    return;
  }

  const author = authors.find((a) => a.id === authorId);
  if (!author) {
    res.status(404).json({ error: "Author not found" });
    return;
  }

  const validTypes: PostType[] = ["Games", "Sports", "Study"];
  if (!validTypes.includes(type)) {
    res.status(400).json({
      error: "Invalid post type. Must be Games, Sports, or Study",
    });
    return;
  }

  const newPost: Post = {
    id: Date.now().toString(),
    authorId,
    title,
    content,
    type,
    createdAt: new Date(),
  };

  posts.unshift(newPost);
  res.status(201).json(newPost);
});

export default router;
