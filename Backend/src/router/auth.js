const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const db = require("../config/db");

router.post("/register", (req, res) => {
  const { name, email, address, password } = req.body;
  if (!name || !email || !address || !password) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });
    if (results.length > 0) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return res.status(500).json({ success: false, message: "Hashing error" });
      db.query(
        "INSERT INTO users (name, email, address, password, role) VALUES (?, ?, ?, ?, ?)",
        [name, email, address, hashedPassword, "Normal"],
        (err) => {
          if (err) return res.status(500).json({ success: false, message: "Insert error" });
          return res.json({ success: true, message: "User registered successfully" });
        }
      );
    });
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password required" });
  }
  db.query("SELECT id, name, email, password, role FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });
    if (results.length === 0) return res.status(400).json({ success: false, message: "Invalid credentials" });
    const user = results[0];
    bcrypt.compare(password, user.password, (err, match) => {
      if (err) return res.status(500).json({ success: false, message: "Compare error" });
      if (!match) return res.status(400).json({ success: false, message: "Invalid credentials" });
      req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
      return res.json({ success: true, user: req.session.user });
    });
  });
});

router.get("/me", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ loggedIn: true, user: req.session.user });
  }
  return res.status(401).json({ loggedIn: false });
});

router.post("/logout", (req, res) => {
  if (!req.session) return res.json({ success: true });
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ success: false, message: "Logout error" });
    res.clearCookie("connect.sid");
    return res.json({ success: true });
  });
});

router.get('/users', (req, res) => {
  const search = req.query.search ? req.query.search.trim() : '';
  let query = 'SELECT * FROM users';
  let values = [];
  if (search) {
    query += ' WHERE name LIKE ? OR email LIKE ? OR address LIKE ? OR role LIKE ?';
    values = [`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`];
  }
  db.query(query, values, (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(results);
  });
});

router.get('/stores', (req, res) => {
  db.query("SELECT * FROM stores", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch stores" });
    res.json(results);
  });
});

router.get('/admins', (req, res) => {
  db.query("SELECT id, name, email, address FROM users WHERE role = 'Admin'", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch admins" });
    res.json(results);
  });
});

router.get('/owners', (req, res) => {
  db.query("SELECT id, name, email, address FROM users WHERE role = 'StoreOwner'", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch store owners" });
    res.json(results);
  });
});

router.get('/normalusers', (req, res) => {
  db.query("SELECT id, name, email, address FROM users WHERE role = 'Normal'", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to fetch normal users" });
    res.json(results);
  });
});

router.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  db.query("DELETE FROM users WHERE id = ?", [userId], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to delete user" });
    res.json({ success: true, message: "User deleted successfully" });
  });
});

router.delete('/stores/:id', (req, res) => {
  const storeId = req.params.id;
  db.query("DELETE FROM stores WHERE id = ?", [storeId], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to delete store" });
    res.json({ success: true, message: "Store deleted successfully" });
  });
});

router.post('/stores', (req, res) => {
  const { name, owner, address, contact, description } = req.body;
  if (!name || !owner || !address) {
    return res.status(400).json({ success: false, message: "Name, owner and address are required" });
  }
  db.query(
    "INSERT INTO stores (name, owner, address, contact, description) VALUES (?, ?, ?, ?, ?)",
    [name, owner, address, contact, description],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to add store" });
      res.json({ success: true, message: "Store added successfully", storeId: result.insertId });
    }
  );
});

router.post('/registerbyadmin', (req, res) => {
  const { name, email, password, address, role } = req.body;
  if (!name || !email || !password || !address || !role) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "DB error" });
    if (results.length > 0) {
      return res.status(400).json({ success: false, message: "Email already registered" });
    }
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) return res.status(500).json({ success: false, message: "Hashing error" });
      db.query(
        "INSERT INTO users (name, email, address, password, role) VALUES (?, ?, ?, ?, ?)",
        [name, email, address, hashedPassword, role],
        (err) => {
          if (err) return res.status(500).json({ success: false, message: "Insert error" });
          res.json({ success: true, message: "User added successfully" });
        }
      );
    });
  });
});

module.exports = router;
