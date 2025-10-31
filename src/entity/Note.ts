import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { Patient } from "./Patient";

@Entity({ name: "notes" })
export class Note {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn({ type: "timestamptz" })
  note_time!: Date;

  @Column({ nullable: true })
  ai_summary?: string;

  @Column()
  content!: string;

  @ManyToOne(() => Patient, (patient) => patient.notes, { onDelete: "CASCADE" })
  patient!: Patient;
}
