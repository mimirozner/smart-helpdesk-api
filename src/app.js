
import swaggerUi from "swagger-ui-express";
import openapiDocument from "./docs/openapi.json" with { type: "json" };
import express from "express";
import errorHandler from "./middlewares/errorHandler.js";
import AppError from "./utils/AppError.js";
import categoryRoutes from "./modules/categories/category.routes.js";
import ticketRoutes from "./modules/tickets/ticket.routes.js";
const app = express();

// Parse incoming JSON requests
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));

// Categories routes
app.use("/categories", categoryRoutes);
app.use("/tickets", ticketRoutes);
// Basic test route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Smart Helpdesk API is running!",
  });
});

// Handle unknown routes
app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});

// Global error handler
app.use(errorHandler);

export default app;
