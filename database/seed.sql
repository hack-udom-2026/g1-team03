CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO items (id, title) VALUES (1, 'การบ้านวิชาพลศึกษา');
INSERT OR IGNORE INTO items (id, title) VALUES (2, 'การบ้านวิชาศิลปะ');
INSERT OR IGNORE INTO items (id, title) VALUES (3, 'การบ้านวิชาดนตรี');
