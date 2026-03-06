# Learning Backend (Node.js + Express + MongoDB)

This is a beginner-friendly backend project to learn:

- REST API design with Express
- MongoDB CRUD with Mongoose
- Basic user auth flow (register/login/logout structure)
- Clean project structure with controllers, routes, models, and config

## Project Purpose

The goal of this project is to practice building a real backend API from scratch and understand the full request lifecycle:

1. Client sends request (Postman/Frontend)
2. Express route matches the URL and HTTP method
3. Controller validates input
4. Mongoose reads/writes data in MongoDB
5. API returns JSON response with status codes

## Current Features

- User APIs

1. Create user
2. Login user
3. Logout user (basic structure, token/session invalidation not added yet)

- Post APIs

1. Create post
2. Get all posts
3. Update post by id
4. Delete post by id

## Project Structure

```text
backend/
  src/
    app.js                  # express app and route mounting
    index.js                # server bootstrap + DB connect
    config/
      database.js           # MongoDB connection
    controllers/
      users.controller.js   # user request handlers
      post.controllers.js   # post request handlers
    modals/
      users.modal.js        # user schema/model
      post.models.js        # post schema/model
    routes/
      users.routes.js       # user endpoints
      post.routes.js        # post endpoints
```

## Prerequisites

1. Node.js 18+ (recommended)
2. npm
3. MongoDB Atlas connection string (or local MongoDB)

## Setup for Beginners

1. Clone the repo

```bash
git clone https://github.com/KundanamRajeswara/learning_backend.git
cd learning_backend
```

2. Install dependencies

```bash
npm install
```

3. Create `.env` in project root

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
```

Important:

- Replace `your_mongodb_connection_string` with your own value.
- Do not commit real DB credentials to GitHub.

## How to Connect MongoDB

This project connects to MongoDB using `MONGODB_URI` from `.env` inside [database.js](C:/Users/Kundanam/Desktop/learning_backend/backend/src/config/database.js) via:

```js
mongoose.connect(process.env.MONGODB_URI);
```

### Option 1: MongoDB Atlas (Recommended for beginners)

1. Create account at MongoDB Atlas
2. Create a cluster
3. Create a database user (username/password)
4. In Network Access, allow your current IP (or `0.0.0.0/0` for learning only)
5. Copy connection string from Atlas (Connect -> Drivers)
6. Put it in `.env`:

```env
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<dbName>?retryWrites=true&w=majority
```

Important:

- If password has special characters, URL-encode them.
- Replace `<dbName>` with your database name.

### Option 2: Local MongoDB

If MongoDB is running locally, use:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/learning_backend
```

### Verify Connection

Start server:

```bash
npm run dev
```

If successful, terminal prints a line like:

```text
DB is connected <host>
```

## Run the Project

- Development mode (auto-restart with nodemon):

```bash
npm run dev
```

- Normal mode:

```bash
npm start
```

Server base URL:

```text
http://localhost:4000
```

## Terminal Commands (Quick Start)

```bash
# 1) Install dependencies
npm install

# 2) Run in development mode
npm run dev

# 3) Run in normal mode
npm start
```

## API Base Paths

- Users: `/api/v1/users`
- Posts: `/api/v1/posts`

## API Endpoints

### User Routes

1. `POST /api/v1/users/createuser`

- Body:

```json
{
  "username": "kundan",
  "emailId": "kundan@example.com",
  "password": "123456"
}
```

2. `POST /api/v1/users/login`

- Body:

```json
{
  "emailId": "kundan@example.com",
  "password": "123456"
}
```

3. `POST /api/v1/users/logout`

- Body:

```json
{
  "emailId": "kundan@example.com"
}
```

### Post Routes

1. `POST /api/v1/posts/createpost`

- Body:

```json
{
  "title": "My first post",
  "content": "Learning backend is fun",
  "age": 22
}
```

2. `GET /api/v1/posts/getposts`

3. `PATCH /api/v1/posts/updatepost/:id`

- Body (any field you want to change):

```json
{
  "title": "Updated title"
}
```

4. `DELETE /api/v1/posts/deletepost/:id`

## API Test Commands (cURL)

Use these directly in terminal after starting the server.

```bash
# Create user
curl -X POST http://localhost:4000/api/v1/users/createuser \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"kundan\",\"emailId\":\"kundan@example.com\",\"password\":\"123456\"}"

# Login user
curl -X POST http://localhost:4000/api/v1/users/login \
  -H "Content-Type: application/json" \
  -d "{\"emailId\":\"kundan@example.com\",\"password\":\"123456\"}"

# Logout user
curl -X POST http://localhost:4000/api/v1/users/logout \
  -H "Content-Type: application/json" \
  -d "{\"emailId\":\"kundan@example.com\"}"

# Create post
curl -X POST http://localhost:4000/api/v1/posts/createpost \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"My first post\",\"content\":\"Learning backend is fun\",\"age\":22}"

# Get posts
curl -X GET http://localhost:4000/api/v1/posts/getposts

# Update post (replace POST_ID with actual _id)
curl -X PATCH http://localhost:4000/api/v1/posts/updatepost/POST_ID \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Updated title\"}"

# Delete post (replace POST_ID with actual _id)
curl -X DELETE http://localhost:4000/api/v1/posts/deletepost/POST_ID
```

## Request Flow (Example: Update Post)

1. Client calls `PATCH /api/v1/posts/updatepost/:id`
2. Route in `post.routes.js` maps to `updatePost`
3. Controller checks:

- Request body is not empty
- `id` exists and is a valid Mongo ObjectId
- Post exists

4. MongoDB document is updated with `findByIdAndUpdate`
5. JSON success response is sent

## Common Errors and Fixes

1. `Cannot PATCH /...`

- Route path or method mismatch. Verify method and endpoint exactly.

2. `Internal server error`

- Usually invalid/missing body, invalid id, or DB connection issue.
- Check terminal logs and ensure `Content-Type: application/json`.

3. DB connection fails

- Verify `MONGODB_URI` is correct.
- If Atlas is used, allow your IP in Network Access.

## Scripts

```json
"scripts": {
  "start": "node backend/src/index.js",
  "dev": "nodemon backend/src/index.js"
}
```

## Learning Notes

- This project is intentionally simple for practice.
- Next improvements can include:

1. JWT authentication middleware
2. Protected post routes
3. Input validation with Joi/Zod
4. Centralized error handler
5. Unit/integration tests
