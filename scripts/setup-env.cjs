/**
 * Creates `.env` from `.env.example` when missing (gitignored).
 * Run: npm run setup
 */
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const envPath = path.join(root, ".env");
const examplePath = path.join(root, ".env.example");

if (fs.existsSync(envPath)) {
  console.log("[setup] .env already exists — leaving it unchanged.");
  process.exit(0);
}

if (!fs.existsSync(examplePath)) {
  console.error("[setup] Missing .env.example");
  process.exit(1);
}

fs.copyFileSync(examplePath, envPath);
console.log("[setup] Created .env from .env.example");
console.log("[setup] Next: docker compose up -d   (or set DATABASE_URL to your host)");
console.log("[setup] Then: npm run db:migrate   or   npm run db:push");
console.log("[setup] Then: npm run dev   → http://localhost:3000");
