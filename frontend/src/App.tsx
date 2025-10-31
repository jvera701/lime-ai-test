import React, { useState, useEffect } from "react";
import {
  ChakraProvider,
  Box,
  Container,
  Heading,
  Grid,
  GridItem,
  useToast,
} from "@chakra-ui/react";
import { Patient, Note, patientService, noteService } from "./services/api";
import PatientSelector from "./components/PatientSelector";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import NoteDetail from "./components/NoteDetail";

function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    loadPatients();
    loadNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPatients = async () => {
    try {
      const data = await patientService.getAll();
      setPatients(data);
    } catch (error) {
      toast({
        title: "Error loading patients",
        description: "Failed to fetch patients from server",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const loadNotes = async () => {
    try {
      const data = await noteService.getAll();
      setNotes(data);
    } catch (error) {
      toast({
        title: "Error loading notes",
        description: "Failed to fetch notes from server",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handleCreateNote = async (content: string) => {
    if (!selectedPatient) {
      toast({
        title: "No patient selected",
        description: "Please select a patient first",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      await noteService.create(selectedPatient.id, content);
      toast({
        title: "Note created",
        description: "Note has been successfully created",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadNotes();
    } catch (error) {
      toast({
        title: "Error creating note",
        description: "Failed to create note",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNoteClick = async (noteId: number) => {
    try {
      const note = await noteService.getById(noteId);
      setSelectedNote(note);
    } catch (error) {
      toast({
        title: "Error loading note",
        description: "Failed to fetch note details",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <ChakraProvider>
      <Box minH="100vh" bg="gray.50">
        <Container maxW="container.xl" py={8}>
          <Heading mb={8} color="teal.600">
            Medical Notes System
          </Heading>
          <Grid templateColumns="repeat(2, 1fr)" gap={6} mb={8}>
            <GridItem>
              <PatientSelector
                patients={patients}
                selectedPatient={selectedPatient}
                onSelectPatient={setSelectedPatient}
              />
            </GridItem>
            <GridItem>
              <NoteForm
                onSubmit={handleCreateNote}
                isLoading={loading}
                selectedPatient={selectedPatient}
              />
            </GridItem>
          </Grid>
          <Grid templateColumns="repeat(2, 1fr)" gap={6}>
            <GridItem>
              <NotesList
                notes={notes}
                onNoteClick={handleNoteClick}
                selectedNoteId={selectedNote?.id}
              />
            </GridItem>
            <GridItem>
              {selectedNote && (
                <NoteDetail
                  note={selectedNote}
                  onClose={() => setSelectedNote(null)}
                />
              )}
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </ChakraProvider>
  );
}

export default App;
