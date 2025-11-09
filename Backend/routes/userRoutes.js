import express from "express";
import {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  linkUsers,
  unlinkUsers,
  getGraph,
} from "../controllers/userControllers.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.post("/users", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.post("/users/:id/link", linkUsers);
router.delete("/users/:id/unlink", unlinkUsers);
router.get("/graph", getGraph);

export default router;
