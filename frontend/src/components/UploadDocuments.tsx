import { useState } from 'react';
import { Group, Text, Paper, Stack, rem, Alert } from '@mantine/core';
import { IconUpload, IconFileTypePdf, IconCheck, IconX } from '@tabler/icons-react';
import { Dropzone, type FileWithPath, PDF_MIME_TYPE } from '@mantine/dropzone'; 
import axios from 'axios';

export function UploadDocuments() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDrop = async (files: FileWithPath[]) => {
    if (files.length === 0) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    const formData = new FormData();
    formData.append('file', files[0]);

    try {
       await axios.post('http://127.0.0.1:8000/api/documents', formData, { 
         headers: { 
           'Content-Type': 'multipart/form-data',
           'Accept': 'application/json'
         } 
       });
       
       setSuccess(`Successfully uploaded ${files[0].name}. RAG processing started.`);
    } catch (e) {
       setError('Upload failed. Please try again.');
       console.error(e);
    } finally {
       setLoading(false);
    }
  };

  return (
    <Stack gap="lg" p="md">
      <Text size="xl" fw={700}>Upload Financial Documents</Text>

      <Paper withBorder p="md" radius="md">
        <Dropzone
          onDrop={handleDrop}
          onReject={() => setError('File type rejected. Please upload a PDF.')}
          maxSize={5 * 1024 ** 2}
          accept={PDF_MIME_TYPE}
          loading={loading}
        >
          <Group justify="center" gap="xl" mih={220} style={{ pointerEvents: 'none' }}>
            <Dropzone.Accept>
              <IconUpload
                style={{ width: rem(52), height: rem(52), color: 'var(--mantine-color-blue-6)' }}
                stroke={1.5}
              />
            </Dropzone.Accept>
            <Dropzone.Reject>
              <IconX
                style={{ width: rem(52), height: rem(52), color: 'var(--mantine-color-red-6)' }}
                stroke={1.5}
              />
            </Dropzone.Reject>
            <Dropzone.Idle>
              <IconFileTypePdf
                style={{ width: rem(52), height: rem(52), color: 'var(--mantine-color-dimmed)' }}
                stroke={1.5}
              />
            </Dropzone.Idle>

            <div>
              <Text size="xl" inline>
                Drag bank statements here or click to select files
              </Text>
              <Text size="sm" c="dimmed" inline mt={7}>
                Attach one PDF file (max 5MB). We will extract tables and text automatically.
              </Text>
            </div>
          </Group>
        </Dropzone>
      </Paper>

      {success && (
          <Alert variant="light" color="green" title="Upload Complete" icon={<IconCheck />}>
            {success}
          </Alert>
      )}

      {error && (
          <Alert variant="light" color="red" title="Error" icon={<IconX />}>
            {error}
          </Alert>
      )}
    </Stack>
  );
}
