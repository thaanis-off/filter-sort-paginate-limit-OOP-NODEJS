import dotenv from "dotenv";
dotenv.config();
import express from "express";
const app = express();
import cors from "cors";
import morgan from "morgan";
import path from "path";


// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// cors origin
const corsOptions = {
  origin: [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://amuryx-client.site",
    "69.30.204.70",
  ],
  credentials: true,
  optionSuccessStatus: 200,
};
app.use(cors(corsOptions));

// Middleware logger morgan
const morganConfig = morgan(
  ":method :url :status :res[content-length] - :response-time ms"
);
app.use(morganConfig);

import websiteFilterRoutes from "./routes/websiteFilter.js";
app.use("/api/", websiteFilterRoutes);

app.use((req, res) => {
  res.status(404).send("404 - API not found");
});

app.use(
  "/documents/vehicleGallery",
  express.static(path.join(process.cwd(), "documents/vehicleGallery"))
);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

export default app;
