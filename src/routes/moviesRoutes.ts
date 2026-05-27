import { Router } from "express";
import { addMovie, getMovies, getMovieById, updateMovie, deleteMovie } from "../controllers/moviesControllers";
import { validateMovie } from "../middlewares/validation";

const router = Router();

router.post("/", validateMovie, addMovie);
router.get("/", getMovies);
router.get("/:id", getMovieById);
router.put("/:id", validateMovie, updateMovie);
router.delete("/:id", deleteMovie);

export default router;
 