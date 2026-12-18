import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let ready;
function ensureTable() {
  ready ??= env.DB.prepare(
    "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)"
  ).run();
  return ready;
}

app.get("/api/items", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT * FROM items ORDER BY id").all();
  res.json(results);
});

app.post("/api/items", async (req, res) => {
  await ensureTable();
  const title = req.body.title;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  const item = await env.DB.prepare("INSERT INTO items (title) VALUES (?) RETURNING *")
    .bind(title.trim())
    .first();
  res.status(201).json(item);
});

app.put("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  const current = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
  if (!current) {
    return res.status(404).json({ error: "not found" });
  }
  const title = req.body.title !== undefined ? req.body.title : current.title;
  const done = req.body.done !== undefined ? (req.body.done ? 1 : 0) : current.done;
  const item = await env.DB.prepare("UPDATE items SET title = ?, done = ? WHERE id = ? RETURNING *")
    .bind(title, done, id)
    .first();
  res.json(item);
});

app.delete("/api/items/:id", async (req, res) => {
  await ensureTable();
  const item = await env.DB.prepare("DELETE FROM items WHERE id = ? RETURNING *")
    .bind(Number(req.params.id))
    .first();
  if (!item) {
    return res.status(404).json({ error: "not found" });
  }
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
