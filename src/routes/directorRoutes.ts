import { Router } from "express";
import { addDirector, getDirectors, getDirectorById, updateDirector, deleteDirector, getDirectorMovies } from "../controllers/directorsControllers";
import { validateDirector } from "../middlewares/validation";

const router = Router();

router.post("/", validateDirector, addDirector);
router.get("/", getDirectors);
router.get("/:id", getDirectorById); 
router.get("/:id/movies", getDirectorMovies);
router.put("/:id", validateDirector, updateDirector);
router.delete("/:id", deleteDirector);

export default router;
