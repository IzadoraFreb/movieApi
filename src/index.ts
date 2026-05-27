import express, { Request, Response } from "express";
import dotenv from "dotenv";
import moviesRoutes from "./routes/moviesRoutes";
import { AppDataSource } from "./database/dataSource";
import directorRoutes from "./routes/directorRoutes";
dotenv.config();
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Movie API is running");
});

app.use("/movies", moviesRoutes);
app.use("/directors", directorRoutes);
 
AppDataSource.initialize()
  .then(() => {
    console.log("Database connected!");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(error => console.error(error));



