import "./config/loadEnvironment.js";
import express from "express";
import cors from "cors";
import { connectToAtlas } from "./config/connectToAtlas.js";
import vaultRouter from "./routes/vaultRouter.js";

const API_PORT = 4000;
const allowedClientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

const app = express();

app.use(cors({ origin: allowedClientOrigin }));
app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({ status: "online", time: new Date().toISOString() });
});

app.use("/api/vault", vaultRouter);

const startServer = async () => {
  await connectToAtlas(process.env.MONGODB_URI);
  app.listen(API_PORT, () => {
    console.log(`GameVault API listening on http://localhost:${API_PORT}`);
  });
};

startServer().catch((startupError) => {
  console.error("GameVault API failed to start:", startupError.message);
  process.exit(1);
});
