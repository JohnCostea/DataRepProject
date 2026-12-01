import VaultGame from "../models/VaultGame.js";

const EDITABLE_FIELDS = [
  "title",
  "description",
  "posterUrl",
  "gamespotUrl",
  "genre",
  "platforms",
  "releaseYear",
  "rating",
  "playStatus",
  "isFavourite",
];

const pickEditableFields = (requestBody) =>
  Object.fromEntries(
    Object.entries(requestBody).filter(([fieldName]) => EDITABLE_FIELDS.includes(fieldName))
  );

export const listVaultGames = async (request, response) => {
  const vaultGames = await VaultGame.find().sort({ createdAt: -1 }).lean();
  response.json({ games: vaultGames });
};

export const addVaultGame = async (request, response) => {
  try {
    const createdGame = await VaultGame.create(pickEditableFields(request.body));
    response.status(201).json(createdGame);
  } catch (creationError) {
    if (creationError.name === "ValidationError") {
      const fieldProblems = Object.fromEntries(
        Object.entries(creationError.errors).map(([fieldName, fieldError]) => [fieldName, fieldError.message])
      );
      return response.status(400).json({ message: "Some fields need attention", fieldProblems });
    }
    throw creationError;
  }
};
