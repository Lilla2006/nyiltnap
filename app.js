import express from "express";
import db from "./data/db.js";

const PORT = 3321;
const app = express();
app.use(express.json());

app.get("/telepules", (req, res) => {
  const erkezo = req.query.telepules;
  const nevek = db
    .prepare("SELECT * FROM diakok WHERE telepules = ?")
    .all(erkezo);
  res.status(200).json(nevek);
});

app.get("/tanora", (req, res) => {
  const angol = req.query.targy;
  const tanora = db[{ datum, terem, orasorszam }]
    .prepare("SELECT * FROM (SELECT * FROM orak WHERE targy = angol")
    .all(angol);
  res.status(200).json(tanora);
});

app.get("/9-matematika-fizika", (req, res) => {
  const evfolyam = req.query.csoport;
  const kilenc = db[{ csoport, targy, datum }]
    .prepare(
      "SELECT * FROM orak WHERE csoport = LIKE 9% AND targy = matematika OR targy = fizika",
    )
    .all(evfolyam);
  res.status(200).json(kilenc);
});

app.get("/telepulesfo", (req, res) => {
  const telepulesdiak = req.query.telepules;
  const diakszama = db
    .prepare("SELECT * FROM diakok WHERE telepules = ?")
    .all(telepulesdiak);
  res.status(200).json(diakszama);
});

app.get("/tantargyak", (req, res) => {
  const tantargy = req.query.targy;
  const lista = db
    .prepare("SELECT * FROM orak WHERE DISTINCT csoport = ?")
    .all(tantargy);
  res.status(200).json(lista);
});

app.get("/telepulesrol", (req, res) => {
  const hely = req.query.telepules;
  const helydiak = db.prepare("SELECT * FROM diakok WHERE nev = ?").all(hely);
  res.status(200).json(helydiak);
});

app.listen(PORT, () => {
  console.log("Server runs");
});
