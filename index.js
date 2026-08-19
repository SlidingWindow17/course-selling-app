import express from "express";
import { preview } from "./controllers/userController.js";

import "dotenv/config";
import dbConnect from "./DB/db.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
const app = express();

const PORT = process.env.PORT;
app.use(express.json());

app.use("/user", userRoutes);
app.use("/admin", adminRoutes);

app.get("/preview", preview); // done

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

dbConnect();
