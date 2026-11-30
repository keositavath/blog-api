import express from "express";
import cookieParser from "cookie-parser";
import dns from "node:dns";

import dotenv from "dotenv";
import connectDB from "./configs/db.js";
import uploadRoute from "./routes/upload.route.js";
import categoryRoute from "./routes/category.route.js"
import authRoute from "./routes/auth.route.js"
import postRoute from "./routes/post.route.js";
import { protect } from "./middlewares/auth.middleware.js";
dotenv.config();
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const app = express();
app.use(express.json());
app.use(cookieParser())
connectDB();

app.use("/api/upload",protect,uploadRoute);
app.use("/api/categories",protect,categoryRoute);
app.use("/api/auth",authRoute);
app.use("/api/posts",protect,postRoute);


const port = process.env.PORT;
app.listen(port, () => {
  console.log(`server http://localhost:${port} running `);
});

