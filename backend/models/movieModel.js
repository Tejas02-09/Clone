import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  poster: { type: String },
  year: { type: Number },
  rating: { type: Number },
});

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;
