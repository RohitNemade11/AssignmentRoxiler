const mysql = require("mysql2");


const pool = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "assignment"
});

pool.connect((err) => {
  if (err) {
    console.error("DB connection failed: " + err.stack);
    return;
  }
  console.log("Connected to MySQL DB");
});



module.exports = pool;
