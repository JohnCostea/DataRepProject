import VaultGame from "../models/VaultGame.js";

export const listVaultGames = async (request, response) => {
  const vaultGames = await VaultGame.find().sort({ createdAt: -1 }).lean();
  response.json({ games: vaultGames });
};

export const addVaultGame = async (request, response) => {
  const { title, description, posterUrl, gamespotUrl } = request.body;
  const createdGame = await VaultGame.create({ title, description, posterUrl, gamespotUrl });
  response.status(201).json(createdGame);
};
