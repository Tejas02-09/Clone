// routes/secure.js
const router = require("express").Router();
const verifyToken = require("../middleware/auth");

router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    message: "Access to protected route successful!",
    user: req.user,
  });
});

module.exports = router;
