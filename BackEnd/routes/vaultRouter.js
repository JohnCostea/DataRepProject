import { Router } from "express";
import { listVaultGames, addVaultGame } from "../controllers/vaultController.js";

const vaultRouter = Router();

vaultRouter.get("/games", listVaultGames);
vaultRouter.post("/games", addVaultGame);

export default vaultRouter;
