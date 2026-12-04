
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";

import adminRoutes from "./routes/adminRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(helmet());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Admin Backend is running!");
});

app.use("/api/admins", adminRoutes);

app.use((error, req, res, next) => {
  console.error("Server Error:", error);

  res.status(500).json({
    message: error.message || "Internal server error"
  });
});

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("MONGODB_URI is missing in .env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000
  });

  console.log("MongoDB Atlas connected successfully!");
  console.log("Database:", mongoose.connection.name);

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

} catch (error) {
  console.error("\n========== MONGODB DEBUG ==========");
  console.error("MAIN ERROR:", error.message);

  if (error.reason?.servers) {
    for (const [address, server] of error.reason.servers) {
      console.log("\nSERVER:", address);
      console.log("ERROR NAME:", server.error?.name);
      console.log("ERROR MESSAGE:", server.error?.message);
      console.log("ERROR CAUSE:", server.error?.cause);
    }
  }

  console.error("===================================");
  process.exit(1);
}
