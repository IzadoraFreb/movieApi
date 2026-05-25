import express, { Request, Response } from "express";
import dotenv from "dotenv";
import moviesRoutes from "./routes/moviesRoutes";

dotenv.config();
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Movie API is running");
});

app.use("/movies", moviesRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
