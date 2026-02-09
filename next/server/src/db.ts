import mongoose, { model, Schema } from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/training").catch((e) => {
  console.error("Connection error", e.message);
});

const LogSchema = new Schema(
  {
    query: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

export const Log = model("Log", LogSchema);
