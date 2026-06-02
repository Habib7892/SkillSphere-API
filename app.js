const express = require("express");
const app = express();

app.use(express.json());

let users = [{ id: 1, name: "Ram", email: "ram@gmail.com" }];

// Middleware
const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res
      .status(400)
      .json({ error: "Name and email are strictly required" });
  }
  next();
};

app.get("/api/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/status", (req, res) => {
  res.send("App is live");
});

// Route with injected middleware
app.post("/api/users", validateUser, (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = app;
