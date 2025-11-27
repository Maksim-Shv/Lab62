import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { Author, Post, User } from "../types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "..", "db");
const AUTHORS_FILE = path.join(DB_PATH, "authors.json");
const POSTS_FILE = path.join(DB_PATH, "posts.json");
const USER_FILE = path.join(DB_PATH, "user.json");

export async function readAuthors(): Promise<Author[]> {
  try {
    const data = await fs.readFile(AUTHORS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading authors:", error);
    return [];
  }
}

export async function writeAuthors(authors: Author[]): Promise<void> {
  try {
    await fs.writeFile(AUTHORS_FILE, JSON.stringify(authors, null, 2));
  } catch (error) {
    console.error("Error writing authors:", error);
    throw error;
  }
}

export async function readPosts(): Promise<Post[]> {
  try {
    const data = await fs.readFile(POSTS_FILE, "utf-8");
    const posts = JSON.parse(data);
    return posts.map((post: Post) => ({
      ...post,
      createdAt: new Date(post.createdAt),
    }));
  } catch (error) {
    console.error("Error reading posts:", error);
    return [];
  }
}

export async function writePosts(posts: Post[]): Promise<void> {
  try {
    await fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.error("Error writing posts:", error);
    throw error;
  }
}

export async function readUser(): Promise<User> {
  try {
    const data = await fs.readFile(USER_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading user:", error);
    throw error;
  }
}

export async function writeUser(user: User): Promise<void> {
  try {
    await fs.writeFile(USER_FILE, JSON.stringify(user, null, 2));
  } catch (error) {
    console.error("Error writing user:", error);
    throw error;
  }
}
