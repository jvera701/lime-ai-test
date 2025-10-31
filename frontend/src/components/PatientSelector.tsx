import React from "react";
import {
  Box,
  Select,
  FormControl,
  FormLabel,
  VStack,
  Text,
  Card,
  CardBody,
  CardHeader,
  Heading,
} from "@chakra-ui/react";
import { Patient } from "../services/api";

interface PatientSelectorProps {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient | null) => void;
}

const PatientSelector: React.FC<PatientSelectorProps> = ({
  patients,
  selectedPatient,
  onSelectPatient,
}) => {
  const handlePatientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const patientId = e.target.value;
    if (patientId) {
      const patient = patients.find((p) => p.id === parseInt(patientId));
      onSelectPatient(patient || null);
    } else {
      onSelectPatient(null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Select Patient</Heading>
      </CardHeader>
      <CardBody>
        <VStack align="stretch" spacing={4}>
          <FormControl>
            <FormLabel>Patient</FormLabel>
            <Select
              placeholder="Select a patient"
              value={selectedPatient?.id || ""}
              onChange={handlePatientChange}
            >
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </Select>
          </FormControl>

          {selectedPatient && (
            <Box p={4} bg="gray.100" borderRadius="md">
              <Text fontWeight="bold">Selected Patient:</Text>
              <Text>{selectedPatient.name}</Text>
              <Text fontSize="sm" color="gray.600">
                DOB:{" "}
                {new Date(selectedPatient.date_of_birth).toLocaleDateString()}
              </Text>
              <Text fontSize="sm" color="gray.600">
                Total Notes: {selectedPatient.notes?.length || 0}
              </Text>
            </Box>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export default PatientSelector;
