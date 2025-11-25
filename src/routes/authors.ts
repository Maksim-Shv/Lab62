import express, { Request, Response } from "express";
import { authors } from "../models/data.js";
import { posts } from "../models/data.js";
import type { Author } from '../types';

const router = express.Router();

// GET all authors
router.get("/", (_req: Request, res: Response) => {
  res.json(authors);
});

// GET author by ID
router.get("/:id", (req: Request, res: Response) => {
  const author = authors.find((a) => a.id === req.params.id);
  if (!author) {
    res.status(404).json({ error: "Author not found" });
    return;
  }
  res.json(author);
});

// POST create new author
router.post("/", (req: Request, res: Response) => {
  const { name, avatar } = req.body;

  if (!name || !avatar) {
    res.status(400).json({ error: "Name and avatar are required" });
    return;
  }

  const newAuthor: Author = {
    id: Date.now().toString(),
    name,
    avatar,
  };

  authors.push(newAuthor);
  res.status(201).json(newAuthor);
});

// GET posts by author
router.get("/:id/posts", (req: Request, res: Response) => {
  const author = authors.find((a) => a.id === req.params.id);
  if (!author) {
    res.status(404).json({ error: "Author not found" });
    return;
  }

  const authorPosts = posts.filter((p) => p.authorId === req.params.id);
  res.json(authorPosts);
});

export default router;
