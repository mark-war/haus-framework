import { Agent } from "models/types";
import Image from "next/image";

interface Props {
  agent: Agent;
}

export default function AgentDetail({ agent }: Props) {
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-gray-50 rounded shadow-sm">
      <div className="relative w-48 h-48 rounded-full overflow-hidden">
        <Image
          src={agent.photo || "/placeholder.jpg"}
          alt={agent.name}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>
      <h1 className="text-2xl font-bold">{agent.name}</h1>
      <p className="text-gray-700 text-center">{agent.bio}</p>
      <ul className="space-y-1 text-gray-800">
        {agent.phone && (
          <li>
            <strong>Phone:</strong> {agent.phone}
          </li>
        )}
        {agent.email && (
          <li>
            <strong>Email:</strong> {agent.email}
          </li>
        )}
      </ul>
    </div>
  );
}
