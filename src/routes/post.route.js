import { Router } from "express";
import { create, update } from "../controllers/post.controller.js";
import { getAll, getOne, remove } from "../controllers/category.controller.js";



const router = Router();

router.post("/",create);
router.get("/",getAll);
router.get("/:id",getOne);
router.put("/:id",update)
router.delete("/:id",remove);

export default router;
