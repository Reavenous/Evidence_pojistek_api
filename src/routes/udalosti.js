import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.all("SELECT * FROM udalost", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { pojistka_id, popis, datum_vzniku, misto, skoda_castka } = req.body;

  db.run(
    `INSERT INTO udalost (pojistka_id, popis, datum_vzniku, misto, skoda_castka)
     VALUES (?, ?, ?, ?, ?)`,
    [pojistka_id, popis, datum_vzniku, misto, skoda_castka],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
});

export default router;
