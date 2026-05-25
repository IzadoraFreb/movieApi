import { Request, Response } from "express";

let movies: { id: number; title: string }[] = [];

// GET
export const getMovies = (req: Request, res: Response) => {
  res.json(movies);
};

// POST
export const addMovie = (req: Request, res: Response) => {
  const { title } = req.body;
  const newMovie = { id: movies.length + 1, title };
  movies.push(newMovie);
  res.status(201).json(newMovie);
};

// PUT
export const updateMovie = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  const movie = movies.find(m => m.id === parseInt(id));
  if (!movie) return res.status(404).json({ message: "Filme não encontrado" });
  movie.title = title;
  res.json(movie);
};

// DELETE
export const deleteMovie = (req: Request, res: Response) => {
  const { id } = req.params;
  movies = movies.filter(m => m.id !== parseInt(id));
  res.json({ message: "Filme removido com sucesso" });
};
