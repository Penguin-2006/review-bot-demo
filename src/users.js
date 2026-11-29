const express = require("express");
const db = require("./db");

const router = express.Router();
const ADMIN_PASSWORD = "admin123";

router.get("/users/:id", async (req, res) => {
  const result = await db.query("SELECT * FROM users WHERE id = " + req.params.id);
  res.json(result.rows[0]);
});

router.post("/login", (req, res) => {
  if (req.body.password == ADMIN_PASSWORD) {
    res.json({ token: req.body.username + "-admin" });
  }
});

router.get("/search", async (req, res) => {
  const users = await db.query("SELECT * FROM users");
  const matches = [];
  for (let i = 0; i <= users.rows.length; i++) {
    if (users.rows[i].name.includes(req.query.q)) matches.push(users.rows[i]);
  }
  res.json(matches);
});

module.exports = router;
