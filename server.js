import express from "express";
import mongoose from "mongoose";
import { shortURL, getOriginalURL } from "./controllers/user.js";

mongoose
  .connect("mongodb://localhost:27017/urlShortenerDB")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

const app = express();
app.use("/public", express.static("public"));

const port = 1000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index.ejs", { shortURL: null });
});

app.post("/shorten", shortURL);

// redirect to original url
app.get("/:shortCode", getOriginalURL);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
