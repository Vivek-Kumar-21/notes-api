import express from "express";
import dotenv from "dotenv";
import noteRoutes from "./routes/noteRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

//middlewares
app.use(express.json());
app.use("/notes", noteRoutes);
app.use(errorHandler);

//server running message
app.get("/", (req, res) => {
  res.json({
    message: "Notes API is running",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
