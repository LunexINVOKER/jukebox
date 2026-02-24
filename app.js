
import express from "express";
import db from "#db/client";

const app = express();
export default app;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function isValidId(str) {
  return /^\d+$/.test(str); // -----/^\d+$/----- don't correctly remember how to use this xD;
}

// --- /tracks ---

app.get("/tracks", async (req, res, next) => {
  try {
    const { rows } = await db.query("SELECT * FROM tracks");
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.get("/tracks/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "ID must be a number" });
    const { rows } = await db.query("SELECT * FROM tracks WHERE id = $1", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Track not found" });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// --- /playlists ---

app.get("/playlists", async (req, res, next) => {
  try {
    const { rows } = await db.query("SELECT * FROM playlists");
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.post("/playlists", async (req, res, next) => {
  try {
    const { name, description } = req.body || {};
    if (!name || !description) return res.status(400).json({ error: "Name and description are required" });
    const { rows } = await db.query(
      "INSERT INTO playlists (name, description) VALUES ($1, $2) RETURNING *",
      [name, description]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

app.get("/playlists/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "ID must be a number" });
    const { rows } = await db.query("SELECT * FROM playlists WHERE id = $1", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Playlist not found" });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

app.get("/playlists/:id/tracks", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "ID must be a number" });
    const playlist = await db.query("SELECT * FROM playlists WHERE id = $1", [req.params.id]);
    if (!playlist.rows.length) return res.status(404).json({ error: "Playlist not found" });
    const { rows } = await db.query(
      `SELECT t.* FROM tracks t
       JOIN playlists_tracks pt ON t.id = pt.track_id
       WHERE pt.playlist_id = $1`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.post("/playlists/:id/tracks", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ error: "ID must be a number" });
    const { trackId } = req.body || {};
    if (trackId === undefined || trackId === null) return res.status(400).json({ error: "trackId is required" });
    if (typeof trackId !== "number" || !Number.isInteger(trackId)) return res.status(400).json({ error: "trackId must be a number" });

    const playlist = await db.query("SELECT * FROM playlists WHERE id = $1", [req.params.id]);
    if (!playlist.rows.length) return res.status(404).json({ error: "Playlist not found" });

    const track = await db.query("SELECT * FROM tracks WHERE id = $1", [trackId]);
    if (!track.rows.length) return res.status(400).json({ error: "Track not found" });

    const existing = await db.query(
      "SELECT * FROM playlists_tracks WHERE playlist_id = $1 AND track_id = $2",
      [req.params.id, trackId]
    );
    if (existing.rows.length) return res.status(400).json({ error: "Track already in playlist" });

    const { rows } = await db.query(
      "INSERT INTO playlists_tracks (playlist_id, track_id) VALUES ($1, $2) RETURNING *",
      [req.params.id, trackId]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});