import "reflect-metadata";
import { DataSource } from "typeorm";
import { Patient } from "./entity/Patient";
import { Note } from "./entity/Note";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: true,
  entities: [Patient, Note],
});
