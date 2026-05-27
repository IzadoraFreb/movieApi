"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addMovie = exports.getMovies = void 0;
const dataSource_1 = require("../database/dataSource");
const movie_1 = require("../models/movie");
const movieRepository = dataSource_1.AppDataSource.getRepository(movie_1.Movie);
// GET
const getMovies = async (req, res) => {
    const movies = await movieRepository.find();
    res.json(movies);
};
exports.getMovies = getMovies;
// POST
const addMovie = async (req, res) => {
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
exports.addMovie = addMovie;
