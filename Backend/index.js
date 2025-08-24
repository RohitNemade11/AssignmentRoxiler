require("dotenv").config();
const app = require("./src/app");

let port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log("Server Started on port " + port);
});
