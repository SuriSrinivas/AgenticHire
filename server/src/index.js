import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

dotenv.config();

const port = process.env.PORT || 5000;
const app = createApp();

connectDatabase()
  .then(() => {
    const server = app.listen(port, () => {
      console.log(`Recruitment API listening on ${port}`);
    });
    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`Port ${port} is already in use. Stop the existing process or set PORT to another value in server/.env.`);
        process.exit(1);
      }
      throw error;
    });
  })
  .catch((error) => {
    console.error("Failed to start server", error);
    process.exit(1);
  });
