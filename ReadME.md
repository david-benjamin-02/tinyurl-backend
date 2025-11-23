```markdown
# TinyURL – URL Shortener Backend

A modern **URL shortener backend** built with **Node.js, Express, and Prisma** using **PostgreSQL**.  
It supports creating short links, tracking clicks, and redirecting users.

---

## Features

- Create short URLs (custom or auto-generated codes)
- Redirect short URLs to original target
- Track total clicks and last clicked timestamp
- List all links with statistics
- Delete links
- Health check endpoint (`/healthz`)

---

## Tech Stack

- **Node.js** + **Express.js**
- **Prisma ORM** for database interaction
- **PostgreSQL** database
- **Helmet** for security headers
- **CORS** for frontend integration

---

## Folder Structure

```

backend/
├─ prisma/
│   └─ schema.prisma          # Prisma schema
├─ load/
│   ├─ express.js             # Express app setup
│   └─ routes.js              # Route loader
├─ middleware/
│   └─ error.middleware.js    # Global error handling
├─ modules/
│   └─ link/
│       ├─ link.controller.js
│       ├─ link.repository.js
│       ├─ link.routes.js
│       └─ link.service.js
├─ utils/
│   ├─ validateUrl.js         # URL validation utility
│   └─ generateCode.js        # Random code generator
├─ app.js                     # Express app with middleware
├─ server.js                  # Server entrypoint
└─ .env                       # Environment variables

````

---

## Setup

1. **Clone the repo**

```bash
git clone https://github.com/yourusername/tinylink.git
cd tinylink
````

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
PORT=4000
```

4. **Set up the database with Prisma**

```bash
npx prisma migrate dev --name init
npx prisma generate
```

5. **Run the server**

```bash
npm run dev
```

Server runs at: `http://localhost:4000`

---

## API Endpoints

| Method | Route              | Description                     |
| ------ | ------------------ | ------------------------------- |
| POST   | `/api/links`       | Create a new short link         |
| GET    | `/api/links`       | List all links                  |
| GET    | `/api/links/:code` | Get link stats (clicks, target) |
| DELETE | `/api/links/:code` | Delete a link                   |
| GET    | `/:code`           | Redirect to the original URL    |
| GET    | `/healthz`         | Health check endpoint           |

---

## Example Usage

**Create a link**

```bash
POST /api/links
Content-Type: application/json

{
  "target": "https://example.com",
  "code": "abc123"   // optional
}
```

**Response**

```json
{
  "id": 1,
  "shortCode": "abc123",
  "target": "https://example.com",
  "totalClicks": 0,
  "createdAt": "2025-11-23T10:00:00.000Z"
}
```

**Redirect**

```
GET /abc123
→ Redirects to https://example.com
```

---

## Notes

* Random short codes are **alphanumeric, 6–8 characters**.
* Unique constraint enforced on `shortCode`.
* Global error handling returns JSON:

```json
{ "error": "Error message" }
```

---

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature-name`)
3. Commit changes (`git commit -m 'Add feature'`)
4. Push (`git push origin feature-name`)
5. Create a pull request

---

## License

MIT License © 2025 Your Name

```