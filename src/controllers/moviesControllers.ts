import { Request, Response } from "express";
import { AppDataSource } from "../database/dataSource";
import { Movie } from "../models/movie";

const movieRepository = AppDataSource.getRepository(Movie);

// GET /movies
export const getMovies = async (req: Request, res: Response) => {
  const movies = await movieRepository.find({ relations: { director: true } });
  res.json(movies);
};

// GET /movies/:id
export const getMovieById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const movie = await movieRepository.findOne({
      where: { id: parseInt(id) },
      relations: { director: true }
    });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movie" });
  }
};
// POST /movies
export const addMovie = async (req: Request, res: Response) => {
  const { title, description, releaseYear, genre, directorId } = req.body;

  const movie = movieRepository.create({
    title,
    description,
    releaseYear,
    genre,
    director: { id: directorId }
  });

  await movieRepository.save(movie);
  res.status(201).json(movie);
};
// PUT /movies/:id
export const updateMovie = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const movie = await movieRepository.findOneBy({ id: parseInt(id) });
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    Object.assign(movie, data);
    await movieRepository.save(movie);

    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: "Failed to update movie" });
  }
};
// DELETE /movies/:id
export const deleteMovie = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const movie = await movieRepository.findOneBy({ id: parseInt(id) });

    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    await movieRepository.remove(movie);
    res.json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete movie" });
  }
};
