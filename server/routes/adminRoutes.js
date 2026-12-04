import { Router } from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import { listUsers } from "../controllers/adminController.js";
const router = Router();
router.get("/users", protect, adminOnly, listUsers);
export default router;
