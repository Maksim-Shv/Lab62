# Microblog API

A REST API for a microblog application built with Express.js and TypeScript.

## Features

- Create and manage authors
- Create and manage posts with categories (Games, Sports, Study)
- Filter posts by author and type
- In-memory data storage

## Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

Server will start at `http://localhost:3000`

### Build for production
```bash
npm run build
npm start
```

## API Endpoints

### Authors
- `GET /api/authors` - Get all authors
- `GET /api/authors/:id` - Get author by ID
- `POST /api/authors` - Create new author
  ```json
  {
    "name": "John Doe",
    "avatar": "https://example.com/avatar.png"
  }
  ```
- `GET /api/authors/:id/posts` - Get all posts by author

### Posts
- `GET /api/posts` - Get all posts (optional query: `?authorId=123&type=Games`)
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post
  ```json
  {
    "authorId": "123",
    "title": "My Post",
    "content": "Post content here",
    "type": "Games"
  }
  ```

Valid post types: `Games`, `Sports`, `Study`

## Tech Stack

- Express.js
- TypeScript
- CORS enabled
