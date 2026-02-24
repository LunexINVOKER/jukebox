
import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  await db.query(
    "INSERT INTO tracks (name, duration_ms) VALUES " +
    "('Bohemian Rhapsody', 354000), " +
    "('Stairway to Heaven', 482000), " +
    "('Hotel California', 391000), " +
    "('Imagine', 187000), " +
    "('Smells Like Teen Spirit', 301000), " +
    "('Billie Jean', 294000), " +
    "('Like a Rolling Stone', 369000), " +
    "('Hey Jude', 431000), " +
    "('Purple Rain', 520000), " +
    "('Superstition', 245000), " +
    "('Wonderwall', 258000), " +
    "('Lose Yourself', 326000), " +
    "('Rolling in the Deep', 228000), " +
    "('Shape of You', 234000), " +
    "('Blinding Lights', 200000), " +
    "('Bad Guy', 194000), " +
    "('Levitating', 203000), " +
    "('Watermelon Sugar', 174000), " +
    "('Somebody That I Used to Know', 244000), " +
    "('Pumped Up Kicks', 240000)"
  );

  await db.query(
    "INSERT INTO playlists (name, description) VALUES " +
    "('Rock Classics', 'The best rock songs of all time'), " +
    "('Pop Hits', 'Top pop songs'), " +
    "('Chill Vibes', 'Relax and unwind'), " +
    "('Workout Mix', 'Get pumped up'), " +
    "('Road Trip', 'Songs for the open road'), " +
    "('Party Anthems', 'Dance all night'), " +
    "('Throwbacks', 'Nostalgic hits'), " +
    "('Acoustic Sessions', 'Stripped down favorites'), " +
    "('Morning Coffee', 'Easy listening for mornings'), " +
    "('Late Night', 'Songs for the late hours')"
  );

  await db.query(
    "INSERT INTO playlists_tracks (playlist_id, track_id) VALUES " +
    "(1,1),(1,2),(1,3)," +
    "(2,6),(2,13),(2,14)," +
    "(3,4),(3,11),(3,18)," +
    "(4,5),(4,12),(4,17)," +
    "(5,3),(5,7),(5,8)," +
    "(6,15),(6,16),(6,20)," +
    "(7,9),(7,10)," +
    "(8,4),(8,11)," +
    "(9,18),(9,19)," +
    "(10,9),(10,15)"
  );
}