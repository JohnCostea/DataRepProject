import { fileURLToPath } from "node:url";
import dotenv from "dotenv";

const backEndEnvironmentFile = fileURLToPath(new URL("../.env", import.meta.url));

dotenv.config({ path: backEndEnvironmentFile, quiet: true });
