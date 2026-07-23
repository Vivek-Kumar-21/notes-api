import db from "../config/db.js";

export function createNote(title) {
  const query = db.prepare(`INSERT INTO notes (title) VALUES (?)`);

  return query.run(title);
}

export function getAllNotes() {
  const query = db.prepare(`SELECT * FROM notes`);

  return query.all();
}

export function getNoteById(id) {
  const query = db.prepare(`SELECT * FROM notes WHERE id = ?`);

  return query.get(id);
}

export function updateNote(id, title) {
  const query = db.prepare(
    `UPDATE notes SET title = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
  );

  return query.run(title, id);
}

export function deleteNote(id) {
  const query = db.prepare(`DELETE FROM notes WHERE id = ?`);

  return query.run(id);
}
