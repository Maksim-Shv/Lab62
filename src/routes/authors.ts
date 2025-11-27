import express, { Request, Response } from "express";
import {
  readAuthors,
  writeAuthors,
  readPosts,
} from "../utils/fileOperations.js";
import type { Author } from "../types";

const router = express.Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const authors = await readAuthors();
    res.json(authors);
  } catch (error) {
    console.error("Error getting authors:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const authors = await readAuthors();
    const author = authors.find((a) => a.id === req.params.id);

    if (!author) {
      res.status(404).json({ error: "Author not found" });
      return;
    }

    res.json(author);
  } catch (error) {
    console.error("Error getting author:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, avatar } = req.body;

    if (!name || !avatar) {
      res.status(400).json({ error: "Name and avatar are required" });
      return;
    }

    const authors = await readAuthors();

    const existingAuthor = authors.find(
      (a) => a.name.toLowerCase() === name.toLowerCase()
    );

    if (existingAuthor) {
      res.status(400).json({ error: "Author with that name already exists" });
      return;
    }

    const newAuthor: Author = {
      id: Date.now().toString(),
      name,
      avatar,
    };

    authors.push(newAuthor);
    await writeAuthors(authors);

    res.status(201).json(newAuthor);
  } catch (error) {
    console.error("Error creating author:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id/posts", async (req: Request, res: Response) => {
  try {
    const authors = await readAuthors();
    const author = authors.find((a) => a.id === req.params.id);

    if (!author) {
      res.status(404).json({ error: "Author not found" });
      return;
    }

    const posts = await readPosts();
    const authorPosts = posts.filter((p) => p.authorId === req.params.id);

    res.json(authorPosts);
  } catch (error) {
    console.error("Error getting author posts:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
