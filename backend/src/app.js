import express from "express";
import cors from "cors";
import helmet from "helmet";

// Import middlewares
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

// Import routes
import courseRoutes from "./modules/course/course.routes.js";
import facultyRoutes from "./modules/faculty/faculty.routes.js";

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Flexi Learn API",
  });
});

// Health check
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Flexi Learn API is running",
  });
});

// API routes
app.use("/api/v1/courses", courseRoutes);
app.use("/api/v1/faculties", facultyRoutes);

// Handle unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;
