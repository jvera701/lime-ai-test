import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface Patient {
  id: number;
  name: string;
  date_of_birth: string;
  notes?: Note[];
}

export interface Note {
  id: number;
  note_time: string;
  ai_summary?: string;
  content: string;
  patient: Patient;
}

export const patientService = {
  getAll: async (): Promise<Patient[]> => {
    const response = await api.get("/patients");
    return response.data;
  },

  getById: async (id: number): Promise<Patient> => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },
};

export const noteService = {
  getAll: async (): Promise<Note[]> => {
    const response = await api.get("/notes");
    return response.data;
  },

  getById: async (id: number): Promise<Note> => {
    const response = await api.get(`/notes/${id}`);
    return response.data;
  },

  create: async (patientId: number, content: string): Promise<Note> => {
    const response = await api.post("/notes", {
      patient_id: patientId,
      content,
    });
    return response.data;
  },
};
