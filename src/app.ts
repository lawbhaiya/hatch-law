// handles only express setup and routing

import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
// import { errorMiddleware } from "./middlewares/error.middleware";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing")
}

  app.use("/api", routes);
  app.get("/", (req, res) => {
    res.json({ message: "API is running" });
  });



  // app.use(errorMiddleware);

  return app;
}