import mongoose from "mongoose";
import { buildGamespotSearchLink } from "../utils/gamespotLinks.js";

const vaultGameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    posterUrl: { type: String, trim: true, default: "" },
    gamespotUrl: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

vaultGameSchema.pre("validate", function fillMissingGamespotLink() {
  if (this.title && !this.gamespotUrl) {
    this.gamespotUrl = buildGamespotSearchLink(this.title);
  }
});

const VaultGame = mongoose.model("VaultGame", vaultGameSchema);

export default VaultGame;
