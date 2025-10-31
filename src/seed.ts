import { AppDataSource } from "./data-source";
import { Patient } from "./entity/Patient";
import { faker } from "@faker-js/faker";

export async function seed() {
  const repo = AppDataSource.getRepository<Patient>("Patient");
  const count = await repo.count();
  if (count > 0) return;
  const fakePatients: Partial<Patient>[] = Array.from({ length: 3 }).map(
    () => ({
      name: faker.person.fullName(),
      date_of_birth: faker.date.birthdate({
        min: 1940,
        max: 2010,
        mode: "year",
      }),
    })
  );
  await repo.save(fakePatients);
  console.log("Seeded fake patients");
}
