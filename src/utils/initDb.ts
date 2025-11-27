import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "..", "db");
const AUTHORS_FILE = path.join(DB_PATH, "authors.json");
const POSTS_FILE = path.join(DB_PATH, "posts.json");
const USER_FILE = path.join(DB_PATH, "user.json");

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function initializeDatabase(): Promise<void> {
  try {
    const dbExists = await fileExists(DB_PATH);
    if (!dbExists) {
      await fs.mkdir(DB_PATH, { recursive: true });
      console.log("Created db directory");
    }

    if (!(await fileExists(AUTHORS_FILE))) {
      await fs.writeFile(AUTHORS_FILE, "[]");
      console.log("Created authors.json");
    }

    if (!(await fileExists(POSTS_FILE))) {
      await fs.writeFile(POSTS_FILE, "[]");
      console.log("Created posts.json");
    }

    if (!(await fileExists(USER_FILE))) {
      const initialUser = {
        username: "admin",
        password: "admin123",
        isLoggedIn: false,
      };
      await fs.writeFile(USER_FILE, JSON.stringify(initialUser, null, 2));
      console.log("Created user.json with default credentials");
    }

    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
}
