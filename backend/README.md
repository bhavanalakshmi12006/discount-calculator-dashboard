# Discount Calculator — Backend (Java / Spring Boot)

You asked for the Node/Express-style folder names (`controllers/`, `routes/`,
`models/`, `config/`, `middleware/`, `services/`, `utils/`, `server.js`,
`package.json`, `.env`). Those folder names are kept exactly. Three files
can't exist literally, since Java isn't interpreted the way Node is — here's
the 1:1 mapping used instead:

| You asked for   | Java equivalent (this project)                    | Why |
|------------------|----------------------------------------------------|-----|
| `server.js`      | `DiscountCalculatorApplication.java`                | Java needs a compiled class with a `main()` method to boot the server — there's no script Java can run directly the way Node runs `.js`. |
| `package.json`   | `pom.xml`                                           | Maven's dependency/build manifest — same job as `package.json` (declares dependencies, build/run commands), different tooling. |
| `.env`           | `src/main/resources/application.properties`         | Spring Boot's native config file. Values can still be overridden by real OS environment variables (e.g. `SERVER_PORT`, `ALLOWED_ORIGINS`) via `${VAR:default}` syntax — already wired up. |

All other folders (`controllers/`, `routes/`, `models/`, `config/`,
`middleware/`, `services/`, `utils/`) exist exactly as named, under
`src/main/java/com/discountcalculator/`.

Note: Spring Boot normally defines routes with annotations directly on
controllers, so it doesn't have a separate "routes file" concept. `routes/ApiRoutes.java`
was added as a constants class so every URL path is still declared in one
place, matching the spirit of an Express `routes/` folder.

## Run it

Requires **Java 17+** and **Maven** (or use the included wrapper if you add one).

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**.

Build a runnable jar instead:

```bash
mvn clean package
java -jar target/discount-calculator-backend.jar
```

## API

### `POST /api/discount/calculate`

Request body:
```json
{
  "price": 120.00,
  "discountType": "PERCENT",
  "discountValue": 15
}
```
`discountType` is `"PERCENT"` or `"FLAT"`.

Response:
```json
{
  "originalPrice": 120.0,
  "discountType": "PERCENT",
  "discountValue": 15.0,
  "amountSaved": 18.0,
  "finalPrice": 102.0
}
```

### `GET /api/discount/health`
Returns `OK` — use for a quick liveness check.

## Config

Edit `src/main/resources/application.properties`, or set environment
variables of the same name:

- `SERVER_PORT` (default `8080`)
- `ALLOWED_ORIGINS` — comma-separated origins allowed to call the API (default includes `http://localhost:5500` for Live Server)
- `MAX_DISCOUNT_PERCENT` (default `90`)
- `MAX_DISCOUNT_FLAT` (default `100000`)
