import { Router } from "express";
import {
  createUser,
  loginUser,
  logoutUser,
} from "../controllers/users.controller.js";

const router = Router();

router.route("/createuser").post(createUser);
router.route("/login").post(loginUser);
router.route("/logout").post(logoutUser);

export default router;
