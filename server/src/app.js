import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.routes.js";
import candidateRoutes from "./routes/candidate.routes.js";
import jobRoutes from "./routes/job.routes.js";
import workflowRoutes from "./routes/workflow.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin) return callback(null, true);
        if (process.env.CLIENT_ORIGIN && origin === process.env.CLIENT_ORIGIN) return callback(null, true);
        if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
      }
    })
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(mongoSanitize());
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

  app.get("/health", (req, res) => {
    res.json({ success: true, data: { status: "ok" } });
  });

  app.use("/auth", authRoutes);
  app.use("/jobs", jobRoutes);
  app.use("/candidates", candidateRoutes);
  app.use("/workflow", workflowRoutes);
  app.use(errorHandler);

  return app;
}
