
import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db";

import categoryRoutes from "./routes/category.routes";
import productRoutes from "./routes/product.routes";
import blogRoutes from "./routes/blog.routes";
import bannerRoutes from "./routes/banner.routes";
import homeRoutes from "./routes/home.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "Computer Accessories API is running!"
    });
});

// API Routes
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/home", homeRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
};

startServer();
