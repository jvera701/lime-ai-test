import React, { useState } from "react";
import {
  Button,
  FormControl,
  FormLabel,
  Textarea,
  VStack,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { Patient } from "../services/api";

interface NoteFormProps {
  onSubmit: (content: string) => void;
  isLoading: boolean;
  selectedPatient: Patient | null;
}

const NoteForm: React.FC<NoteFormProps> = ({
  onSubmit,
  isLoading,
  selectedPatient,
}) => {
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim() && selectedPatient) {
      onSubmit(content);
      setContent("");
    }
  };

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Create New Note</Heading>
      </CardHeader>
      <CardBody>
        <form onSubmit={handleSubmit}>
          <VStack spacing={4}>
            {!selectedPatient && (
              <Alert status="warning">
                <AlertIcon />
                Please select a patient first
              </Alert>
            )}
            <FormControl isRequired>
              <FormLabel>Note Content</FormLabel>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter your clinical note here..."
                minH="200px"
                isDisabled={!selectedPatient}
              />
            </FormControl>
            <Button
              type="submit"
              colorScheme="teal"
              isLoading={isLoading}
              isDisabled={!selectedPatient || !content.trim()}
              width="full"
            >
              Create Note
            </Button>
          </VStack>
        </form>
      </CardBody>
    </Card>
  );
};

export default NoteForm;
