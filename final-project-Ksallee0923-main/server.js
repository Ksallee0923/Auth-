import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// static files
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// database setup
const dbPath = path.join(__dirname, "data.db");
const initSql = fs.readFileSync(path.join(__dirname, "init.sql"), "utf8");

const db = new Database(dbPath);
db.exec(initSql);

// routes
app.get("/", (req, res) => {
  res.redirect("/login");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/items", (req, res) => {
  res.render("myitems");
});

app.get("/assign", (req, res) => {
  res.render("admin");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
