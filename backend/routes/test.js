// routes/test.js
import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Only logged-in users can access this
router.get("/protected", verifyToken, (req, res) => {
  res.status(200).json({
    message: "You are authorized!",
    user: req.user,
  });
});

export default router;
// import testRoute from "./routes/test.js";
// app.use("/api/test", testRoute);
