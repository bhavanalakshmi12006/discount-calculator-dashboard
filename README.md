# Discount Calculator Dashboard

A themeable discount calculator: static HTML/CSS/JS frontend + a Java
(Spring Boot) backend that does the actual math.

```
frontend/          static site — open index.html or serve with Live Server
  index.html
  style.css
  script.js
  assets/
  pages/
    history.html

backend/            Java / Spring Boot REST API
  pom.xml
  src/main/java/com/discountcalculator/
    controllers/
    routes/
    models/
    config/
    middleware/
    services/
    utils/
    DiscountCalculatorApplication.java
  src/main/resources/
    application.properties
  README.md          <- full run instructions + Node->Java folder mapping
```

## Quick start

**1. Backend** (needs Java 17+ and Maven):
```bash
cd backend
mvn spring-boot:run
```
Runs at `http://localhost:8080`.

**2. Frontend**: open `frontend/index.html` directly in a browser, or serve
it (e.g. VS Code "Live Server" on port 5500 — already whitelisted in CORS).

That's it — enter a price on the Calculator page, pick % or flat discount,
and the receipt panel updates live from the Java backend. Click **Theme**
in the top bar to switch presets or pick custom colors; **History** shows
your last 50 calculations (stored in the browser).

## Notes

- The frontend calls `http://localhost:8080/api/discount/calculate` — edit
  `API_BASE_URL` at the top of `frontend/script.js` if your backend runs
  elsewhere.
- See `backend/README.md` for the API contract and an explanation of how
  the requested `server.js` / `package.json` / `.env` file names map onto
  their Java equivalents.
