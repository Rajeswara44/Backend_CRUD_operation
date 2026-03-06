import { Router } from "express";
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} from "../controllers/post.controllers.js";

const router = Router();

router.post("/createpost", createPost);
router.get("/getposts", getPosts);
router.patch("/updatepost/:id", updatePost);
router.delete("/deletepost/:id", deletePost);

export default router;
