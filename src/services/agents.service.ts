import { Agent } from "models/types";

// Mock agents
const mockAgents: Agent[] = [
  {
    id: "1",
    name: "John Doe",
    bio: "Dubai Marina expert",
    photo: "/agent1.jpg",
  },
  {
    id: "2",
    name: "Jane Smith",
    bio: "Downtown Dubai specialist",
    photo: "/agent2.jpg",
  },
];

export const getAgents = async (): Promise<{ items: Agent[] }> => {
  return { items: mockAgents };
};

export const getAgentById = async (id: string): Promise<Agent | null> => {
  const { items } = await getAgents();
  return items.find((a) => a.id === id) || null;
};
