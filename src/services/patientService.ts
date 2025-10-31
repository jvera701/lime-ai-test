import { AppDataSource } from "../data-source";
import { Patient } from "../entity/Patient";

const repo = () => AppDataSource.getRepository<Patient>("Patient");

export async function getAllPatients() {
  return repo().find({ relations: { notes: true } });
}

export async function getPatientById(id: number) {
  return repo().findOne({ where: { id }, relations: { notes: true } });
}
