import express, { Request, Response } from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get("/", (_req: Request, res: Response) => {
  return res.status(200).json({
    message: "API is running"
  });
});

app.get("/health", (_req: Request, res: Response) => {
  return res.status(200).json({
    message: "healthy"
  });
});

app.get("/me", (_req: Request, res: Response) => {
  return res.status(200).json({
    name: "Felix Gogodae",
    email: "felixgogodae777@gmail.com",
    github: "https://github.com/Trojanhorse7"
  });
});

app.listen(PORT, "localhost", () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
