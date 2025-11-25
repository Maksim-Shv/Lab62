# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a microblog REST API built with Express.js and TypeScript. The API manages authors and posts with different categories (Games, Sports, Study). Data is stored in-memory.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## API Endpoints

### Authors
- `GET /api/authors` - Get all authors
- `GET /api/authors/:id` - Get author by ID
- `POST /api/authors` - Create new author (requires: name, avatar)
- `GET /api/authors/:id/posts` - Get all posts by author

### Posts
- `GET /api/posts` - Get all posts (supports query params: authorId, type)
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post (requires: authorId, title, content, type)

## Architecture

### Data Storage
In-memory arrays in `src/models/data.ts`:
- `authors[]` - Array of all authors
- `posts[]` - Array of all posts

Data is reset on server restart.

### Type System

Core types in `src/types/index.ts`:
- `PostType` - Union type: "Games" | "Sports" | "Study"
- `Author` - Interface: { id, name, avatar }
- `Post` - Interface: { id, authorId, title, content, type, createdAt }

### Routes

Routes are organized in `src/routes/`:
- `authors.ts` - Author CRUD operations
- `posts.ts` - Post CRUD operations with filtering

### Server

Main server file: `src/server.ts`
- Express app with CORS enabled
- JSON body parsing
- Routes mounted at `/api/*`
- Default port: 3000 (configurable via PORT env var)

## Key Patterns

- IDs generated using `Date.now().toString()`
- Posts use `unshift()` to add new items (newest first)
- All routes include error handling and validation
- Author existence validated when creating posts
- Post type validated against allowed values
