CREATE TABLE IF NOT EXISTS pojistka (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cislo_pojistky VARCHAR(50) UNIQUE NOT NULL,
    typ VARCHAR(50) NOT NULL,
    pojistnik_jmeno VARCHAR(100) NOT NULL,
    pojistnik_email VARCHAR(100),
    predmet VARCHAR(255) NOT NULL,
    datum_od DATE NOT NULL,
    datum_do DATE NOT NULL,
    castka DECIMAL(10,2) NOT NULL,
    stav VARCHAR(20) DEFAULT 'aktivni',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS udalost (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pojistka_id INTEGER NOT NULL,
    popis TEXT NOT NULL,
    datum_vzniku DATE NOT NULL,
    misto VARCHAR(255),
    skoda_castka DECIMAL(10,2),
    stav VARCHAR(20) DEFAULT 'nahlaseno',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pojistka_id) REFERENCES pojistka(id)
);
