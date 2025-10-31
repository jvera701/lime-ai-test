import { AppDataSource } from "../data-source";
import { Note } from "../entity/Note";
import { Patient } from "../entity/Patient";
import { summarizeText } from "../utils/openai";

const noteRepo = () => AppDataSource.getRepository<Note>("Note");
const patientRepo = () => AppDataSource.getRepository<Patient>("Patient");

export async function getNotes() {
  return noteRepo().find({
    relations: { patient: true },
    order: { note_time: "DESC" },
  });
}

export async function getNoteById(id: number) {
  return noteRepo().findOne({ where: { id }, relations: { patient: true } });
}

export async function createNote(patientId: number, content: string) {
  const patient = await patientRepo().findOneBy({ id: patientId });
  if (!patient) return null;
  const summary = await summarizeText(content);

  const note = noteRepo().create({ patient, content, ai_summary: summary });
  return noteRepo().save(note);
}
