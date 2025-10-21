import { getAgents } from "services/agents.service";
import AgentCard from "components/AgentCard";

export default async function TeamPage() {
  const { items: agents } = await getAgents();

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Our Agents</h1>

      {agents.length === 0 ? (
        <p className="text-gray-500">No agents available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      )}
    </div>
  );
}
