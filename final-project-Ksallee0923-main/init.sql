DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS items;

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT,
  role TEXT
);

CREATE TABLE items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  name TEXT
);

INSERT INTO users (username, password, role) VALUES ('admin', 'pass', 'admin');
INSERT INTO users (username, password, role) VALUES ('user1', 'pass', 'client');
