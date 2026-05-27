import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../database/dataSource";
import { Director } from "../models/director";

const directorRepository = AppDataSource.getRepository(Director);

export const validateMovie = async (req: Request, res: Response, next: NextFunction) => {
  const { title, description, releaseYear, genre, directorId } = req.body;

  if (!title || !releaseYear || !genre || !directorId) {
    return res.status(400).json({ error: "Missing required fields: title, releaseYear, genre, directorId" });
  }
 
  if (description && description.length > 255) {
    return res.status(400).json({ error: "Description must be at most 255 characters" });
  }

  const currentYear = new Date().getFullYear();
  const yearNumber = Number(releaseYear);

  if (isNaN(yearNumber) || yearNumber > currentYear) {
    return res.status(400).json({ error: "Invalid release year" });
  }

  const director = await directorRepository.findOneBy({ id: directorId });
  if (!director) {
    return res.status(404).json({ error: "Director not found" });
  }

  next();
};

export const validateDirector = (req: Request, res: Response, next: NextFunction) => {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Director name is required" });
  }

  if (name.length < 3 || name.length > 50) {
    return res.status(400).json({ error: "Director name must be between 3 and 50 characters" });
  }

  next();
};
