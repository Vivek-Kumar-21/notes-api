import {
  createNote as createNoteModel,
  getAllNotes as getAllNotesModel,
  getNoteById as getNoteByIdModel,
  updateNote as updateNoteModel,
  deleteNote as deleteNoteModel,
} from "../models/noteModel.js";

export function createNote(req, res) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      error: "Title is required",
    });
  }

  const result = createNoteModel(title);

  const newNote = getNoteByIdModel(result.lastInsertRowid);

  res.status(201).json(newNote);
}

export function getAllNotes(req, res) {
  const notes = getAllNotesModel();

  res.status(200).json(notes);
}

export function getNoteById(req, res) {
  const id = Number(req.params.id);

  const note = getNoteByIdModel(id);

  if (!note) {
    return res.status(404).json({
      error: "Note not found",
    });
  }

  return res.status(200).json(note);
}

export function updateNote(req, res) {
  const id = Number(req.params.id);
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      error: "Title is required",
    });
  }

  const result = updateNoteModel(id, title);
  if (result.changes === 0) {
    return res.status(404).json({
      error: "Note not found! Updation failed",
    });
  }

  const updatedNote = getNoteByIdModel(id);

  return res.status(200).json(updatedNote);
}

export function deleteNote(req, res) {
  const id = Number(req.params.id);

  const result = deleteNoteModel(id);
  if (result.changes === 0) {
    return res.status(404).json({
      error: "Note not found",
    });
  }

  res.status(200).json({
    message: "Note deleted successfully",
  });
}
