import { getAgentById } from "services/agents.service";
import AgentDetail from "components/AgentDetail";

interface Props {
  params: { id: string };
}

export default async function AgentPage({ params }: Props) {
  const agent = await getAgentById(params.id);

  if (!agent) return <p className="p-8 text-center">Agent not found.</p>;

  return (
    <div className="container mx-auto py-8 px-4 flex justify-center">
      <AgentDetail agent={agent} />
    </div>
  );
}
