import { Request, Response } from "express";
import { AppDataSource } from "../database/dataSource";
import { Director } from "../models/director";
import { Movie } from "../models/movie";

const directorRepository = AppDataSource.getRepository(Director);
const movieRepository = AppDataSource.getRepository(Movie);

export const addDirector = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const director = directorRepository.create({ name });
    await directorRepository.save(director);
    res.status(201).json(director);
  } catch (error) {
    res.status(500).json({ error: "Failed to create director" });
  }
};

export const getDirectors = async (req: Request, res: Response) => {
  const directors = await directorRepository.find({ relations: { movies: true } });
  res.json(directors);
};


export const getDirectorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const director = await directorRepository.findOne({
      where: { id: parseInt(id) },
      relations: { movies: true }
    });

    if (!director) {
      return res.status(404).json({ error: "Director not found" });
    }

    res.json(director);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch director" });
  }
};

export const updateDirector = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const director = await directorRepository.findOneBy({ id: parseInt(id) });
    if (!director) {
      return res.status(404).json({ error: "Director not found" });
    }

    director.name = name;
    await directorRepository.save(director);

    res.json(director);
  } catch (error) {
    res.status(500).json({ error: "Failed to update director" });
  }
};


export const deleteDirector = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const movies = await movieRepository.find({ where: { director: { id: parseInt(id) } } });
    if (movies.length > 0) {
      return res.status(409).json({ error: "Cannot delete director with linked movies" });
    }

    const director = await directorRepository.findOneBy({ id: parseInt(id) });
    if (!director) {
      return res.status(404).json({ error: "Director not found" });
    }

    await directorRepository.remove(director);
    res.json({ message: "Director deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete director" });
  }
};

export const getDirectorMovies = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const director = await directorRepository.findOne({
      where: { id: parseInt(id) },
      relations: { movies: true }
    });

    if (!director) {
      return res.status(404).json({ error: "Director not found" });
    }

    res.json(director.movies);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movies for director" });
  }
};
