const express = require("express");
const app = express();

const data = require("./data.json");

app.use(express.static("public"));

app.get("/api/user", (req, res) => {
  res.json(data.users[5]);
});

app.listen(3000, () => {
  console.log("server is running on http://localhost:3000");
});
