import "reflect-metadata";
import { DataSource } from "typeorm";
import { config } from "dotenv";
import { Movie } from "../models/movie";
import { Director } from "../models/director";

config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER ,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: false, logging: true,
  entities: [Movie, Director],
  migrations: ["src/migrations/*.ts"], 
});
