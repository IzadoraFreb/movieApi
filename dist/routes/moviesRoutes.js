"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const moviesControllers_1 = require("../controllers/moviesControllers");
const router = (0, express_1.Router)();
// GET → listar filmes
router.get("/", moviesControllers_1.getMovies);
// POST → adicionar filme
router.post("/", moviesControllers_1.addMovie);
// PUT → atualizar filme
//router.put("/:id", updateMovie);
// DELETE → remover filme
//router.delete("/:id", deleteMovie);
exports.default = router;
