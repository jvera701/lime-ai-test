import { Router } from "express";
import * as noteService from "../services/noteService";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const notes = await noteService.getNotes();
    res.json(notes);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const note = await noteService.getNoteById(parseInt(id, 10));
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json(note);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  const { patient_id, content } = req.body;
  if (!patient_id || !content)
    return res.status(400).json({ error: "Missing fields" });
  try {
    const note = await noteService.createNote(
      parseInt(patient_id, 10),
      content
    );
    if (!note) return res.status(404).json({ error: "Patient not found" });
    res.status(201).json(note);
  } catch (err) {
    next(err);
  }
});

export default router;
