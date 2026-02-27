import mongoose from "mongoose";

const schema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "model",
  },
 date: { type: Date, default: Date.now },

  content: String,
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "model" }],
});
export  default mongoose.model("post",schema);