import mongoose from "mongoose";


const urlSchema = new mongoose.Schema({
  longURL: String ,
  shortCode: String,
});
export const URL = mongoose.model("BothURL", urlSchema);  