import axios from "axios";

const vaultHttp = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
});

export const fetchVaultGames = async () => {
  const { data } = await vaultHttp.get("/vault/games");
  return data;
};
