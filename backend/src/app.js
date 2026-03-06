import express from "express";

const app = express(); // Create an instance of the Express application

import userRoutes from "./routes/users.routes.js"; // Import user routes
import postRoutes from "./routes/post.routes.js"; // Import post routes

app.use(express.json()); // Middleware to parse JSON request bodies

app.use("/api/v1/users", userRoutes); // Use the user routes for the specified path

app.use("/api/v1/posts", postRoutes); // Use the post routes for the specified path

export default app;
