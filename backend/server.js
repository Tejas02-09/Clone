// server.js
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import jwt from "jsonwebtoken";
import User from "./models/userModel.js";
import Movie from "./models/movieModel.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000" })); // allow frontend
app.use(express.json());

// ------------------- AUTH ROUTES ------------------- //
app.post("/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json("User already exists");

    const newUser = await User.create({ username, email, password });
    res.status(201).json("User registered");
  } catch (err) {
    res.status(500).json("Error registering user");
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.password !== password)
      return res.status(400).json("Invalid credentials");

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json("Login failed");
  }
});

// ------------------- MOVIES SEED ROUTE ------------------- //
app.get("/api/movies/seed", async (req, res) => {
  try {
    await Movie.deleteMany(); // clear old data
    const movies = await Movie.insertMany([
      {
        title: "Inception",
        description: "A thief enters dreams.",
        poster: "https://i.imgur.com/YoH6Wqk.jpg",
        year: 2010,
        genre: "Sci-Fi",
      },
      {
        title: "Interstellar",
        description: "Space travel to save humanity.",
        poster: "https://i.imgur.com/HpF9h2N.jpg",
        year: 2014,
        genre: "Sci-Fi",
      },
    ]);
    res.status(201).send({ message: "Movies Seeded", movies });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// ------------------- ROOT ------------------- //
app.get("/", (req, res) => {
  res.send("FlixFusion API running 🚀");
});

// ------------------- SERVER ------------------- //
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.log(err));
