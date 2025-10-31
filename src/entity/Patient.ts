import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Note } from "./Note";

@Entity({ name: "patients" })
export class Patient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: "date" })
  date_of_birth!: Date;

  @OneToMany(() => Note, (note) => note.patient, { cascade: true })
  notes!: Note[];
}
