import express from "express";
import cors from "cors";
import authorsRouter from "./routes/authors.js";
import postsRouter from "./routes/posts.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Microblog API",
    version: "1.0.0",
    endpoints: {
      authors: "/api/authors",
      posts: "/api/posts",
    },
  });
});

app.use("/api/authors", authorsRouter);
app.use("/api/posts", postsRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
