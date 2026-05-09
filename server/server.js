const express = require("express");
const db = require("./db");

const app = express();

app.use(express.json());

/* GET ALL USERS */

app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

/* GET SINGLE USER */

app.get("/users/:id", (req, res) => {
  const sql = "SELECT * FROM users WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

/* CREATE USER */

app.post("/users", (req, res) => {
  const { name, email, age } = req.body;

  if (age < 0) {
    return res.status(400).json({
      message: "Invalid age"
    });
  }

  const sql =
    "INSERT INTO users(name, email, age) VALUES (?, ?, ?)";

  db.query(sql, [name, email, age], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Duplicate email or DB error"
      });
    }

    res.json({
      message: "User created successfully"
    });
  });
});

/* UPDATE USER */

app.put("/users/:id", (req, res) => {
  const { name, email, age } = req.body;

  const sql =
    "UPDATE users SET name=?, email=?, age=? WHERE id=?";

  db.query(
    sql,
    [name, email, age, req.params.id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "User updated successfully"
      });
    }
  );
});

/* DELETE USER */

app.delete("/users/:id", (req, res) => {
  const sql = "DELETE FROM users WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "User deleted successfully"
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});