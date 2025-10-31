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
  CloseButton,
  HStack,
} from "@chakra-ui/react";
import { Note } from "../services/api";

interface NoteDetailProps {
  note: Note;
  onClose: () => void;
}

const NoteDetail: React.FC<NoteDetailProps> = ({ note, onClose }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <Card h="600px">
      <CardHeader>
        <HStack justify="space-between">
          <Heading size="md">Note Details</Heading>
          <CloseButton onClick={onClose} />
        </HStack>
      </CardHeader>
      <CardBody overflowY="auto">
        <VStack align="stretch" spacing={4}>
          <Box>
            <Badge colorScheme="teal" mb={2}>
              Note ID: {note.id}
            </Badge>
            <Text fontSize="sm" color="gray.600">
              Created: {formatDate(note.note_time)}
            </Text>
          </Box>
          <Divider />
          <Box>
            <Heading size="sm" mb={2}>
              Patient Information
            </Heading>
            <VStack align="stretch" spacing={1} pl={4}>
              <Text>
                <Text as="span" fontWeight="bold">
                  Name:
                </Text>{" "}
                {note.patient.name}
              </Text>
              <Text>
                <Text as="span" fontWeight="bold">
                  Date of Birth:
                </Text>{" "}
                {new Date(note.patient.date_of_birth).toLocaleDateString()}
              </Text>
              <Text>
                <Text as="span" fontWeight="bold">
                  Patient ID:
                </Text>{" "}
                {note.patient.id}
              </Text>
            </VStack>
          </Box>
          <Divider />
          {note.ai_summary && (
            <>
              <Box>
                <Heading size="sm" mb={2}>
                  AI Summary
                </Heading>
                <Box p={3} bg="blue.50" borderRadius="md">
                  <Text>{note.ai_summary}</Text>
                </Box>
              </Box>
              <Divider />
            </>
          )}
          <Box>
            <Heading size="sm" mb={2}>
              Full Note Content
            </Heading>
            <Box p={3} bg="gray.50" borderRadius="md">
              <Text whiteSpace="pre-wrap">{note.content}</Text>
            </Box>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default NoteDetail;
