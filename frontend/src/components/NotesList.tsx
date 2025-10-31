import React from "react";
import {
  Box,
  VStack,
  Text,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Badge,
  Divider,
} from "@chakra-ui/react";
import { Note } from "../services/api";

interface NotesListProps {
  notes: Note[];
  onNoteClick: (noteId: number) => void;
  selectedNoteId?: number;
}

const NotesList: React.FC<NotesListProps> = ({
  notes,
  onNoteClick,
  selectedNoteId,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getPreview = (content: string, maxLength: number = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + "...";
  };

  return (
    <Card h="600px">
      <CardHeader>
        <Heading size="md">All Notes</Heading>
      </CardHeader>
      <CardBody overflowY="auto">
        <VStack align="stretch" spacing={3}>
          {notes.length === 0 ? (
            <Text color="gray.500" textAlign="center">
              No notes yet
            </Text>
          ) : (
            notes.map((note) => (
              <Box
                key={note.id}
                p={4}
                borderWidth="1px"
                borderRadius="md"
                cursor="pointer"
                bg={selectedNoteId === note.id ? "teal.50" : "white"}
                borderColor={
                  selectedNoteId === note.id ? "teal.500" : "gray.200"
                }
                _hover={{ bg: "gray.50" }}
                onClick={() => onNoteClick(note.id)}
              >
                <VStack align="stretch" spacing={2}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Text fontWeight="bold" color="teal.600">
                      {note.patient.name}
                    </Text>
                    <Badge colorScheme="blue" fontSize="xs">
                      ID: {note.id}
                    </Badge>
                  </Box>
                  <Text fontSize="sm" color="gray.600">
                    {formatDate(note.note_time)}
                  </Text>
                  <Divider />
                  <Text fontSize="sm" noOfLines={2}>
                    {note.ai_summary || getPreview(note.content)}
                  </Text>
                </VStack>
              </Box>
            ))
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export default NotesList;
