# Evidence Pojistek – REST API

Tento projekt je jednoduché REST API pro evidenci pojistek a pojistných událostí.  
Součástí aplikace je Swagger dokumentace dostupná na `/api`.

---

## Požadavky na software

Aplikace běží lokálně bez nutnosti serveru nebo cloudu.

Je potřeba mít nainstalováno:

| Software | Verze / doporučení |
|----------|------------------|
| Node.js  | verze 18+ (doporučeno 22+) |
| SQLite   | SQLite CLI nástroj (součást instalace SQLite) |
| Git      |

---

## Instalace projektu (lokálně)

1. Naklonujte projekt z GitHubu:

git clone https://github.com/Reavenous/Evidence_pojistek_api.git
cd Evidence_pojistek_api


2. Instalace závislostí:

npm install

3. Inicializace databáze SQLite:

**CMD / Git Bash:**

sqlite3 data.db < database.sql

**PowerShell:**

Get-Content database.sql | sqlite3 data.db

Po provedení se vytvoří soubor `data.db`.

4. Spuštění API:

node server.js

Aplikace poběží na:

http://localhost:3000

---

## Swagger dokumentace

Swagger UI je dostupné na:

http://localhost:3000/api

Zde lze testovat endpointy (Try it out → Execute).

---

## Dostupné endpointy

### Pojistky (`/pojistky`)

| Metoda | Endpoint   | Popis |
|--------|------------|-------|
| GET    | /pojistky  | Vrátí seznam pojistek |
| POST   | /pojistky  | Vytvoří novou pojistku |

Tělo JSON pro vytvoření pojistky:

```json
{
  "cislo_pojistky": "POJ001",
  "typ": "auto",
  "pojistnik_jmeno": "Jan Novak",
  "pojistnik_email": "jan@example.com",
  "predmet": "BMW X3",
  "datum_od": "2025-01-01",
  "datum_do": "2025-12-31",
  "castka": 500000
}
```
Pojistné události (/udalosti)
Metoda	Endpoint	Popis
GET	/udalosti	Vrátí seznam pojistných událostí
POST	/udalosti	Vytvoří pojistnou událost

Tělo JSON pro vytvoření pojistné události:
```json
{
  "pojistka_id": 1,
  "popis": "Prasklé čelní sklo",
  "datum_vzniku": "2025-10-15",
  "misto": "Praha",
  "skoda_castka": 8000
}
```
Struktura projektu:
```txt
Evidence_pojistek_api
│ server.js
│ package.json
│ database.sql
│ swagger.yaml
│ data.db            ← vytvoří se až po inicializaci databáze
└── src
    ├── db.js
    └── routes
        ├── pojistky.js
        └── udalosti.js
```
Autor:
Alexandre Basseville C4b

Rok: 2025