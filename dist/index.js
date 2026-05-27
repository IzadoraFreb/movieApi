"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const moviesRoutes_1 = __importDefault(require("./routes/moviesRoutes"));
const dataSource_1 = require("./database/dataSource");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.send("Movie API is running");
});
app.use("/movies", moviesRoutes_1.default);
dataSource_1.AppDataSource.initialize()
    .then(() => {
    console.log("Database connected!");
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
})
    .catch(error => console.error(error));
