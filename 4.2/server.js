const path = require("path");
const express = require("express");
const { engine } = require("express-handlebars");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index", { title: "Mood Based Todo" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});