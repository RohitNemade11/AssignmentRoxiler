const express = require("express");
const con = require("./config/db");
const bodyParser = require("body-parser");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");
require('dotenv').config();
let route = require("./router/auth.js");


const app = express(); 

// Middleware
// CORS (allow Vite dev server)
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true })); 
app.use(express.static("public"));
app.use(cookieParser());

// Session setup
app.set('trust proxy', 1);
app.use(session({
  secret: process.env.SESSION_SECRET || 'VaishnaviDipali',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    secure: false, // true only in production (with https)
    httpOnly: true
  }
}));
// const password = 'Admin'; // Replace with your plain text password

// bcrypt.hash(password, 10, (err, hash) => {
//   if (err) throw err;
//   console.log('Hashed password:', hash);
// });
// EJS setup
app.set("view engine", "ejs");

// Routes
app.use("/", route);


module.exports = app;
