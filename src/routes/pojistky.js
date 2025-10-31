import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.all("SELECT * FROM pojistka", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { cislo_pojistky, typ, pojistnik_jmeno, pojistnik_email, predmet, datum_od, datum_do, castka } = req.body;

  db.run(
    `INSERT INTO pojistka (cislo_pojistky, typ, pojistnik_jmeno, pojistnik_email, predmet, datum_od, datum_do, castka)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [cislo_pojistky, typ, pojistnik_jmeno, pojistnik_email, predmet, datum_od, datum_do, castka],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

export default router;
