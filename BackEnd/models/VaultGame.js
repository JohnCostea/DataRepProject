import mongoose from "mongoose";
import { buildGamespotSearchLink, isGamespotLink } from "../utils/gamespotLinks.js";

export const GENRE_CHOICES = [
  "Action",
  "Adventure",
  "RPG",
  "Shooter",
  "Platformer",
  "Puzzle",
  "Racing",
  "Sports",
  "Strategy",
  "Simulation",
  "Horror",
  "Fighting",
  "Other",
];

export const PLATFORM_CHOICES = ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobile", "Retro"];

export const PLAY_STATUS_CHOICES = ["Backlog", "Playing", "Completed", "Dropped"];

const vaultGameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "A game title is required"],
      trim: true,
      maxlength: [120, "Title must be 120 characters or fewer"],
    },
    description: {
      type: String,
      required: [true, "A short description is required"],
      trim: true,
      maxlength: [1500, "Description must be 1500 characters or fewer"],
    },
    posterUrl: {
      type: String,
      trim: true,
      default: "",
    },
    gamespotUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: (link) => link === "" || isGamespotLink(link),
        message: "The GameSpot link must start with https://www.gamespot.com/",
      },
    },
    genre: {
      type: String,
      enum: { values: GENRE_CHOICES, message: "{VALUE} is not a supported genre" },
      default: "Other",
    },
    platforms: {
      type: [{ type: String, enum: PLATFORM_CHOICES }],
      default: [],
    },
    releaseYear: {
      type: Number,
      min: [1970, "Release year must be 1970 or later"],
      max: [2035, "Release year must be 2035 or earlier"],
    },
    rating: {
      type: Number,
      min: [0, "Rating cannot be below 0"],
      max: [10, "Rating cannot be above 10"],
      default: 0,
    },
    playStatus: {
      type: String,
      enum: { values: PLAY_STATUS_CHOICES, message: "{VALUE} is not a valid status" },
      default: "Backlog",
    },
    isFavourite: {
      type: Boolean,
      default: false,
    },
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
