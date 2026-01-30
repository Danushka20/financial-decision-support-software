import { useState } from 'react';
import { TextInput, Paper, Stack, Text, ScrollArea, Avatar, Group, Loader, ActionIcon } from '@mantine/core';
import { IconSend, IconRobot, IconUser } from '@tabler/icons-react';
// import axios from 'axios';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'assistant', content: 'Hello! I am your Financial AI Assistant. Ask me about your transactions, reports, or upload a document to analyze.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // TODO: Replace with actual Laravel API call
      // await axios.post('/api/chat', { message: input });
      
      // Mock Data for now as per plan
      setTimeout(() => {
        const aiMessage: Message = { 
            id: (Date.now() + 1).toString(), 
            role: 'assistant', 
            content: `I received your query: "${userMessage.content}". RAG pipeline is connected. soon I will fetch real data.` 
        };
        setMessages(prev => [...prev, aiMessage]);
        setLoading(false);
      }, 1000);

    } catch (error) {
      console.error('Error sending message:', error);
      setLoading(false);
    }
  };

  return (
    <Stack h="calc(100vh - 100px)" gap="md">
      <ScrollArea h="100%" type="auto" offsetScrollbars>
        <Stack gap="md" px="md">
          {messages.map((msg) => (
            <Paper 
                key={msg.id} 
                p="md" 
                radius="md" 
                withBorder 
                bg={msg.role === 'assistant' ? 'blue.0' : 'gray.0'}
                style={{ alignSelf: msg.role === 'assistant' ? 'flex-start' : 'flex-end', maxWidth: '80%' }}
            >
              <Group align="flex-start">
                <Avatar color={msg.role === 'assistant' ? 'blue' : 'gray'} radius="xl">
                    {msg.role === 'assistant' ? <IconRobot size="1.2rem"/> : <IconUser size="1.2rem"/>}
                </Avatar>
                <Text size="sm" style={{ flex: 1 }}>{msg.content}</Text>
              </Group>
            </Paper>
          ))}
          {loading && (
             <Group align="center" gap="xs">
                <Loader size="sm" type="dots" />
                <Text size="xs" c="dimmed">AI is thinking...</Text>
             </Group>
          )}
        </Stack>
      </ScrollArea>

      <Paper p="sm" withBorder radius="md">
        <Group>
          <TextInput 
            placeholder="Ask about your finances..." 
            style={{ flex: 1 }} 
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.currentTarget.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && handleSend()}
            disabled={loading}
          />
          <ActionIcon size="lg" color="blue" variant="filled" onClick={handleSend} disabled={loading}>
            <IconSend size="1.2rem" />
          </ActionIcon>
        </Group>
      </Paper>
    </Stack>
  );
}
