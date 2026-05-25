import { Router } from "express";
import { getMovies, addMovie, updateMovie, deleteMovie } from "../controllers/moviesControllers";

const router = Router();

// GET → listar filmes
router.get("/", getMovies);

// POST → adicionar filme
router.post("/", addMovie);

// PUT → atualizar filme
router.put("/:id", updateMovie);

// DELETE → remover filme
router.delete("/:id", deleteMovie);

export default router;
