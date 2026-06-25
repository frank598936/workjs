const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({
      success: true,
      message: "Login successful",
      user: {
        email,
      },
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid credentials",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});