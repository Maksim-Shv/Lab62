import express, { Request, Response } from "express";
import { readPosts, writePosts, readAuthors } from "../utils/fileOperations.js";
import type { Post, PostType } from "../types";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const { authorId, type } = req.query;

    let posts = await readPosts();

    if (authorId) {
      posts = posts.filter((p) => p.authorId === authorId);
    }

    if (type && type !== "all") {
      posts = posts.filter((p) => p.type === type);
    }

    res.json(posts);
  } catch (error) {
    console.error("Error getting posts:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const posts = await readPosts();
    const post = posts.find((p) => p.id === req.params.id);

    if (!post) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    res.json(post);
  } catch (error) {
    console.error("Error getting post:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { authorId, title, content, type } = req.body;

    if (!authorId || !title || !content || !type) {
      res.status(400).json({
        error: "authorId, title, content, and type are required",
      });
      return;
    }

    const authors = await readAuthors();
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

    const posts = await readPosts();
    posts.unshift(newPost);
    await writePosts(posts);

    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
