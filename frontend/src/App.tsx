import { useState } from 'react';
import { AppShell, Burger, Group, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconDashboard, IconMessageChatbot, IconFileAnalytics } from '@tabler/icons-react';
import { ChatInterface } from './components/ChatInterface';
import { UploadDocuments } from './components/UploadDocuments';

export default function App() {
  const [opened, { toggle }] = useDisclosure();
  const [active, setActive] = useState('chat'); // Default to chat for now

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group gap="xs">
             <Text size="xl" fw={700} variant="gradient" gradient={{ from: 'blue', to: 'cyan', deg: 90 }}>Financial AI</Text>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <NavLink 
          label="Dashboard" 
          leftSection={<IconDashboard size="1rem" stroke={1.5} />} 
          active={active === 'dashboard'} 
          onClick={() => setActive('dashboard')} 
          variant="filled"
        />
        <NavLink 
          label="AI Finance Chat" 
          leftSection={<IconMessageChatbot size="1rem" stroke={1.5} />} 
          active={active === 'chat'} 
          onClick={() => setActive('chat')} 
          variant="filled"
        />
        <NavLink 
          label="Documents (RAG)" 
          leftSection={<IconFileAnalytics size="1rem" stroke={1.5} />} 
          active={active === 'documents'} 
          onClick={() => setActive('documents')} 
          variant="filled"
        />
      </AppShell.Navbar>

      <AppShell.Main>
        {active === 'dashboard' && <Text>Dashboard Content Pending... (Charts & Tables)</Text>}
        {active === 'chat' && <ChatInterface />}
        {active === 'documents' && <UploadDocuments />}
      </AppShell.Main>
    </AppShell>
  );
}
